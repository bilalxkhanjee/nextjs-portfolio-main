// Node catalogue: display info + the n8n node type each step maps to.
// Credentials are left empty on purpose: whoever imports the workflow connects their own accounts.
const RL = (value = "", mode = "url") => ({ __rl: true, mode, value });

export const NODES = {
  webhook: { app: "Webhook", color: "#6B7280", type: "n8n-nodes-base.webhook", v: 2, trigger: true, p: (s) => ({ httpMethod: "POST", path: s.slug, options: {} }) },
  form: { app: "n8n Form", color: "#EA4B71", type: "n8n-nodes-base.formTrigger", v: 2.2, trigger: true, p: (s, x) => ({ formTitle: x.title || s.title, formFields: { values: (x.fields || ["Name", "Email", "Phone"]).map((f) => ({ fieldLabel: f, requiredField: true })) }, options: {} }) },
  schedule: { app: "Schedule", color: "#6B7280", type: "n8n-nodes-base.scheduleTrigger", v: 1.2, trigger: true, p: (s, x) => ({ rule: { interval: [x.hour !== undefined ? { field: "days", triggerAtHour: x.hour } : { field: "hours", hoursInterval: x.every || 1 }] } }) },
  gmailTrigger: { app: "Gmail", color: "#EA4335", type: "n8n-nodes-base.gmailTrigger", v: 1.2, trigger: true, p: () => ({ pollTimes: { item: [{ mode: "everyMinute" }] }, simple: false, filters: {}, options: {} }) },
  calendly: { app: "Calendly", color: "#006BFF", type: "n8n-nodes-base.calendlyTrigger", v: 1, trigger: true, p: () => ({ events: ["invitee.created"] }) },
  typeform: { app: "Typeform", color: "#262627", type: "n8n-nodes-base.typeformTrigger", v: 1.1, trigger: true, p: () => ({ formId: "" }) },
  stripeTrigger: { app: "Stripe", color: "#635BFF", type: "n8n-nodes-base.stripeTrigger", v: 1, trigger: true, p: (s, x) => ({ events: [x.event || "checkout.session.completed"] }) },
  shopifyTrigger: { app: "Shopify", color: "#5E8E3E", type: "n8n-nodes-base.shopifyTrigger", v: 1, trigger: true, p: (s, x) => ({ topic: x.topic || "orders/create" }) },
  chatTrigger: { app: "Chat", color: "#EA4B71", type: "@n8n/n8n-nodes-langchain.chatTrigger", v: 1.1, trigger: true, p: () => ({ public: true, options: {} }) },
  calTrigger: { app: "Google Calendar", color: "#1A73E8", type: "n8n-nodes-base.googleCalendarTrigger", v: 1, trigger: true, p: () => ({ pollTimes: { item: [{ mode: "everyHour" }] }, calendarId: RL("primary", "list"), triggerOn: "eventStarted", options: {} }) },

  ai: { app: "OpenAI", color: "#10A37F", type: "@n8n/n8n-nodes-langchain.openAi", v: 1.8, p: (s, x) => ({ modelId: RL("gpt-4o-mini", "list"), messages: { values: [{ content: x.prompt || "" }] }, jsonOutput: !!x.json, options: {} }) },
  if: { app: "If", color: "#F59E0B", type: "n8n-nodes-base.if", v: 2, p: (s, x) => ({ conditions: { options: { caseSensitive: true, leftValue: "", typeValidation: "loose" }, conditions: [{ id: "c1", leftValue: x.left || "={{ $json.score }}", rightValue: x.right ?? 7, operator: { type: x.otype || "number", operation: x.op || "gte" } }], combinator: "and" }, options: {} }) },
  set: { app: "Edit Fields", color: "#3B82F6", type: "n8n-nodes-base.set", v: 3.4, p: (s, x) => ({ assignments: { assignments: (x.fields || ["status"]).map((f, i) => ({ id: `f${i}`, name: f, value: `={{ $json.${f} }}`, type: "string" })) }, options: {} }) },
  code: { app: "Code", color: "#FF6D5A", type: "n8n-nodes-base.code", v: 2, p: (s, x) => ({ jsCode: x.js || "// Transform items here\nreturn $input.all();" }) },
  wait: { app: "Wait", color: "#9CA3AF", type: "n8n-nodes-base.wait", v: 1.1, p: (s, x) => (x.resume ? { resume: "webhook", options: {} } : { amount: x.amount || 1, unit: x.unit || "days" }) },
  http: { app: "HTTP Request", color: "#6366F1", type: "n8n-nodes-base.httpRequest", v: 4.2, p: (s, x) => ({ method: x.method || "GET", url: x.url || "", options: {} }) },
  filter: { app: "Filter", color: "#F59E0B", type: "n8n-nodes-base.filter", v: 2, p: (s, x) => ({ conditions: { options: { caseSensitive: true, leftValue: "", typeValidation: "loose" }, conditions: [{ id: "f1", leftValue: x.left || "={{ $json.status }}", rightValue: x.right ?? "", operator: { type: "string", operation: x.op || "notEmpty", singleValue: true } }], combinator: "and" }, options: {} }) },

  gmail: { app: "Gmail", color: "#EA4335", type: "n8n-nodes-base.gmail", v: 2.1, p: (s, x) => ({ sendTo: x.to || "={{ $json.email }}", subject: x.subject || s.title, emailType: "text", message: x.text || "", options: {} }) },
  sheets: { app: "Google Sheets", color: "#0F9D58", type: "n8n-nodes-base.googleSheets", v: 4.5, p: (s, x) => ({ operation: x.op || "append", documentId: RL(), sheetName: RL(x.sheet || "Sheet1", "name"), columns: { mappingMode: "autoMapInputData", value: {} }, options: {} }) },
  sheetsRead: { app: "Google Sheets", color: "#0F9D58", type: "n8n-nodes-base.googleSheets", v: 4.5, p: (s, x) => ({ documentId: RL(), sheetName: RL(x.sheet || "Sheet1", "name"), options: {} }) },
  slack: { app: "Slack", color: "#4A154B", type: "n8n-nodes-base.slack", v: 2.2, p: (s, x) => ({ select: "channel", channelId: RL(x.channel || "#alerts", "name"), text: x.text || "", otherOptions: {} }) },
  whatsapp: { app: "WhatsApp", color: "#25D366", type: "n8n-nodes-base.whatsApp", v: 1, p: (s, x) => ({ operation: "send", phoneNumberId: "", recipientPhoneNumber: "={{ $json.phone }}", textBody: x.text || "" , additionalFields: {} }) },
  sms: { app: "Twilio SMS", color: "#F22F46", type: "n8n-nodes-base.twilio", v: 1, p: (s, x) => ({ from: "", to: "={{ $json.phone }}", message: x.text || "", options: {} }) },
  telegram: { app: "Telegram", color: "#26A5E4", type: "n8n-nodes-base.telegram", v: 1.2, p: (s, x) => ({ chatId: "", text: x.text || "", additionalFields: {} }) },
  hubspot: { app: "HubSpot", color: "#FF7A59", type: "n8n-nodes-base.hubspot", v: 2.1, p: (s, x) => ({ resource: x.resource || "contact", operation: x.op || "upsert", email: "={{ $json.email }}", additionalFields: {} }) },
  airtable: { app: "Airtable", color: "#18BFFF", type: "n8n-nodes-base.airtable", v: 2.1, p: (s, x) => ({ operation: x.op || "create", base: RL(), table: RL(), columns: { mappingMode: "autoMapInputData", value: {} }, options: {} }) },
  notion: { app: "Notion", color: "#111111", type: "n8n-nodes-base.notion", v: 2.2, p: (s, x) => ({ resource: "databasePage", databaseId: RL(), title: x.title || "={{ $json.title }}", options: {} }) },
  calendar: { app: "Google Calendar", color: "#1A73E8", type: "n8n-nodes-base.googleCalendar", v: 1.3, p: (s, x) => ({ calendar: RL("primary", "list"), start: x.start || "={{ $json.start }}", end: x.end || "={{ $json.end }}", additionalFields: { summary: x.title || "={{ $json.title }}" } }) },
  docs: { app: "Google Docs", color: "#4285F4", type: "n8n-nodes-base.googleDocs", v: 2, p: () => ({ operation: "create", folderId: "", title: "={{ $json.title }}" }) },
  drive: { app: "Google Drive", color: "#1FA463", type: "n8n-nodes-base.googleDrive", v: 3, p: () => ({ operation: "upload", name: "={{ $json.fileName }}", driveId: RL("My Drive", "list"), folderId: RL("root", "list"), options: {} }) },
  stripe: { app: "Stripe", color: "#635BFF", type: "n8n-nodes-base.stripe", v: 1, p: (s, x) => ({ resource: x.resource || "customer", operation: x.op || "get" }) },
  shopify: { app: "Shopify", color: "#5E8E3E", type: "n8n-nodes-base.shopify", v: 1, p: (s, x) => ({ resource: x.resource || "order", operation: x.op || "get" }) },
  respond: { app: "Respond", color: "#6B7280", type: "n8n-nodes-base.respondToWebhook", v: 1.1, p: () => ({ respondWith: "json", responseBody: "={{ $json }}", options: {} }) },
};

