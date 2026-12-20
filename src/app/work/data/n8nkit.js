// n8n node catalogue + graph → importable n8n workflow JSON.
// Each node kind: label for the canvas subtitle, n8n type + typeVersion, icon, and a parameter builder.
// Credentials are left out on purpose: whoever imports a workflow connects their own accounts.

const RL = (value = "", mode = "list") => ({ __rl: true, mode, value });
const str = (v) => (typeof v === "string" ? v : JSON.stringify(v));

// icon: "si:<simple-icons key>" for apps, or a core glyph name drawn by the canvas.
export const KINDS = {
  // ── triggers ──
  webhook: { t: "n8n-nodes-base.webhook", v: 2, trigger: true, icon: "core:webhook", c: "#EA4B71", sub: (p) => `POST /${p.path || "hook"}`, p: (p) => ({ httpMethod: "POST", path: p.path || "hook", responseMode: p.respond ? "responseNode" : "onReceived", options: {} }) },
  form: { t: "n8n-nodes-base.formTrigger", v: 2.2, trigger: true, icon: "core:form", c: "#EA4B71", sub: () => "On form submission", p: (p) => ({ formTitle: p.title || "Form", formDescription: p.desc || "", formFields: { values: (p.fields || ["Name", "Email"]).map((f) => ({ fieldLabel: f, requiredField: true })) }, options: {} }) },
  schedule: { t: "n8n-nodes-base.scheduleTrigger", v: 1.2, trigger: true, icon: "core:clock", c: "#31C49F", sub: (p) => p.label || "Every day", p: (p) => ({ rule: { interval: [p.cron ? { field: "cronExpression", expression: p.cron } : p.hours ? { field: "hours", hoursInterval: p.hours } : { field: p.weekly ? "weeks" : "days", triggerAtHour: p.hour ?? 8, ...(p.weekly ? { triggerAtDay: [1] } : {}) }] } }) },
  whatsappTrigger: { t: "n8n-nodes-base.whatsAppTrigger", v: 1, trigger: true, icon: "si:siWhatsapp", sub: () => "On message", p: () => ({ updates: ["messages"] }) },
  telegramTrigger: { t: "n8n-nodes-base.telegramTrigger", v: 1.1, trigger: true, icon: "si:siTelegram", sub: () => "On message", p: () => ({ updates: ["message"], additionalFields: {} }) },
  gmailTrigger: { t: "n8n-nodes-base.gmailTrigger", v: 1.2, trigger: true, icon: "si:siGmail", sub: () => "On message received", p: (p) => ({ pollTimes: { item: [{ mode: "everyMinute" }] }, simple: false, filters: { labelIds: p.label ? [p.label] : [] }, options: {} }) },
  stripeTrigger: { t: "n8n-nodes-base.stripeTrigger", v: 1, trigger: true, icon: "si:siStripe", sub: (p) => p.event || "checkout.session.completed", p: (p) => ({ events: [p.event || "checkout.session.completed"] }) },
  shopifyTrigger: { t: "n8n-nodes-base.shopifyTrigger", v: 1, trigger: true, icon: "si:siShopify", sub: (p) => p.topic || "orders/create", p: (p) => ({ topic: p.topic || "orders/create" }) },
  wooTrigger: { t: "n8n-nodes-base.wooCommerceTrigger", v: 1, trigger: true, icon: "si:siWoocommerce", sub: (p) => p.event || "order.created", p: (p) => ({ event: p.event || "order.created" }) },
  calendlyTrigger: { t: "n8n-nodes-base.calendlyTrigger", v: 1, trigger: true, icon: "si:siCalendly", sub: () => "invitee.created", p: () => ({ events: ["invitee.created", "invitee.canceled"] }) },
  typeformTrigger: { t: "n8n-nodes-base.typeformTrigger", v: 1.1, trigger: true, icon: "si:siTypeform", sub: () => "On form response", p: () => ({ formId: "", simplifyAnswers: true }) },
  fbLeadTrigger: { t: "n8n-nodes-base.facebookLeadAdsTrigger", v: 1, trigger: true, icon: "si:siFacebook", sub: () => "On new lead", p: () => ({ event: "newLead", page: RL(), form: RL(), options: {} }) },
  chatTrigger: { t: "@n8n/n8n-nodes-langchain.chatTrigger", v: 1.1, trigger: true, icon: "core:chat", c: "#EA4B71", sub: () => "Website chat widget", p: () => ({ public: true, mode: "webhook", options: { allowedOrigins: "*" } }) },
  sheetsTrigger: { t: "n8n-nodes-base.googleSheetsTrigger", v: 1, trigger: true, icon: "si:siGooglesheets", sub: () => "On row added", p: () => ({ pollTimes: { item: [{ mode: "everyMinute" }] }, documentId: RL(), sheetName: RL(), event: "rowAdded", options: {} }) },
  errorTrigger: { t: "n8n-nodes-base.errorTrigger", v: 1, trigger: true, icon: "core:alert", c: "#FF6D5A", sub: () => "On workflow error", p: () => ({}) },
  hubspotTrigger: { t: "n8n-nodes-base.hubspotTrigger", v: 1, trigger: true, icon: "si:siHubspot", sub: (p) => p.event || "deal.propertyChange", p: (p) => ({ eventsUi: { eventValues: [{ name: p.event || "deal.propertyChange", property: p.prop || "dealstage" }] }, additionalFields: {} }) },

  // ── core logic ──
  set: { t: "n8n-nodes-base.set", v: 3.4, icon: "core:pencil", c: "#3B82F6", sub: () => "Edit Fields", p: (p) => ({ assignments: { assignments: (p.fields || ["status"]).map((f, i) => ({ id: `a${i}`, name: f.split("=")[0].trim(), value: f.includes("=") ? `=${f.split("=").slice(1).join("=").trim()}` : `={{ $json.${f} }}`, type: "string" })) }, options: {} }) },
  code: { t: "n8n-nodes-base.code", v: 2, icon: "core:code", c: "#FF9922", sub: () => "Code (JavaScript)", p: (p) => ({ jsCode: p.js || "// Transform the incoming items\nreturn $input.all();" }) },
  if: { t: "n8n-nodes-base.if", v: 2.2, icon: "core:split", c: "#408000", sub: (p) => p.label || "Condition", out: ["true", "false"], p: (p) => ({ conditions: { options: { caseSensitive: true, leftValue: "", typeValidation: "loose", version: 2 }, conditions: [{ id: "c1", leftValue: p.left || "={{ $json.value }}", rightValue: p.right ?? "", operator: { type: p.type || "string", operation: p.op || "equals" } }], combinator: "and" }, options: {} }) },
  switch: { t: "n8n-nodes-base.switch", v: 3.2, icon: "core:switch", c: "#506000", sub: (p) => `Mode: Rules · ${p.rules.length} outputs`, outFrom: (p) => p.rules.map((r) => r[0]), p: (p) => ({ rules: { values: p.rules.map(([key, right], i) => ({ conditions: { options: { caseSensitive: false, leftValue: "", typeValidation: "loose", version: 2 }, conditions: [{ id: `r${i}`, leftValue: p.left || "={{ $json.intent }}", rightValue: right ?? key, operator: { type: "string", operation: "equals" } }], combinator: "and" }, renameOutput: true, outputKey: key })) }, options: { fallbackOutput: "extra" } }) },
  merge: { t: "n8n-nodes-base.merge", v: 3, icon: "core:merge", c: "#00BBCE", sub: (p) => p.mode === "combine" ? "Combine by position" : "Append", inputs: 2, p: (p) => (p.mode === "combine" ? { mode: "combine", combineBy: "combineByPosition", options: {} } : {}) },
  wait: { t: "n8n-nodes-base.wait", v: 1.1, icon: "core:pause", c: "#804050", sub: (p) => (p.resume ? "Until webhook call" : `${p.amount || 1} ${p.unit || "days"}`), p: (p) => (p.resume ? { resume: "webhook", options: {} } : { amount: p.amount || 1, unit: p.unit || "days" }) },
  http: { t: "n8n-nodes-base.httpRequest", v: 4.2, icon: "core:globe", c: "#0004F5", sub: (p) => `${p.method || "GET"}: ${p.host || "api"}`, p: (p) => ({ method: p.method || "GET", url: p.url || "https://api.example.com", ...(p.body ? { sendBody: true, specifyBody: "json", jsonBody: str(p.body) } : {}), options: {} }) },
  loop: { t: "n8n-nodes-base.splitInBatches", v: 3, icon: "core:loop", c: "#007755", sub: (p) => `Batch size ${p.size || 10}`, out: ["done", "loop"], p: (p) => ({ batchSize: p.size || 10, options: {} }) },
  filter: { t: "n8n-nodes-base.filter", v: 2.2, icon: "core:filter", c: "#229EFF", sub: (p) => p.label || "Keep matching items", p: (p) => ({ conditions: { options: { caseSensitive: true, leftValue: "", typeValidation: "loose", version: 2 }, conditions: [{ id: "f1", leftValue: p.left || "={{ $json.status }}", rightValue: p.right ?? "", operator: { type: p.type || "string", operation: p.op || "notEmpty", singleValue: !p.right } }], combinator: "and" }, options: {} }) },
  aggregate: { t: "n8n-nodes-base.aggregate", v: 1, icon: "core:stack", c: "#FF6D5A", sub: () => "Aggregate all items", p: () => ({ aggregate: "aggregateAllItemData", options: {} }) },
  splitOut: { t: "n8n-nodes-base.splitOut", v: 1, icon: "core:fork", c: "#FF6D5A", sub: (p) => `Split out: ${p.field || "items"}`, p: (p) => ({ fieldToSplitOut: p.field || "items", options: {} }) },
  dedupe: { t: "n8n-nodes-base.removeDuplicates", v: 2, icon: "core:dedupe", c: "#7D838F", sub: () => "Remove duplicates", p: (p) => ({ compare: "selectedFields", fieldsToCompare: p.field || "email", options: {} }) },
  dateTime: { t: "n8n-nodes-base.dateTime", v: 2, icon: "core:calendar", c: "#408000", sub: () => "Date & Time", p: () => ({ operation: "formatDate", date: "={{ $json.date }}", format: "custom", customFormat: "dd MMM yyyy, HH:mm", options: {} }) },
  respond: { t: "n8n-nodes-base.respondToWebhook", v: 1.1, icon: "core:reply", c: "#7D838F", sub: () => "Respond to Webhook", p: () => ({ respondWith: "json", responseBody: "={{ $json }}", options: {} }) },
  subflow: { t: "n8n-nodes-base.executeWorkflow", v: 1.1, icon: "core:subflow", c: "#FF6D5A", sub: () => "Execute sub-workflow", p: () => ({ workflowId: RL("", "list"), options: {} }) },
  html: { t: "n8n-nodes-base.html", v: 1.2, icon: "core:html", c: "#FF9922", sub: () => "Generate HTML", p: (p) => ({ html: p.html || "<h2>{{ $json.title }}</h2>" }) },
  extract: { t: "n8n-nodes-base.extractFromFile", v: 1, icon: "core:file", c: "#7D838F", sub: (p) => `Extract from ${p.fmt || "PDF"}`, p: (p) => ({ operation: (p.fmt || "pdf").toLowerCase(), options: {} }) },
  noop: { t: "n8n-nodes-base.noOp", v: 1, icon: "core:arrow", c: "#7D838F", sub: () => "No operation", p: () => ({}) },

  // ── AI (LangChain) ──
  agent: { t: "@n8n/n8n-nodes-langchain.agent", v: 1.7, icon: "core:robot", c: "#7C3AED", agent: true, sub: () => "Tools Agent", p: (p) => ({ promptType: "define", text: p.text || "={{ $json.message }}", options: { systemMessage: p.system || "You are a helpful assistant." } }) },
  chain: { t: "@n8n/n8n-nodes-langchain.chainLlm", v: 1.5, icon: "core:chain", c: "#7C3AED", agent: true, sub: () => "Basic LLM Chain", p: (p) => ({ promptType: "define", text: p.text || "={{ $json.text }}", hasOutputParser: !!p.parser, messages: { messageValues: [{ message: p.system || "" }] } }) },
  extractor: { t: "@n8n/n8n-nodes-langchain.informationExtractor", v: 1, icon: "core:scan", c: "#7C3AED", agent: true, sub: () => "Information Extractor", p: (p) => ({ text: p.text || "={{ $json.text }}", attributes: { attributes: (p.attrs || ["name", "email"]).map((a) => ({ name: a, description: `The ${a}`, required: true })) }, options: {} }) },
  classifier: { t: "@n8n/n8n-nodes-langchain.textClassifier", v: 1, icon: "core:tag", c: "#7C3AED", agent: true, sub: (p) => `${p.cats.length} categories`, outFrom: (p) => p.cats, p: (p) => ({ inputText: p.text || "={{ $json.text }}", categories: { categories: p.cats.map((c) => ({ category: c, description: `Message is about ${c.toLowerCase()}` })) }, options: {} }) },
  sentiment: { t: "@n8n/n8n-nodes-langchain.sentimentAnalysis", v: 1, icon: "core:smile", c: "#7C3AED", agent: true, sub: () => "Sentiment Analysis", outFrom: () => ["Positive", "Neutral", "Negative"], p: (p) => ({ inputText: p.text || "={{ $json.text }}", options: { categories: "Positive, Neutral, Negative" } }) },
  openaiTranscribe: { t: "@n8n/n8n-nodes-langchain.openAi", v: 1.8, icon: "si:siOpenai", sub: () => "Transcribe a recording", p: () => ({ resource: "audio", operation: "transcribe", options: {} }) },
  openaiImage: { t: "@n8n/n8n-nodes-langchain.openAi", v: 1.8, icon: "si:siOpenai", sub: () => "Generate an image", p: (p) => ({ resource: "image", prompt: p.prompt || "={{ $json.imagePrompt }}", options: { size: "1024x1024" } }) },
  openaiVision: { t: "@n8n/n8n-nodes-langchain.openAi", v: 1.8, icon: "si:siOpenai", sub: () => "Analyze image", p: (p) => ({ resource: "image", operation: "analyze", modelId: RL("gpt-4o"), text: p.text || "Describe what is in this image", inputType: "base64", options: {} }) },
  // sub-nodes (attach under an agent)
  gpt: { t: "@n8n/n8n-nodes-langchain.lmChatOpenAi", v: 1.2, icon: "si:siOpenai", subnode: "ai_languageModel", sub: () => "gpt-4o-mini", p: (p) => ({ model: RL(p.model || "gpt-4o-mini"), options: { temperature: p.temp ?? 0.3 } }) },
  claude: { t: "@n8n/n8n-nodes-langchain.lmChatAnthropic", v: 1.3, icon: "si:siAnthropic", subnode: "ai_languageModel", sub: () => "Claude Sonnet", p: () => ({ model: RL("claude-sonnet-4-5"), options: { temperature: 0.3 } }) },
  gemini: { t: "@n8n/n8n-nodes-langchain.lmChatGoogleGemini", v: 1, icon: "si:siGooglegemini", subnode: "ai_languageModel", sub: () => "Gemini 2.5 Flash", p: () => ({ modelName: "models/gemini-2.5-flash", options: {} }) },
  memory: { t: "@n8n/n8n-nodes-langchain.memoryBufferWindow", v: 1.3, icon: "core:memory", c: "#7C3AED", subnode: "ai_memory", sub: () => "Simple Memory", p: () => ({ sessionIdType: "customKey", sessionKey: "={{ $json.sessionId }}", contextWindowLength: 10 }) },
  pgMemory: { t: "@n8n/n8n-nodes-langchain.memoryPostgresChat", v: 1.3, icon: "si:siPostgresql", subnode: "ai_memory", sub: () => "Postgres Chat Memory", p: () => ({ sessionIdType: "customKey", sessionKey: "={{ $json.sessionId }}", tableName: "chat_histories", contextWindowLength: 15 }) },
  parser: { t: "@n8n/n8n-nodes-langchain.outputParserStructured", v: 1.2, icon: "core:braces", c: "#7C3AED", subnode: "ai_outputParser", sub: () => "Structured Output Parser", p: (p) => ({ jsonSchemaExample: str(p.schema || { score: 8, reason: "" }) }) },
  vectorTool: { t: "@n8n/n8n-nodes-langchain.toolVectorStore", v: 1, icon: "core:books", c: "#7C3AED", subnode: "ai_tool", sub: (p) => p.label || "Answer from knowledge base", p: (p) => ({ name: p.name || "knowledge_base", description: p.desc || "Answers questions from the company's FAQ and policies" }) },
  pinecone: { t: "@n8n/n8n-nodes-langchain.vectorStorePinecone", v: 1, icon: "core:vector", c: "#000000", subnode: "ai_vectorStore", sub: () => "Pinecone Vector Store", p: () => ({ pineconeIndex: RL(), options: {} }) },
  supaVector: { t: "@n8n/n8n-nodes-langchain.vectorStoreSupabase", v: 1, icon: "si:siSupabase", subnode: "ai_vectorStore", sub: () => "Supabase Vector Store", p: () => ({ tableName: RL("documents"), options: { queryName: "match_documents" } }) },
  embeddings: { t: "@n8n/n8n-nodes-langchain.embeddingsOpenAi", v: 1.2, icon: "si:siOpenai", subnode: "ai_embedding", sub: () => "Embeddings OpenAI", p: () => ({ model: "text-embedding-3-small", options: {} }) },
  calTool: { t: "n8n-nodes-base.googleCalendarTool", v: 1.3, icon: "si:siGooglecalendar", subnode: "ai_tool", sub: (p) => p.label || "Check availability", p: (p) => (p.create ? { calendar: RL("primary"), start: "={{ $fromAI('start') }}", end: "={{ $fromAI('end') }}", additionalFields: { summary: "={{ $fromAI('title') }}" } } : { resource: "calendar", calendar: RL("primary"), timeMin: "={{ $fromAI('from') }}", timeMax: "={{ $fromAI('to') }}", options: {} }) },
  sheetsTool: { t: "n8n-nodes-base.googleSheetsTool", v: 4.5, icon: "si:siGooglesheets", subnode: "ai_tool", sub: (p) => p.label || "Look up a row", p: () => ({ documentId: RL(), sheetName: RL(), filtersUI: { values: [{ lookupColumn: "phone", lookupValue: "={{ $fromAI('phone') }}" }] }, options: {} }) },
  gmailTool: { t: "n8n-nodes-base.gmailTool", v: 2.1, icon: "si:siGmail", subnode: "ai_tool", sub: () => "Send email", p: () => ({ sendTo: "={{ $fromAI('to') }}", subject: "={{ $fromAI('subject') }}", message: "={{ $fromAI('body') }}", options: {} }) },
  httpTool: { t: "@n8n/n8n-nodes-langchain.toolHttpRequest", v: 1.1, icon: "core:globe", c: "#0004F5", subnode: "ai_tool", sub: (p) => p.label || "Call API", p: (p) => ({ toolDescription: p.desc || "Calls the business API", url: p.url || "https://api.example.com", optimizeResponse: true }) },
  serpTool: { t: "@n8n/n8n-nodes-langchain.toolSerpApi", v: 1, icon: "core:search", c: "#0FA958", subnode: "ai_tool", sub: () => "Web search", p: () => ({ options: {} }) },
  wfTool: { t: "@n8n/n8n-nodes-langchain.toolWorkflow", v: 2, icon: "core:subflow", c: "#FF6D5A", subnode: "ai_tool", sub: (p) => p.label || "Run sub-workflow", p: (p) => ({ name: p.name || "run_task", description: p.desc || "Runs a sub-workflow", workflowId: RL(), workflowInputs: { mappingMode: "defineBelow", value: {} } }) },
  calcTool: { t: "@n8n/n8n-nodes-langchain.toolCalculator", v: 1, icon: "core:calc", c: "#7C3AED", subnode: "ai_tool", sub: () => "Calculator", p: () => ({}) },
  thinkTool: { t: "@n8n/n8n-nodes-langchain.toolThink", v: 1, icon: "core:bulb", c: "#7C3AED", subnode: "ai_tool", sub: () => "Think", p: () => ({}) },
  hubspotTool: { t: "n8n-nodes-base.hubspotTool", v: 2.1, icon: "si:siHubspot", subnode: "ai_tool", sub: (p) => p.label || "Find contact", p: () => ({ operation: "search", authentication: "appToken", filterGroupsUi: {}, additionalFields: {} }) },
  shopifyTool: { t: "n8n-nodes-base.shopifyTool", v: 1, icon: "si:siShopify", subnode: "ai_tool", sub: (p) => p.label || "Look up order", p: () => ({ operation: "get", orderId: "={{ $fromAI('order_id') }}", options: {} }) },

  // ── apps ──
  gmail: { t: "n8n-nodes-base.gmail", v: 2.1, icon: "si:siGmail", sub: (p) => (p.reply ? "Reply to a message" : "Send a message"), p: (p) => ({ sendTo: p.to || "={{ $json.email }}", subject: p.subject || "", emailType: p.html ? "html" : "text", message: p.text || "", options: { appendAttribution: false } }) },
  sheets: { t: "n8n-nodes-base.googleSheets", v: 4.5, icon: "si:siGooglesheets", sub: (p) => ({ append: "Append row in sheet", update: "Update row in sheet", read: "Get row(s) in sheet", upsert: "Append or update row" }[p.op || "append"]), p: (p) => ({ operation: p.op === "read" ? undefined : p.op === "upsert" ? "appendOrUpdate" : p.op || "append", documentId: RL(), sheetName: RL(p.sheet || "Sheet1", "name"), columns: { mappingMode: "autoMapInputData", value: {} }, options: {} }) },
  slack: { t: "n8n-nodes-base.slack", v: 2.3, icon: "si:siSlack", sub: (p) => (p.approval ? "Send and wait for approval" : "Send a message"), p: (p) => ({ ...(p.approval ? { operation: "sendAndWait", approvalOptions: { values: { approvalType: "double" } } } : {}), select: "channel", channelId: RL(p.channel || "#alerts", "name"), text: p.text || "", otherOptions: {} }) },
  whatsapp: { t: "n8n-nodes-base.whatsApp", v: 1, icon: "si:siWhatsapp", sub: (p) => (p.template ? "Send template" : "Send message"), p: (p) => ({ operation: p.template ? "sendTemplate" : "send", phoneNumberId: "", recipientPhoneNumber: "={{ $json.phone }}", ...(p.template ? { template: p.template } : { textBody: p.text || "" }), additionalFields: {} }) },
  sms: { t: "n8n-nodes-base.twilio", v: 1, icon: "si:siTwilio", sub: () => "Send an SMS", p: (p) => ({ from: "", to: "={{ $json.phone }}", message: p.text || "", options: {} }) },
  telegram: { t: "n8n-nodes-base.telegram", v: 1.2, icon: "si:siTelegram", sub: () => "Send a text message", p: (p) => ({ chatId: p.chat || "={{ $json.chatId }}", text: p.text || "", additionalFields: {} }) },
  discord: { t: "n8n-nodes-base.discord", v: 2, icon: "si:siDiscord", sub: () => "Send a message", p: (p) => ({ resource: "message", guildId: RL(), channelId: RL(), content: p.text || "", options: {} }) },
  hubspot: { t: "n8n-nodes-base.hubspot", v: 2.1, icon: "si:siHubspot", sub: (p) => ({ contact: "Create or update a contact", deal: "Create a deal", ticket: "Create a ticket", engagement: "Create an engagement" }[p.res || "contact"]), p: (p) => ({ resource: p.res || "contact", operation: p.res && p.res !== "contact" ? "create" : "upsert", email: "={{ $json.email }}", additionalFields: {} }) },
  salesforce: { t: "n8n-nodes-base.salesforce", v: 1, icon: "si:siSalesforce", sub: () => "Create a lead", p: () => ({ resource: "lead", company: "={{ $json.company }}", lastname: "={{ $json.lastName }}", additionalFields: {} }) },
  airtable: { t: "n8n-nodes-base.airtable", v: 2.1, icon: "si:siAirtable", sub: (p) => (p.op === "search" ? "Search records" : "Create or update a record"), p: (p) => ({ operation: p.op || "upsert", base: RL(), table: RL(p.table || ""), columns: { mappingMode: "autoMapInputData", value: {} }, options: {} }) },
  notion: { t: "n8n-nodes-base.notion", v: 2.2, icon: "si:siNotion", sub: () => "Create a database page", p: (p) => ({ resource: "databasePage", databaseId: RL(), title: p.title || "={{ $json.title }}", options: {} }) },
  calendar: { t: "n8n-nodes-base.googleCalendar", v: 1.3, icon: "si:siGooglecalendar", sub: (p) => (p.get ? "Get many events" : "Create an event"), p: (p) => (p.get ? { operation: "getAll", calendar: RL("primary"), timeMin: "={{ $now }}", timeMax: "={{ $now.plus(1, 'day') }}", options: {} } : { calendar: RL("primary"), start: "={{ $json.start }}", end: "={{ $json.end }}", additionalFields: { summary: p.title || "={{ $json.title }}" } }) },
  docs: { t: "n8n-nodes-base.googleDocs", v: 2, icon: "si:siGoogledocs", sub: () => "Create a document", p: () => ({ folderId: "default", title: "={{ $json.title }}" }) },
  drive: { t: "n8n-nodes-base.googleDrive", v: 3, icon: "si:siGoogledrive", sub: (p) => (p.folder ? "Create a folder" : p.copy ? "Copy a file" : "Upload a file"), p: (p) => (p.folder ? { resource: "folder", name: "={{ $json.folderName }}", driveId: RL("My Drive"), folderId: RL("root"), options: {} } : { operation: p.copy ? "copy" : "upload", name: "={{ $json.fileName }}", driveId: RL("My Drive"), folderId: RL("root"), options: {} }) },
  stripe: { t: "n8n-nodes-base.stripe", v: 1, icon: "si:siStripe", sub: (p) => p.label || "Get a customer", p: (p) => ({ resource: p.res || "customer", operation: p.op || "get" }) },
  shopify: { t: "n8n-nodes-base.shopify", v: 1, icon: "si:siShopify", sub: (p) => p.label || "Get an order", p: (p) => ({ resource: p.res || "order", operation: p.op || "get" }) },
  woo: { t: "n8n-nodes-base.wooCommerce", v: 1, icon: "si:siWoocommerce", sub: (p) => p.label || "Update a product", p: (p) => ({ resource: p.res || "product", operation: p.op || "update" }) },
  mailchimp: { t: "n8n-nodes-base.mailchimp", v: 1, icon: "si:siMailchimp", sub: () => "Add member to list", p: () => ({ list: "", email: "={{ $json.email }}", status: "subscribed", options: {}, mergeFieldsUi: {} }) },
  quickbooks: { t: "n8n-nodes-base.quickbooks", v: 1, icon: "si:siQuickbooks", sub: (p) => p.label || "Get many invoices", p: (p) => ({ resource: p.res || "invoice", operation: p.op || "getAll", returnAll: true, filters: {} }) },
  xero: { t: "n8n-nodes-base.xero", v: 1, icon: "si:siXero", sub: (p) => p.label || "Get many invoices", p: (p) => ({ resource: "invoice", operation: p.op || "getAll", organizationId: "", options: {} }) },
  trello: { t: "n8n-nodes-base.trello", v: 1, icon: "si:siTrello", sub: () => "Create a card", p: () => ({ listId: "", name: "={{ $json.title }}", description: "={{ $json.details }}", additionalFields: {} }) },
  clickup: { t: "n8n-nodes-base.clickUp", v: 1, icon: "si:siClickup", sub: () => "Create a task", p: () => ({ team: "", space: "", list: "", name: "={{ $json.title }}", additionalFields: {} }) },
  asana: { t: "n8n-nodes-base.asana", v: 1, icon: "si:siAsana", sub: () => "Create a task", p: () => ({ workspace: "", name: "={{ $json.title }}", otherProperties: {} }) },
  analytics: { t: "n8n-nodes-base.googleAnalytics", v: 2, icon: "si:siGoogleanalytics", sub: () => "Get report", p: () => ({ resource: "report", propertyId: RL(), dateRange: "last7days", metricsGA4: { metricValues: [{ listName: "sessions" }, { listName: "conversions" }] }, dimensionsGA4: { dimensionValues: [{ listName: "sessionSource" }] }, additionalFields: {} }) },
  linkedin: { t: "n8n-nodes-base.linkedIn", v: 1, icon: "si:siLinkedin", sub: () => "Create a post", p: () => ({ person: "", text: "={{ $json.caption }}", shareMediaCategory: "IMAGE", additionalFields: {} }) },
  facebook: { t: "n8n-nodes-base.facebookGraphApi", v: 1, icon: "si:siFacebook", sub: (p) => p.label || "POST /page/feed", p: (p) => ({ httpRequestMethod: "POST", graphApiVersion: "v21.0", node: p.node || "me", edge: p.edge || "feed", options: { queryParameters: { parameter: [{ name: "message", value: "={{ $json.caption }}" }] } } }) },
  instagram: { t: "n8n-nodes-base.facebookGraphApi", v: 1, icon: "si:siInstagram", sub: () => "Publish to Instagram", p: () => ({ httpRequestMethod: "POST", graphApiVersion: "v21.0", node: "={{ $json.igUserId }}", edge: "media", options: { queryParameters: { parameter: [{ name: "image_url", value: "={{ $json.imageUrl }}" }, { name: "caption", value: "={{ $json.caption }}" }] } } }) },
  youtube: { t: "n8n-nodes-base.youTube", v: 1, icon: "si:siYoutube", sub: () => "Upload a video", p: () => ({ resource: "video", operation: "upload", title: "={{ $json.title }}", regionCode: "GB", categoryId: "22", options: {} }) },
  postgres: { t: "n8n-nodes-base.postgres", v: 2.5, icon: "si:siPostgresql", sub: (p) => p.label || "Execute a SQL query", p: (p) => ({ operation: "executeQuery", query: p.sql || "SELECT * FROM table;", options: {} }) },
  supabase: { t: "n8n-nodes-base.supabase", v: 1, icon: "si:siSupabase", sub: (p) => p.label || "Create a row", p: (p) => ({ tableId: p.table || "", fieldsUi: { fieldValues: [] } }) },
  zoom: { t: "n8n-nodes-base.zoom", v: 1, icon: "si:siZoom", sub: () => "Create a meeting", p: () => ({ topic: "={{ $json.title }}", additionalFields: { duration: 30 } }) },
  zendesk: { t: "n8n-nodes-base.zendesk", v: 1, icon: "si:siZendesk", sub: () => "Create a ticket", p: () => ({ description: "={{ $json.summary }}", additionalFields: {} }) },
  wordpress: { t: "n8n-nodes-base.wordpress", v: 1, icon: "si:siWordpress", sub: () => "Create a post", p: () => ({ title: "={{ $json.title }}", additionalFields: { content: "={{ $json.html }}", status: "draft" } }) },
  sendgrid: { t: "n8n-nodes-base.sendGrid", v: 1, icon: "si:siSendgrid", sub: () => "Send an email", p: () => ({ resource: "mail", fromEmail: "", toEmail: "={{ $json.email }}", subject: "={{ $json.subject }}", contentValue: "={{ $json.html }}", additionalFields: {} }) },
  paypal: { t: "n8n-nodes-base.payPal", v: 1, icon: "si:siPaypal", sub: () => "Create a payout", p: () => ({ resource: "payout", senderBatchId: "={{ $json.batchId }}", itemsUi: {} }) },
  maps: { t: "n8n-nodes-base.httpRequest", v: 4.2, icon: "si:siGooglemaps", sub: (p) => p.label || "GET: Places API", p: (p) => ({ method: "GET", url: p.url || "https://maps.googleapis.com/maps/api/place/details/json", options: {} }) },
};

