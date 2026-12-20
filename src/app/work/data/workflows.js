// 52 concept n8n workflows built from ten production patterns, adapted per industry.
// Positions are grid units (see GX/GY in n8nkit). Every graph converts to importable n8n JSON.
import { KINDS, toN8nJson, appsOf } from "./n8nkit";
import { industryLabel } from "./industries";

function build(meta, fn) {
  const g = { nodes: [], links: [], subs: [], notes: [] };
  const N = (k, n, x, y, p = {}, extra = {}) => { if (!KINDS[k]) throw new Error(`Unknown node kind ${k}`); g.nodes.push({ k, n, x, y, p, ...extra }); return n; };
  const L = (a, b, out = 0, inp = 0) => g.links.push([a, b, out, inp]);
  const S = (k, n, parent, x, y, p = {}) => { N(k, n, x, y, p); g.subs.push([n, parent]); return n; };
  const chain = (...names) => names.slice(1).forEach((b, i) => L(names[i], b));
  const note = (x, y, w, h, text, color = 7) => g.notes.push({ x, y, w, h, text, color });
  fn({ N, L, S, chain, note });
  return { ...meta, ...g, industryLabel: industryLabel(meta.industry) };
}

const TRIG = {
  whatsapp: ["whatsappTrigger", "WhatsApp message"],
  telegram: ["telegramTrigger", "Telegram message"],
  web: ["chatTrigger", "Website chat"],
  form: ["form", "Enquiry form"],
  fb: ["fbLeadTrigger", "Facebook Lead Ad"],
  typeform: ["typeformTrigger", "Typeform response"],
  webhook: ["webhook", "Website form webhook"],
};
const SEND = { whatsapp: "whatsapp", telegram: "telegram", web: "respond" };

// ── A · AI receptionist: voice notes, tools, memory, intent routing, hand-off, error alerts ──
const receptionist = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  const [tk, tn] = TRIG[c.channel];
  const send = SEND[c.channel];
  note(-0.35, -1.65, 5.6, 1.25, `## 1 · Receive\nEvery ${tn.toLowerCase()} is cleaned up. Voice notes are downloaded and transcribed so the agent always gets text.`, 4);
  note(5.55, -1.65, 4.5, 1.25, `## 2 · AI ${c.role}\n${c.agentNote}`, 6);
  note(10.3, -2.45, 4.1, 1.0, "## 3 · Act on the intent\nBook, answer, open a ticket or hand over to a person.", 5);
  N(tk, tn, 0, 0, { path: m.slug });
  N("set", "Normalise message", 1, 0, { fields: ["phone = {{ $json.from || $json.chat?.id }}", "name = {{ $json.contacts?.[0]?.profile?.name || 'there' }}", "message = {{ $json.text?.body || $json.message?.text || $json.chatInput }}", "type = {{ $json.type || 'text' }}", "sessionId = {{ $json.from || $json.sessionId }}"] });
  N("if", "Voice note?", 2, 0, { left: "={{ $json.type }}", right: "audio", label: "type is audio" });
  N("http", "Download voice note", 3, -0.75, { host: "graph.facebook.com", url: "=https://graph.facebook.com/v21.0/{{ $json.audio.id }}" }, { retry: true });
  N("openaiTranscribe", "Transcribe audio", 4, -0.75);
  N("merge", "Text message", 5, 0);
  chain(tn, "Normalise message", "Voice note?");
  L("Voice note?", "Download voice note", 0); L("Voice note?", "Text message", 1, 1);
  chain("Download voice note", "Transcribe audio"); L("Transcribe audio", "Text message", 0, 0);
  N("agent", `AI ${c.role}`, 6.6, 0, { system: c.system, text: "={{ $json.message || $json.text }}" });
  L("Text message", `AI ${c.role}`);
  S("gpt", "OpenAI Chat Model", `AI ${c.role}`, 5.75, 1.35);
  S("pgMemory", "Conversation memory", `AI ${c.role}`, 6.45, 1.35);
  S("calTool", c.checkLabel || "Check free slots", `AI ${c.role}`, 7.15, 1.35, { label: "Get availability" });
  S("calTool", c.bookLabel || "Book appointment", `AI ${c.role}`, 7.85, 1.35, { create: true, label: "Create event" });
  S("sheetsTool", c.lookupLabel || "Find customer", `AI ${c.role}`, 8.55, 1.35, { label: "Look up by phone" });
  S("vectorTool", c.kbLabel || "FAQ & prices", `AI ${c.role}`, 9.25, 1.35, { name: "knowledge_base", desc: c.kbDesc, label: "Vector store answers" });
  S("pinecone", "Knowledge base", c.kbLabel || "FAQ & prices", 9.25, 2.55);
  S("embeddings", "OpenAI embeddings", "Knowledge base", 9.25, 3.6);
  S("gpt", "Answer model", c.kbLabel || "FAQ & prices", 10.0, 2.55);
  N("switch", "Route by intent", 10.5, 0, { left: "={{ $json.output.intent }}", rules: [["Booking", "booking"], ["Question", "question"], ["Complaint", "complaint"], ["Human", "human"]] });
  L(`AI ${c.role}`, "Route by intent");
  const reply = send === "respond" ? "Reply in chat" : `Reply on ${c.channel === "whatsapp" ? "WhatsApp" : "Telegram"}`;
  N(send === "respond" ? "respond" : send, "Send confirmation", 12, -1.5, { text: "={{ $json.output.reply }}" });
  N("sheets", c.logSheet || "Log booking", 13, -1.5, { op: "append", sheet: "Bookings" });
  N("slack", "Tell the team", 14, -1.5, { channel: c.team || "#front-desk", text: "New booking: {{ $json.output.summary }}" });
  chain("Send confirmation", c.logSheet || "Log booking", "Tell the team");
  N(send === "respond" ? "respond" : send, reply, 12, -0.5, { text: "={{ $json.output.reply }}" });
  N("hubspot", "Open support ticket", 12, 0.5, { res: "ticket" });
  N("slack", "Alert the manager", 13, 0.5, { channel: "#urgent", text: "Complaint from {{ $json.name }}: {{ $json.output.summary }}" });
  chain("Open support ticket", "Alert the manager");
  N("telegram", "Hand over to staff", 12, 1.5, { chat: "staff-group", text: "Customer {{ $json.name }} wants a person: {{ $json.message }}" });
  L("Route by intent", "Send confirmation", 0); L("Route by intent", reply, 1); L("Route by intent", "Open support ticket", 2); L("Route by intent", "Hand over to staff", 3); L("Route by intent", reply, 4);
  note(-0.35, 2.35, 3.2, 1.25, "## If anything fails\nThe error trigger posts the failed step and message to Slack.", 3);
  N("errorTrigger", "On error", 0, 3.75);
  N("slack", "Post failure to Slack", 1, 3.75, { channel: "#automation-errors", text: "{{ $json.workflow.name }} failed at {{ $json.execution.lastNodeExecuted }}" });
  L("On error", "Post failure to Slack");
});

// ── B · Lead engine: dedupe, enrich, AI scoring, hot/warm/cold routes, nurture with follow-ups ──
const leads = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  const [tk, tn] = TRIG[c.source];
  note(-0.35, -2.55, 4.6, 1.25, `## 1 · Capture & clean\n${c.captureNote}`, 4);
  note(4.4, -2.55, 2.5, 1.25, "## 2 · Score with AI\nScore 1–10 and pick a tier.", 6);
  note(7.0, -2.55, 6.6, 1.0, "## 3 · Route: hot leads get a call today, warm leads a 2-step follow-up, cold leads are logged.", 5);
  N(tk, tn, 0, 0, { path: m.slug, title: c.formTitle, fields: c.fields });
  N("set", "Clean & format lead", 1, 0, { fields: ["name = {{ $json.name?.trim() }}", "email = {{ $json.email?.toLowerCase() }}", "phone = {{ $json.phone?.replace(/\\s/g,'') }}", ...(c.extraFields || [])] });
  N("dedupe", "Skip repeat leads", 2, 0, { field: "email" });
  N("http", c.enrichLabel || "Enrich lead data", 3, 0, { host: c.enrichHost || "api.apollo.io", method: "POST", url: `https://${c.enrichHost || "api.apollo.io"}/v1/people/match` }, { retry: true });
  N("chain", "Score lead with AI", 4.6, 0, { system: c.scorePrompt, parser: true });
  S("gpt", "OpenAI Chat Model", "Score lead with AI", 4.25, 1.3);
  S("parser", "Score schema", "Score lead with AI", 4.95, 1.3, { schema: { score: 8, tier: "hot", reason: "Ready to buy this month" } });
  chain(tn, "Clean & format lead", "Skip repeat leads", c.enrichLabel || "Enrich lead data", "Score lead with AI");
  N("switch", "Route by tier", 6, 0, { left: "={{ $json.output.tier }}", rules: [["Hot", "hot"], ["Warm", "warm"], ["Cold", "cold"]] });
  L("Score lead with AI", "Route by tier");
  N(c.crm === "salesforce" ? "salesforce" : "hubspot", c.dealLabel || "Create deal in CRM", 7.4, -1.3, { res: "deal" });
  N("sms", "Text the lead now", 8.4, -1.3, { text: c.hotText });
  N("slack", "Ping sales on Slack", 9.4, -1.3, { channel: c.team || "#sales", text: "🔥 {{ $json.name }} scored {{ $json.output.score }}/10 – {{ $json.output.reason }}" });
  N("calendar", "Hold a call slot", 10.4, -1.3, { title: "=Call {{ $json.name }}" });
  chain(c.dealLabel || "Create deal in CRM", "Text the lead now", "Ping sales on Slack", "Hold a call slot");
  N("mailchimp", "Add to nurture list", 7.4, 0);
  N("gmail", "Send helpful guide", 8.4, 0, { subject: c.guideSubject, text: c.guideText });
  N("wait", "Wait 2 days", 9.4, 0, { amount: 2, unit: "days" });
  N("if", "Replied or booked?", 10.4, 0, { left: "={{ $json.replied }}", type: "boolean", op: "true", label: "replied is true" });
  N("hubspot", "Move to sales pipeline", 11.6, -0.5, { res: "deal" });
  N("gmail", "Send final follow-up", 11.6, 0.5, { subject: c.followSubject, text: "Hi {{ $json.name }}, just checking in…" });
  chain("Add to nurture list", "Send helpful guide", "Wait 2 days", "Replied or booked?");
  L("Replied or booked?", "Move to sales pipeline", 0); L("Replied or booked?", "Send final follow-up", 1);
  N("sheets", "Log every lead", 7.4, 1.3, { op: "append", sheet: "Lead log" });
  L("Route by tier", c.dealLabel || "Create deal in CRM", 0); L("Route by tier", "Add to nurture list", 1); L("Route by tier", "Log every lead", 2); L("Route by tier", "Log every lead", 3);
  N("errorTrigger", "On error", 0, 2.6);
  N("slack", "Post failure to Slack", 1, 2.6, { channel: "#automation-errors", text: "Lead workflow failed: {{ $json.execution.error.message }}" });
  L("On error", "Post failure to Slack");
});

