// 50 concept n8n automations, grouped by industry.
// Each step: [nodeKind, label, extraParams]. A final { if, yes, no } adds a branch.

const A = (slug, title, industry, summary, problem, steps) => ({ slug, title, industry, summary, problem, steps });

export const automations = [
  // ── HEALTHCARE ──
  A("clinic-appointment-reminders", "Appointment reminders by WhatsApp", "healthcare", "Sends every patient a WhatsApp reminder 24 hours before their visit and logs replies.", "No-shows cost clinics hours of empty chair time, and staff spend mornings phoning patients to confirm.", [
    ["schedule", "Every day at 9am", { hour: 9 }], ["sheetsRead", "Read tomorrow's appointments", { sheet: "Appointments" }],
    ["filter", "Only tomorrow's visits", { left: "={{ $json.date }}", op: "notEmpty" }],
    ["whatsapp", "Send WhatsApp reminder", { text: "Hi {{ $json.name }}, a reminder of your appointment tomorrow at {{ $json.time }}. Reply 1 to confirm or 2 to reschedule." }],
    ["sheets", "Mark reminder sent", { op: "update", sheet: "Appointments" }],
  ]),
  A("patient-intake-to-crm", "New patient intake to CRM", "healthcare", "Turns online intake forms into CRM contacts and a welcome email with first-visit info.", "Front-desk staff retype intake forms into the system, and new patients wait days for their welcome pack.", [
    ["form", "Patient intake form", { fields: ["Full name", "Email", "Phone", "Reason for visit", "Insurance provider"] }],
    ["set", "Clean up fields", { fields: ["name", "email", "phone", "reason"] }],
    ["hubspot", "Create patient contact"],
    ["gmail", "Send welcome pack", { subject: "Welcome to the clinic", text: "Hi {{ $json.name }}, thanks for choosing us. Here's what to bring to your first visit..." }],
    ["slack", "Alert front desk", { channel: "#front-desk", text: "New patient: {{ $json.name }} – {{ $json.reason }}" }],
  ]),
  A("clinic-review-requests", "Post-visit Google review requests", "healthcare", "Asks happy patients for a Google review two hours after their visit, and routes unhappy ones to the manager.", "Clinics with great care still have few reviews because nobody remembers to ask.", [
    ["webhook", "Visit marked complete"], ["wait", "Wait 2 hours", { amount: 2, unit: "hours" }],
    ["sms", "Ask for a 1–5 rating", { text: "Thanks for visiting today! How did we do, from 1 to 5?" }],
    { if: ["Rating 4 or 5?", { left: "={{ $json.rating }}", right: 4 }], yes: [["sms", "Send Google review link", { text: "Thank you! Would you share that on Google? It really helps: [review link]" }]], no: [["gmail", "Email practice manager", { to: "manager@clinic.com", subject: "Patient feedback needs follow-up" }]] },
  ]),
  A("lab-results-notifier", "Lab results ready notifier", "healthcare", "Notifies patients by SMS and email the moment their results are uploaded to the portal.", "Patients call reception repeatedly asking if results are back.", [
    ["webhook", "Result uploaded to portal"], ["http", "Fetch patient details", { url: "https://api.yourpractice.com/patients/{{ $json.patientId }}" }],
    ["sms", "Text the patient", { text: "Your results are ready. Log in to the patient portal to view them." }],
    ["gmail", "Email the patient", { subject: "Your results are ready" }],
    ["sheets", "Log notification", { sheet: "Notifications" }],
  ]),
  A("vet-vaccine-reminders", "Pet vaccine due reminders", "healthcare", "Checks the pet database weekly and reminds owners when boosters are due, with a booking link.", "Vets lose recurring revenue when owners forget annual boosters.", [
    ["schedule", "Every Monday 8am", { hour: 8 }], ["airtable", "Find pets due in 30 days", { op: "search" }],
    ["ai", "Write a friendly reminder", { prompt: "Write a 2-sentence friendly reminder that {{ $json.petName }} is due for {{ $json.vaccine }}. Include a booking link placeholder." }],
    ["gmail", "Email the owner", { subject: "{{ $json.petName }} is due for a booster" }],
    ["airtable", "Mark reminder sent", { op: "update" }],
  ]),

  // ── RESTAURANTS ──
  A("restaurant-reservation-confirmations", "Reservation confirmations & no-show reducer", "restaurants", "Confirms every booking instantly, reminds guests on the day and releases tables that don't confirm.", "Unconfirmed tables sit empty on busy nights while walk-ins are turned away.", [
    ["webhook", "New reservation"], ["sheets", "Save booking", { sheet: "Reservations" }],
    ["sms", "Send confirmation", { text: "You're booked at {{ $json.time }} for {{ $json.guests }}. Reply C to confirm on the day." }],
    ["wait", "Wait until 3 hours before", { amount: 3, unit: "hours" }],
    { if: ["Guest confirmed?", { left: "={{ $json.confirmed }}", right: true, otype: "boolean", op: "true" }], yes: [["slack", "Tell host stand", { channel: "#host-stand", text: "Confirmed: {{ $json.name }} x{{ $json.guests }}" }]], no: [["slack", "Flag table to release", { channel: "#host-stand", text: "Unconfirmed: {{ $json.name }}, release at 15 min late" }]] },
  ]),
  A("restaurant-review-responder", "AI Google review responder", "restaurants", "Drafts a warm, on-brand reply to every new review and sends it to the manager to approve.", "Owners don't have time to reply to reviews, and unanswered complaints hurt ratings.", [
    ["schedule", "Every hour", { every: 1 }], ["http", "Get new Google reviews", { url: "https://mybusiness.googleapis.com/v4/accounts/{account}/locations/{location}/reviews" }],
    ["filter", "Only unanswered reviews", { left: "={{ $json.reviewReply }}", op: "empty" }],
    ["ai", "Draft a reply", { prompt: "Reply to this restaurant review in a warm, specific, 3-sentence tone. Apologise and invite back if negative.\nReview: {{ $json.comment }}" }],
    ["slack", "Send draft to manager", { channel: "#reviews", text: "New review ({{ $json.starRating }}★). Suggested reply: {{ $json.message.content }}" }],
  ]),
  A("catering-inquiry-quotes", "Catering inquiry to instant quote", "restaurants", "Calculates a ballpark catering quote from the inquiry form and emails it within a minute.", "Catering leads go cold while staff work out quotes by hand.", [
    ["form", "Catering inquiry form", { fields: ["Name", "Email", "Event date", "Guests", "Menu style"] }],
    ["code", "Calculate estimate", { js: "const rate = { buffet: 28, plated: 45, canapes: 22 };\nreturn $input.all().map(i => ({ json: { ...i.json, estimate: (rate[i.json['Menu style']] || 30) * Number(i.json.Guests) } }));" }],
    ["gmail", "Email the quote", { subject: "Your catering estimate", text: "Hi {{ $json.Name }}, for {{ $json.Guests }} guests your estimate is ${{ $json.estimate }}. Reply to lock in your date." }],
    ["hubspot", "Add as catering lead"],
  ]),
  A("daily-sales-digest", "Daily sales digest for owners", "restaurants", "Pulls yesterday's POS sales and sends the owner a one-message summary every morning.", "Owners log into three systems to see how yesterday went.", [
    ["schedule", "Every day at 7am", { hour: 7 }], ["http", "Get yesterday's POS sales", { url: "https://api.yourpos.com/v1/sales?date=yesterday" }],
    ["code", "Total sales & top items", { js: "const items = $input.all().map(i => i.json);\nconst total = items.reduce((s, i) => s + i.amount, 0);\nreturn [{ json: { total, orders: items.length } }];" }],
    ["ai", "Write a short summary", { prompt: "Summarise these restaurant sales in 3 bullet points for the owner: {{ JSON.stringify($json) }}" }],
    ["whatsapp", "Send to owner", { text: "{{ $json.message.content }}" }],
  ]),

  // ── BEAUTY ──
  A("salon-instagram-dm-booking", "Instagram DM to booking link", "beauty", "Replies to Instagram DMs that ask about prices or availability with the menu and a booking link.", "Salons miss bookings because DMs pile up while stylists are with clients.", [
    ["webhook", "New Instagram DM (Meta webhook)"], ["ai", "Detect intent", { prompt: "Classify this DM as booking, price, or other. Return JSON {intent}. DM: {{ $json.text }}", json: true }],
    { if: ["Booking or price question?", { left: "={{ $json.intent }}", right: "other", otype: "string", op: "notEquals" }], yes: [["http", "Reply with menu & booking link", { method: "POST", url: "https://graph.facebook.com/v19.0/me/messages" }]], no: [["slack", "Forward to front desk", { channel: "#dms" }]] },
  ]),
  A("salon-rebooking-reminders", "Rebook reminder after 6 weeks", "beauty", "Texts clients six weeks after a cut or colour with a one-tap rebooking link.", "Clients drift to other salons when nobody reminds them it's time.", [
    ["schedule", "Every day at 10am", { hour: 10 }], ["sheetsRead", "Read last appointments", { sheet: "Clients" }],
    ["filter", "Last visit 6 weeks ago", { left: "={{ $json.daysSinceVisit }}", op: "notEmpty" }],
    ["sms", "Send rebooking text", { text: "Hi {{ $json.name }}! It's been 6 weeks since your last visit with {{ $json.stylist }}. Rebook here: [link]" }],
  ]),
  A("barber-waitlist-filler", "Cancellation waitlist filler", "beauty", "When a slot is cancelled, texts the waitlist and gives it to the first person who replies.", "Last-minute cancellations become lost income.", [
    ["calendly", "Booking cancelled"], ["sheetsRead", "Get waitlist", { sheet: "Waitlist" }],
    ["sms", "Offer slot to waitlist", { text: "A {{ $json.time }} slot just opened today. Reply YES to grab it!" }],
    ["sheets", "Log offer", { sheet: "Offers" }],
  ]),
  A("spa-gift-card-delivery", "Gift card delivery & tracking", "beauty", "Emails a designed gift card after purchase, schedules it for the gift date and tracks redemption.", "Gift card sales are handled manually and often go missing.", [
    ["stripeTrigger", "Gift card purchased"], ["code", "Generate gift code", { js: "return $input.all().map(i => ({ json: { ...i.json, code: 'GIFT-' + Math.random().toString(36).slice(2, 8).toUpperCase() } }));" }],
    ["wait", "Wait until gift date", { amount: 1, unit: "days" }],
    ["gmail", "Email the gift card", { subject: "You've received a spa gift card 🎁" }],
    ["airtable", "Track gift card"],
  ]),

  // ── FITNESS ──
  A("gym-trial-nurture", "Free trial to member nurture", "fitness", "Follows up free-trial sign-ups over 7 days with tips, a coach intro and a membership offer.", "Most trial users never convert because nobody follows up.", [
    ["form", "Free trial sign-up", { fields: ["Name", "Email", "Phone", "Goal"] }], ["hubspot", "Create lead"],
    ["gmail", "Day 0: welcome & first visit tips", { subject: "Your free trial starts now" }], ["wait", "Wait 3 days", { amount: 3 }],
    ["sms", "Day 3: coach check-in", { text: "Hey {{ $json.Name }}, how's the trial going? Want a free form check with a coach?" }], ["wait", "Wait 4 days", { amount: 4 }],
    ["gmail", "Day 7: membership offer", { subject: "Your trial ends today: first month 50% off" }],
  ]),
  A("class-waitlist-auto-promote", "Class waitlist auto-promote", "fitness", "Moves the next person off the waitlist when someone cancels a class and notifies them.", "Full classes run with empty spots after late cancellations.", [
    ["webhook", "Class booking cancelled"], ["airtable", "Get first on waitlist", { op: "search" }],
    ["airtable", "Move to booked list", { op: "update" }],
    ["sms", "Notify promoted member", { text: "Good news! You're in {{ $json.className }} at {{ $json.time }}." }],
  ]),
  A("pt-weekly-checkins", "Personal trainer weekly check-ins", "fitness", "Sends clients a weekly check-in form and summarises answers for the coach with AI.", "Coaches spend Sunday evenings chasing check-ins and reading long messages.", [
    ["schedule", "Every Sunday 6pm", { hour: 18 }], ["sheetsRead", "Get active clients", { sheet: "Clients" }],
    ["gmail", "Send check-in form", { subject: "Weekly check-in", text: "How did this week go? Fill this in: [form link]" }],
    ["wait", "Wait for answers", { amount: 1, unit: "days" }],
    ["ai", "Summarise for coach", { prompt: "Summarise this client's weekly check-in in 3 bullets with any red flags: {{ JSON.stringify($json) }}" }],
    ["telegram", "Send summary to coach", { text: "{{ $json.message.content }}" }],
  ]),
  A("membership-failed-payment", "Failed payment recovery", "fitness", "Catches failed membership payments and sends friendly reminders with an update-card link.", "Failed card payments quietly turn into cancelled members.", [
    ["stripeTrigger", "Payment failed", { event: "invoice.payment_failed" }],
    ["gmail", "Friendly payment reminder", { subject: "Quick fix needed for your membership" }], ["wait", "Wait 3 days", { amount: 3 }],
    ["stripe", "Check invoice status", { resource: "invoice" }],
    { if: ["Still unpaid?", { left: "={{ $json.status }}", right: "paid", otype: "string", op: "notEquals" }], yes: [["sms", "Text reminder", { text: "Hi! Your membership payment didn't go through. Update your card here: [link]" }]], no: [["slack", "Log recovered payment", { channel: "#billing" }]] },
  ]),

  // ── REAL ESTATE ──
  A("real-estate-lead-qualifier", "AI real estate lead qualifier", "real-estate", "Scores new property enquiries with AI and sends hot leads straight to an agent's phone.", "Agents waste time on cold enquiries while hot buyers wait.", [
    ["webhook", "New website enquiry"],
    ["ai", "Score the lead 1–10", { prompt: "Score this property enquiry 1-10 on buying intent (budget, timeline, pre-approval). Return JSON {score, reason}.\n{{ JSON.stringify($json) }}", json: true }],
    ["hubspot", "Save contact with score"],
    { if: ["Score 7 or above?", { left: "={{ $json.score }}", right: 7 }], yes: [["sms", "Text agent immediately", { text: "🔥 Hot lead: {{ $json.name }} – {{ $json.reason }}" }]], no: [["gmail", "Add to nurture email", { subject: "Homes you might love" }]] },
  ]),
  A("new-listing-alerts", "New listing alerts for buyers", "real-estate", "Matches new listings to saved buyer criteria and emails each buyer their matches.", "Buyers miss new homes because agents can't send alerts fast enough.", [
    ["schedule", "Every 2 hours", { every: 2 }], ["http", "Get new MLS listings", { url: "https://api.yourmls.com/listings?since=2h" }],
    ["sheetsRead", "Get buyer criteria", { sheet: "Buyers" }],
    ["code", "Match listings to buyers", { js: "// match price range, beds and area\nreturn $input.all();" }],
    ["gmail", "Email matches to buyer", { subject: "New homes that match your search" }],
  ]),
  A("viewing-booking-flow", "Property viewing booking flow", "real-estate", "Books viewings from listing pages, adds them to the agent's calendar and sends directions.", "Viewing requests bounce between email threads before a time is agreed.", [
    ["calendly", "Viewing booked"], ["calendar", "Add to agent calendar", { title: "Viewing: {{ $json.property }}" }],
    ["sms", "Send address & parking info", { text: "Your viewing at {{ $json.address }} is confirmed for {{ $json.time }}." }],
    ["wait", "Wait until after viewing", { amount: 3, unit: "hours" }],
    ["gmail", "Send feedback request", { subject: "What did you think of the property?" }],
  ]),
  A("tenant-maintenance-requests", "Tenant maintenance triage", "real-estate", "Classifies tenant repair requests by urgency and assigns the right contractor.", "Property managers sort dozens of repair emails by hand.", [
    ["form", "Maintenance request form", { fields: ["Name", "Unit", "Phone", "Describe the issue", "Photo link"] }],
    ["ai", "Classify urgency & trade", { prompt: "Classify this maintenance request. Return JSON {urgency: emergency|urgent|routine, trade}. Issue: {{ $json['Describe the issue'] }}", json: true }],
    ["airtable", "Create work order"],
    { if: ["Emergency?", { left: "={{ $json.urgency }}", right: "emergency", otype: "string", op: "equals" }], yes: [["sms", "Call out on-call contractor", { text: "EMERGENCY at {{ $json.Unit }}: {{ $json.trade }}" }]], no: [["gmail", "Email contractor & tenant", { subject: "Repair scheduled" }]] },
  ]),
  A("rent-reminder-flow", "Rent reminders & late notices", "real-estate", "Sends polite rent reminders before the due date and escalates late payments.", "Chasing rent manually is awkward and inconsistent.", [
    ["schedule", "Daily at 8am", { hour: 8 }], ["sheetsRead", "Read rent ledger", { sheet: "Rent" }],
    ["filter", "Due in 3 days or overdue", { left: "={{ $json.status }}", op: "notEmpty" }],
    ["gmail", "Send reminder", { subject: "Rent reminder" }], ["sheets", "Log reminder", { sheet: "Reminders" }],
  ]),

  // ── HOME SERVICES ──
  A("missed-call-text-back", "Missed call text-back", "home-services", "Instantly texts anyone whose call you miss, so the job doesn't go to a competitor.", "Tradespeople miss calls on the job, and callers ring the next company.", [
    ["webhook", "Missed call (Twilio)"], ["sms", "Text back instantly", { text: "Sorry we missed you! We're on a job. What do you need help with? We'll call you back shortly." }],
    ["sheets", "Log missed call", { sheet: "Leads" }], ["slack", "Alert the office", { channel: "#leads", text: "Missed call from {{ $json.from }}" }],
  ]),
  A("quote-follow-up-sequence", "Quote follow-up sequence", "home-services", "Follows up every quote at day 2 and day 5 until the customer books or declines.", "Half of quotes are never followed up, and many would have said yes.", [
    ["webhook", "Quote sent"], ["wait", "Wait 2 days", { amount: 2 }],
    ["sms", "Day 2 follow-up", { text: "Hi {{ $json.name }}, any questions on your quote? Happy to help." }], ["wait", "Wait 3 days", { amount: 3 }],
    ["hubspot", "Check deal stage", { resource: "deal", op: "get" }],
    { if: ["Not booked yet?", { left: "={{ $json.stage }}", right: "won", otype: "string", op: "notEquals" }], yes: [["gmail", "Final follow-up with offer", { subject: "Still need that job done?" }]], no: [["slack", "Celebrate the win 🎉", { channel: "#wins" }]] },
  ]),
  A("job-completion-invoice", "Job done → invoice → review", "home-services", "When a technician marks a job complete, sends the invoice, takes payment and asks for a review.", "Invoices go out days late and reviews are never requested.", [
    ["webhook", "Job marked complete"], ["stripe", "Create invoice", { resource: "invoice", op: "create" }],
    ["sms", "Text invoice link", { text: "Thanks for choosing us! Here's your invoice: {{ $json.hosted_invoice_url }}" }],
    ["wait", "Wait 1 day", { amount: 1 }], ["sms", "Ask for a Google review", { text: "How did we do? A quick review means a lot: [link]" }],
  ]),
  A("emergency-dispatch", "After-hours emergency dispatch", "home-services", "Routes after-hours emergency requests to the on-call technician and confirms with the customer.", "Emergency calls at night go to voicemail.", [
    ["form", "Emergency request form", { fields: ["Name", "Phone", "Address", "Issue"] }],
    ["sheetsRead", "Find on-call technician", { sheet: "Rota" }],
    ["sms", "Dispatch technician", { text: "EMERGENCY: {{ $json.Issue }} at {{ $json.Address }}" }],
    ["sms", "Confirm with customer", { text: "A technician is on the way. ETA within 60 minutes." }],
  ]),
  A("seasonal-service-reminders", "Seasonal maintenance reminders", "home-services", "Reminds past customers about seasonal servicing (boiler, gutters, lawn) with a booking link.", "Past customers are the easiest sales, but nobody reminds them.", [
    ["schedule", "1st of each month", { hour: 9 }], ["hubspot", "Get past customers", { op: "getAll" }],
    ["ai", "Personalise the reminder", { prompt: "Write a short seasonal reminder for {{ $json.firstname }} about servicing their {{ $json.service }} before winter." }],
    ["gmail", "Send reminder", { subject: "Time for your seasonal service" }],
  ]),

  // ── LEGAL & FINANCE ──
  A("law-intake-conflict-check", "Legal intake & conflict check", "professional", "Collects new client details, checks for conflicts against existing clients and books a consult.", "Manual conflict checks slow down intake and delay first consultations.", [
    ["form", "New client intake", { fields: ["Full name", "Email", "Phone", "Opposing party", "Matter type"] }],
    ["sheetsRead", "Search existing clients", { sheet: "Clients" }],
    ["code", "Check for conflicts", { js: "// compare opposing party against client list\nreturn $input.all().map(i => ({ json: { ...i.json, conflict: false } }));" }],
    { if: ["No conflict?", { left: "={{ $json.conflict }}", right: false, otype: "boolean", op: "false" }], yes: [["gmail", "Send consult booking link", { subject: "Book your consultation" }]], no: [["gmail", "Alert partner to review", { to: "partner@firm.com", subject: "Possible conflict on new intake" }]] },
  ]),
  A("accounting-document-collector", "Client document collector", "professional", "Emails clients a checklist at tax time, chases missing files and saves uploads to their Drive folder.", "Accountants spend weeks chasing receipts and statements.", [
    ["schedule", "Every Monday in tax season", { hour: 9 }], ["sheetsRead", "Clients with missing docs", { sheet: "Tax tracker" }],
    ["gmail", "Send document checklist", { subject: "Documents still needed for your tax return" }],
    ["drive", "Save uploads to client folder"], ["sheets", "Update tracker", { op: "update", sheet: "Tax tracker" }],
  ]),
  A("invoice-data-extraction", "Invoice data extraction with AI", "professional", "Reads invoices that arrive by email, extracts the amounts with AI and adds them to a spreadsheet.", "Bookkeepers manually type invoice details into spreadsheets.", [
    ["gmailTrigger", "New email with invoice"],
    ["ai", "Extract invoice fields", { prompt: "Extract supplier, invoice number, date, subtotal, tax and total from this invoice. Return JSON.\n{{ $json.text }}", json: true }],
    ["sheets", "Add to expenses sheet", { sheet: "Expenses" }],
    ["slack", "Post summary", { channel: "#bookkeeping", text: "New invoice: {{ $json.supplier }} – {{ $json.total }}" }],
  ]),
  A("insurance-renewal-reminders", "Policy renewal reminders", "professional", "Reminds clients 60, 30 and 7 days before renewal and books a review call.", "Clients switch insurers at renewal because nobody calls first.", [
    ["schedule", "Daily at 9am", { hour: 9 }], ["airtable", "Find policies renewing soon", { op: "search" }],
    ["ai", "Personalise renewal email", { prompt: "Write a friendly renewal reminder for {{ $json.name }}'s {{ $json.policyType }} policy renewing on {{ $json.renewalDate }}." }],
    ["gmail", "Send reminder", { subject: "Your policy renews soon" }], ["calendar", "Hold review call slot", { title: "Renewal review: {{ $json.name }}" }],
  ]),
  A("consultant-proposal-generator", "AI proposal generator", "professional", "Turns discovery call notes into a first-draft proposal document for review.", "Writing proposals takes hours after every sales call.", [
    ["form", "Discovery call notes", { fields: ["Client name", "Email", "Goals", "Budget", "Timeline"] }],
    ["ai", "Draft the proposal", { prompt: "Write a consulting proposal with scope, deliverables, timeline and price options from these notes: {{ JSON.stringify($json) }}" }],
    ["docs", "Create proposal doc"], ["gmail", "Send draft for review", { to: "me@consultancy.com", subject: "Proposal draft ready: {{ $json['Client name'] }}" }],
  ]),

  // ── EDUCATION ──
  A("course-enrolment-onboarding", "Course enrolment onboarding", "education", "Welcomes new students after payment, gives course access and drips week-one lessons.", "Students who buy a course often never log in.", [
    ["stripeTrigger", "Course purchased"], ["http", "Create student account", { method: "POST", url: "https://api.yourlms.com/users" }],
    ["gmail", "Send welcome & login", { subject: "Welcome! Your course is ready" }], ["wait", "Wait 2 days", { amount: 2 }],
    ["gmail", "Nudge to start lesson 1", { subject: "Have you started lesson 1?" }],
  ]),
  A("tutor-session-reports", "Tutoring session reports for parents", "education", "Turns tutor notes into a friendly parent update after every session.", "Parents want progress updates but tutors don't have time to write them.", [
    ["form", "Tutor session notes", { fields: ["Student", "Parent email", "Topics covered", "Strengths", "Next steps"] }],
    ["ai", "Write parent update", { prompt: "Turn these tutor notes into a warm 5-sentence parent update: {{ JSON.stringify($json) }}" }],
    ["gmail", "Email parent", { to: "={{ $json['Parent email'] }}", subject: "Today's session update" }],
    ["sheets", "Log session", { sheet: "Sessions" }],
  ]),
  A("school-enquiry-tour-booking", "School enquiry to tour booking", "education", "Replies to admissions enquiries instantly with a prospectus and a tour booking link.", "Parents enquire at several schools; the first to reply usually wins.", [
    ["webhook", "Website enquiry"], ["hubspot", "Create parent contact"],
    ["gmail", "Send prospectus & tour link", { subject: "Thanks for your interest — book a tour" }],
    ["wait", "Wait 3 days", { amount: 3 }], ["sms", "Tour reminder nudge", { text: "Hi! Would you like to visit us this week? Book here: [link]" }],
  ]),
  A("quiz-auto-grader", "AI quiz grader & feedback", "education", "Grades short-answer quiz submissions with AI and emails each student personal feedback.", "Teachers spend evenings marking short answers.", [
    ["form", "Quiz submission", { fields: ["Name", "Email", "Answer 1", "Answer 2", "Answer 3"] }],
    ["ai", "Grade & give feedback", { prompt: "Grade these answers out of 10 against the marking guide and give 2 sentences of feedback each. Return JSON {score, feedback}.\n{{ JSON.stringify($json) }}", json: true }],
    ["sheets", "Save grades", { sheet: "Grades" }], ["gmail", "Email feedback to student", { subject: "Your quiz results" }],
  ]),

  // ── E-COMMERCE ──
  A("abandoned-cart-recovery", "Abandoned cart recovery", "ecommerce", "Emails shoppers who leave items in their cart, then follows up with a small discount.", "Most carts are abandoned and never recovered.", [
    ["shopifyTrigger", "Checkout created", { topic: "checkouts/create" }], ["wait", "Wait 1 hour", { amount: 1, unit: "hours" }],
    ["shopify", "Check if order completed"],
    { if: ["Still abandoned?", { left: "={{ $json.completed_at }}", right: "", otype: "string", op: "isEmpty" }], yes: [["gmail", "Reminder email", { subject: "You left something behind" }], ["wait", "Wait 1 day", { amount: 1 }], ["gmail", "10% off follow-up", { subject: "Here's 10% off to finish your order" }]], no: [["sheets", "Log recovered sale", { sheet: "Recovered" }]] },
  ]),
  A("order-to-whatsapp-updates", "Order updates on WhatsApp", "ecommerce", "Sends order confirmation, shipping and delivery updates to customers on WhatsApp.", "Customers email support asking 'where's my order?'", [
    ["shopifyTrigger", "Order fulfilled", { topic: "orders/fulfilled" }],
    ["set", "Get tracking details", { fields: ["phone", "tracking_number", "tracking_url"] }],
    ["whatsapp", "Send tracking link", { text: "Your order is on its way! Track it here: {{ $json.tracking_url }}" }],
  ]),
  A("product-review-collector", "Product review collector", "ecommerce", "Asks for a product review 10 days after delivery and posts 5-star reviews to Slack.", "Stores have great products but few reviews.", [
    ["shopifyTrigger", "Order delivered", { topic: "orders/fulfilled" }], ["wait", "Wait 10 days", { amount: 10 }],
    ["gmail", "Ask for a review", { subject: "How are you liking your order?" }],
  ]),
  A("ai-product-descriptions", "AI product description writer", "ecommerce", "Writes SEO-friendly product descriptions for new products and saves them for approval.", "Writing hundreds of product descriptions takes weeks.", [
    ["shopifyTrigger", "Product created", { topic: "products/create" }],
    ["ai", "Write description & SEO title", { prompt: "Write a 120-word product description and a 60-character SEO title for: {{ $json.title }}. Features: {{ $json.tags }}. Return JSON." , json: true }],
    ["airtable", "Save for approval"], ["slack", "Ask team to review", { channel: "#content" }],
  ]),
  A("low-stock-alerts", "Low stock alerts & reorder", "ecommerce", "Checks inventory daily and alerts the team (and supplier) when stock runs low.", "Bestsellers sell out before anyone notices.", [
    ["schedule", "Daily at 8am", { hour: 8 }], ["shopify", "Get inventory levels", { resource: "product", op: "getAll" }],
    ["filter", "Stock below 10", { left: "={{ $json.inventory_quantity }}", op: "notEmpty" }],
    ["slack", "Alert ops team", { channel: "#inventory", text: "Low stock: {{ $json.title }} ({{ $json.inventory_quantity }} left)" }],
    ["gmail", "Email supplier reorder", { to: "orders@supplier.com", subject: "Reorder request" }],
  ]),

  // ── AUTOMOTIVE ──
  A("service-due-reminders", "Car service due reminders", "automotive", "Reminds customers when their car is due for service based on last visit and mileage.", "Garages lose repeat customers to dealerships and chains.", [
    ["schedule", "Every Monday 9am", { hour: 9 }], ["sheetsRead", "Customers due for service", { sheet: "Vehicles" }],
    ["sms", "Send service reminder", { text: "Hi {{ $json.name }}, your {{ $json.car }} is due for a service. Book here: [link]" }],
  ]),
  A("repair-approval-by-text", "Repair approval by text", "automotive", "Sends customers photos and a quote for extra repairs and records their approval by reply.", "Cars sit on lifts while mechanics wait for customers to call back.", [
    ["webhook", "Inspection found extra work"],
    ["sms", "Send photos & quote", { text: "We found {{ $json.issue }} on your car. Cost: ${{ $json.price }}. Reply YES to approve." }],
    ["wait", "Wait for customer reply", { resume: true }],
    { if: ["Approved?", { left: "={{ $json.reply }}", right: "YES", otype: "string", op: "equals" }], yes: [["slack", "Tell workshop to proceed", { channel: "#workshop" }]], no: [["sheets", "Log declined work", { sheet: "Declined" }]] },
  ]),
  A("detailing-booking-deposits", "Detailing bookings with deposits", "automotive", "Takes a deposit when a detail is booked, confirms the slot and sends prep instructions.", "No-shows on long detailing jobs waste whole mornings.", [
    ["calendly", "Detail booked"], ["stripe", "Create deposit payment link", { resource: "paymentLink", op: "create" }],
    ["sms", "Send deposit link", { text: "Secure your detail with a $50 deposit: {{ $json.url }}" }],
    ["calendar", "Add to team calendar", { title: "Detail: {{ $json.vehicle }}" }],
  ]),

  // ── TRAVEL & HOSPITALITY ──
  A("hotel-pre-arrival", "Hotel pre-arrival guest emails", "hospitality", "Emails guests 3 days before arrival with check-in info, upgrades and restaurant booking.", "Guests arrive without info, and upsell revenue is missed.", [
    ["schedule", "Daily at 10am", { hour: 10 }], ["http", "Get arrivals in 3 days", { url: "https://api.yourpms.com/reservations?arrival=+3d" }],
    ["ai", "Personalise welcome", { prompt: "Write a warm pre-arrival email for {{ $json.guestName }} staying {{ $json.nights }} nights. Mention room upgrade and dinner booking." }],
    ["gmail", "Send pre-arrival email", { subject: "We're getting ready for you" }],
  ]),
  A("travel-itinerary-builder", "AI travel itinerary builder", "hospitality", "Turns a trip request form into a day-by-day draft itinerary for the travel designer.", "Travel agents spend hours on first-draft itineraries.", [
    ["form", "Trip request", { fields: ["Name", "Email", "Destination", "Dates", "Budget", "Interests"] }],
    ["ai", "Draft itinerary", { prompt: "Create a day-by-day itinerary for {{ $json.Destination }} ({{ $json.Dates }}), budget {{ $json.Budget }}, interests {{ $json.Interests }}." }],
    ["docs", "Save itinerary doc"], ["gmail", "Send to travel designer", { to: "designer@agency.com", subject: "New itinerary draft: {{ $json.Name }}" }],
  ]),
  A("venue-enquiry-pipeline", "Wedding venue enquiry pipeline", "hospitality", "Logs venue enquiries, checks date availability and replies with a brochure and tour link.", "Couples enquire with many venues; slow replies lose bookings.", [
    ["form", "Venue enquiry", { fields: ["Names", "Email", "Wedding date", "Guests"] }],
    ["calendar", "Check date availability"],
    { if: ["Date available?", { left: "={{ $json.available }}", right: true, otype: "boolean", op: "true" }], yes: [["gmail", "Send brochure & tour link", { subject: "Your date is available!" }]], no: [["gmail", "Suggest nearby dates", { subject: "Alternative dates for your wedding" }]] },
  ]),

  // ── SAAS, AGENCY & GENERAL BUSINESS ──
  A("website-ai-chatbot", "Website AI chatbot with lead capture", "tech", "Answers visitor questions from your FAQ and captures name and email when they're ready to talk.", "Visitors leave when they can't find an answer quickly.", [
    ["chatTrigger", "Website chat message"],
    ["ai", "Answer from FAQ", { prompt: "You are a helpful assistant for our business. Answer only from this FAQ, and ask for name and email if they want a quote.\nFAQ: [paste FAQ]\nQuestion: {{ $json.chatInput }}" }],
    ["hubspot", "Save lead if email given"], ["set", "Return chat reply", { fields: ["output"] }],
  ]),
  A("linkedin-lead-enrichment", "Lead enrichment & CRM sync", "tech", "Enriches new leads with company data and writes a personalised first line for outreach.", "Sales reps research every lead by hand before reaching out.", [
    ["schedule", "Every hour", { every: 1 }], ["sheetsRead", "New leads sheet", { sheet: "Leads" }], ["http", "Enrich company data", { url: "https://api.enrichment-provider.com/company?domain={{ $json.domain }}" }],
    ["ai", "Write personalised opener", { prompt: "Write one personalised opening line for a cold email to {{ $json.name }} at {{ $json.company }} ({{ $json.industry }})." }],
    ["hubspot", "Upsert enriched contact"],
  ]),
  A("content-repurposer", "Blog to social content repurposer", "tech", "Turns each new blog post into a LinkedIn post, an X thread and an Instagram caption.", "Content takes hours to adapt for every channel.", [
    ["schedule", "Every morning", { hour: 8 }], ["http", "Check blog RSS for new posts", { url: "https://yourblog.com/rss.xml" }],
    ["ai", "Write LinkedIn post", { prompt: "Turn this blog post into a 150-word LinkedIn post with a hook: {{ $json.content }}" }],
    ["ai", "Write X thread & IG caption", { prompt: "Write a 5-tweet thread and a 60-word Instagram caption from: {{ $json.content }}" }],
    ["notion", "Save to content calendar", { title: "={{ $json.title }}" }],
  ]),
  A("weekly-kpi-report", "Weekly KPI report to Slack", "tech", "Pulls numbers from Stripe, Google Sheets and your CRM and posts a weekly report with AI commentary.", "Founders piece together weekly numbers from five tabs.", [
    ["schedule", "Every Monday 8am", { hour: 8 }], ["stripe", "Get last week's revenue", { resource: "charge", op: "getAll" }],
    ["hubspot", "Get new deals", { resource: "deal", op: "getAll" }],
    ["ai", "Summarise the week", { prompt: "Write a 5-bullet weekly business summary with wins and risks from: {{ JSON.stringify($json) }}" }],
    ["slack", "Post to #leadership", { channel: "#leadership", text: "{{ $json.message.content }}" }],
  ]),
  A("inbox-triage-assistant", "AI inbox triage assistant", "tech", "Labels incoming emails by type, drafts replies to common questions and flags urgent ones.", "Inboxes fill up and important emails get buried.", [
    ["gmailTrigger", "New email"],
    ["ai", "Classify & draft reply", { prompt: "Classify this email as sales, support, invoice, spam or urgent, and draft a short reply if support. Return JSON {category, draft}.\n{{ $json.text }}", json: true }],
    { if: ["Urgent?", { left: "={{ $json.category }}", right: "urgent", otype: "string", op: "equals" }], yes: [["telegram", "Ping me on Telegram", { text: "Urgent email: {{ $json.subject }}" }]], no: [["gmail", "Save draft reply", { subject: "Re: {{ $json.subject }}" }]] },
  ]),
];

export const getAutomation = (slug) => automations.find((a) => a.slug === slug);