// Build importable n8n workflow JSON from a step list.
// steps: [kind, label, extra?] ... and optionally a final { if: [label, extra], yes: [...], no: [...] }
export function toN8n(auto) {
  const nodes = [];
  const connections = {};
  const used = new Set();
  const name = (label) => {
    let n = label, k = 2;
    while (used.has(n)) n = `${label} ${k++}`;
    used.add(n);
    return n;
  };
  const make = ([kind, label, extra = {}], x, y) => {
    const d = NODES[kind];
    const n = { parameters: d.p(auto, extra), id: `${auto.slug}-${nodes.length + 1}`, name: name(label), type: d.type, typeVersion: d.v, position: [x, y] };
    if (kind === "webhook") n.webhookId = `${auto.slug}-hook`;
    nodes.push(n);
    return n.name;
  };
  const link = (from, to, out = 0) => {
    connections[from] = connections[from] || { main: [] };
    while (connections[from].main.length <= out) connections[from].main.push([]);
    connections[from].main[out].push({ node: to, type: "main", index: 0 });
  };

  let x = 0, prev = null;
  for (const step of auto.steps) {
    if (Array.isArray(step)) {
      const n = make(step, x, 300);
      if (prev) link(prev, n);
      prev = n; x += 240;
    } else {
      const ifName = make(["if", step.if[0], step.if[1]], x, 300);
      link(prev, ifName);
      x += 240;
      let p = ifName, bx = x;
      step.yes.forEach((s, i) => { const n = make(s, bx, 180); link(p, n, i === 0 ? 0 : 0); p = n; bx += 240; });
      p = ifName; bx = x;
      step.no.forEach((s, i) => { const n = make(s, bx, 440); link(p, n, i === 0 ? 1 : 0); p = n; bx += 240; });
    }
  }
  return {
    name: `${auto.title} (by Bilal)`,
    nodes,
    connections,
    pinData: {},
    settings: { executionOrder: "v1" },
    meta: { templateCredsSetupCompleted: false },
    tags: [],
  };
}

// Flatten steps for diagrams: main path + optional branch info.
export function flow(auto) {
  const main = [], branch = { yes: [], no: [] };
  let cond = null;
  for (const s of auto.steps) {
    if (Array.isArray(s)) main.push({ kind: s[0], label: s[1] });
    else { cond = s.if[0]; branch.yes = s.yes.map((y) => ({ kind: y[0], label: y[1] })); branch.no = s.no.map((y) => ({ kind: y[0], label: y[1] })); }
  }
  return { main, cond, branch };
}

export const appsUsed = (auto) => {
  const f = flow(auto);
  const all = [...f.main, ...f.branch.yes, ...f.branch.no].map((n) => NODES[n.kind].app);
  if (f.cond) all.push("If");
  return [...new Set(all)].filter((a) => !["Edit Fields", "If", "Filter", "Wait", "Code", "Respond", "Webhook", "Schedule"].includes(a));
};