// ── C · Reviews & reputation: rating request, happy/unhappy routes + daily review reply loop ──
const reviews = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  note(-0.35, -1.75, 8.8, 1.05, `## Part 1 · After every ${c.visit}: ask for a rating, send happy customers to Google, catch unhappy ones privately.`, 4);
  N("webhook", `${c.visitCap} completed`, 0, 0, { path: m.slug });
  N("wait", c.delay || "Wait 2 hours", 1, 0, { amount: c.delayN || 2, unit: c.delayU || "hours" });
  N("sms", "Ask for a 1–5 rating", 2, 0, { text: c.ask });
  N("wait", "Wait for their reply", 3, 0, { resume: true });
  N("code", "Read the rating", 4, 0, { js: "const t = $json.body?.Body || '';\nconst rating = parseInt(t.match(/[1-5]/)?.[0] || '0', 10);\nreturn [{ json: { ...$json, rating } }];" });
  N("if", "Rated 4 or 5?", 5, 0, { left: "={{ $json.rating }}", right: 4, type: "number", op: "gte", label: "rating ≥ 4" });
  chain(`${c.visitCap} completed`, c.delay || "Wait 2 hours", "Ask for a 1–5 rating", "Wait for their reply", "Read the rating", "Rated 4 or 5?");
  N("sms", "Send Google review link", 6.2, -0.6, { text: "Thank you! Would you share that on Google? {{ $vars.reviewLink }}" });
  N("sheets", "Log happy customer", 7.2, -0.6, { op: "append", sheet: "Ratings" });
  chain("Send Google review link", "Log happy customer");
  N("chain", "Draft a personal apology", 6.2, 0.6, { system: c.apology });
  S("gpt", "OpenAI Chat Model", "Draft a personal apology", 6.2, 1.75);
  N("slack", "Alert the manager", 7.4, 0.6, { channel: "#customer-care", text: "{{ $json.name }} rated {{ $json.rating }}/5. Draft reply: {{ $json.text }}" });
  N("hubspot", "Open recovery ticket", 8.4, 0.6, { res: "ticket" });
  L("Rated 4 or 5?", "Send Google review link", 0); L("Rated 4 or 5?", "Draft a personal apology", 1);
  chain("Draft a personal apology", "Alert the manager", "Open recovery ticket");
  note(-0.35, 2.55, 9.8, 1.0, "## Part 2 · Every morning: fetch new Google reviews, read the sentiment, draft replies and post them after one-tap Slack approval.", 5);
  N("schedule", "Every morning 8am", 0, 4, { hour: 8, label: "Every day at 8:00" });
  N("maps", "Fetch Google reviews", 1, 4, { label: "GET: Places reviews" });
  N("splitOut", "One item per review", 2, 4, { field: "result.reviews" });
  N("filter", "Only new reviews", 3, 4, { left: "={{ $json.time }}", label: "Posted in last 24h" });
  N("loop", "Loop over reviews", 4, 4, { size: 1 });
  chain("Every morning 8am", "Fetch Google reviews", "One item per review", "Only new reviews", "Loop over reviews");
  N("sheets", "Update review tracker", 5.2, 3.0, { op: "append", sheet: "Reviews" });
  L("Loop over reviews", "Update review tracker", 0);
  N("sentiment", "Read the sentiment", 5.4, 4, { text: "={{ $json.text }}" });
  S("gpt", "Sentiment model", "Read the sentiment", 5.4, 5.15);
  L("Loop over reviews", "Read the sentiment", 1);
  N("chain", "Write a warm reply", 6.9, 3.6, { system: c.replyPrompt });
  S("gpt", "Reply model", "Write a warm reply", 6.9, 4.75);
  N("slack", "Approve reply in Slack", 8.1, 3.6, { approval: true, channel: "#reviews", text: "Post this reply? {{ $json.text }}" });
  N("http", "Post reply to Google", 9.2, 3.6, { method: "PUT", host: "mybusiness.googleapis.com", url: "https://mybusiness.googleapis.com/v4/{{ $json.name }}/reply" });
  N("slack", "Urgent: tell the owner", 6.9, 5.6, { channel: "#urgent", text: "⚠️ {{ $json.rating }}★ review: {{ $json.text }}" });
  L("Read the sentiment", "Write a warm reply", 0); L("Read the sentiment", "Write a warm reply", 1); L("Read the sentiment", "Urgent: tell the owner", 2);
  chain("Write a warm reply", "Approve reply in Slack", "Post reply to Google");
  L("Post reply to Google", "Loop over reviews"); L("Urgent: tell the owner", "Loop over reviews");
});

// ── D · Content engine: calendar → research agent → captions with schema → image → per-platform publish ──
const content = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  note(-0.35, -2.75, 4.7, 1.2, `## 1 · Plan\n${c.planNote}`, 4);
  note(4.35, -2.75, 4.0, 1.2, "## 2 · Research & write\nThe agent searches what's trending, then writes on-brand captions.", 6);
  note(9.6, -2.75, 4.0, 1.2, "## 3 · Publish everywhere\nEach post goes to its platform, then the calendar is marked done.", 5);
  N("schedule", c.when || "Every Monday 7am", 0, 0, { hour: 7, weekly: true, label: "Every week on Monday" });
  N("sheets", "Read content calendar", 1, 0, { op: "read", sheet: "Content calendar" });
  N("filter", "This week's posts", 2, 0, { left: "={{ $json.status }}", right: "planned", op: "equals", label: "status = planned" });
  N("loop", "One post at a time", 3, 0, { size: 1 });
  chain(c.when || "Every Monday 7am", "Read content calendar", "This week's posts", "One post at a time");
  N("slack", "Send weekly summary", 4.2, -1.2, { channel: "#marketing", text: "This week's posts are scheduled ✅" });
  L("One post at a time", "Send weekly summary", 0);
  N("agent", "Research the topic", 4.4, 0, { system: c.research, text: "={{ $json.topic }}" });
  S("gpt", "OpenAI Chat Model", "Research the topic", 3.9, 1.3);
  S("serpTool", "Web search", "Research the topic", 4.6, 1.3);
  S("thinkTool", "Think", "Research the topic", 5.3, 1.3);
  L("One post at a time", "Research the topic", 1);
  N("chain", "Write captions", 6.3, 0, { system: c.voice, parser: true });
  S("claude", "Anthropic Chat Model", "Write captions", 6.0, 1.3);
  S("parser", "Caption schema", "Write captions", 6.7, 1.3, { schema: { instagram: "", facebook: "", linkedin: "", blogTitle: "", imagePrompt: "" } });
  N("openaiImage", "Create post image", 7.6, 0, { prompt: "={{ $json.output.imagePrompt }}" });
  N("drive", "Save image to Drive", 8.6, 0);
  N("switch", "Send to each platform", 9.7, 0, { left: "={{ $json.platform }}", rules: [["Instagram", "instagram"], ["Facebook", "facebook"], ["LinkedIn", "linkedin"], ["Blog", "blog"]] });
  chain("Research the topic", "Write captions", "Create post image", "Save image to Drive", "Send to each platform");
  N("instagram", "Publish to Instagram", 11.1, -1.5);
  N("facebook", "Post to Facebook page", 11.1, -0.5, { label: "POST /page/feed" });
  N("linkedin", "Post to LinkedIn", 11.1, 0.5);
  N("wordpress", "Draft blog post", 11.1, 1.5);
  N("sheets", "Mark as published", 12.5, 0, { op: "update", sheet: "Content calendar" });
  ["Publish to Instagram", "Post to Facebook page", "Post to LinkedIn", "Draft blog post"].forEach((n, i) => { L("Send to each platform", n, i); L(n, "Mark as published"); });
  L("Mark as published", "One post at a time");
});