// ── Graph helpers ──
// A workflow graph: { nodes: [{ id, k, n, x, y, p }], links: [[from, to, outIndex?, inIndex?]], subs: [[subNode, parent]], notes: [{ x, y, w, h, text, color }] }
// x/y are grid units; the canvas and the JSON both scale them (210 × 150 px).
export const GX = 210;
export const GY = 150;

export function outputsOf(node) {
  const d = KINDS[node.k];
  if (d.outFrom) return [...d.outFrom(node.p || {}), ...(node.k === "switch" ? ["Fallback"] : [])];
  if (d.out) return d.out;
  return d.trigger || !d.subnode ? [""] : [];
}

export function toN8nJson(w) {
  const nodes = w.nodes.map((nd, i) => {
    const d = KINDS[nd.k];
    const n = { parameters: d.p(nd.p || {}), id: `${w.slug}-${String(i + 1).padStart(2, "0")}`, name: nd.n, type: d.t, typeVersion: d.v, position: [Math.round(nd.x * GX), Math.round(nd.y * GY)] };
    if (nd.k === "webhook" || nd.k === "wait" && nd.p?.resume || nd.k === "form" || nd.k === "chatTrigger") n.webhookId = `${w.slug}-${i + 1}`;
    if (nd.k === "slack" && nd.p?.approval) n.webhookId = `${w.slug}-${i + 1}`;
    if (nd.retry) { n.retryOnFail = true; n.maxTries = 3; n.waitBetweenTries = 2000; }
    if (nd.onError) n.onError = "continueErrorOutput";
    return n;
  });
  (w.notes || []).forEach((s, i) => nodes.push({
    parameters: { content: s.text, height: Math.round(s.h * GY), width: Math.round(s.w * GX), color: s.color || 7 },
    id: `${w.slug}-note-${i + 1}`, name: `Sticky Note${i ? ` ${i + 1}` : ""}`, type: "n8n-nodes-base.stickyNote", typeVersion: 1, position: [Math.round(s.x * GX), Math.round(s.y * GY)],
  }));
  const connections = {};
  for (const [from, to, out = 0, inp = 0] of w.links) {
    const c = (connections[from] ||= { main: [] });
    while (c.main.length <= out) c.main.push([]);
    c.main[out].push({ node: to, type: "main", index: inp });
  }
  for (const [sub, parent] of w.subs || []) {
    const nd = w.nodes.find((n) => n.n === sub);
    const type = KINDS[nd.k].subnode;
    const c = (connections[sub] ||= {});
    (c[type] ||= [[]])[0].push({ node: parent, type, index: 0 });
  }
  return {
    name: w.title,
    nodes,
    connections,
    pinData: {},
    active: false,
    settings: { executionOrder: "v1", saveManualExecutions: true, callerPolicy: "workflowsFromSameOwner" },
    meta: { templateCredsSetupCompleted: false },
  };
}