// ── E · Payment chaser: overdue invoices, payment links, escalating reminders + paid branch ──
const invoices = (m, c) => build(m, ({ N, L, chain, note }) => {
  const acc = c.accounting || "quickbooks";
  note(-0.35, -2.55, 6.4, 1.15, `## 1 · Every morning, find ${c.what} that are overdue and work out how late each one is.`, 4);
  note(6.2, -2.55, 5.6, 1.15, "## 2 · Escalate politely: friendly at 3 days, firm at 14, final at 30, with a pay-now link each time.", 5);
  N("schedule", "Every day 9am", 0, 0, { hour: 9, label: "Every day at 9:00" });
  N(acc, `Get unpaid ${c.what}`, 1, 0, { label: "Get many invoices" });
  N("filter", "Overdue only", 2, 0, { left: "={{ $json.Balance }}", label: "Balance > 0 and past due" });
  N("code", "Days overdue", 3, 0, { js: "return $input.all().map(i => {\n  const due = new Date(i.json.DueDate);\n  const days = Math.floor((Date.now() - due) / 864e5);\n  return { json: { ...i.json, days } };\n});" });
  N("loop", "One invoice at a time", 4, 0, { size: 1 });
  chain("Every day 9am", `Get unpaid ${c.what}`, "Overdue only", "Days overdue", "One invoice at a time");
  N("slack", "Daily cash report", 5.2, -1.3, { channel: "#finance", text: "{{ $json.count }} overdue · £{{ $json.total }} outstanding" });
  L("One invoice at a time", "Daily cash report", 0);
  N("stripe", "Create pay-now link", 5.2, 0, { res: "paymentLink", op: "create", label: "Create a payment link" });
  L("One invoice at a time", "Create pay-now link", 1);
  N("switch", "How late is it?", 6.4, 0, { left: "={{ $json.stage }}", rules: [["3 days", "3"], ["14 days", "14"], ["30 days", "30"]] });
  L("Create pay-now link", "How late is it?");
  N("gmail", "Friendly reminder", 7.8, -1.1, { subject: `Quick reminder: ${c.doc} {{ $json.DocNumber }}`, text: c.friendly });
  N("gmail", "Firm reminder", 7.8, 0, { subject: `Overdue: ${c.doc} {{ $json.DocNumber }}` });
  N("sms", "Text reminder", 8.8, 0, { text: "Hi {{ $json.name }}, your payment of £{{ $json.Balance }} is 14 days overdue. Pay here: {{ $json.url }}" });
  N("gmail", "Final notice", 7.8, 1.1, { subject: `Final notice: ${c.doc} {{ $json.DocNumber }}` });
  N("slack", "Flag to the owner", 8.8, 1.1, { channel: "#finance", text: "30 days overdue: {{ $json.name }} £{{ $json.Balance }}" });
  L("How late is it?", "Friendly reminder", 0); L("How late is it?", "Firm reminder", 1); L("How late is it?", "Final notice", 2);
  chain("Firm reminder", "Text reminder"); chain("Final notice", "Flag to the owner");
  N("sheets", "Log the reminder", 10, 0, { op: "append", sheet: "Reminders" });
  ["Friendly reminder", "Text reminder", "Flag to the owner"].forEach((n) => L(n, "Log the reminder"));
  L("How late is it?", "Log the reminder", 3);
  L("Log the reminder", "One invoice at a time");
  note(-0.35, 1.95, 5.2, 0.95, "## When a payment lands: mark it paid, say thanks, update the tracker.", 3);
  N("stripeTrigger", "Payment received", 0, 3.2, { event: "payment_intent.succeeded" });
  N(acc, "Mark invoice paid", 1, 3.2, { label: "Update an invoice", op: "update" });
  N("gmail", "Send thank-you receipt", 2, 3.2, { subject: "Thank you – payment received" });
  N("sheets", "Update cash tracker", 3, 3.2, { op: "update", sheet: "Cash tracker" });
  chain("Payment received", "Mark invoice paid", "Send thank-you receipt", "Update cash tracker");
});

// ── F · Daily KPI report: four sources → merge → KPIs → AI insights → alert / HTML email / Notion ──
const report = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  note(-0.35, -2.35, 4.4, 1.1, `## 1 · Pull yesterday's numbers\n${c.sourcesNote}`, 4);
  note(4.2, -2.35, 4.9, 1.1, "## 2 · Calculate & explain\nKPIs in code, insights and warnings written by AI.", 6);
  N("schedule", "Every day 7am", 0, 0.5, { hour: 7, label: "Every day at 7:00" });
  const [a, b, d, e] = c.sources;
  N(a[0], a[1], 1.4, -0.9, a[2]); N(b[0], b[1], 1.4, 0, b[2]); N(d[0], d[1], 1.4, 0.9, d[2]); N(e[0], e[1], 1.4, 1.8, e[2]);
  [a, b, d, e].forEach((s) => L("Every day 7am", s[1]));
  N("merge", "Revenue + traffic", 2.8, -0.45, { mode: "combine" });
  N("merge", "Bookings + leads", 2.8, 1.35, { mode: "combine" });
  N("merge", "All numbers", 3.9, 0.45, { mode: "combine" });
  L(a[1], "Revenue + traffic", 0, 0); L(b[1], "Revenue + traffic", 0, 1); L(d[1], "Bookings + leads", 0, 0); L(e[1], "Bookings + leads", 0, 1);
  L("Revenue + traffic", "All numbers", 0, 0); L("Bookings + leads", "All numbers", 0, 1);
  N("code", "Calculate KPIs", 5, 0.45, { js: c.kpiCode });
  N("agent", "Write the insights", 6.3, 0.45, { system: c.insight, text: "={{ JSON.stringify($json) }}" });
  S("gpt", "OpenAI Chat Model", "Write the insights", 5.95, 1.75);
  S("calcTool", "Calculator", "Write the insights", 6.65, 1.75);
  chain("All numbers", "Calculate KPIs", "Write the insights");
  N("if", "Anything unusual?", 7.6, 0.45, { left: "={{ $json.output.alert }}", type: "boolean", op: "true", label: "alert is true" });
  L("Write the insights", "Anything unusual?");
  N("slack", "Alert on Slack", 8.8, -0.25, { channel: c.channel || "#owners", text: "⚠️ {{ $json.output.alertText }}" });
  N("html", "Build the report", 8.8, 1.15, { html: "<h2>{{ $json.date }} summary</h2>{{ $json.output.html }}" });
  N("gmail", "Email the report", 9.9, 1.15, { subject: `=${c.reportName} · {{ $now.toFormat('d MMM') }}`, html: true });
  N("notion", "Save to Notion", 11, 1.15, { title: "={{ $json.date }} report" });
  L("Anything unusual?", "Alert on Slack", 0); L("Anything unusual?", "Build the report", 0); L("Anything unusual?", "Build the report", 1);
  chain("Build the report", "Email the report", "Save to Notion");
});

// ── G · Client onboarding: payment → CRM → folder → contract e-sign → kickoff → welcome → NPS ──
const onboarding = (m, c) => build(m, ({ N, L, chain, note }) => {
  note(-0.35, -2.25, 6.2, 1.1, `## 1 · ${c.startNote}`, 4);
  note(6.0, -2.25, 8.8, 1.1, "## 2 · Signed → kickoff booked, welcome sent, tasks created. Not signed → gentle reminder and wait again.", 5);
  const [tk, tn] = c.trigger === "form" ? ["form", c.startName] : ["stripeTrigger", c.startName];
  N(tk, tn, 0, 0, { title: c.startName, fields: c.fields, event: "checkout.session.completed" });
  N("set", "Prepare client details", 1, 0, { fields: ["name = {{ $json.customer_details?.name || $json.Name }}", "email = {{ $json.customer_details?.email || $json.Email }}", `folderName = {{ $json.Name }} – ${c.folder}`] });
  N("hubspot", "Create client in CRM", 2, 0);
  N("drive", "Create client folder", 3, 0, { folder: true });
  N("drive", `Copy ${c.docName}`, 4, 0, { copy: true });
  N("http", "Send for e-signature", 5, 0, { method: "POST", host: "api.docusign.net", body: { templateId: "{{ $json.id }}", signer: "{{ $json.email }}" } });
  N("wait", "Wait for signature", 6.1, 0, { resume: true });
  N("if", "Signed?", 7.1, 0, { left: "={{ $json.body.status }}", right: "completed", label: "status = completed" });
  chain(tn, "Prepare client details", "Create client in CRM", "Create client folder", `Copy ${c.docName}`, "Send for e-signature", "Wait for signature", "Signed?");
  N("slack", "Tell the team", 3, 1.25, { channel: c.team || "#new-clients", text: "🎉 New client: {{ $json.name }}" });
  L("Create client in CRM", "Tell the team");
  N("calendar", c.kickoff, 8.3, -0.7, { title: `=${c.kickoff}: {{ $json.name }}` });
  N("zoom", "Create video call", 9.3, -0.7);
  N("gmail", "Send welcome pack", 10.3, -0.7, { subject: c.welcomeSubject, html: true });
  N(c.pm || "clickup", "Create onboarding tasks", 11.3, -0.7);
  N("wait", "Wait 30 days", 12.3, -0.7, { amount: 30, unit: "days" });
  N("gmail", "Ask for a 0–10 score", 13.3, -0.7, { subject: "How are we doing?" });
  chain(c.kickoff, "Create video call", "Send welcome pack", "Create onboarding tasks", "Wait 30 days", "Ask for a 0–10 score");
  N("gmail", "Reminder to sign", 8.3, 0.7, { subject: `Your ${c.docName} is waiting` });
  L("Signed?", c.kickoff, 0); L("Signed?", "Reminder to sign", 1); L("Reminder to sign", "Wait for signature");
});

// ── H · E-commerce order operations: confirm, stock check, ship, review + abandoned carts ──
const orders = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  const plat = c.platform || "shopify";
  note(-0.35, -2.55, 8.6, 1.0, "## Every order: confirm on WhatsApp, check stock and reorder early, send tracking, then ask for a review a week later.", 4);
  N(plat === "woo" ? "wooTrigger" : "shopifyTrigger", "New order", 0, 0, { topic: "orders/create" });
  N("set", "Order details", 1, 0, { fields: ["name = {{ $json.customer.first_name }}", "phone = {{ $json.customer.phone }}", "items = {{ $json.line_items.map(i => i.title).join(', ') }}", "total = {{ $json.total_price }}"] });
  N("whatsapp", "Confirm on WhatsApp", 2, 0.8, { template: "order_confirmation" });
  N("splitOut", "One item per product", 2, -0.8, { field: "line_items" });
  N(plat === "woo" ? "woo" : "shopify", "Check stock level", 3, -0.8, { res: "product", label: "Get a product" });
  N("if", "Below reorder point?", 4, -0.8, { left: "={{ $json.inventory_quantity }}", right: c.reorderAt || 10, type: "number", op: "lt", label: `stock < ${c.reorderAt || 10}` });
  N("gmail", "Reorder from supplier", 5.2, -1.5, { to: "supplier@example.com", subject: "=Reorder: {{ $json.title }}" });
  N("slack", "Alert the ops team", 6.2, -1.5, { channel: "#ops", text: "Low stock: {{ $json.title }} ({{ $json.inventory_quantity }} left)" });
  chain("New order", "Order details"); L("Order details", "Confirm on WhatsApp"); L("Order details", "One item per product");
  chain("One item per product", "Check stock level", "Below reorder point?"); L("Below reorder point?", "Reorder from supplier", 0); chain("Reorder from supplier", "Alert the ops team");
  N("wait", "Wait until shipped", 3, 0.8, { resume: true });
  N("sms", "Send tracking link", 4, 0.8, { text: "Your order is on its way 🚚 Track it: {{ $json.tracking_url }}" });
  N("wait", "Wait 7 days", 5, 0.8, { amount: 7, unit: "days" });
  N("gmail", "Ask for a product review", 6, 0.8, { subject: c.reviewSubject });
  N("sheets", "Log the order", 7, 0.8, { op: "append", sheet: "Orders" });
  chain("Confirm on WhatsApp", "Wait until shipped", "Send tracking link", "Wait 7 days", "Ask for a product review", "Log the order");
  note(-0.35, 2.05, 7.6, 1.0, "## Every hour: find abandoned checkouts and send a personal, AI-written nudge (once per cart).", 5);
  N("schedule", "Every hour", 0, 3.4, { hours: 1, label: "Every hour" });
  N("http", "Get abandoned checkouts", 1, 3.4, { host: `${plat}.com`, url: "https://{store}.myshopify.com/admin/api/2024-10/checkouts.json" });
  N("filter", "Not contacted yet", 2, 3.4, { left: "={{ $json.contacted }}", label: "contacted is empty" });
  N("loop", "One cart at a time", 3, 3.4, { size: 1 });
  N("chain", "Write a personal nudge", 4.2, 3.4, { system: c.nudge });
  S("gpt", "OpenAI Chat Model", "Write a personal nudge", 4.2, 4.6);
  N("gmail", "Email the nudge", 5.5, 3.4, { subject: c.cartSubject, html: true });
  N("sheets", "Mark as contacted", 6.5, 3.4, { op: "upsert", sheet: "Abandoned carts" });
  chain("Every hour", "Get abandoned checkouts", "Not contacted yet", "One cart at a time"); L("One cart at a time", "Write a personal nudge", 1);
  chain("Write a personal nudge", "Email the nudge", "Mark as contacted"); L("Mark as contacted", "One cart at a time");
});

// ── I · Inbox triage: classify every email and handle each category ──
const triage = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  note(-0.35, -3.15, 4.4, 1.15, `## 1 · Read & classify\nEvery email to ${c.inbox} is sorted into ${c.cats.length} categories.`, 4);
  note(4.2, -3.15, 7.0, 1.0, "## 2 · Each category has its own path. Anything unsure is drafted and approved in Slack.", 5);
  N("gmailTrigger", `New email to ${c.inbox}`, 0, 0);
  N("set", "Clean the email", 1, 0, { fields: ["from = {{ $json.from.value[0].address }}", "subject = {{ $json.subject }}", "text = {{ $json.text?.slice(0, 4000) }}"] });
  N("classifier", "Classify the email", 2.3, 0, { cats: c.cats.map((x) => x[0]) });
  S("gpt", "OpenAI Chat Model", "Classify the email", 2.3, 1.3);
  chain(`New email to ${c.inbox}`, "Clean the email", "Classify the email");
  const ys = c.cats.map((_, i) => (i - (c.cats.length - 1) / 2) * 1.15);
  c.cats.forEach(([cat, steps], i) => {
    let prev = "Classify the email";
    steps.forEach(([k, n, p], j) => {
      const x = 3.9 + j * 1.25;
      N(k, n, x, ys[i], p || {});
      if (k === "agent") {
        S("gpt", `${n} model`, n, x - 0.35, ys[i] + 0.95);
        const [tk2, tn2, tp2] = c.tool || ["calTool", "Check availability", {}];
        S(tk2, tn2, n, x + 0.35, ys[i] + 0.95, tp2 || {});
        if (tk2 === "vectorTool") { S("pinecone", "Docs vector store", tn2, x + 1.05, ys[i] + 0.95); S("embeddings", "Docs embeddings", "Docs vector store", x + 1.75, ys[i] + 0.95); S("gpt", "Docs answer model", tn2, x + 0.35, ys[i] + 1.9); }
      }
      L(prev, n, j === 0 ? i : 0);
      prev = n;
    });
  });
});

// ── J · Document intake: PDF or photo → text → AI extraction → validation → save or ask for missing info ──
const documents = (m, c) => build(m, ({ N, L, S, chain, note }) => {
  note(-0.35, -2.55, 5.2, 1.15, `## 1 · ${c.inNote}`, 4);
  note(5.0, -2.55, 6.6, 1.15, `## 2 · Pull out ${c.fields.slice(0, 3).join(", ")}… check nothing is missing, then file it.`, 5);
  const [tk, tn] = c.source === "form" ? ["form", c.sourceName] : ["gmailTrigger", c.sourceName];
  N(tk, tn, 0, 0, { title: c.sourceName, fields: ["Full name", "Email", "Upload document"], label: "Has attachment" });
  N("if", "PDF or photo?", 1, 0, { left: "={{ $binary.data.mimeType }}", right: "application/pdf", label: "mimeType is PDF" });
  N("extract", "Extract PDF text", 2.2, -0.7, { fmt: "PDF" });
  N("openaiVision", "Read the photo", 2.2, 0.7, { text: "Transcribe all text on this document exactly" });
  N("merge", "Document text", 3.4, 0);
  L(tn, "PDF or photo?"); L("PDF or photo?", "Extract PDF text", 0); L("PDF or photo?", "Read the photo", 1);
  L("Extract PDF text", "Document text", 0, 0); L("Read the photo", "Document text", 0, 1);
  N("extractor", c.extractName, 4.7, 0, { attrs: c.fields });
  S("gpt", "OpenAI Chat Model", c.extractName, 4.7, 1.3);
  N("code", "Check required fields", 6, 0, { js: `const required = ${JSON.stringify(c.fields.slice(0, 4))};\nconst out = $json.output;\nconst missing = required.filter(f => !out[f]);\nreturn [{ json: { ...out, missing, ok: missing.length === 0 } }];` });
  N("if", "Everything found?", 7, 0, { left: "={{ $json.ok }}", type: "boolean", op: "true", label: "ok is true" });
  chain("Document text", c.extractName, "Check required fields", "Everything found?");
  N(c.store || "airtable", c.saveName, 8.2, -0.75, { table: c.table });
  N("drive", "File the original", 9.2, -0.75);
  N("slack", c.notify, 10.2, -0.75, { channel: c.team || "#admin", text: "New {{ $json.type }} filed for {{ $json.name }}" });
  N("gmail", "Ask for missing details", 8.2, 0.75, { subject: "We need a couple more details", text: "Hi {{ $json.name }}, we couldn't find: {{ $json.missing.join(', ') }}." });
  L("Everything found?", c.saveName, 0); L("Everything found?", "Ask for missing details", 1); chain(c.saveName, "File the original", c.notify);
});

const W = (slug, title, industry, summary, problem, outcome, pattern, cfg) => {
  const meta = { slug, title, industry, summary, problem, outcome };
  const w = pattern(meta, cfg);
  return { ...w, pattern: pattern.patternName };
};
receptionist.patternName = "AI agent"; leads.patternName = "Lead engine"; reviews.patternName = "Reputation"; content.patternName = "Content engine";
invoices.patternName = "Payments"; report.patternName = "Reporting"; onboarding.patternName = "Onboarding"; orders.patternName = "E-commerce ops"; triage.patternName = "Inbox triage"; documents.patternName = "Document AI";

const kpi = (fields) => `// Combine yesterday's numbers into KPIs\nconst d = $json;\nreturn [{ json: {\n${fields.map((f) => `  ${f},`).join("\n")}\n  date: $now.minus(1, 'day').toFormat('ccc d MMM'),\n} }];`;