// Apps and AI pieces used (for the "connect these accounts" list).
export function appsOf(w) {
  const seen = new Map();
  for (const nd of w.nodes) {
    const d = KINDS[nd.k];
    if (!d.icon.startsWith("si:")) continue;
    const key = d.icon;
    if (!seen.has(key)) seen.set(key, appName(d.icon));
  }
  return [...seen.entries()].map(([icon, name]) => ({ icon, name }));
}

const NAMES = { siWhatsapp: "WhatsApp Business", siTelegram: "Telegram", siGmail: "Gmail", siStripe: "Stripe", siShopify: "Shopify", siWoocommerce: "WooCommerce", siCalendly: "Calendly", siTypeform: "Typeform", siFacebook: "Facebook", siGooglesheets: "Google Sheets", siHubspot: "HubSpot", siOpenai: "OpenAI", siAnthropic: "Anthropic", siGooglegemini: "Google Gemini", siPostgresql: "Postgres", siSupabase: "Supabase", siGooglecalendar: "Google Calendar", siSlack: "Slack", siTwilio: "Twilio", siDiscord: "Discord", siSalesforce: "Salesforce", siAirtable: "Airtable", siNotion: "Notion", siGoogledocs: "Google Docs", siGoogledrive: "Google Drive", siMailchimp: "Mailchimp", siQuickbooks: "QuickBooks", siXero: "Xero", siTrello: "Trello", siClickup: "ClickUp", siAsana: "Asana", siGoogleanalytics: "Google Analytics", siLinkedin: "LinkedIn", siInstagram: "Instagram", siYoutube: "YouTube", siZoom: "Zoom", siZendesk: "Zendesk", siWordpress: "WordPress", siSendgrid: "SendGrid", siPaypal: "PayPal", siGooglemaps: "Google Maps" };
export const appName = (icon) => NAMES[icon.slice(3)] || icon.slice(3);