export const workflows = [
  // ── HEALTHCARE ──
  W("dental-ai-whatsapp-receptionist", "AI WhatsApp receptionist for a dental clinic", "healthcare", "Answers patients on WhatsApp 24/7, understands voice notes, checks the diary, books appointments and escalates complaints.", "Reception misses calls during busy hours and after 6pm, so new patients book with the clinic that replies first.", "Patients get an answer in seconds, day or night, and the diary fills itself.", receptionist,
    { channel: "whatsapp", role: "Receptionist", agentNote: "Answers from the clinic's FAQ, checks real diary slots, books, and knows each patient's history.", system: "You are the friendly receptionist for Brightline Dental. Answer questions about treatments and prices from the knowledge base, offer real free slots from the calendar, and book only after the patient confirms. Never give medical advice; for pain or swelling offer the emergency slot. Reply in short WhatsApp-style messages. Return JSON with reply, intent (booking|question|complaint|human) and summary.", kbLabel: "Treatments & prices", kbDesc: "Treatments, prices, insurance and aftercare FAQ for the clinic", lookupLabel: "Find patient record", team: "#reception" }),
  W("clinic-no-shows-and-reviews", "No-show prevention & Google review engine", "healthcare", "Texts patients for a rating after each visit, sends happy ones to Google, alerts the manager about unhappy ones and replies to every new review.", "Great clinics still have few reviews, and the occasional unhappy patient vents publicly before anyone hears about it.", "More 5★ reviews every week, and unhappy patients are called back the same day.", reviews,
    { visit: "appointment", visitCap: "Appointment", ask: "Thanks for visiting Brightline today! How did we do, from 1 to 5?", apology: "Write a short, sincere apology from the practice manager for a patient who rated their visit {{ $json.rating }}/5. Offer a call back. No excuses.", replyPrompt: "Write a warm 2-sentence reply to this Google review for a dental clinic. Mention something specific they said. No discounts." }),
  W("clinic-insurance-claim-intake", "Insurance & referral document intake", "healthcare", "Reads referral letters and insurance forms sent as PDFs or phone photos, pulls out the key details and files them, or asks for what's missing.", "Admin staff retype referral letters and claim forms by hand, and incomplete forms bounce back weeks later.", "Documents are filed in seconds and incomplete ones are caught on day one.", documents,
    { source: "gmail", sourceName: "Email with attachment", inNote: "Referral letters and insurance forms arrive by email as PDFs or phone photos.", extractName: "Extract patient details", fields: ["patientName", "dateOfBirth", "insurer", "policyNumber", "referringDoctor", "reason"], saveName: "Save to patient records", table: "Referrals", notify: "Notify the admin team" }),
  W("clinic-daily-kpi-report", "Daily clinic performance report", "healthcare", "Every morning, pulls yesterday's revenue, bookings, website traffic and new enquiries, explains what changed and flags anything unusual.", "The owner only sees how the clinic is doing at month end, when it's too late to fix a slow week.", "A one-minute email every morning with the numbers that matter and what to do about them.", report,
    { sourcesNote: "Revenue from Stripe, traffic from Analytics, bookings from the diary sheet and enquiries from HubSpot.", sources: [["stripe", "Yesterday's revenue", { res: "balanceTransaction", op: "getAll", label: "Get many balance transactions" }], ["analytics", "Website traffic", {}], ["sheets", "Yesterday's bookings", { op: "read", sheet: "Bookings" }], ["hubspot", "New enquiries", { res: "contact" }]], kpiCode: kpi(["revenue: d.revenue", "bookings: d.bookings", "noShowRate: d.noShows / d.bookings", "enquiries: d.enquiries", "conversion: d.bookings / d.enquiries"]), insight: "You are a clinic operations analyst. Compare yesterday with the last 4 weeks. Write 3 short insights and 1 action. Set alert=true if no-shows are above 10% or revenue is down more than 20%.", reportName: "Clinic daily report" }),
  W("clinic-new-patient-onboarding", "New patient onboarding pack", "healthcare", "When a new patient pays their deposit, creates their record, sends forms for e-signature, books the consultation and follows up after 30 days.", "New patients arrive without forms signed, so the first 20 minutes of every consultation go on paperwork.", "Every new patient arrives with forms signed and a confirmed consultation.", onboarding,
    { startName: "Deposit paid", startNote: "A new patient pays their consultation deposit online, so their record, folder and consent forms are created automatically.", folder: "Patient file", docName: "consent forms", kickoff: "Consultation", welcomeSubject: "Welcome to Brightline – what to expect", team: "#reception" }),

  // ── RESTAURANTS ──
  W("restaurant-ai-reservations-agent", "AI reservations agent on WhatsApp", "restaurants", "Takes table bookings on WhatsApp, checks real availability, handles allergies and large groups, and passes anything tricky to the manager.", "The phone rings during service when nobody can answer, and every missed call is a lost table.", "Tables get booked mid-service without anyone picking up the phone.", receptionist,
    { channel: "whatsapp", role: "Host", agentNote: "Knows the menu, opening hours and allergens, checks the table plan and books.", system: "You are the host for Maison Noir. Take bookings for up to 8 guests; for bigger groups hand over to a human. Ask for date, time, party size and allergies. Check availability before confirming. Answer menu questions from the knowledge base. Return JSON with reply, intent and summary.", checkLabel: "Check table plan", bookLabel: "Book the table", lookupLabel: "Find regular guest", kbLabel: "Menu & allergens", kbDesc: "The current menu, allergens, opening hours and private dining info", logSheet: "Log reservation", team: "#floor" }),
  W("restaurant-review-reply-engine", "Review reply & guest recovery engine", "restaurants", "Asks every diner for a rating, routes unhappy guests to the manager before they post, and replies to new Google reviews in the restaurant's voice.", "Bad reviews sit unanswered for weeks, and owners don't have time to reply to the good ones.", "Every review gets a thoughtful reply within a day.", reviews,
    { visit: "visit", visitCap: "Bill paid", delay: "Wait 3 hours", delayN: 3, ask: "Thank you for dining with us tonight! How was everything, from 1 to 5?", apology: "Write a sincere message from the general manager to a guest who rated dinner {{ $json.rating }}/5. Invite them back as our guest. Warm, not corporate.", replyPrompt: "Reply to this restaurant review in 2 sentences, warm and specific, signed 'The Maison Noir team'." }),
  W("restaurant-weekly-menu-content", "Weekly menu & specials content engine", "restaurants", "Every Monday, turns the specials in the content sheet into researched captions and images, then posts them to Instagram, Facebook, LinkedIn and the blog.", "The chef's specials change every week but the restaurant's Instagram hasn't been updated in a month.", "Fresh, on-brand posts every week without anyone sitting down to write them.", content,
    { planNote: "The chef adds the week's specials to a Google Sheet. Everything else is automatic.", research: "Research food trends and seasonal ingredients related to this dish. Return 3 angles a food lover would care about.", voice: "Write captions for Maison Noir: elegant, sensory, short. Instagram: 2 lines + 5 hashtags. Facebook: friendly. LinkedIn: for private dining clients. Include an image prompt for a dark, moody food photo." }),
  W("restaurant-supplier-invoice-intake", "Supplier invoice processing", "restaurants", "Reads supplier invoices from email (PDF or photo), extracts totals and line items, files them for the bookkeeper and flags missing details.", "Kitchen managers keep paper invoices in a drawer and the bookkeeper chases them at month end.", "Every invoice is logged the day it arrives, ready for the accounts.", documents,
    { source: "gmail", sourceName: "Invoice email", inNote: "Suppliers email invoices as PDFs; delivery notes are often phone photos.", extractName: "Extract invoice details", fields: ["supplier", "invoiceNumber", "invoiceDate", "total", "vat", "lineItems"], saveName: "Save to invoices table", table: "Supplier invoices", notify: "Notify the bookkeeper", team: "#accounts" }),
  W("restaurant-daily-sales-report", "Daily sales & covers report", "restaurants", "Pulls last night's sales, covers, bookings and reviews into one email with AI-written highlights and alerts.", "Owners piece together last night's numbers from the till, the booking system and Google.", "The owner knows how last night went before the morning coffee.", report,
    { sourcesNote: "Card sales from Stripe, website traffic, the reservations sheet and new reviews.", sources: [["stripe", "Last night's card sales", { res: "charge", op: "getAll", label: "Get many charges" }], ["analytics", "Website traffic", {}], ["sheets", "Reservations & covers", { op: "read", sheet: "Reservations" }], ["maps", "New Google reviews", { label: "GET: Places reviews" }]], kpiCode: kpi(["sales: d.sales", "covers: d.covers", "avgSpend: d.sales / d.covers", "noShows: d.noShows", "rating: d.rating"]), insight: "You are a restaurant analyst. Compare last night with the same night last week. Give 3 highlights and 1 action. alert=true if average spend drops more than 15% or a review is under 3 stars.", reportName: "Last night at Maison Noir" }),

  // ── BEAUTY ──
  W("salon-ai-booking-assistant", "AI booking assistant for a hair salon", "beauty", "Books appointments with the right stylist on WhatsApp, answers price and aftercare questions, and handles changes and cancellations.", "Stylists answer DMs between clients, and bookings slip through when messages pile up.", "The diary fills without stylists picking up their phones.", receptionist,
    { channel: "whatsapp", role: "Salon Assistant", agentNote: "Matches the service to the right stylist, checks their diary and books.", system: "You are the booking assistant for The Velvet Room salon. Ask which service and stylist. Colour services need a patch test 48h before; mention it. Check the chosen stylist's free slots. Return JSON with reply, intent and summary.", checkLabel: "Check stylist diary", lookupLabel: "Find client history", kbLabel: "Services & prices", kbDesc: "Services, durations, prices and aftercare guides", team: "#salon" }),
  W("salon-rebooking-and-reviews", "Rebooking reminders & review requests", "beauty", "Asks each client for a rating after their appointment, collects Google reviews, saves unhappy clients and replies to new reviews.", "Clients love the result but forget to leave a review or rebook.", "More reviews and more clients coming back on time.", reviews,
    { visit: "appointment", visitCap: "Appointment", delay: "Wait 1 day", delayN: 1, delayU: "days", ask: "Hi! How do you love your new look? Rate us 1 to 5 ✨", apology: "Write a caring message from the salon owner to a client who rated {{ $json.rating }}/5. Offer a free fix-up appointment.", replyPrompt: "Reply to this salon review in 2 friendly sentences with an emoji, mentioning the stylist if named." }),
  W("salon-instagram-content-engine", "Instagram content engine for a salon", "beauty", "Turns the week's content ideas into trend-aware captions and images and publishes them across platforms.", "The salon has beautiful work but posts once a month because nobody has time to write.", "Three polished posts a week, on brand, with no evenings lost to Canva.", content,
    { planNote: "The team drops photo ideas and hair transformations into a sheet.", research: "Find what hair trends and searches are rising this week related to this topic. Return 3 hooks.", voice: "Write captions for The Velvet Room: confident, warm, modern. Instagram: hook + 2 lines + 8 hashtags. Facebook: friendly. LinkedIn: for bridal and corporate events. Image prompt: editorial salon photo." }),
  W("spa-client-onboarding", "New client onboarding & aftercare", "beauty", "When a client buys a treatment package, sends the consultation form for signing, books the first session and follows up with aftercare and a check-in.", "Clients arrive without consultation forms done and forget their aftercare instructions.", "Every new client is fully prepared before their first treatment.", onboarding,
    { startName: "Package purchased", startNote: "A client buys a treatment package online, so their profile, consultation form and first session are set up automatically.", folder: "Client profile", docName: "consultation form", kickoff: "First treatment", welcomeSubject: "Your treatment plan & what to expect", pm: "trello" }),

  // ── FITNESS ──
  W("gym-free-trial-lead-engine", "Free trial lead engine for a gym", "fitness", "Captures trial sign-ups from Facebook ads, scores them with AI, texts hot leads within a minute and nurtures the rest until they book.", "Gyms pay for ads, then call leads two days later when they've already joined somewhere else.", "Every lead hears from the gym within 60 seconds.", leads,
    { source: "fb", captureNote: "Leads come from Facebook Lead Ads with their goal and preferred time.", extraFields: ["goal = {{ $json.goal }}", "preferredTime = {{ $json.preferred_time }}"], enrichLabel: "Check membership history", enrichHost: "api.gymdesk.com", scorePrompt: "Score this gym trial lead 1–10 for how likely they are to join this month, using their goal, timing and past membership. Return score, tier (hot/warm/cold) and a one-line reason.", hotText: "Hi {{ $json.name }}! Your free trial at Ironclad is ready 💪 Reply with a time today or tomorrow and we'll book you in.", guideSubject: "Your first week at Ironclad", guideText: "Here's a beginner's plan to get the most from your trial…", followSubject: "Still want that free session?", team: "#front-desk" }),
  W("coach-ai-telegram-assistant", "AI coaching assistant on Telegram", "fitness", "Answers clients' training and nutrition questions on Telegram from the coach's own programmes, books check-ins and escalates anything medical.", "Online coaching clients message all day and the coach can't reply fast enough.", "Clients get instant answers in the coach's style, and the coach only handles what matters.", receptionist,
    { channel: "telegram", role: "Coach Assistant", agentNote: "Answers from the coach's programmes and nutrition guides, books weekly check-ins.", system: "You are Coach Rio's assistant. Answer training and nutrition questions only from the knowledge base, in a motivating tone. Never give medical advice; hand anything about injury or illness to a human. Book weekly check-in calls. Return JSON with reply, intent and summary.", checkLabel: "Check coach's calendar", bookLabel: "Book check-in call", lookupLabel: "Find client programme", kbLabel: "Programmes & nutrition", kbDesc: "The coach's training programmes, exercise guides and nutrition rules", team: "#coaching" }),
  W("gym-membership-payment-chaser", "Failed membership payment chaser", "fitness", "Finds failed and overdue memberships every morning, sends a pay-now link with friendly then firm reminders, and thanks members when they pay.", "Failed card payments quietly cancel memberships and nobody notices until churn reports.", "Most failed payments are recovered within a week, automatically.", invoices,
    { what: "memberships", doc: "membership payment", accounting: "xero", friendly: "Hi {{ $json.name }}, your membership payment didn't go through. It takes 20 seconds to fix: {{ $json.url }}" }),
  W("gym-content-engine", "Gym social media content engine", "fitness", "Turns weekly workout themes into researched posts and images for Instagram, Facebook, LinkedIn and the blog.", "The gym's socials go quiet whenever the busy season starts.", "A steady stream of posts that brings in trial sign-ups.", content,
    { planNote: "Coaches add the week's workout themes and member wins to a sheet.", research: "Research what fitness topics and myths people are searching this week related to this theme. Return 3 hooks.", voice: "Write captions for Ironclad Gym: bold, direct, motivating. Instagram: punchy hook + 3 lines + 6 hashtags. Facebook: community tone. LinkedIn: corporate wellness angle. Image prompt: gritty gym photo." }),

  // ── REAL ESTATE ──
  W("estate-agent-lead-engine", "Property enquiry lead engine", "real-estate", "Scores every buyer and seller enquiry with AI, books valuations for hot leads straight away and nurtures everyone else.", "Portal enquiries arrive by the dozen and agents call the wrong people first.", "Agents spend their time on the leads most likely to move this quarter.", leads,
    { source: "webhook", captureNote: "Enquiries from the website and property portals land on one webhook.", extraFields: ["budget = {{ $json.budget }}", "area = {{ $json.area }}", "mortgageReady = {{ $json.mortgage_in_principle }}"], enrichLabel: "Look up property data", enrichHost: "api.propertydata.co.uk", scorePrompt: "Score this property enquiry 1–10: budget fit, mortgage in principle, timeline and whether they have a property to sell. Return score, tier and reason.", hotText: "Hi {{ $json.name }}, thanks for your enquiry with Haven Estates. Can we call you today to arrange a viewing?", guideSubject: "Your buyer's guide to the area", guideText: "Here's what's selling and for how much right now…", followSubject: "New homes that match your search", crm: "salesforce", dealLabel: "Create lead in Salesforce", team: "#agents" }),
  W("property-ai-enquiry-agent", "AI property enquiry agent", "real-estate", "Answers questions about listings on the website chat, qualifies buyers, books viewings into the agent's calendar and hands over serious buyers.", "Buyers browse at night and leave when nobody answers their questions.", "Viewings get booked while the office is closed.", receptionist,
    { channel: "web", role: "Property Agent", agentNote: "Answers from the live listings, qualifies the buyer and books viewings.", system: "You are the enquiry agent for Haven Estates. Answer questions about listed properties from the knowledge base, ask about budget, timeline and mortgage status, and book viewings in the agent's calendar. Return JSON with reply, intent and summary.", checkLabel: "Check viewing slots", bookLabel: "Book a viewing", lookupLabel: "Find buyer profile", kbLabel: "Live listings", kbDesc: "Every live listing with price, features, floor plan and local info", logSheet: "Log viewing", team: "#agents" }),
  W("viewing-feedback-and-reviews", "Viewing feedback & agent reviews", "real-estate", "Collects buyer feedback after every viewing, gets reviews from happy clients and replies to new Google reviews.", "Sellers ask what buyers thought and agents have nothing written down.", "Sellers get feedback the same day and the agency's rating keeps climbing.", reviews,
    { visit: "viewing", visitCap: "Viewing", delay: "Wait 1 hour", delayN: 1, ask: "Thanks for viewing with Haven Estates today! How did the visit go, from 1 to 5?", apology: "Write a polite message from the branch manager to a buyer who rated their viewing {{ $json.rating }}/5. Offer a call to understand what was missing.", replyPrompt: "Reply to this estate agent review in 2 professional, warm sentences." }),
  W("listings-content-engine", "Weekly new-listings content engine", "real-estate", "Turns new listings into researched social posts and blog drafts every week and publishes them everywhere.", "New listings go live on portals but never make it to the agency's own channels.", "Every listing gets its own campaign, which brings in buyers directly.", content,
    { planNote: "New listings are added to the content sheet with their best features.", research: "Research the neighbourhood of this property: schools, transport and what buyers search for. Return 3 selling angles.", voice: "Write property captions for Haven Estates: aspirational, specific, no clichés. Include price and 3 key features. Image prompt: golden-hour exterior." }),
  W("landlord-onboarding", "New landlord onboarding", "real-estate", "When a landlord signs up for management, creates their file, sends the agreement for e-signature, books the inspection and checks in after 30 days.", "Landlord paperwork takes a week of back-and-forth emails.", "New landlords are fully onboarded in a day.", onboarding,
    { trigger: "form", startName: "Landlord sign-up form", fields: ["Name", "Email", "Property address", "Rent"], startNote: "A landlord fills in the sign-up form, so their file, agreement and inspection are set up automatically.", folder: "Landlord file", docName: "management agreement", kickoff: "Property inspection", welcomeSubject: "Welcome to Haven Estates lettings", pm: "asana" }),

  // ── HOME SERVICES ──
  W("plumber-quote-lead-engine", "Quote request lead engine for a plumber", "home-services", "Scores quote requests by urgency and job value, texts emergency jobs within a minute and follows up on quotes that went quiet.", "Emergency callers ring the next plumber on Google if nobody answers in five minutes.", "Urgent jobs are answered instantly and quotes don't go cold.", leads,
    { source: "form", formTitle: "Get a quote", fields: ["Name", "Phone", "Email", "Postcode", "What's the problem?", "How urgent?"], captureNote: "Quote requests come from the website form with postcode and urgency.", extraFields: ["postcode = {{ $json.Postcode }}", "urgency = {{ $json['How urgent?'] }}"], enrichLabel: "Check postcode coverage", enrichHost: "api.postcodes.io", scorePrompt: "Score this plumbing job 1–10 by urgency, likely job value and whether the postcode is in our area. Emergencies (leaks, no hot water) are always hot.", hotText: "FlowFix here 👋 We got your request. An engineer can be with you today – reply YES and we'll call you now.", guideSubject: "Your FlowFix quote", guideText: "Thanks for your enquiry. Here's your estimate and what happens next…", followSubject: "Still need that job done?", team: "#dispatch" }),
  W("trades-ai-dispatcher", "AI receptionist & dispatcher for trades", "home-services", "Answers customers on WhatsApp, diagnoses the problem from photos and voice notes, books engineers into free slots and escalates emergencies.", "The owner is on a job all day and can't answer the phone.", "Jobs get booked while the team is on the tools.", receptionist,
    { channel: "whatsapp", role: "Dispatcher", agentNote: "Understands the problem, checks engineer diaries and books the right person.", system: "You are the dispatcher for FlowFix Plumbing. Find out the problem, address and urgency. Emergencies (flooding, gas smell) are handed to a human immediately. Offer engineer slots from the calendar. Return JSON with reply, intent and summary.", checkLabel: "Check engineer diary", bookLabel: "Book engineer", lookupLabel: "Find past jobs", kbLabel: "Services & call-out fees", kbDesc: "Services, call-out fees, coverage areas and common fixes", logSheet: "Log job", team: "#dispatch" }),
  W("trades-invoice-chaser", "Unpaid invoice chaser for trades", "home-services", "Chases unpaid job invoices with friendly then firm reminders and a pay-now link, and updates the books when customers pay.", "Small trades businesses are owed thousands in unpaid invoices nobody has time to chase.", "Invoices get paid faster with no awkward phone calls.", invoices,
    { what: "invoices", doc: "invoice", friendly: "Hi {{ $json.name }}, a quick reminder that invoice {{ $json.DocNumber }} is due. You can pay securely here: {{ $json.url }}" }),
  W("job-completion-reviews", "Job completion feedback & reviews", "home-services", "Texts customers after every job, collects Google reviews from happy ones, flags problems to the owner and replies to new reviews.", "Reviews win local jobs, but tradespeople forget to ask.", "A steady flow of 5★ reviews that pushes the business up Google Maps.", reviews,
    { visit: "job", visitCap: "Job", ask: "Thanks for choosing FlowFix today! How did our engineer do, from 1 to 5?", apology: "Write an honest message from the owner to a customer who rated the job {{ $json.rating }}/5. Offer to come back and fix it free.", replyPrompt: "Reply to this plumber review in 2 friendly sentences, mentioning the engineer if named." }),
  W("trades-daily-jobs-report", "Daily jobs & revenue report", "home-services", "Combines yesterday's payments, website enquiries, completed jobs and new leads into a morning report with AI insights.", "The owner doesn't know which jobs and ads actually make money.", "A clear picture every morning of jobs, revenue and where enquiries come from.", report,
    { sourcesNote: "Payments from Stripe, enquiries from Analytics, jobs from the job sheet and leads from HubSpot.", sources: [["stripe", "Yesterday's payments", { res: "charge", op: "getAll", label: "Get many charges" }], ["analytics", "Website enquiries", {}], ["sheets", "Completed jobs", { op: "read", sheet: "Jobs" }], ["hubspot", "New leads", { res: "contact" }]], kpiCode: kpi(["revenue: d.revenue", "jobs: d.jobs", "avgJob: d.revenue / d.jobs", "leads: d.leads", "topSource: d.topSource"]), insight: "You are an analyst for a plumbing business. Give 3 insights about jobs, revenue and lead sources, and 1 action. alert=true if no jobs were completed or leads dropped by half.", reportName: "FlowFix morning report" }),

  // ── PROFESSIONAL (LEGAL & FINANCE) ──
  W("law-firm-client-intake", "Law firm client intake & engagement", "professional", "When a new client completes the intake form, creates the matter, sends the engagement letter for e-signature, books the first meeting and checks in after 30 days.", "Engagement letters take days to go out and new clients wonder if anyone is working on their case.", "New matters are opened in minutes with the engagement letter signed.", onboarding,
    { trigger: "form", startName: "Client intake form", fields: ["Full name", "Email", "Phone", "Matter type", "Brief description"], startNote: "A new client completes the intake form, so the matter, folder and engagement letter are created automatically.", folder: "Matter file", docName: "engagement letter", kickoff: "First meeting", welcomeSubject: "Your matter has been opened", pm: "asana", team: "#new-matters" }),
  W("accountant-inbox-triage", "AI inbox triage for an accountancy firm", "professional", "Reads every email to the client inbox, sorts it into bookings, documents, billing, urgent deadlines and other, and handles each one.", "Accountants lose hours a day sorting the shared inbox, and urgent HMRC deadlines get buried.", "The inbox sorts itself and urgent deadlines are never missed.", triage,
    { inbox: "hello@ledgerly.co", tool: ["calTool", "Check free slots", { label: "Get availability" }], cats: [
      ["Meeting request", [["agent", "Booking assistant", { system: "Offer 3 meeting slots from the calendar and reply politely." }], ["gmail", "Reply with times", { reply: true }]]],
      ["Client documents", [["drive", "Save attachments to Drive"], ["airtable", "Log received docs"]]],
      ["Billing question", [["xero", "Find the invoice", { label: "Get an invoice", op: "get" }], ["gmail", "Reply with invoice", { reply: true }]]],
      ["Urgent deadline", [["slack", "Alert the partner", { channel: "#urgent", text: "Deadline: {{ $json.subject }}" }], ["clickup", "Create urgent task"]]],
      ["Other", [["chain", "Draft a reply"], ["slack", "Approve in Slack", { approval: true, channel: "#inbox" }], ["gmail", "Send approved reply", { reply: true }]]],
    ] }),
  W("legal-document-intake", "Contract & ID document intake", "professional", "Reads contracts and ID documents sent by clients, extracts parties, dates and key terms, files them and asks for anything missing.", "Paralegals spend hours reading documents just to log the basic details.", "Documents are logged with key terms the moment they arrive.", documents,
    { source: "form", sourceName: "Secure upload form", inNote: "Clients upload contracts and ID through a secure form, as PDFs or photos.", extractName: "Extract key terms", fields: ["clientName", "documentType", "parties", "effectiveDate", "expiryDate", "keyObligations"], saveName: "Save to matter records", table: "Documents", notify: "Notify the case team", team: "#case-team" }),
  W("accountant-fee-chaser", "Client fee & invoice chaser", "professional", "Chases unpaid fees with escalating reminders and pay-now links, alerts the partner at 30 days and updates the books when clients pay.", "Partners hate chasing clients for fees, so invoices drift past 60 days.", "Fees get paid on time without awkward conversations.", invoices,
    { what: "fee invoices", doc: "invoice", accounting: "xero", friendly: "Dear {{ $json.name }}, a gentle reminder that invoice {{ $json.DocNumber }} is now due. You can pay securely here: {{ $json.url }}" }),

  // ── EDUCATION ──
  W("school-enrolment-lead-engine", "Enrolment enquiry lead engine", "education", "Scores parent enquiries by start date and fit, books tours for hot leads instantly and nurtures the rest with helpful guides.", "Parents enquire at three nurseries at once and choose whoever calls back first.", "Every family hears back within minutes and tours get booked the same day.", leads,
    { source: "typeform", captureNote: "Parents enquire through a Typeform with their child's age and start date.", extraFields: ["childAge = {{ $json.child_age }}", "startDate = {{ $json.start_date }}"], enrichLabel: "Check places available", enrichHost: "api.littleoaks.co", scorePrompt: "Score this nursery enquiry 1–10: start date within 3 months, child age matches an open room, and days needed. Return score, tier and reason.", hotText: "Hi {{ $json.name }}! Thanks for your interest in Little Oaks 🌳 Would you like to come for a tour this week?", guideSubject: "Your Little Oaks parent guide", guideText: "Here's a peek at a day at Little Oaks…", followSubject: "Spaces for {{ $json.startDate }} are filling up", team: "#admissions" }),
  W("student-support-ai-agent", "AI student support agent", "education", "Answers students' questions about courses, deadlines and fees on the website chat, books tutor sessions and hands tricky cases to staff.", "Support staff answer the same 50 questions every term.", "Students get answers instantly and staff handle only what needs a person.", receptionist,
    { channel: "web", role: "Student Advisor", agentNote: "Answers from the course handbook, deadlines and fees, and books tutor sessions.", system: "You are the student advisor for LearnLoop Academy. Answer only from the handbook. Book tutor sessions from the calendar. Hand over anything about wellbeing, complaints or refunds to a human. Return JSON with reply, intent and summary.", checkLabel: "Check tutor slots", bookLabel: "Book tutor session", lookupLabel: "Find student record", kbLabel: "Course handbook", kbDesc: "Course handbook, deadlines, fees and policies", logSheet: "Log session", team: "#student-support" }),
  W("application-document-processing", "Application form & transcript processing", "education", "Reads application forms and transcripts, extracts grades and details, checks for missing documents and files complete applications.", "Admissions teams retype transcripts into spreadsheets for weeks.", "Applications are reviewed in days, not weeks.", documents,
    { source: "form", sourceName: "Application upload", inNote: "Applicants upload their form and transcripts as PDFs or photos.", extractName: "Extract applicant details", fields: ["applicantName", "email", "course", "previousSchool", "grades", "startTerm"], saveName: "Save to applications", table: "Applications", notify: "Notify admissions", team: "#admissions" }),
  W("tuition-fee-reminders", "Tuition fee reminders", "education", "Sends polite reminders for unpaid fees with a pay-now link, escalates at 30 days and thanks families when they pay.", "Office staff spend days chasing fees by phone each term.", "Fees come in on time and the office gets those days back.", invoices,
    { what: "fee invoices", doc: "fee invoice", friendly: "Dear {{ $json.name }}, a friendly reminder that this term's fees are now due. Pay securely here: {{ $json.url }}" }),

  // ── E-COMMERCE ──
  W("shopify-order-operations", "Shopify order operations autopilot", "ecommerce", "Confirms every order on WhatsApp, checks stock and reorders early, sends tracking, asks for reviews and recovers abandoned carts with AI-written emails.", "The founder copies orders into spreadsheets at midnight and runs out of best-sellers without warning.", "Orders, stock and follow-ups run themselves.", orders,
    { reorderAt: 15, reviewSubject: "How's your Dewdrop routine going?", nudge: "Write a short, friendly email reminding the customer about their cart. Mention the product by name and one benefit. No discount unless the cart is over £60.", cartSubject: "You left something glowing behind ✨" }),
  W("ecommerce-support-triage", "AI customer support triage for an online store", "ecommerce", "Classifies every support email, looks up orders, handles returns and delivery questions, and only asks a human to approve unusual replies.", "Support emails about 'where is my order' bury the questions that actually need a person.", "80% of support emails are answered in minutes.", triage,
    { inbox: "support@dewdrop.co", tool: ["shopifyTool", "Look up order", { label: "Get an order" }], cats: [
      ["Where is my order", [["agent", "Order status agent", { system: "Look up the order and reply with the tracking status." }], ["gmail", "Reply with tracking", { reply: true }]]],
      ["Return or refund", [["shopify", "Get the order", { label: "Get an order" }], ["zendesk", "Create return ticket"], ["gmail", "Send return label", { reply: true }]]],
      ["Product question", [["chain", "Answer from product info"], ["gmail", "Send the answer", { reply: true }]]],
      ["Wholesale", [["hubspot", "Create wholesale lead"], ["slack", "Tell the founder", { channel: "#sales" }]]],
      ["Other", [["chain", "Draft a reply"], ["slack", "Approve in Slack", { approval: true, channel: "#support" }], ["gmail", "Send approved reply", { reply: true }]]],
    ] }),
  W("product-launch-content-engine", "Product content engine", "ecommerce", "Turns the product calendar into researched captions and images for every platform each week.", "New products launch with one Instagram post and nothing else.", "Every product gets a full multi-platform launch.", content,
    { planNote: "Products and promos are planned in the content sheet.", research: "Research what customers say about this kind of product: problems, reviews, questions. Return 3 angles.", voice: "Write for Dewdrop: clean, science-backed, friendly. Instagram: benefit hook + 3 lines + hashtags. Facebook: customer story. LinkedIn: brand and founder angle. Image prompt: minimal product shot." }),
  W("store-daily-kpis", "Daily store KPI report", "ecommerce", "Pulls yesterday's orders, traffic, ad leads and refunds into a daily report with AI insights and alerts.", "The founder logs into five dashboards every morning to see how the store did.", "One email every morning with the numbers and what to do next.", report,
    { sourcesNote: "Orders from Shopify, traffic from Analytics, refunds from Stripe and email signups from Mailchimp.", sources: [["shopify", "Yesterday's orders", { label: "Get many orders", op: "getAll" }], ["analytics", "Store traffic", {}], ["stripe", "Refunds & disputes", { res: "charge", op: "getAll", label: "Get many charges" }], ["mailchimp", "New subscribers", {}]], kpiCode: kpi(["orders: d.orders", "revenue: d.revenue", "aov: d.revenue / d.orders", "conversion: d.orders / d.sessions", "refundRate: d.refunds / d.orders"]), insight: "You are an e-commerce analyst. Compare yesterday with the 7-day average. Give 3 insights and 1 action. alert=true if conversion drops 30% or refunds exceed 5%.", reportName: "Dewdrop daily numbers" }),
  W("ecommerce-review-engine", "Product review engine", "ecommerce", "Asks customers to rate their order, sends happy ones to review, rescues unhappy ones and replies to new Google reviews.", "Happy customers stay silent while unhappy ones post 1-star reviews.", "More reviews on the products that sell, and fewer surprises.", reviews,
    { visit: "delivery", visitCap: "Delivery", delay: "Wait 5 days", delayN: 5, delayU: "days", ask: "Hi from Dewdrop! How are you finding your order? Rate it 1 to 5 💧", apology: "Write a caring message from the founder to a customer who rated their order {{ $json.rating }}/5. Offer a replacement or refund.", replyPrompt: "Reply to this skincare brand review in 2 warm sentences." }),

  // ── AUTOMOTIVE ──
  W("garage-ai-service-booking", "AI service booking agent for a garage", "automotive", "Books MOTs and services on WhatsApp, looks up the car's history, quotes from the price list and passes repairs to a mechanic.", "Garages miss bookings while mechanics are under cars.", "The workshop diary fills itself.", receptionist,
    { channel: "whatsapp", role: "Service Advisor", agentNote: "Knows the price list, the car's service history and the workshop diary.", system: "You are the service advisor for Torque Garage. Ask for the registration and what's needed. Quote MOTs and services from the price list. Repairs need a mechanic's inspection: hand over. Book into free bays. Return JSON with reply, intent and summary.", checkLabel: "Check workshop bays", bookLabel: "Book the car in", lookupLabel: "Find car history", kbLabel: "Price list", kbDesc: "MOT, service and repair prices by car type", logSheet: "Log booking", team: "#workshop" }),
  W("car-dealer-test-drive-leads", "Test drive lead engine for a car dealer", "automotive", "Scores test drive requests, books hot leads straight away, and nurtures the rest with tailored car guides.", "Leads from car portals sit in inboxes while buyers visit other dealers.", "Hot buyers are on the forecourt the same week.", leads,
    { source: "webhook", captureNote: "Test drive requests arrive from the website and car portals.", extraFields: ["model = {{ $json.model }}", "partExchange = {{ $json.part_exchange }}", "finance = {{ $json.finance }}"], enrichLabel: "Value part-exchange", enrichHost: "api.cap-hpi.co.uk", scorePrompt: "Score this car buyer 1–10: budget fit, finance ready, part-exchange and timeline. Return score, tier and reason.", hotText: "Hi {{ $json.name }}, the {{ $json.model }} is ready for you to test drive. What day suits you this week?", guideSubject: "Your {{ $json.model }} buyer's guide", guideText: "Everything you need to know before your test drive…", followSubject: "Still thinking about the {{ $json.model }}?", team: "#sales-floor" }),
  W("garage-service-reviews", "Service feedback & reviews", "automotive", "Asks every customer for a rating after collection, sends happy ones to Google and flags problems to the workshop manager.", "The garage does great work but has only 20 reviews.", "Reviews climb every week and problems are fixed before they go public.", reviews,
    { visit: "service", visitCap: "Car collected", ask: "Thanks for choosing Torque Garage today! How did we do, from 1 to 5?", apology: "Write a direct, honest message from the workshop manager to a customer who rated {{ $json.rating }}/5. Offer a free check.", replyPrompt: "Reply to this garage review in 2 friendly sentences." }),

  // ── HOSPITALITY ──
  W("hotel-ai-concierge", "AI guest concierge for a boutique hotel", "hospitality", "Answers guests on WhatsApp before and during their stay, books spa and dinner, shares local tips and hands requests to the front desk.", "Front desk staff answer the same questions about parking and breakfast all day.", "Guests get instant answers and the team focuses on service.", receptionist,
    { channel: "whatsapp", role: "Concierge", agentNote: "Knows the hotel, the area and the spa diary, and books on the guest's behalf.", system: "You are the concierge at Casa Alma, Lisbon. Answer questions about the hotel and Lisbon from the knowledge base. Book spa treatments and dinner. Hand room problems to the front desk. Reply warmly, in the guest's language. Return JSON with reply, intent and summary.", checkLabel: "Check spa diary", bookLabel: "Book spa or dinner", lookupLabel: "Find guest booking", kbLabel: "Hotel & Lisbon guide", kbDesc: "Hotel facilities, policies and a local Lisbon guide", logSheet: "Log request", team: "#front-desk" }),
  W("hotel-pre-arrival-onboarding", "Pre-arrival guest journey", "hospitality", "When a booking is paid, creates the guest profile, sends online check-in for e-signature, offers upgrades and follows up after the stay.", "Guests queue at check-in to fill in forms they could have done online.", "Guests arrive checked-in and spend more on upgrades.", onboarding,
    { startName: "Booking paid", startNote: "A guest pays for their stay, so their profile, online check-in and arrival details are set up automatically.", folder: "Guest file", docName: "online check-in form", kickoff: "Arrival", welcomeSubject: "Your stay at Casa Alma – everything you need", pm: "trello", team: "#front-desk" }),
  W("hotel-review-engine", "Guest review engine", "hospitality", "Asks guests for a rating after check-out, sends happy guests to Google and TripAdvisor, and replies to every new review.", "Hotels live and die by reviews, but nobody has time to reply.", "Every review gets a personal reply and the rating keeps rising.", reviews,
    { visit: "stay", visitCap: "Check-out", delay: "Wait 1 day", delayN: 1, delayU: "days", ask: "Obrigado for staying at Casa Alma! How was your stay, from 1 to 5?", apology: "Write a gracious message from the hotel manager to a guest who rated their stay {{ $json.rating }}/5. Invite them back.", replyPrompt: "Reply to this hotel review in 2 gracious sentences, mentioning something specific." }),
  W("hotel-daily-occupancy-report", "Daily occupancy & revenue report", "hospitality", "Combines bookings, revenue, website traffic and reviews into a daily report with AI-written insights.", "Revenue managers build the daily report by hand from four systems.", "The daily report writes itself before the morning meeting.", report,
    { sourcesNote: "Payments from Stripe, traffic from Analytics, bookings from the reservations sheet and reviews from Google.", sources: [["stripe", "Yesterday's revenue", { res: "charge", op: "getAll", label: "Get many charges" }], ["analytics", "Website traffic", {}], ["sheets", "Room bookings", { op: "read", sheet: "Reservations" }], ["maps", "New guest reviews", { label: "GET: Places reviews" }]], kpiCode: kpi(["occupancy: d.roomsSold / d.rooms", "adr: d.revenue / d.roomsSold", "revpar: d.revenue / d.rooms", "directShare: d.direct / d.roomsSold", "rating: d.rating"]), insight: "You are a hotel revenue analyst. Give 3 insights on occupancy, ADR and channel mix, and 1 pricing action. alert=true if occupancy for the next 7 days is under 50%.", reportName: "Casa Alma daily report" }),

  // ── TECH / SAAS ──
  W("saas-trial-to-paid-lead-engine", "Trial-to-paid lead engine for SaaS", "tech", "Enriches every trial sign-up, scores it with AI, routes enterprise leads to sales and nurtures self-serve users until they convert.", "Sales chases tiny trials while big companies slip through unnoticed.", "Sales talks to the right accounts, and self-serve users convert on their own.", leads,
    { source: "webhook", captureNote: "Trial sign-ups arrive from the app with company domain and team size.", extraFields: ["company = {{ $json.company }}", "teamSize = {{ $json.team_size }}", "domain = {{ $json.email.split('@')[1] }}"], enrichLabel: "Enrich with Clearbit", enrichHost: "company.clearbit.com", scorePrompt: "Score this SaaS trial 1–10 for sales potential: company size, industry, role and product usage in the first day. Return score, tier and reason.", hotText: "Hi {{ $json.name }}, I'm the founder of Invoicely. Want a 15-min setup call for your team this week?", guideSubject: "3 things to try in your first week", guideText: "Here's how teams like yours get set up in 10 minutes…", followSubject: "Your trial ends soon", team: "#sales" }),
  W("saas-support-triage", "AI support triage for a SaaS product", "tech", "Classifies every support email, answers how-to questions from the docs, opens bug tickets, flags churn risks and drafts the rest for approval.", "Support engineers spend mornings sorting emails instead of fixing bugs.", "Simple questions are answered instantly and bugs reach engineering with full context.", triage,
    { inbox: "support@invoicely.app", tool: ["vectorTool", "Search the docs", { label: "Docs knowledge base", name: "docs", desc: "Product documentation" }], cats: [
      ["How-to question", [["agent", "Docs assistant", { system: "Answer from the docs with links." }], ["gmail", "Reply with the answer", { reply: true }]]],
      ["Bug report", [["chain", "Summarise the bug"], ["http", "Create GitHub issue", { method: "POST", host: "api.github.com" }], ["slack", "Post to #bugs", { channel: "#bugs" }]]],
      ["Billing", [["stripe", "Find subscription", { res: "customer", label: "Get a customer" }], ["gmail", "Reply about billing", { reply: true }]]],
      ["Cancel or churn risk", [["hubspot", "Flag churn risk", { res: "engagement" }], ["slack", "Alert customer success", { channel: "#cs" }]]],
      ["Other", [["chain", "Draft a reply"], ["slack", "Approve in Slack", { approval: true, channel: "#support" }], ["gmail", "Send approved reply", { reply: true }]]],
    ] }),
  W("saas-customer-onboarding", "B2B customer onboarding", "tech", "When a company upgrades, creates the account in the CRM, sends the order form for signing, books the kickoff, creates onboarding tasks and asks for an NPS score at 30 days.", "New customers wait a week for kickoff and churn before they see value.", "Customers are live in days and happy at day 30.", onboarding,
    { startName: "Subscription started", startNote: "A company upgrades to a paid plan, so their account, folder and order form are created automatically.", folder: "Customer workspace", docName: "order form", kickoff: "Kickoff call", welcomeSubject: "Welcome to Invoicely – your onboarding plan", team: "#customer-success" }),
  W("saas-mrr-kpi-report", "Daily MRR & product KPI report", "tech", "Pulls MRR, signups, product usage and support load into one daily report with AI insights and churn alerts.", "Founders check Stripe, Analytics and the database separately every day.", "One daily email with MRR, activation and churn risk, explained.", report,
    { sourcesNote: "Subscriptions from Stripe, signups from Analytics, usage from Postgres and support tickets from HubSpot.", sources: [["stripe", "Subscriptions & MRR", { res: "customer", op: "getAll", label: "Get many customers" }], ["analytics", "Signups & traffic", {}], ["postgres", "Product usage", { label: "Daily active accounts", sql: "SELECT count(*) FROM events WHERE created_at > now() - interval '1 day';" }], ["hubspot", "Support tickets", { res: "ticket" }]], kpiCode: kpi(["mrr: d.mrr", "newMrr: d.newMrr", "churnedMrr: d.churned", "activation: d.activated / d.signups", "ticketsPerAccount: d.tickets / d.active"]), insight: "You are a SaaS metrics analyst. Give 3 insights on MRR movement, activation and support load, and 1 action. alert=true if churned MRR exceeds new MRR.", reportName: "Invoicely daily metrics", channel: "#founders" }),
];

// Derived fields used by the pages.
for (const w of workflows) {
  w.nodeCount = w.nodes.length;
  w.aiCount = w.nodes.filter((n) => KINDS[n.k].agent || KINDS[n.k].subnode || n.k.startsWith("openai")).length;
  w.apps = appsOf(w);
}

export const getWorkflow = (slug) => workflows.find((w) => w.slug === slug);
export const workflowJson = (w) => toN8nJson(w);
export const patterns = [...new Set(workflows.map((w) => w.pattern))];
