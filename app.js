
(function(){
"use strict";
/* ---------- DATA (exact source copy) ---------- */
var CHAPTERS=[
{id:1,code:"01",label:"RING",timestamp:"Tuesday, 9:04 AM | BrightSmile Dental",title:"Rollover from your existing clinic line",context:"Front desk staff are checking in two morning patients and verifying insurance on line one. Mrs. Sharma calls BrightSmile Dental on the main clinic line at 9:04 AM. After three unanswered rings, conditional call forwarding routes the call to AI Staff.",dialogue:[{speaker:"AI Staff",text:"Good morning, thank you for calling BrightSmile Dental. How can I help you today?"},{speaker:"Mrs. Sharma",text:"Hi, my dentist told me I need a root canal consult and I would like to come in this week."}]},
{id:2,code:"02",label:"ANSWER",timestamp:"Tuesday, 9:05 AM | Clinic Rules Active",title:"Clinic rules and human escalation in action",context:"AI Staff checks your approved fee table, enforces strict no-diagnosis boundaries, and screens for clinical urgency triggers defined by your clinic.",dialogue:[{speaker:"Mrs. Sharma",text:"How much is the consult, and do you have anything Thursday morning? Just mild sensitivity, no swelling."},{speaker:"AI Staff",text:"Our root canal consultation with Dr. Patel is $180, and full treatment fees are confirmed by the doctor after your exam. I can check Thursday morning availability for you right now."}]},
{id:3,code:"03",label:"BOOK",timestamp:"Tuesday, 9:06 AM | Schedule Match",title:"Calendar rule matching and verbal confirmation",context:"Schedule rule check matches Root Canal Consult (45-minute block) with Dr. Patel open Thursday morning availability.",dialogue:[{speaker:"AI Staff",text:"I have Thursday at 10:30 AM available for a 45-minute root canal consultation at $180. Would you like me to reserve Thursday at 10:30 AM for you, Mrs. Sharma?"},{speaker:"Mrs. Sharma",text:"Yes, please book Thursday at 10:30 AM."},{speaker:"AI Staff",text:"I have noted your request for Thursday at 10:30 AM. The clinic will confirm it and let you know about any reminder."}]},
{id:4,code:"04",label:"FOLLOW-UP",timestamp:"Tuesday, 9:07 AM | Front-Desk Handoff",title:"Front-desk call summary and booking confirmation",context:"Immediately after hang-up, AI Staff delivers a concise summary to your front desk so your team has full visibility without listening to voicemail.",dialogue:[]}
];
var ESC_DIALOGUE=[{speaker:"Mrs. Sharma",text:"My cheek is visibly swollen and I started running a fever this morning."},{speaker:"AI Staff",text:"Because you have swelling and a fever, I am connecting you directly with our clinical team right now so they can assist you immediately."}];
var ESC_BANNER="HUMAN ESCALATION TRIGGERED | Call routed to BrightSmile Dental clinical desk with live symptom note. AI Staff works with your clinic team, never instead of your clinic.";
var RULES=[
{code:"RULE 01",title:"NO PRICE IMPROVISATION",detail:"Quote only the approved $180 root canal consultation fee. Never estimate full root canal procedure costs."},
{code:"RULE 02",title:"NO DIAGNOSIS",detail:"Never evaluate clinical symptoms or offer dental advice."},
{code:"RULE 03",title:"HUMAN ESCALATION",detail:"Facial swelling, fever, or severe uncontrolled pain triggers immediate handoff to human clinical staff."}
];
var WINDOWS=["After hours & weekends (like 11:47 PM)","Lunch breaks & busy check-in rushes","Both open hours and after hours","Not sure yet"];
var PACKAGES=["Paid Pilot ($199 first month, setup waived, first 10 clinics)","Core ($199 per month + $499 one-time setup)","Pro ($999 per month)","Just the 15-minute live demo first"];
var DESCRIPTIONS={home:"AI Staff answers your existing clinic phone line under your written rules, captures consultations, and sends a summary after every call. Built for independent US dental and medical clinics.",demo:"Walk through a fictional, scripted clinic call from first ring to front-desk summary, with clinic rules, the approved $180 fee table, and human escalation shown step by step, plus a free browser voice demo that runs the same script with your voice or typed text.",calculator:"Blank-start missed-call calculator for clinics. Enter your own daytime and after-hours missed calls and see the step-by-step cost arithmetic in your numbers only.",how:"How AI Staff works on your existing phone line: six core jobs, ten checks on every call, a four-step rollout, the seven-day go-live checklist, and the first-hour sequence.",pricing:"Transparent pricing built around your missed-call numbers. Pro $999 per month, Core $199 per month plus a $499 itemized setup fee, Paid Pilot $199 first month for the first 10 clinics.",faq:"Frequently asked questions from clinic owners: existing phone number compatibility, zero price improvisation, zero diagnosis, escalation rules, pilot terms, and zero visitor tracking.",book:"Book a 15-minute live walkthrough for your clinic. Submitting the form sends your request directly to our team, with no automated calendar booking or payment checkout.",about:"AI Staff is built for independent US dental and medical clinics: AI with the clinic, written rules first, zero price improvisation, zero diagnosis, and honest launch facts.",blog:"Practical notes on clinic phone coverage and front-desk workflows, including 11:47 PM inquiries, front-desk workload, website chat limits, and written clinic rules.",library:"Every AI Staff guide, playbook, and practice-fit page in one searchable list: the five-part Existing Phone Line Guide, clinic guides, dental and medical playbooks, and practice-fit notes.",terms:"Terms of Use for the AI Staff public website, including pilot agreement structure and service scope.",privacy:"AI Staff Privacy Policy. This website collects zero visitor data, analytics, or tracking cookies today. Data declared equals data collected.",cookies:"AI Staff Cookies page. Zero tracking or advertising cookies are placed on visitors today."};
var TITLES={home:"AI Staff | AI Phone Receptionist for US Dental & Medical Clinics",demo:"Scripted Demo | AI Staff",calculator:"Missed-Call Calculator | AI Staff",how:"How It Works | AI Staff",pricing:"Pricing | AI Staff",faq:"FAQ | AI Staff",book:"Book a 15-Minute Demo | AI Staff",about:"About AI Staff | Clinical Phone Receptionist Philosophy",blog:"Clinic Blog | AI Staff",library:"Guides and Playbooks Library | AI Staff",dental:"Dental Playbook | AI Staff",medical:"Medical Playbook | AI Staff",coverage:"After-Hours and Lunch Coverage Notes | AI Staff",terms:"Terms of Use | AI Staff",privacy:"Privacy Policy | AI Staff Zero-Tracking Guarantee",cookies:"Cookies | AI Staff",notfound:"404 Page Not Found | AI Staff","phone-line":"Existing Phone Line Guide, Page 01 | AI Staff","guide-voice":"Existing Phone Line Guide, Page 02 | AI Staff","guide-windows":"Existing Phone Line Guide, Page 03 | AI Staff","guide-anatomy":"Existing Phone Line Guide, Page 04 | AI Staff","guide-pricing":"Existing Phone Line Guide, Page 05 | AI Staff"};

function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}

/* ---------- FOOTER RESOURCE PAGES ---------- */
var RESOURCES={
"rules-escalation":{eyebrow:"GUIDES",title:"How written clinic rules govern every call and human handoff",answer:"Your written clinic rulebook governs every call AI Staff answers, and human staff keep control of clinical judgment, pricing exceptions, and every urgent handoff.",sections:[
{h:"AI With the Clinic, Never Instead of It",a:"AI Staff handles routine call overflow, and clinical judgment plus schedule exceptions stay with your human staff.",p:["AI Staff works with the clinic, never instead of the clinic. It answers the calls your front desk cannot reach, captures routine consultation requests under your scheduling rules, and answers approved questions about hours, location, and fees. Everything else belongs to your team.","Clinical judgment never moves to software. Symptom assessment, treatment advice, schedule exceptions, and billing disputes are captured accurately or escalated immediately, so your clinicians and coordinators make every decision that requires a human."]},
{h:"Five Pillars of Your Written Clinic Rulebook",a:"Your rulebook rests on five pillars: approved greeting and hours, eligible visit types, the approved fee table, insurance phrasing, and escalation triggers.",p:["The first pillar is your approved spoken greeting and hours, including your address, parking directions, and holiday schedule. The second pillar lists the consultation and visit types AI Staff may capture, with their durations and provider rules. The third pillar is your approved fee table, holding the exact consultation fees that may be quoted aloud."],list:["Pillar 1: Approved spoken greeting, hours, address, and directions.","Pillar 2: Eligible consultation and visit types with scheduling rules.","Pillar 3: Approved fee table with exact quotable consultation fees.","Pillar 4: Insurance and policy phrasing approved by your clinic.","Pillar 5: Escalation triggers with named human contacts and callback paths."]},
{h:"Zero Price Improvisation Enforcement",a:"Only written consultation fees are ever quoted, such as the $180 fee in the scripted BrightSmile Dental demo.",p:["Before go-live, your clinic supplies an explicit list of consultation and visit fees. AI Staff states only those exact figures. In the fictional scripted demo, the $180 root canal consultation fee is quoted because the fictional clinic placed that exact fee in its approved table.","When a caller asks about complex multi-visit treatment totals or specific insurance benefit breakdowns, AI Staff records the question for your billing team rather than estimating. The post-call summary shows every fee that was quoted, so your front desk can audit each call."]},
{h:"Zero Clinical Diagnosis Boundary",a:"AI Staff never evaluates symptoms, never reassures a caller that pain can wait, and never recommends medication.",p:["Clinical triage requires licensed human evaluation. When a caller describes pain, swelling, bleeding, fever, or post-procedure discomfort, AI Staff listens neutrally, records the caller own words, and follows your written escalation rule.","This boundary protects patients and protects your clinic. No caller receives a software opinion about their condition, and no urgent call waits in a routine queue."]},
{h:"Five Mandatory Human Escalation Triggers",a:"Five trigger groups always route to human staff: acute symptoms, post-op callers, pharmacy and prescription calls, professional calls, and disputes or exceptions.",p:["Your clinic confirms the exact wording and contact for each trigger during onboarding. When a call matches a trigger, AI Staff follows your handoff rule immediately and flags the summary as priority for your team."],list:["Trigger 1: Acute pain, swelling, bleeding, or trauma.","Trigger 2: Post-operative callers reporting complications or concerns.","Trigger 3: Prescription refills and pharmacy calls.","Trigger 4: Physician, lab, or specialist calls.","Trigger 5: Billing disputes or schedule exceptions."]},
{h:"Updating Rules and Published Pricing",a:"Rule updates take effect cleanly in writing, and published pricing stays identical everywhere: Pro is $999 per month, Core is $199 per month plus a $499 itemized setup fee, and the Paid Pilot is $199 for the first month.",p:["Holiday hours, fee changes, and new escalation contacts are updated in your written rulebook and verified on a live test call before they apply to patient calls. Nothing changes silently, and your clinic approves every change.","Launch honesty applies on this page as well. AI Staff is a new service currently onboarding its first 10 pilot clinics. Today there is no first client yet, no real clinic proof, no real voice recording, and no live calendar, email, or payment integration connected yet."]}],related:{route:"demo",label:"See the Escalation Branch in the Demo"}},
"go-live":{eyebrow:"GUIDES",title:"Your structured seven-day go-live checklist",answer:"Go-live takes seven structured days, from rulebook sign-off to supervised activation and your first morning summary review.",sections:[
{h:"Day 01: Rulebook and Greeting Sign-Off",a:"Day one finalizes your spoken opening, hours, address, parking instructions, and visit types with clinic leadership.",p:["Your clinic leadership reviews the complete written rulebook on day one. The greeting is read aloud and approved word for word, including clinic name pronunciation, opening hours, holiday schedule, street address, and parking directions.","Eligible visit types are confirmed at the same time, so the scheduling rules match how your front desk actually books. Nothing proceeds to configuration until this sign-off is complete."]},
{h:"Day 02: Approved Fee Sheet and Insurance Phrasing",a:"Day two locks your exact consultation fees and your approved insurance network responses.",p:["Your clinic supplies the final fee sheet on day two. Each consultation and exam fee is entered exactly as written, with hard boundaries against any unapproved quote. A caller asking about an unlisted procedure hears that pricing requires an in-person clinical exam, and the question is logged for your billing coordinator.","Approved insurance phrasing is locked on the same day. AI Staff states accepted plans from your written list only, and specific benefit verification requests are captured for your team."]},
{h:"Day 03: Human Escalation Triggers and Priority Contacts",a:"Day three configures urgent symptom keywords, post-op flags, and staff handoff destinations.",p:["Your clinic names its escalation triggers on day three: acute pain, swelling, bleeding, trauma, post-operative concerns, prescription and pharmacy calls, physician and lab calls, and billing disputes. Each trigger is mapped to a named staff contact and a callback path.","Priority contacts are verified with a live check, so an urgent call at 11:47 PM reaches the destination your clinic chose, not a generic inbox."]},
{h:"Day 04: Conditional Call-Forwarding Check on Your Existing Line",a:"Day four verifies carrier forwarding rules for busy, no-answer, lunch, and after-hours windows on your existing line.",p:["Your existing telephone number stays yours. On day four, conditional call forwarding is tested with your carrier for each window: line busy, rings unanswered past your chosen threshold, lunch closure, and after hours.","Your front desk keeps the first opportunity to answer every call. Forwarding engages only under the conditions your clinic approved, and the check confirms no call is dropped during the handoff."]},
{h:"Day 05: Live Test Calls with Your Front-Desk Lead",a:"Day five runs realistic test calls covering consultation capture, out-of-scope pricing questions, and urgent clinical escalation.",p:["Your front-desk lead dials the test line and plays the patient. Test calls cover a routine consultation booking, a fee question outside the approved table, an insurance verification request, and an urgent symptom report that must escalate.","Every response is checked against the written rulebook. Anything that sounds wrong is corrected in the rules and retested before activation."]},
{h:"Day 06 and Day 07: Supervised Activation and Morning Summary Review",a:"Days six and seven activate your scheduled windows under supervision and review the first summaries with your office manager.",p:["Coverage activates window by window, starting with the schedule your clinic is most confident about. Summaries are reviewed as they arrive, and your office manager confirms the format gives the front desk everything it needs: caller name, callback number, timestamp, reason, action taken, and next step.","Published pricing for the clinics following this checklist is identical everywhere. Pro is $999 per month. Core is $199 per month plus a $499 itemized one-time setup fee. The Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived. AI Staff is a new service with no first client yet and no live calendar, email, or payment integration connected yet."]}],related:{route:"how",label:"See How It Works"}},
"first-hour":{eyebrow:"GUIDES",title:"What happens in the first hour after your clinic says yes",answer:"Six steps happen in exact order inside the first hour: agreement, invoice, welcome note, client portal, strategy call, and first test call live.",sections:[
{h:"Step 01: Pilot Agreement Delivered",a:"The first step is a clear written agreement outlining scope, clinic rules ownership, and operator contact details.",p:["The agreement states what AI Staff will and will not do on your phone line, in plain language. It confirms that your clinic owns its phone number, its patient relationships, its fee schedule, and its clinical rules at all times.","It also names the operator contact for your account, so your team always knows exactly who to reach with a question or a rule change."]},
{h:"Step 02: Transparent Invoice Issued",a:"The second step is an invoice that matches your selected published tier exactly, with no added line items.",p:["The invoice reflects one of three published tiers. The Paid Pilot is $199 for the first month, for the first 10 clinics only, with the $499 setup fee waived. Core is $199 per month plus a $499 one-time setup fee, itemized into greeting scripting, fee-table mapping, escalation trigger setup, and live test-call verification. Pro is $999 per month.","If a figure on your invoice ever differs from the published pricing on this website, the published pricing is the reference and the invoice is corrected."]},
{h:"Step 03: Welcome Note and Intake Checklist",a:"The third step is a welcome note with a plain intake checklist requesting your hours, greeting preferences, and approved fee sheet.",p:["The checklist asks only for what configuration genuinely needs: clinic hours and holiday schedule, spoken greeting preferences and name pronunciation, address and parking details, eligible visit types, your approved consultation fee sheet, accepted insurance phrasing, and escalation contacts.","Your team completes it at its own pace. The seven-day go-live clock is built around your front desk, not against it."]},
{h:"Step 04: Client Portal Prepared",a:"The fourth step prepares a dedicated portal workspace organized for call summaries and clinic rule settings.",p:["The portal workspace holds your written rulebook, your approved fee table, your escalation contacts, and the structured summary from every covered call. Your team can review what was said on any call without listening to recordings.","Access is prepared for your named staff during the first hour and confirmed on the strategy call, so the right people can review summaries from day one of the go-live week."]},
{h:"Step 05: Strategy Call Scheduled",a:"The fifth step schedules a focused working session to map clinic rules, coverage schedules, and human escalation rules.",p:["The strategy call works through your real call patterns: morning check-in surges, the lunch window, chair-side bottlenecks, and after-hours demand including late-night calls at 11:47 PM. Coverage windows and ring thresholds are chosen from that discussion and written into the rulebook.","Escalation rules are mapped on the same call, trigger by trigger, with named contacts for urgent symptoms, post-op callers, pharmacy calls, and professional calls."]},
{h:"Step 06: First Test Call Live",a:"The sixth step places a live test call on your phone setup so your team hears the greeting and checks summary formatting firsthand.",p:["Your team dials in and hears the exact greeting your patients will hear. A routine consultation request is captured end to end, and the resulting summary is reviewed field by field.","Only after this test call does the seven-day go-live proceed to forwarding checks and supervised activation. Launch honesty: AI Staff is a new service currently onboarding its first 10 pilot clinics, with no first client yet and no live calendar, email, or payment integration connected yet."]}],related:{route:"how",label:"See How It Works"}},
"setup-breakdown":{eyebrow:"GUIDES",title:"Line-by-line breakdown of the $499 one-time setup fee",answer:"The $499 Core setup fee pays for four named deliverables, itemized line by line, and we never describe it with vague wording.",sections:[
{h:"Why We Itemize Every Setup Deliverable",a:"We itemize the setup fee because clinic owners deserve to see the exact work behind the $499 before paying it.",p:["Many services bundle onboarding into a single unexplained charge. We publish the four deliverables by name so you can verify each one during your seven-day go-live: greeting scripting, fee-table mapping, escalation rule configuration, and live test-call verification.","Each deliverable produces something your clinic can inspect: a written greeting script, an encoded fee table, a configured escalation map, and a verified test-call record. If a deliverable is not done, it is visible immediately."]},
{h:"Line Item 01: Custom Clinic Greeting and Policy Scripting",a:"The first deliverable writes and verifies your spoken opening, pronunciation, hours, directions, and insurance phrasing.",p:["Your greeting is drafted from your intake checklist and read back to your clinic for approval. Clinic name pronunciation, provider names, opening hours, holiday schedule, street address, and parking directions are all confirmed in writing.","Approved insurance and policy phrasing is scripted at the same time, so callers hear consistent, clinic-approved answers from the first live call."]},
{h:"Line Item 02: Approved Fee-Table Mapping",a:"The second deliverable encodes your exact written consultation fees with hard boundaries against unapproved quotes.",p:["Every consultation and exam fee your clinic approves is mapped into the fee table exactly as written. In our fictional scripted demo, the $180 root canal consultation fee appears because the fictional clinic listed that exact figure.","The mapping includes the boundary behavior: unlisted procedures and complex treatment totals are never estimated, and the caller question is logged for your billing team instead."]},
{h:"Line Item 03: Human Escalation Rule Configuration",a:"The third deliverable programs acute symptom triggers, post-op flags, pharmacy and physician routing, and staff callback paths.",p:["Each escalation trigger your clinic names is configured with its destination contact and its summary priority flag. Acute pain, swelling, bleeding, and trauma route immediately. Post-operative callers are flagged. Pharmacy, lab, and physician calls route to clinical staff.","Callback paths are tested during setup, so an escalated call produces a priority summary your team can act on within minutes."]},
{h:"Line Item 04: Carrier Forwarding and Live Test-Call Verification",a:"The fourth deliverable tests conditional forwarding on your existing phone line and verifies call summary delivery.",p:["Conditional forwarding is verified with your carrier for busy, no-answer, lunch, and after-hours windows, using the ring threshold your clinic chose. Your front desk keeps the first opportunity to answer every call.","Live test calls then run end to end with your front-desk lead: a consultation capture, an out-of-scope pricing question, and an urgent escalation. Summary delivery is confirmed on each test call before activation."]},
{h:"How Paid Pilot Waives Setup for the First 10 Clinics",a:"The first 10 clinics in the launch cohort pay $199 for month one with the $499 setup fee waived in full.",p:["The waiver covers all four setup deliverables during the pilot month. Pilot clinics receive the same greeting scripting, fee-table mapping, escalation configuration, and test-call verification as Core clinics, with no setup charge.","For comparison, Core is $199 per month plus the $499 itemized setup fee, and Pro is $999 per month. Launch honesty: AI Staff is a new service with no first client yet, no real clinic proof, and no live calendar, email, or payment integration connected yet."]}],related:{route:"pricing",label:"See Full Pricing"}},
"dental-notes":{eyebrow:"PLAYBOOKS",title:"Phone reception playbook for independent dental practices",answer:"Dental calls are handled under your written rules: consults booked into approved blocks, urgent symptoms escalated to humans, and fees quoted only from your approved fee sheet.",sections:[
{h:"Common Dental Caller Intents",a:"Dental callers most often request new-patient exams, hygiene cleanings, toothache evaluations, cracked-tooth help, root canal consultations, or insurance answers.",p:["Each intent maps to a rule in your rulebook. New-patient comprehensive exams and hygiene cleanings book into the visit blocks and durations your clinic approved. Toothache evaluations and cracked-teeth calls are screened against your urgency triggers before any booking is offered.","Insurance participation questions are answered only from your approved list. A plan that is not listed is never guessed at: the question is captured for your team with a verified callback number."]},
{h:"Illustrative Dental Walkthrough (Fictional and Scripted)",a:"A fictional walkthrough shows an 11:47 PM cracked-tooth call and a Tuesday 9:04 AM root canal consultation handled under clinic rules.",p:["This walkthrough is fictional and scripted, with no audio recording. The clinic, BrightSmile Dental, is fictional. At 11:47 PM, a caller with a cracked tooth reaches the existing clinic line. Without coverage, four rings roll to voicemail and the patient books elsewhere by 11:51 PM. With coverage, the call is answered in about a minute, details are captured, and a priority summary waits before 8:00 AM.","On Tuesday at 9:04 AM, Mrs. Sharma calls for a root canal consultation. The $180 fee is quoted from the approved fee table, and her appointment is recorded for Thursday at 10:30 AM with a structured summary for the front desk."]},
{h:"Dental Urgency Versus Routine Consultation",a:"Acute facial swelling, trauma, or uncontrolled bleeding triggers immediate human triage, while routine consults capture cleanly.",p:["Your clinic names its urgency triggers during setup. When a caller reports a trigger symptom, AI Staff does not assess the symptom and does not offer dental advice. The call follows your human escalation rule and the summary is flagged priority.","Routine requests stay routine: exams, cleanings, and consultations are captured with full name, callback number, requested service, and preferred time, then confirmed aloud before the call ends."]},
{h:"Chair-Side and Hygiene Turnover Windows",a:"Coverage supports lean front-desk teams when coordinators assist with room turnover, sterilization, or treatment plan checkouts.",p:["In independent dental practices, the front-desk coordinator regularly steps away from the phone: turning over an operatory, running sterilization, or walking a patient through a treatment plan and payment at checkout. Those ten to twenty minute gaps are where calls quietly go unanswered.","Conditional forwarding covers exactly those gaps. Any call ringing past your chosen threshold is answered under your rules, and your team returns to a written summary rather than a voicemail backlog."]},
{h:"Approved Dental Fee Sheet Discipline and Published Pricing",a:"Only approved exam and consultation fees are quoted, such as the $180 consult example, and multi-visit crown or implant totals are never guessed.",p:["Your fee sheet lists exact, unambiguous fees for standard exams and consultations. When a caller asks for a multi-visit restorative total, AI Staff explains that pricing follows an in-person clinical exam and logs the question for your team.","Published pricing is identical everywhere. Pro is $999 per month. Core is $199 per month plus a $499 itemized one-time setup fee. The Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived. AI Staff is a new service with no first client yet and no real clinic proof published."]}],related:{route:"dental",label:"Read the Dental Playbook"}},
"medical-notes":{eyebrow:"PLAYBOOKS",title:"Phone reception playbook for outpatient medical clinics",answer:"Outpatient medical calls are handled under your written rules: routine scheduling captured cleanly, clinical questions passed to your team, and urgent symptoms escalated immediately.",sections:[
{h:"Common Outpatient Medical Call Flows",a:"Medical callers most often request new-patient consultations, follow-up visits, location and hours information, or referral paperwork help.",p:["New-patient primary and specialty consultations book into the provider, visit type, and duration blocks your clinic approved. Follow-up and rescheduling requests move only inside those approved blocks, and anything outside them becomes a message with a verified callback number.","Location, hours, parking, and referral paperwork questions are answered from your verified rulebook. AI Staff captures referral details accurately for your team and never promises a referral outcome."]},
{h:"Strict Non-Clinical Boundary on Symptoms",a:"AI Staff never evaluates chest pain, fever, shortness of breath, or medication side effects, and urgent clinical calls escalate immediately.",p:["Clinical triage requires licensed human evaluation. When a caller describes symptoms, AI Staff records the caller own words, the callback number, and the timestamp, then follows your written triage escalation rule.","No caller is told to wait, to take medication, or that a symptom sounds minor. That judgment belongs to your clinical staff alone, on every call, at every hour."]},
{h:"Pharmacy, Lab, and Referring Physician Calls",a:"Pharmacy, lab, imaging, and referring physician calls route directly to clinical staff rather than being treated as routine bookings.",p:["Professional callers need your team, not a booking flow. During setup, your clinic defines how diagnostic labs, imaging centers, pharmacies, and referring physicians are routed and which contact receives each call type.","Those calls are flagged distinctly in the summary queue, so your clinical staff can prioritize callbacks accurately through the day."]},
{h:"Check-In and Insurance Verification Bottlenecks",a:"Coverage answers incoming lines while receptionists verify referrals, co-pays, and intake forms at the front window.",p:["Outpatient front desks juggle patient intake, referral checks, co-pay collection, and ringing phones at the same counter. When verification takes both coordinators, the second line rolls to voicemail and the caller often does not try again.","Conditional forwarding on your existing number covers those minutes. Routine inquiries are captured under your rules, and your team returns to structured summaries instead of a message backlog."]},
{h:"Clear Front-Desk Call Summaries and Published Pricing",a:"Every medical call ends with a structured summary, and published pricing stays identical everywhere: Pro $999 per month, Core $199 per month plus $499 setup, Paid Pilot $199 first month.",p:["Each summary lists the caller name and verified callback number, the exact timestamp, the reason for calling, the rule action taken, and the next step for your front desk. Escalated calls are flagged at the top of the queue.","Launch honesty: AI Staff is a new service currently onboarding its first 10 pilot clinics. There is no first client yet, no real clinic proof, no real voice recording, and no live calendar, email, payment, or EHR integration connected yet."]}],related:{route:"medical",label:"Read the Medical Playbook"}},
"zero-price":{eyebrow:"PLAYBOOKS",title:"How strict fee-table rules prevent phone pricing mistakes",answer:"Strict fee-table rules prevent pricing mistakes because AI Staff can only quote fees your clinic wrote down and approved.",sections:[
{h:"The Front-Desk Cost of Unverified Quotes",a:"An unverified phone quote creates friction the moment a patient arrives expecting a figure the exam does not support.",p:["When a caller receives an informal estimate, they anchor on it. If the clinical exam shows different needs, or insurance coverage differs from the assumption, the patient feels misled and the front desk absorbs the conflict. The quote was the problem, not the treatment.","A written fee table removes that failure mode at the source. The only numbers spoken on your line are numbers your clinic approved, for the exact services your clinic listed."]},
{h:"Building Your Approved Fee Sheet",a:"Your fee sheet lists exact, unambiguous fees for standard exams and consultations, such as $180 for a root canal consultation in our scripted demo.",p:["Clinics build the sheet during onboarding, service by service: new-patient exam, consultation types, follow-up visits, and any standard fee the front desk already quotes confidently today. Each entry is a single exact figure with no ranges and no conditions.","In the fictional scripted demo, Mrs. Sharma is quoted $180 for her root canal consultation because the fictional BrightSmile Dental placed that exact fee in its approved table. The same discipline applies to your real fee sheet."]},
{h:"Exact Phrasing for Unlisted Procedures",a:"For unlisted procedures, AI Staff states plainly that pricing requires an in-person clinical exam and logs the question for your team.",p:["Multi-visit restorative work, surgical procedures, and treatment plans depend on clinical findings that no phone call can establish. The approved phrasing explains this respectfully: the fee is confirmed by the clinician after examination, and the caller question is recorded with a callback number.","The caller is never left guessing, and your team receives the exact question in the call summary so billing can follow up with accurate information."]},
{h:"Insurance Network and Co-Pay Boundaries",a:"Accepted insurance plans are stated from your written list, while specific benefit verification requests are logged for your billing coordinator.",p:["AI Staff can confirm that your clinic lists a plan as accepted, using only your approved phrasing. It never verifies an individual caller eligibility, deductible, or co-pay amount on the call, because those answers require a live benefits check by your staff.","Every specific coverage question is captured in the summary with the caller details, so your billing coordinator works from an accurate queue each morning."]},
{h:"Auditability in Every Call Summary and Published Pricing",a:"Every fee quoted appears in the post-call summary, so your front desk can audit pricing accuracy call by call.",p:["The summary records the fee stated, the service it attached to, and the rule action taken. If a quote ever needs review, your team sees exactly what was said without replaying recordings.","Published pricing for AI Staff itself follows the same discipline. Pro is $999 per month. Core is $199 per month plus a $499 itemized one-time setup fee. The Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived. AI Staff is a new service with no first client yet."]}],related:{route:"demo",label:"See the Rule Enforced in the Demo"}},
"zero-diagnosis":{eyebrow:"PLAYBOOKS",title:"Keeping clinical judgment strictly with licensed human staff",answer:"Clinical judgment stays with licensed human staff on every call, and AI Staff is built to record and route symptoms, never to assess them.",sections:[
{h:"Why Voice Receptionists Must Never Diagnose",a:"Clinical triage requires licensed human evaluation, and automated software must never assess risk or recommend self-care.",p:["Diagnosis combines examination, history, and professional accountability. A voice receptionist has none of those. Any system that comments on symptom severity, likely causes, or home treatment steps outside its competence and puts patients at risk.","AI Staff is therefore designed with a hard boundary: it gathers scheduling information and approved facts, records symptom reports faithfully, and routes clinical content to humans. The boundary is structural, not a guideline the system can drift from."]},
{h:"Recognizing Symptom Keywords Calmly",a:"AI Staff listens neutrally when callers describe pain, swelling, bleeding, fever, or post-procedure discomfort, without offering medical opinions.",p:["Callers describe symptoms in their own words, often anxiously. AI Staff acknowledges the report calmly, confirms the callback number, and records the exact words used, the time of the call, and the service context.","It never mirrors a diagnosis back, never rates urgency in clinical terms, and never reassures a caller that a symptom can safely wait. Neutral, accurate recording is what your clinical team needs to prioritize the callback."]},
{h:"Immediate Human Triage Escalation",a:"Urgent callers route straight to your clinic designated on-call or front-desk clinical escalation path.",p:["Your clinic defines its escalation path during setup: which symptoms trigger it, which contact receives it during office hours, and which contact receives it after hours. When a trigger matches, the handoff happens immediately under that written rule.","The escalated call is flagged at the top of the summary queue with its timestamp, so a late-night report at 11:47 PM is the first item your team sees in the morning if the on-call path was not reached live."]},
{h:"Objective Symptom Recording in Call Summaries",a:"Summaries capture the patient exact words, callback number, and call timestamp so clinical staff can prioritize callbacks accurately.",p:["Objective recording means no interpretation layer. The summary states what the caller reported, in their phrasing, alongside verified contact details and the rule action taken.","Your clinicians then apply their own judgment with complete information. Nothing is softened, summarized into a diagnosis, or lost between the call and the callback."]},
{h:"Honest Launch Scope and Published Pricing",a:"AI Staff is a new service in its pilot stage, and its published pricing is identical on every page.",p:["Today there is no first client yet, no real clinic proof, no real voice recording, and no live calendar, email, payment, or EHR integration connected yet. Every scenario on this site is labelled fictional and scripted where it illustrates a call.","Published pricing: Pro is $999 per month. Core is $199 per month plus a $499 itemized one-time setup fee covering greeting scripting, fee-table mapping, escalation trigger setup, and live test-call verification. The Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived."]}],related:{route:"demo",label:"See the Escalation Branch in the Demo"}},
"pilot":{eyebrow:"PLAYBOOKS",title:"How the first-10-clinics paid pilot works",answer:"The paid pilot gives the first 10 clinics one month of live coverage for $199 with the $499 setup fee waived, configured hands-on and verified by live test calls.",sections:[
{h:"Why We Limit the Launch Cohort to 10 Clinics",a:"The cohort is limited to 10 clinics so every founding clinic receives hands-on rulebook configuration, a direct strategy call, and live test-call verification.",p:["A careful launch beats a fast one. Each pilot clinic gets its rulebook built with our team, its fee table mapped line by line, its escalation triggers configured with named contacts, and its forwarding verified on its existing line.","Limiting the cohort keeps that standard possible. When the first 10 places are filled, later clinics join on Core or Pro terms, and the pilot offer closes."]},
{h:"Exact Pilot Pricing: $199 First Month, Setup Waived",a:"Pilot clinics pay $199 for the first month with setup waived, compared with Core at $199 per month plus $499 setup and Pro at $999 per month.",p:["The $199 pilot month includes all four setup deliverables at no charge: custom clinic greeting scripting, approved consultation fee-table mapping, human escalation trigger setup, and live test-call verification. Core clinics pay the same $199 monthly rate plus the $499 itemized setup fee. Pro clinics pay $999 per month for full multi-window coverage, priority summaries, and ongoing rule updates.","At day 30, pilot clinics choose: continue on Core, upgrade to Pro, or cancel with zero long-term penalty. The choice is stated in the pilot agreement before the first call is answered."]},
{h:"Complete Launch Honesty",a:"AI Staff is new: there is no first client yet, no real clinic proof, no real voice recording, and no live integration connected yet.",p:["We state our stage plainly because clinic owners are trusting us with their phone line. There are no published client results, no borrowed testimonials, and no stock clinic photography anywhere on this site.","Calendar, email, and payment connections are future product work. The demo request form on this site sends your request directly to our team rather than triggering an automated calendar booking or payment checkout, and this website collects zero visitor data, analytics, or tracking today."]},
{h:"How Real Pilot Testimonials Will Be Collected Later",a:"Testimonials will be collected only after real use, only with explicit permission, and only through three questions answered in the clinic own words.",p:["The testimonial slot on the Pricing page stays intentionally empty today. After a pilot clinic has used the service in real operations, we will ask three questions: what was happening before, what changed, and who else might benefit.","The clinic answers in its own words, reviews the exact text, and grants explicit permission before anything is published. If permission is not granted, nothing appears. That is why the slot remains reserved rather than filled."]},
{h:"First-Hour Sequence After Joining",a:"Joining triggers six steps in exact order: agreement, invoice, welcome note, client portal, strategy call, and first test call live.",p:["The agreement arrives first with scope and operator contact details. The invoice follows, matching the $199 pilot terms exactly. The welcome note and intake checklist request your hours, greeting preferences, and fee sheet.","Your client portal workspace is then prepared, the strategy call is scheduled to map rules and escalation triggers, and the first live test call runs on your phone setup within the same first hour sequence. The seven-day go-live checklist carries your clinic from there to supervised activation."]}],related:{route:"pricing",label:"See Full Pricing"}},
"call-summary":{eyebrow:"PLAYBOOKS",title:"Anatomy of the post-call front-desk summary",answer:"Every covered call produces a five-field structured summary your front desk can scan in seconds and act on without replaying a recording.",sections:[
{h:"Why Structured Text Beats Long Voicemail Recordings",a:"Front-desk coordinators scan a five-field summary in about ten seconds instead of replaying muffled voicemail recordings.",p:["Voicemail forces your team to listen at speaking speed, rewind for numbers, and guess at names. A morning queue of fifteen messages can consume forty-five to ninety minutes before the first callback is even dialed.","A structured summary reverses that. The same information sits in fixed fields, in the same order, on every call, so coordinators sort, prioritize, and act immediately. Escalated calls are flagged at the top rather than buried mid-queue."]},
{h:"Five Standard Fields on Every Call Summary",a:"Every summary carries the same five fields: caller identity, timestamp, reason, rule action, and next step.",p:["Fixed fields make summaries predictable across hundreds of calls. Your team always knows where the callback number lives, where the fee quoted appears, and where the required action is stated."],list:["Field 1: Caller full name and verified callback number.","Field 2: Exact call timestamp, including after-hours calls such as 11:47 PM.","Field 3: Reason for calling and requested service.","Field 4: Rule action taken: consultation captured, question logged, or escalated to human staff.","Field 5: Required next step for the front desk."]},
{h:"Illustrative Summary Example (Fictional and Scripted)",a:"A fictional example shows Mrs. Sharma Tuesday 9:04 AM call as a clean five-field summary for front-desk follow-up.",p:["This example is fictional and scripted, with no audio recording. Caller: Mrs. Sharma, with a verified callback number recorded on the summary. Timestamp: Tuesday 9:04 AM. Reason: root canal consultation request. Rule action: consultation captured under the approved fee table, $180 quoted, appointment recorded for Thursday at 10:30 AM. Next step: front desk confirms the booking in the clinic schedule.","The front desk reads that in seconds and knows exactly what happened, what was promised, and what remains to do. Nothing depends on memory or on replaying a call."]},
{h:"Priority Flagging for Escalated Calls",a:"Escalated clinical and post-op summaries are flagged priority and placed at the top of the morning queue.",p:["When a call matches an escalation trigger, the summary carries a priority flag and the caller exact symptom words. Your team sees urgent items first, before routine consultation captures and general questions.","The flag also records the handoff action taken: which contact the escalation rule named, and whether the next step is a clinical callback, a billing follow-up, or a schedule decision for the office manager."]},
{h:"Honest Current Workflow and Published Pricing",a:"Summaries are delivered as structured text to your front desk today, without any claim of live EHR or calendar integration.",p:["We describe the current workflow exactly as it operates. Summaries are prepared from each covered call and delivered for your team to review and act on. We do not claim an EHR integration, a live calendar sync, or an automated booking engine that is not connected yet.","Published pricing is identical everywhere. Pro is $999 per month. Core is $199 per month plus a $499 itemized one-time setup fee. The Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived. AI Staff is a new service currently onboarding its first 10 pilot clinics."]}],related:{route:"how",label:"See How It Works"}},
"fit-dental":{eyebrow:"PRACTICE FIT",title:"AI Staff for independent US dental clinics",answer:"Independent dental clinics use AI Staff to answer consult, hygiene, and after-hours pain calls on their existing number under written rules.",sections:[
{h:"Operational Reality of Independent Dental Front Desks",a:"Independent dental front desks balance hygiene recalls, new-patient exams, insurance verification, and ringing phones with a lean reception team.",p:["A typical morning stacks check-ins, co-pay collection, insurance eligibility checks, and treatment plan discussions at one counter, while hygiene recall calls and new-patient inquiries ring on two lines. The coordinator serving the patient in front of them cannot also serve the caller on hold.","Coverage fits that reality without adding payroll. Your desk answers first whenever it is free, and AI Staff covers the overflow, lunch, and after-hours windows under your rulebook."]},
{h:"High-Value Dental Inquiries Lost After Hours",a:"Late-night toothache and consultation inquiries, including 11:47 PM calls, are captured before callers book with corporate chains down the street.",p:["After-hours dental callers are comparing practices in real time. A cracked tooth at 11:47 PM sends a patient to search results, and the first clinic that answers usually wins the consultation and the long-term patient relationship.","With forwarding active on your existing number, that caller reaches a calm voice answer in about a minute. Routine requests are captured for the morning, and urgent symptoms follow your escalation rule at any hour."]},
{h:"Dental Fee Sheet and Triage Alignment",a:"Only approved exam and consultation fees are quoted, such as the $180 consult example, while acute swelling or trauma escalates to human staff.",p:["Your fee sheet and your triage rules are configured together, so pricing discipline and clinical safety reinforce each other. Standard fees are quoted exactly as written. Complex treatment totals wait for an in-person exam.","Symptom reports are recorded in the caller own words and routed under your triggers. AI Staff never evaluates a dental symptom or offers dental advice."]},
{h:"Existing Phone Number Continuity",a:"Your established practice telephone number stays on your patient cards, listings, and signage, unchanged.",p:["Independent practices build years of recognition around one number. AI Staff operates behind that number through conditional call forwarding verified during onboarding, so returning patients dial the number they already know.","No new booking hotline is introduced, no listing needs updating, and your local search consistency stays intact."]},
{h:"Recommended Tiers and Launch Honesty",a:"Compare the tiers exactly as published: Paid Pilot $199 first month for the first 10 clinics with setup waived, Core $199 per month plus $499 setup, and Pro $999 per month.",p:["Most single-location dental clinics start with the Paid Pilot or Core. Multi-chair practices with heavy overflow usually choose Pro for full multi-window coverage and priority summaries.","Launch honesty: AI Staff is a new service with no first dental client yet, no real clinic proof, and no live calendar, email, or payment integration connected yet. Use the blank-start calculator with your own missed-call figures to judge the fit."]}],related:{route:"dental",label:"Read the Dental Playbook"}},
"fit-medical":{eyebrow:"PRACTICE FIT",title:"AI Staff for independent outpatient medical clinics",answer:"Outpatient medical clinics use AI Staff to capture routine scheduling calls while clinical, pharmacy, and lab calls route to human staff.",sections:[
{h:"Front-Desk Bottlenecks in Outpatient Practices",a:"Outpatient front desks manage patient intake, referral checks, co-pay collection, and incoming phone lines at the same counter, at the same time.",p:["Intake paperwork, eligibility verification, and referral documentation all compete with the ringing phone. When both coordinators are mid-verification, callers reach voicemail and many simply try the next practice.","Conditional forwarding covers those bottlenecks on your existing number. Routine inquiries are captured under your written rules, and your team works from structured summaries instead of a voicemail backlog."]},
{h:"Strict Clinical Safety Boundaries",a:"There is zero symptom diagnosis, zero medication advice, and immediate human escalation for urgent medical concerns.",p:["AI Staff never evaluates chest pain, fever, shortness of breath, medication side effects, or any other symptom. Reports are recorded objectively, with the caller exact words, callback number, and timestamp.","Your clinic defines its urgent triggers during setup, and matching calls follow your human triage path immediately, during office hours and after closing."]},
{h:"Separating Routine Scheduling from Clinical and Lab Calls",a:"Standard consultation inquiries are captured for scheduling, while pharmacy, lab, and physician calls are flagged for direct staff handling.",p:["The rulebook separates call types at the first check. New-patient and follow-up scheduling follows your provider blocks. Prescription requests, lab and imaging calls, and referring physician calls route to your clinical team.","Each summary states the rule action taken, so your staff can see at a glance which calls were captured, which were logged as questions, and which were escalated."]},
{h:"Lunch-Hour and Evening Coverage",a:"Patient calls are answered cleanly during midday closures and after 5:00 PM, under the same written rules as daytime calls.",p:["Working patients call during their own lunch break, exactly when many clinics switch to a lunch recording. Coverage answers those calls live, captures consultation requests, and delivers a summary your team reads at 1:30 PM.","Evening coverage runs to your approved schedule, including late-night inquiries. Urgent symptoms escalate under your rules at any hour, and routine requests wait in an organized morning queue."]},
{h:"Published Pricing and Pilot Availability",a:"Published pricing is identical everywhere: Pro is $999 per month, Core is $199 per month plus a $499 itemized setup fee, and the Paid Pilot is $199 for the first month for the first 10 clinics only, with setup waived.",p:["The pilot is open to independent outpatient medical clinics as part of the first 10 clinic launch cohort, with hands-on rulebook configuration and live test-call verification included.","Launch honesty: AI Staff is a new service with no first client yet, no real clinic proof, no real voice recording, and no live calendar, email, payment, or EHR integration connected yet."]}],related:{route:"medical",label:"Read the Medical Playbook"}},
"fit-solo":{eyebrow:"PRACTICE FIT",title:"Phone coverage for solo practitioners and small clinic teams",answer:"Solo and small practices get lunch, rush-hour, and after-hours coverage on their existing line without hiring additional front-desk staff.",sections:[
{h:"When One or Two Coordinators Wear Every Hat",a:"Small practices miss calls whenever reception steps into sterilization, room turnover, or billing verification.",p:["With one or two coordinators, every absence from the desk is a coverage gap. The same person who answers phones also turns over rooms, runs sterilization cycles, verifies insurance, and closes out billing. Ten minutes in the back office means ten minutes of unanswered rings.","AI Staff covers those exact gaps. Your team answers first when it is at the desk, and forwarding engages only after your chosen ring threshold, under your written rules."]},
{h:"Protecting Lunch Breaks Without Closing Your Phone Line",a:"Small teams take an uninterrupted midday break while calls are answered under clinic rules.",p:["Lunch is when working patients call, and it is also the only rest your small team gets. A lunch recording asks those callers to try again later, and most do not.","With coverage, the 12:00 PM to 1:30 PM window stays answered. Consultation requests are captured with name, callback number, and preferred time, and a concise summary is ready when your team returns."]},
{h:"Avoiding Overnight Payroll While Covering After Hours",a:"Evening and 11:47 PM calls are answered without hiring night staff or paying overnight payroll.",p:["A solo practice cannot staff a phone line around the clock, yet patient demand continues after dinner, on weekends, and late at night. Coverage answers those calls on your existing number for a flat published monthly rate.","Urgent symptoms follow your escalation rule at any hour, and routine inquiries arrive as an organized morning summary before your first patient."]},
{h:"Simple Seven-Day Setup Without IT Overhead",a:"Setup works through your existing clinic phone line in seven structured days, with no new hardware and no IT project.",p:["The go-live checklist runs from rulebook and greeting sign-off, through fee sheet and escalation configuration, to the carrier forwarding check and live test calls with your front-desk lead. Each step is verified with your team before activation.","Your number, your carrier, and your front-desk workflow stay in place. Forwarding rules are the only technical change, and they are tested before any patient call depends on them."]},
{h:"Framing Core and Paid Pilot Against Missed-Call Losses",a:"Solo practices use the blank-start calculator to compare $199 pilot and Core pricing against even one recovered consultation per week.",p:["Enter your own daytime and after-hours missed calls, your percentage of callers who book elsewhere, and your average visit value. The calculator shows the full multiplication in your numbers only, with no assumed industry averages.","Published pricing: the Paid Pilot is $199 for the first month, for the first 10 clinics only, with the $499 setup fee waived. Core is $199 per month plus the $499 itemized setup fee. Pro is $999 per month. AI Staff is a new service currently onboarding its first 10 pilot clinics."]}],related:{route:"pricing",label:"See Full Pricing"}},
"fit-multi-chair":{eyebrow:"PRACTICE FIT",title:"Managing peak-hour call overflow in multi-chair clinics",answer:"Multi-chair clinics use conditional rollover coverage so peak-hour surges stop pushing callers to voicemail, under one unified rulebook.",sections:[
{h:"Why Busy Multi-Chair Front Desks Still Drop Rollover Calls",a:"Even with two coordinators at reception, simultaneous check-ins, checkout treatment plans, and multi-line surges push callers to voicemail.",p:["More chairs means more arrivals per hour, more insurance verifications, and more checkout conversations happening at once. Call volume scales with chair count, while the front desk usually does not.","The result is a predictable pattern: first line answered, second line held, third line lost. Rollover coverage exists for exactly that third line."]},
{h:"Conditional Rollover Coverage on Your Existing Line",a:"Coverage steps in automatically when primary lines ring busy or unanswered past your chosen ring threshold.",p:["Your team keeps the first opportunity to answer. When every line is engaged or a call passes your threshold, conditional forwarding routes it to AI Staff on the same clinic number, with no dropped connection.","Thresholds are set per window, so the busy morning surge, the lunch hour, and the evening schedule can each follow the pattern your office manager chose."]},
{h:"Consistent Rule Enforcement Across Providers",a:"One unified clinic rulebook, fee sheet, and escalation protocol applies across the entire practice and every provider.",p:["Multi-provider practices struggle with consistency: different coordinators quote fees differently and apply scheduling rules unevenly. A single written rulebook ends that variation for covered calls.","Every covered call uses the same approved greeting, the same fee table, the same visit durations per provider, and the same escalation triggers, regardless of which chair or clinician the caller asks about."]},
{h:"Organized Morning Summaries for High-Volume Desks",a:"Reception leads receive a clean, itemized list of overnight and rollover calls before the morning huddle.",p:["High-volume desks cannot start the day replaying voicemail. The morning summary list shows every covered call with caller, timestamp, reason, action taken, and next step, with escalated calls flagged first.","Reception leads assign callbacks and confirmations from that list in minutes, and the huddle starts with a complete picture of overnight demand."]},
{h:"Why Multi-Chair Practices Choose Pro at $999 per Month",a:"Pro provides full multi-window coverage, priority summaries, and ongoing rule updates, alongside the Core and Paid Pilot options.",p:["Pro is $999 per month and is built for practices where overflow happens in every window: morning surges, lunch, chair-side bottlenecks, evenings, and weekends. It includes the custom rulebook, human escalation routing, priority front-desk summaries, and ongoing rule updates as schedules evolve.","For comparison, Core is $199 per month plus a $499 itemized one-time setup fee, and the Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived. Launch honesty: AI Staff is a new service with no first client yet and no fabricated performance figures."]}],related:{route:"pricing",label:"See Full Pricing"}},
"fit-after-hours":{eyebrow:"PRACTICE FIT",title:"Dedicated after-hours phone coverage for evenings and weekends",answer:"After-hours coverage answers evening, night, and weekend calls on your existing number under your written rules, with urgent escalation at any hour.",sections:[
{h:"What Happens When Patients Search After 5:00 PM",a:"Evening and weekend callers dial multiple clinics until someone answers, and the first answer usually wins the patient.",p:["Patients research care after work, after dinner, and on weekend afternoons. A clinic that closes its phone line at 5:00 PM is invisible during the hours when many new patients are actively choosing where to book.","Coverage keeps your existing number answered through those hours. Callers hear your approved greeting and your reopening hours, and consultation requests are captured for the morning instead of lost overnight."]},
{h:"The 11:47 PM Call Standard",a:"An 11:47 PM inquiry is answered in about a minute under clinic rules rather than waiting until morning in a voicemail box.",p:["This comparison is illustrative and comes from our fictional, scripted walkthrough. Without coverage, an 11:47 PM caller hears four rings, reaches voicemail, and books with a competing clinic by 11:51 PM. With coverage, the same call is answered on the existing line, details are captured, and a clean summary is ready before 8:00 AM.","There is no real voice recording behind this standard yet. AI Staff is a new service, and the walkthrough is labelled fictional and scripted so clinics can inspect the design honestly."]},
{h:"Weekend and Holiday Schedule Rules",a:"Weekend and holiday callers receive your accurate reopening hours while Monday morning consultation requests are captured.",p:["Your rulebook carries your exact weekend and holiday schedule, including federal holiday closures and special training days. Callers hear when you reopen, not a generic carrier message.","Consultation requests left over the weekend are organized into the Monday morning summary, so your team starts the week with the full queue in priority order."]},
{h:"After-Hours Urgent Escalation Guardrails",a:"Urgent clinical symptoms after closing follow your clinic exact written escalation rules, with no diagnosis and no advice.",p:["Your clinic names its after-hours triggers and its on-call contact during setup. Acute pain, swelling, bleeding, trauma, and post-op concerns route under that rule immediately, at 11:47 PM exactly as at noon.","AI Staff records symptom reports in the caller own words and never evaluates them. Clinical judgment stays with your licensed staff around the clock."]},
{h:"Separate After-Hours Tracking in the Calculator and Pricing",a:"The Missed-Call Calculator tracks after-hours missed calls on a separate input line, so evening losses are visible apart from daytime losses.",p:["Enter your after-hours missed calls per week on the dedicated line, alongside daytime missed calls, the share of callers who book elsewhere, and your average visit value. The calculator shows the step-by-step multiplication in tabular numbers, using only your figures.","Published pricing: Pro is $999 per month, Core is $199 per month plus a $499 itemized one-time setup fee, and the Paid Pilot is $199 for the first month, for the first 10 clinics only, with setup waived."]}],related:{route:"coverage",label:"Read the Coverage Notes"}},
"fit-lunch":{eyebrow:"PRACTICE FIT",title:"Seamless midday phone coverage during clinic lunch hours",answer:"Lunch-hour coverage answers your line live from 12:00 PM to 1:30 PM under your rules, captures midday consultations, and hands your team a clean summary at 1:30 PM.",sections:[
{h:"The 12:00 PM to 1:30 PM Patient Calling Peak",a:"Working patients call during their lunch break at the exact time clinics lock the front desk, making midday a daily loss window.",p:["Teachers, office workers, and parents handle personal errands between 12:00 PM and 1:30 PM, including booking dental exams and medical visits. That is precisely when many independent clinics switch phones to a lunch recording or run a single coordinator for the whole office.","A caller who hears a closed-for-lunch message rarely retries in the afternoon. They book with the practice that answered, and the consultation is gone before your team returns."]},
{h:"Replacing Automated Lunch Recordings with Live Voice Reception",a:"Callers are answered warmly under your rules instead of being asked to call back later.",p:["Coverage answers with your approved clinic greeting, states your hours accurately, and handles the request in the same call. Your front desk still answers first if a coordinator is at the desk: forwarding engages only after your chosen ring delay.","The caller experience is a conversation, not a recording, and every midday call ends with a structured summary for your team."]},
{h:"Capturing Midday Consultation Requests Cleanly",a:"Midday requests are captured with caller name, callback number, requested visit type, and preferred time slot while your staff rest.",p:["The capture follows the same ten checks as any covered call: greeting verification, intent check, fee-table verification, callback number read-back, and appointment detail confirmation.","Fees are quoted only from your approved table, clinical questions are logged or escalated under your rules, and nothing is improvised while your team is at lunch."]},
{h:"Smooth 1:30 PM Handoff Back to Reception",a:"Concise midday summaries are delivered so your team resumes afternoon operations without a voicemail backlog.",p:["At 1:30 PM, your coordinators return to a short, organized list: who called, what they requested, what was captured, and what needs a human next step. There are no recordings to replay and no phone tag to start the afternoon.","Escalated midday calls are flagged at the top of that list, so urgent follow-ups happen before routine confirmations."]},
{h:"Published Pricing and First-Hour Onboarding",a:"Published pricing is identical everywhere: Pro $999 per month, Core $199 per month plus $499 itemized setup, and Paid Pilot $199 for the first month for the first 10 clinics only, with setup waived.",p:["Clinics that join start with the first-hour sequence: agreement, invoice, welcome note, client portal, strategy call, and first test call live. Lunch windows and ring thresholds are mapped on the strategy call and verified during the seven-day go-live.","Launch honesty: AI Staff is a new service currently onboarding its first 10 pilot clinics, with no first client yet, no real clinic proof, and no live calendar, email, or payment integration connected yet."]}],related:{route:"coverage",label:"Read the Coverage Notes"}}
};
function renderResource(name){
  var r=RESOURCES[name];if(!r)return;
  document.getElementById("resourceEyebrow").textContent=r.eyebrow;
  document.getElementById("resourceTitle").textContent=r.title;
  document.getElementById("resourceAnswer").textContent=r.answer;
  var html="";
  (r.sections||[]).forEach(function(sec,i){
    html+='<section class="resource-section"><p class="guide-section-num tabular">SECTION '+String(i+1).padStart(2,"0")+'</p><h2>'+esc(sec.h)+'</h2><p class="resource-answer-line">'+esc(sec.a)+'</p>';
    (sec.p||[]).forEach(function(par){html+="<p>"+esc(par)+"</p>";});
    if(sec.list){html+="<ul>"+sec.list.map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul>";}
    html+="</section>";
  });
  if(r.list){html+="<ul>"+r.list.map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul>";}
  if(r.body){html+=r.body.map(function(par){return "<p>"+esc(par)+"</p>";}).join("");}
  document.getElementById("resourceBody").innerHTML=html;
  var links='<a href="#/book-demo" class="btn btn-primary" data-route="book">Book a 15-Minute Demo</a>';
  if(r.related){links+='<a href="#/" class="btn btn-secondary" data-route="'+r.related.route+'">'+esc(r.related.label)+'</a>';}
  links+='<a href="#/library" class="btn btn-secondary" data-route="library">Browse All Guides and Playbooks</a>';
  document.getElementById("resourceLinks").innerHTML=links;
}

/* ---------- ROUTER ---------- */
var pages={home:"page-home",demo:"page-demo",calculator:"page-calculator",how:"page-how-it-works",pricing:"page-pricing",faq:"page-faq",book:"page-book-demo",about:"page-about",blog:"page-blog",library:"page-library",dental:"page-dental-playbook",medical:"page-medical-playbook",coverage:"page-coverage",terms:"page-terms",privacy:"page-privacy",cookies:"page-cookies",notfound:"page-404"};
for(var pk in RESOURCES){pages[pk]="page-resource";}
pages["phone-line"]="page-guide-1";
pages["guide-voice"]="page-guide-2";
pages["guide-windows"]="page-guide-3";
pages["guide-anatomy"]="page-guide-4";
pages["guide-pricing"]="page-guide-5";
var currentPage="home";
var enteredOnce=false;
function showPage(name){
  currentPage=name;
  if(name!=="demo"&&typeof stopVoiceDemo==="function")stopVoiceDemo();
  var seen={};
  for(var k in pages){var pid=pages[k];if(!seen[pid]){seen[pid]=1;document.getElementById(pid).hidden=true;}}
  var targetEl=document.getElementById(pages[name]);if(targetEl)targetEl.hidden=false;
  if(name==="book"&&typeof thanksShown!=="undefined"&&thanksShown&&(location.hash||"").indexOf("thanks")===-1){renderForm({name:"",clinicName:"",role:"",clinicType:"Independent dental clinic",workEmail:"",clinicPhone:"",missedCallWindow:WINDOWS[0],weeklyMissedCalls:"",packageInterest:PACKAGES[0]},{},false,null);}
  if(RESOURCES[name]&&pages[name]==="page-resource")renderResource(name);
  if(GUIDE_PAGES.indexOf(name)!==-1){setupGuideSpy();}
  document.title=TITLES[name]||(RESOURCES[name]?RESOURCES[name].title+" | AI Staff":TITLES.home);
  var descText=DESCRIPTIONS[name]||(RESOURCES[name]?RESOURCES[name].answer:"");
  var metaDesc=document.querySelector('meta[name="description"]');
  if(metaDesc&&descText)metaDesc.setAttribute("content",descText);
  var ogTitle=document.querySelector('meta[property="og:title"]');
  if(ogTitle)ogTitle.setAttribute("content",document.title);
  var ogDesc=document.querySelector('meta[property="og:description"]');
  if(ogDesc&&descText)ogDesc.setAttribute("content",descText);
  var canon=document.getElementById("canonicalLink");
  /* This site is one published page with hash-based views, so the canonical
     URL stays the site root. A canonical carrying a # fragment is ignored
     by search engines, so route changes never rewrite it. */
  if(canon){canon.setAttribute("href","/");}
  var navLinks=document.querySelectorAll(".desktop-nav a[data-route]");
  Array.prototype.forEach.call(navLinks,function(a){
    if(a.getAttribute("data-route")===name){a.setAttribute("aria-current","page");}
    else{a.removeAttribute("aria-current");}
  });
  var dock=document.getElementById("mobileDock");
  if(dock){dock.style.display=(name==="book"||name==="notfound")?"none":"";}
  closeDrawer();
  window.scrollTo(0,0);
  /* Re-run the single calm content reveal on each route change. The first
     call is skipped because the class is already in the markup and the CSS
     animation covers the initial load. Header and footer never animate. */
  var mainEl=document.getElementById("main-content");
  if(mainEl&&enteredOnce){mainEl.classList.remove("page-enter");void mainEl.offsetWidth;mainEl.classList.add("page-enter");}
  enteredOnce=true;
}
function goPage(name){
  var special={home:"",how:"how-it-works",book:"book-demo",dental:"dental-playbook",medical:"medical-playbook","phone-line":"guides/existing-phone-line","guide-voice":"guides/existing-phone-line/voice-vs-chat","guide-windows":"guides/existing-phone-line/coverage-windows","guide-anatomy":"guides/existing-phone-line/call-anatomy","guide-pricing":"guides/existing-phone-line/pricing-and-onboarding"};
  var slug=(name in special)?special[name]:name;
  var hash="#/"+slug;
  if(location.hash!==hash){history.pushState(null,"",hash);}
  showPage(name);
}
function scrollToId(id){
  var el=document.getElementById(id);
  if(el){el.scrollIntoView({behavior:"smooth"});}
}
function goAnchor(id){
  var map={"book-demo":"book","demo":"demo","calculator":"calculator","pricing":"pricing","faq":"faq","process":"how","jobs":"how","proof":"demo","hero":"home"};
  goPage(map[id]||"home");
}
var GUIDE_PAGES=["phone-line","guide-voice","guide-windows","guide-anatomy","guide-pricing"];
var GUIDE_IDS=["p1-journey","p1-number-trust","p1-time","p1-revenue","p1-stress","p1-outcomes","p2-contact","p2-chat-fails","p2-comparison","p2-myth","p2-calm-voice","p3-morning","p3-lunch","p3-chairside","p3-after-hours","p3-closures","p4-ring","p4-answer","p4-book","p4-followup","p4-walkthrough","p5-price-rule","p5-diagnosis-rule","p5-launch-facts","p5-pricing","p5-first-hour","p5-seven-days"];
var guideObserver=null;
function setGuideActive(id){
  var links=document.querySelectorAll("[data-guide-link]");
  Array.prototype.forEach.call(links,function(a){
    var on=a.getAttribute("data-guide-link")===id;
    if(on){a.classList.add("is-active");a.setAttribute("aria-current","true");}
    else{a.classList.remove("is-active");a.removeAttribute("aria-current");}
  });
}
function setupGuideSpy(){
  if(guideObserver){guideObserver.disconnect();guideObserver=null;}
  if(!("IntersectionObserver" in window))return;
  guideObserver=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){setGuideActive(en.target.id);}});
  },{rootMargin:"-96px 0px -55% 0px",threshold:0});
  GUIDE_IDS.forEach(function(id){var el=document.getElementById(id);if(el)guideObserver.observe(el);});
  for(var gi=0;gi<GUIDE_IDS.length;gi++){var gel2=document.getElementById(GUIDE_IDS[gi]);if(gel2&&gel2.offsetParent!==null){setGuideActive(GUIDE_IDS[gi]);break;}}
}
document.addEventListener("click",function(e){
  var g=e.target.closest?e.target.closest("a[data-guide-link]"):null;
  if(!g)return;
  e.preventDefault();
  var id=g.getAttribute("data-guide-link");
  var el=document.getElementById(id);
  if(el){el.scrollIntoView({behavior:"smooth",block:"start"});setGuideActive(id);}
});
function routeFromHash(){
  var h=location.hash||"";
  if(h.charAt(1)!=="/"&&GUIDE_IDS.indexOf(h.slice(1))!==-1&&GUIDE_PAGES.indexOf(currentPage)!==-1){var gel=document.getElementById(h.slice(1));if(gel)gel.scrollIntoView();return;}
  if(h.indexOf("#/book-demo/thanks")===0){showPage("book");renderThanks();return;}
  var routes={"#/demo":"demo","#/calculator":"calculator","#/how-it-works":"how","#/pricing":"pricing","#/faq":"faq","#/book-demo":"book","#/about":"about","#/blog":"blog","#/library":"library","#/dental-playbook":"dental","#/medical-playbook":"medical","#/coverage":"coverage","#/terms":"terms","#/privacy":"privacy","#/cookies":"cookies","#/phone-line":"phone-line","#/guides/existing-phone-line":"phone-line","#/guides/existing-phone-line/voice-vs-chat":"guide-voice","#/guides/existing-phone-line/coverage-windows":"guide-windows","#/guides/existing-phone-line/call-anatomy":"guide-anatomy","#/guides/existing-phone-line/pricing-and-onboarding":"guide-pricing","#/guides/clinic-rules-and-escalation":"rules-escalation","#/guides/after-hours-and-lunch-coverage":"coverage","#/guides/first-7-days":"go-live","#/guides/first-hour":"first-hour","#/guides/setup-breakdown":"setup-breakdown","#/playbooks/dental-clinics":"dental-notes","#/playbooks/medical-clinics":"medical-notes","#/playbooks/zero-price-improvisation":"zero-price","#/playbooks/zero-clinical-diagnosis":"zero-diagnosis","#/playbooks/first-10-clinics-pilot":"pilot","#/playbooks/call-summary-format":"call-summary","#/fit/independent-dental":"fit-dental","#/fit/outpatient-medical":"fit-medical","#/fit/solo-and-small-practices":"fit-solo","#/fit/multi-chair-clinics":"fit-multi-chair","#/fit/after-hours-coverage":"fit-after-hours","#/fit/lunch-hour-coverage":"fit-lunch"};
  for(var rk in RESOURCES){routes["#/"+rk]=rk;}
  if(routes[h]){showPage(routes[h]);return;}
  if(h==="#/"||h===""||h==="#"){showPage("home");return;}
  if(h.indexOf("#/")===0){showPage("notfound");return;}
  var legacy={"demo":"demo","calculator":"calculator","pricing":"pricing","faq":"faq","book-demo":"book","process":"how","jobs":"how","proof":"demo","hero":"home"};
  var id=h.slice(1);
  if(legacy[id]){showPage(legacy[id]);return;}
  showPage("home");
}
window.addEventListener("hashchange",routeFromHash);

/* Anchor + route link handling (keeps hash router in sync) */
document.addEventListener("click",function(e){
  var a=e.target.closest?e.target.closest("a[data-anchor],a[data-route],a[data-pricing]"):null;
  if(!a)return;
  if(a.hasAttribute("data-pricing")){
    e.preventDefault();
    var pkg=a.getAttribute("data-pricing");
    setPackage(pkg);
    goPage("book");
    setTimeout(function(){var n=document.getElementById("demo-name");if(n)n.focus();},400);
    return;
  }
  if(a.hasAttribute("data-anchor")){
    e.preventDefault();
    goAnchor(a.getAttribute("data-anchor"));
    return;
  }
  if(a.hasAttribute("data-route")){
    /* same-tab route navigation handled here so the view switches without a reload */
    e.preventDefault();
    goPage(a.getAttribute("data-route"));
    if(a.getAttribute("data-route")==="book"){setTimeout(function(){var n=document.getElementById("demo-name");if(n)n.focus();},400);}
  }
});

/* ---------- MOBILE DRAWER ---------- */
var menuBtn=document.getElementById("menuBtn");
var drawer=document.getElementById("mobile-nav-drawer");
var drawerOpen=false;
function closeDrawer(){drawerOpen=false;if(drawer)drawer.hidden=true;if(menuBtn){menuBtn.setAttribute("aria-expanded","false");menuBtn.textContent="Menu";}}
if(menuBtn){menuBtn.addEventListener("click",function(){drawerOpen=!drawerOpen;drawer.hidden=!drawerOpen;menuBtn.setAttribute("aria-expanded",String(drawerOpen));menuBtn.textContent=drawerOpen?"Close":"Menu";});}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&drawerOpen)closeDrawer();});
if(drawer){drawer.addEventListener("click",function(e){if(e.target.closest("a"))closeDrawer();});}

/* ---------- STICKY DOCK VISIBILITY ---------- */
/* Dock visibility is handled in showPage: the dock is hidden on the
   book-demo and 404 pages, where its button would duplicate the page
   content, and shown on every other page. (An earlier observer block
   watched a "book-demo" element that does not exist in this draft, so
   it never ran; it has been removed rather than left as dead code.) */

/* ---------- CORE JOBS & CHECKS LISTS ---------- */
/* These lists are core page content and are always visible. They are never
   pre-hidden for a scroll-triggered reveal, so the Six Core Jobs and the
   Ten Per-Call Checks render in full on load, in screenshots, and for
   every visitor regardless of scroll position or observer support. */
[document.getElementById("jobsList"),document.getElementById("checksList")].forEach(function(el){if(el)el.setAttribute("data-visible","true");});
/* Skip link: jump focus to main content */
document.getElementById("skipLink").addEventListener("click",function(e){e.preventDefault();var m=document.getElementById("main-content");if(m){m.focus();m.scrollIntoView();}});

/* ---------- SCRIPTED DEMO ---------- */
var activeChapter=1,isEscalated=false;
var tablist=document.getElementById("demoTablist");
CHAPTERS.forEach(function(ch,idx){
  var b=document.createElement("button");
  b.type="button";b.setAttribute("role","tab");b.id="demo-tab-"+ch.id;b.className="demo-tab";
  b.innerHTML='<span class="tabular">'+ch.code+'</span><span>'+ch.label+'</span>';
  b.addEventListener("click",function(){activeChapter=ch.id;renderDemo();});
  b.addEventListener("keydown",function(e){
    if(e.key==="ArrowRight"){e.preventDefault();var n=(idx+1)%CHAPTERS.length;activeChapter=CHAPTERS[n].id;renderDemo();var t=tablist.children[n];if(t)t.focus();}
    else if(e.key==="ArrowLeft"){e.preventDefault();var p=(idx-1+CHAPTERS.length)%CHAPTERS.length;activeChapter=CHAPTERS[p].id;renderDemo();var t2=tablist.children[p];if(t2)t2.focus();}
  });
  tablist.appendChild(b);
});
function renderDemo(){
  var ch=CHAPTERS.filter(function(c){return c.id===activeChapter;})[0]||CHAPTERS[0];
  document.getElementById("demoProgressLabel").textContent="CHAPTER "+String(activeChapter).padStart(2,"0")+" OF 04 | "+ch.label;
  document.getElementById("demoProgressFill").style.width=((activeChapter/4)*100)+"%";
  Array.prototype.forEach.call(tablist.children,function(btn,i){
    var sel=CHAPTERS[i].id===activeChapter;
    btn.setAttribute("aria-selected",String(sel));btn.tabIndex=sel?0:-1;
  });
  document.getElementById("demoPanel").setAttribute("aria-labelledby","demo-tab-"+ch.id);
  document.getElementById("demoTimestamp").textContent=ch.timestamp;
  document.getElementById("demoTitle").textContent=ch.title;
  document.getElementById("demoContext").textContent=ch.context;
  var escBox=document.getElementById("demoEscalationBox");
  if(activeChapter===2){
    escBox.innerHTML='<div class="escalation-toggle-box"><div><strong>Human Control Preview:</strong> <span>'+(isEscalated?"Showing urgent symptom escalation branch":"Showing standard consult branch")+'</span></div><button type="button" class="btn btn-secondary btn-sm" id="escToggle" aria-pressed="'+isEscalated+'">Preview Human Clinical Escalation Branch</button></div>';
    document.getElementById("escToggle").addEventListener("click",function(){isEscalated=!isEscalated;renderDemo();});
  }else{escBox.innerHTML="";}
  var dlg=document.getElementById("demoDialogue");
  if(activeChapter!==4){
    var entries=(activeChapter===2&&isEscalated)?ESC_DIALOGUE:ch.dialogue;
    var html=entries.map(function(line){
      return '<div class="dialogue-bubble'+(line.speaker==="AI Staff"?" dialogue-bubble--ai":"")+'"><div class="dialogue-speaker">'+esc(line.speaker)+'</div><p>'+esc(line.text)+'</p></div>';
    }).join("");
    if(activeChapter===2&&isEscalated){html+='<div class="escalation-banner" role="status">'+esc(ESC_BANNER)+'</div>';}
    dlg.innerHTML=html;
  }else{
    dlg.innerHTML='<div class="demo-context-strip"><strong>Front-Desk Summary Log:</strong> Caller: Mrs. Sharma | Reason: Root canal consult | Escalation: None | Outcome: Confirmed Thursday 10:30 AM</div>'
    +'<div class="booking-artifact"><div class="booking-artifact-header">BOOKING CONFIRMATION ARTIFACT | FICTIONAL DEMO OUTPUT</div><div class="booking-artifact-grid">'
    +'<div><div class="artifact-label">Patient Name</div><div class="artifact-value">Mrs. Sharma</div></div>'
    +'<div><div class="artifact-label">Service</div><div class="artifact-value">Root canal (Root canal consult)</div></div>'
    +'<div><div class="artifact-label">Appointment Time</div><div class="artifact-value tabular">Thursday 10:30 AM</div></div>'
    +'<div><div class="artifact-label">Approved Fee</div><div class="artifact-value tabular">$180</div></div>'
    +'<div><div class="artifact-label">Clinic</div><div class="artifact-value">BrightSmile Dental (Fictional Walkthrough)</div></div>'
    +'</div></div>';
  }
  var rulesHtml=RULES.map(function(rule){
    var isEsc=rule.code==="RULE 03";
    var triggered=isEsc&&activeChapter===2&&isEscalated;
    var status=isEsc?(triggered?"TRIGGERED":"ARMED"):"LOCKED";
    return '<div class="rule-card"><div class="rule-header-row"><div class="rule-code">'+rule.code+' ('+rule.title+')</div><span class="rule-status-tag'+(triggered?" rule-status-tag--triggered":"")+'">'+status+'</span></div><p class="numbered-detail">'+esc(rule.detail)+'</p></div>';
  }).join("");
  document.getElementById("demoRules").innerHTML=rulesHtml;
  document.getElementById("demoPrev").disabled=(activeChapter===1);
  document.getElementById("demoNext").disabled=(activeChapter===4);
}
document.getElementById("demoPrev").addEventListener("click",function(){if(activeChapter>1){activeChapter--;renderDemo();}});
document.getElementById("demoNext").addEventListener("click",function(){if(activeChapter<4){activeChapter++;renderDemo();}});
document.getElementById("demoReplay").addEventListener("click",function(){activeChapter=1;isEscalated=false;renderDemo();});
renderDemo();

/* ---------- CALCULATOR ---------- */
function parseNN(raw){var t=String(raw).trim();if(t==="")return null;var p=Number(t);if(!isFinite(p))return null;return Math.max(0,p);}
function fmtInt(n){return Math.round(n).toLocaleString("en-US");}
var calcIds=["calc-open-weekly","calc-after-weekly","calc-lost-pct","calc-visit-value"];
function renderCalc(){
  var openW=parseNN(document.getElementById("calc-open-weekly").value);
  var afterW=parseNN(document.getElementById("calc-after-weekly").value);
  var lostP=parseNN(document.getElementById("calc-lost-pct").value);
  var visitV=parseNN(document.getElementById("calc-visit-value").value);
  if(lostP!==null)lostP=Math.min(100,lostP);
  var all=openW!==null&&afterW!==null&&lostP!==null&&visitV!==null;
  var ledger=document.getElementById("calcLedger");
  if(!all){ledger.innerHTML='<p class="numbered-detail">Type your clinic numbers into the four fields to display the step-by-step multiplication line and monthly loss.</p>';return;}
  var openM=openW*4.33,afterM=afterW*4.33,totalM=openM+afterM;
  var lostPatients=totalM*(lostP/100),monthlyLoss=lostPatients*visitV,annualLoss=monthlyLoss*12;
  var html='<div class="calc-summary-strip">'
  +'<div class="calc-summary-metric"><div class="artifact-label">Patients Lost / Mo</div><div class="calc-summary-value tabular">'+lostPatients.toFixed(1)+'</div></div>'
  +'<div class="calc-summary-metric"><div class="artifact-label">Monthly Loss</div><div class="calc-summary-value calc-summary-value--alert tabular">$'+fmtInt(monthlyLoss)+'</div></div>'
  +'<div class="calc-summary-metric"><div class="artifact-label">Annual Impact</div><div class="calc-summary-value calc-summary-value--alert tabular">$'+fmtInt(annualLoss)+'</div></div></div>'
  +'<ul class="calc-formula-list">'
  +'<li class="calc-formula-line">'+openW+' open-hours missed/wk × 4.33 weeks = '+openM.toFixed(1)+' open-hours missed calls/month</li>'
  +'<li class="calc-formula-line">'+afterW+' after-hours missed/wk × 4.33 weeks = '+afterM.toFixed(1)+' after-hours missed calls/month</li>'
  +'<li class="calc-formula-line">'+openM.toFixed(1)+' open-hours + '+afterM.toFixed(1)+' after-hours = '+totalM.toFixed(1)+' total missed calls/month</li>'
  +'<li class="calc-formula-line">'+totalM.toFixed(1)+' missed calls × ('+lostP+'% ÷ 100) = '+lostPatients.toFixed(1)+' lost patients/month</li>'
  +'<li class="calc-formula-line">'+lostPatients.toFixed(1)+' lost patients × $'+visitV.toLocaleString("en-US")+' = $'+fmtInt(monthlyLoss)+' per month</li>'
  +'<li class="calc-formula-line">$'+fmtInt(monthlyLoss)+'/month × 12 months = $'+fmtInt(annualLoss)+' per year</li></ul>';
  if(monthlyLoss>0){html+='<div class="calc-callout">Based on your own numbers, $'+fmtInt(monthlyLoss)+' per month is walking across the street. Core is $199 per month plus a $499 one-time setup fee, or $199 for your first month with setup waived in our 10-clinic Paid Pilot.</div>';}
  ledger.innerHTML=html;
}
calcIds.forEach(function(id){document.getElementById(id).addEventListener("input",renderCalc);});
renderCalc();

/* ---------- DEMO REQUEST FORM (plain HTML POST via FormSubmit to the team inbox) ---------- */
var selectedPackageValue=PACKAGES[0];
var thanksShown=false;
function thanksUrl(ref){
  /* FormSubmit requires _next as an absolute URL. document.baseURI is the
     address this page was served from, so the redirect returns the visitor
     to this page's own thank-you state wherever the page is hosted. */
  var base=(document.baseURI||"").split("#")[0].split("?")[0];
  return base+(ref?("?ref="+encodeURIComponent(ref)):"")+"#/book-demo/thanks";
}
function validateField(field,value){
  var t=String(value).trim();
  if(field==="name")return t.length===0?"Please enter your name.":undefined;
  if(field==="clinicName")return t.length===0?"Please enter your clinic name.":undefined;
  if(field==="workEmail"){if(t.length===0)return "Please enter your work email.";if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return "Please enter a valid email address.";return undefined;}
  if(field==="clinicPhone"){if(t.length===0)return "Please enter your clinic phone number.";var d=t.replace(/\D/g,"");if(d.length<10||d.length>11)return "Please enter a valid 10-digit US clinic phone number.";return undefined;}
  return undefined;
}
function fieldGroup(id,label,inner,errId,errText){
  return '<div class="field-group"><label for="'+id+'" class="field-label">'+label+'</label>'+inner+(errText?'<span id="'+errId+'" class="field-error" role="alert">'+esc(errText)+'</span>':"")+'</div>';
}
function renderForm(values,errors,submitting,submitError){
  thanksShown=false;
  var wrap=document.getElementById("formWrap");
  var winOpts=WINDOWS.map(function(o){return '<option value="'+esc(o)+'"'+(values.missedCallWindow===o?" selected":"")+'>'+esc(o)+'</option>';}).join("");
  var pkgOpts=PACKAGES.map(function(o){return '<option value="'+esc(o)+'"'+(values.packageInterest===o?" selected":"")+'>'+esc(o)+'</option>';}).join("");
  function inv(f){return errors&&errors[f]?' aria-invalid="true"':"";}
  function desc(f,eid){return errors&&errors[f]?' aria-describedby="'+eid+'"':"";}
  wrap.innerHTML='<div class="demo-form-card"><div class="form-disclosure">Submitting this form sends your demo request directly to the AI Staff team inbox at aistaff.clinic@gmail.com, and you will receive an automatic confirmation email. Because we do not claim instant automated calendar booking before our calendar integration is live, we reply personally with your 15-minute live test-call times.</div><p class="form-patient-note">We never ask for patient details.</p>'
  +'<form id="demoForm" action="https://formsubmit.co/aistaff.clinic@gmail.com" method="POST" novalidate aria-labelledby="book-demo-heading">'
  +'<input type="hidden" name="_subject" value="New demo request - AI Staff" />'
  +'<input type="hidden" name="_next" id="demo-next" value="'+esc(thanksUrl(""))+'" />'
  +'<input type="hidden" name="_template" value="table" />'
  +'<input type="hidden" name="_autoresponse" value="Thanks, we got your demo request. We will reply from aistaff.clinic@gmail.com within one working day." />'
  +'<input type="hidden" name="Reference ID" id="demo-ref" value="" />'
  +'<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true" />'
  +'<div class="form-grid">'
  +'<div class="form-grid form-grid--two">'
  +fieldGroup("demo-name",'Your Name <span aria-hidden="true">*</span>','<input id="demo-name" name="Contact Name" type="text" autocomplete="name" required class="field-input" value="'+esc(values.name)+'"'+inv("name")+desc("name","demo-name-error")+' />',"demo-name-error",errors?errors.name:null)
  +fieldGroup("demo-clinic",'Clinic Name <span aria-hidden="true">*</span>','<input id="demo-clinic" name="Clinic Name" type="text" autocomplete="organization" required class="field-input" value="'+esc(values.clinicName)+'"'+inv("clinicName")+desc("clinicName","demo-clinic-error")+' />',"demo-clinic-error",errors?errors.clinicName:null)
  +'</div>'
  +'<div class="form-grid form-grid--two">'
  +'<div class="field-group"><label for="demo-role" class="field-label">Your Role at the Clinic</label><input id="demo-role" name="Role" type="text" autocomplete="organization-title" class="field-input" value="'+esc(values.role||"")+'" placeholder="Owner, office manager, front-desk lead" /></div>'
  +'<div class="field-group"><label for="demo-type" class="field-label">Clinic Type</label><select id="demo-type" name="Clinic Type" class="field-select"><option value="Independent dental clinic"'+(values.clinicType==="Independent dental clinic"?" selected":"")+'>Independent dental clinic</option><option value="Outpatient medical clinic"'+(values.clinicType==="Outpatient medical clinic"?" selected":"")+'>Outpatient medical clinic</option></select></div>'
  +'</div>'
  +'<div class="form-grid form-grid--two">'
  +fieldGroup("demo-email",'Work Email <span aria-hidden="true">*</span>','<input id="demo-email" name="email" type="email" autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false" required class="field-input" value="'+esc(values.workEmail)+'"'+inv("workEmail")+desc("workEmail","demo-email-error")+' />',"demo-email-error",errors?errors.workEmail:null)
  +fieldGroup("demo-phone",'Clinic Phone Number <span aria-hidden="true">*</span>','<input id="demo-phone" name="Clinic Phone" type="tel" inputmode="tel" autocomplete="tel" required class="field-input tabular" value="'+esc(values.clinicPhone)+'"'+inv("clinicPhone")+desc("clinicPhone","demo-phone-error")+' />',"demo-phone-error",errors?errors.clinicPhone:null)
  +'</div>'
  +'<div class="field-group"><label for="demo-window" class="field-label">When do most missed calls happen at your clinic?</label><select id="demo-window" name="Missed Call Windows" class="field-select">'+winOpts+'</select></div>'
  +'<div class="form-grid form-grid--two">'
  +'<div class="field-group"><label for="demo-weekly" class="field-label">Roughly how many calls per week go unanswered or to voicemail? (optional)</label><input id="demo-weekly" name="Weekly Missed Call Notes" type="text" inputmode="numeric" class="field-input tabular" value="'+esc(values.weeklyMissedCalls)+'" /></div>'
  +'<div class="field-group"><label for="demo-package" class="field-label">Which package are you interested in?</label><select id="demo-package" name="Package Interest" class="field-select">'+pkgOpts+'</select></div>'
  +'</div>'
  +'<div class="consent-group"><label class="consent-row"><input type="checkbox" id="demo-consent-contact" name="Contact Consent" value="Yes"'+(values.contactConsent?" checked":"")+' /><span>Yes, contact me about my demo request.</span></label><label class="consent-row"><input type="checkbox" id="demo-consent-marketing" name="Marketing Consent" value="Yes"'+(values.marketingConsent?" checked":"")+' /><span>Yes, send me marketing emails about AI Staff.</span></label></div>'
  +(submitError?'<div class="field-error" role="alert">'+esc(submitError)+'</div>':"")
  +'<div><button type="submit" class="btn btn-primary" id="demoSubmit" '+(submitting?'disabled aria-busy="true"':"")+'>'+(submitting?"Sending your request...":"Request Your 15-Minute Live Demo")+'</button></div>'
  +'</div></form></div>';
  bindForm(values,errors);
}
function readFormValues(){
  function v(id){var el=document.getElementById(id);return el?el.value:"";}
  function c(id){var el=document.getElementById(id);return el?!!el.checked:false;}
  return {name:v("demo-name"),clinicName:v("demo-clinic"),role:v("demo-role"),clinicType:v("demo-type"),workEmail:v("demo-email"),clinicPhone:v("demo-phone"),missedCallWindow:v("demo-window"),weeklyMissedCalls:v("demo-weekly"),packageInterest:v("demo-package"),contactConsent:c("demo-consent-contact"),marketingConsent:c("demo-consent-marketing")};
}
function bindForm(values,errors){
  var form=document.getElementById("demoForm");if(!form)return;
  ["name","clinicName","workEmail","clinicPhone"].forEach(function(f){
    var map={name:"demo-name",clinicName:"demo-clinic",workEmail:"demo-email",clinicPhone:"demo-phone"};
    var errIds={name:"demo-name-error",clinicName:"demo-clinic-error",workEmail:"demo-email-error",clinicPhone:"demo-phone-error"};
    var el=document.getElementById(map[f]);if(!el)return;
    el.addEventListener("blur",function(){
      if(el.value.trim().length>0){
        var err=validateField(f,el.value);
        var group=el.closest(".field-group");
        var existing=document.getElementById(errIds[f]);
        if(err){
          el.setAttribute("aria-invalid","true");el.setAttribute("aria-describedby",errIds[f]);
          if(existing){existing.textContent=err;}
          else if(group){var s=document.createElement("span");s.id=errIds[f];s.className="field-error";s.setAttribute("role","alert");s.textContent=err;group.appendChild(s);}
        }else{
          el.removeAttribute("aria-invalid");el.removeAttribute("aria-describedby");
          if(existing)existing.remove();
        }
      }
    });
    el.addEventListener("input",function(){
      var existing=document.getElementById(errIds[f]);
      if(existing){
        var err2=validateField(f,el.value);
        if(err2){existing.textContent=err2;}
        else{existing.remove();el.removeAttribute("aria-invalid");el.removeAttribute("aria-describedby");}
      }
    });
  });
  form.addEventListener("submit",function(e){
    var vals=readFormValues();
    var errs={name:validateField("name",vals.name),clinicName:validateField("clinicName",vals.clinicName),workEmail:validateField("workEmail",vals.workEmail),clinicPhone:validateField("clinicPhone",vals.clinicPhone)};
    var has=Object.keys(errs).some(function(k){return !!errs[k];});
    if(has){
      e.preventDefault();
      renderForm(vals,errs,false,null);
      var focusId=errs.name?"demo-name":errs.clinicName?"demo-clinic":errs.workEmail?"demo-email":"demo-phone";
      var fe=document.getElementById(focusId);if(fe)fe.focus();
      return;
    }
    if(!vals.contactConsent){
      e.preventDefault();
      renderForm(vals,{},false,"Please tick \"Yes, contact me about my demo request\" so we have your permission to reply to you.");
      var cb=document.getElementById("demo-consent-contact");if(cb)cb.focus();
      return;
    }
    /* Valid. Build the AIS reference ID before submitting, carry it in the
       emailed table and in the _next URL, then let the browser perform the
       plain HTML POST to FormSubmit. FormSubmit delivers the request to the
       team inbox and redirects the visitor back to this page's own
       thank-you state, never to a FormSubmit page. */
    var key=(window.crypto&&typeof window.crypto.randomUUID==="function")?window.crypto.randomUUID():(Date.now()+"-"+Math.random().toString(36).slice(2,10));
    var ref="AIS-"+String(key).slice(0,8).toUpperCase();
    var nextField=document.getElementById("demo-next");if(nextField)nextField.value=thanksUrl(ref);
    var refField=document.getElementById("demo-ref");if(refField)refField.value=ref;
    var btn=document.getElementById("demoSubmit");
    if(btn){btn.disabled=true;btn.setAttribute("aria-busy","true");btn.textContent="Sending your request...";}
  });
}
function thanksRefFromUrl(){
  var m=/[?&]ref=(AIS-[A-Z0-9]+)/.exec(window.location.search||"");
  if(m)return m[1];
  var h=/ref=(AIS-[A-Z0-9]+)/.exec(window.location.hash||"");
  return h?h[1]:"";
}
function renderThanks(){
  var wrap=document.getElementById("formWrap");if(!wrap)return;
  thanksShown=true;
  var ref=thanksRefFromUrl();
  wrap.innerHTML='<div class="demo-form-card"><div class="confirmation-card" role="status" aria-live="polite"><div class="eyebrow">DEMO REQUEST RECEIVED</div><h3 class="subsection-title">Thank you. Your demo request is with our team.</h3><p class="numbered-detail">We will reply from <strong>aistaff.clinic@gmail.com</strong> within one working day with your 15-minute live test-call times. If you do not hear back within one working day, email us directly at <a href="mailto:aistaff.clinic@gmail.com">aistaff.clinic@gmail.com</a>'+(ref?' and quote your reference ID below':'')+'.</p>'
  +(ref?'<ul class="calc-formula-list"><li class="calc-formula-line">Reference ID: <span class="tabular">'+esc(ref)+'</span></li></ul>':"")
  +'<div class="cta-pair"><button type="button" class="btn btn-secondary" id="submitAnother">Submit Another Request</button></div></div></div>';
  var b=document.getElementById("submitAnother");
  if(b)b.addEventListener("click",function(){
    selectedPackageValue=PACKAGES[0];
    renderForm({name:"",clinicName:"",role:"",clinicType:"Independent dental clinic",workEmail:"",clinicPhone:"",missedCallWindow:WINDOWS[0],weeklyMissedCalls:"",packageInterest:PACKAGES[0]},{},false,null);
    goPage("book");
  });
}
function setPackage(pkg){
  /* pricing buttons pass short labels; map to full option strings */
  var full=pkg;
  if(PACKAGES.indexOf(pkg)<0){
    for(var i=0;i<PACKAGES.length;i++){if(PACKAGES[i].indexOf(pkg.split(" (")[0])===0){full=PACKAGES[i];break;}}
  }
  selectedPackageValue=full;
  var sel=document.getElementById("demo-package");
  if(sel){sel.value=full;}
  else{
    renderForm({name:"",clinicName:"",role:"",clinicType:"Independent dental clinic",workEmail:"",clinicPhone:"",missedCallWindow:WINDOWS[0],weeklyMissedCalls:"",packageInterest:full},{},false,null);
  }
}
renderForm({name:"",clinicName:"",role:"",clinicType:"Independent dental clinic",workEmail:"",clinicPhone:"",missedCallWindow:WINDOWS[0],weeklyMissedCalls:"",packageInterest:PACKAGES[0]},{},false,null);

/* ---------- LIBRARY SEARCH (filters the hub list in the browser only) ---------- */
var libSearch=document.getElementById("librarySearch");
if(libSearch){
  var libItems=Array.prototype.slice.call(document.querySelectorAll("[data-lib-item]"));
  var libGroups=Array.prototype.slice.call(document.querySelectorAll("[data-lib-group]"));
  var libEmpty=document.getElementById("libraryEmpty");
  libSearch.addEventListener("input",function(){
    var q=libSearch.value.trim().toLowerCase();
    libItems.forEach(function(li){
      var hay=(li.getAttribute("data-lib-item")+" "+li.textContent).toLowerCase();
      li.hidden=!!q&&hay.indexOf(q)===-1;
    });
    var anyVisible=false;
    libGroups.forEach(function(g){
      var vis=false;
      Array.prototype.forEach.call(g.querySelectorAll("[data-lib-item]"),function(li){if(!li.hidden)vis=true;});
      g.hidden=!vis;
      if(vis)anyVisible=true;
    });
    if(libEmpty)libEmpty.hidden=anyVisible;
  });
}

/* ---------- FOOTER EMAIL (address always visible; mailto plus copy fallback) ---------- */
var footerMailStatus=document.getElementById("footerMailStatus");
function setFooterMailStatus(msg){if(footerMailStatus){footerMailStatus.textContent=msg;}}
["footerMailBtn","footerMailAddress"].forEach(function(id){
  var el=document.getElementById(id);
  if(el){
    el.addEventListener("click",function(){
      setFooterMailStatus("Opening your email app addressed to aistaff.clinic@gmail.com. If no email app opens, use the Copy email button and paste the address into your mail.");
    });
  }
});
var footerMailCopy=document.getElementById("footerMailCopy");
if(footerMailCopy){
  footerMailCopy.addEventListener("click",function(){
    var address="aistaff.clinic@gmail.com";
    function done(){
      footerMailCopy.textContent="Copied";
      setFooterMailStatus("Email address copied: aistaff.clinic@gmail.com. Paste it into your email app to write to us.");
      setTimeout(function(){footerMailCopy.textContent="Copy email";},2600);
    }
    function fallback(){
      var ta=document.createElement("textarea");
      ta.value=address;
      ta.setAttribute("readonly","");
      ta.style.position="absolute";
      ta.style.left="-9999px";
      document.body.appendChild(ta);
      ta.select();
      try{document.execCommand("copy");done();}
      catch(e){setFooterMailStatus("Email us at aistaff.clinic@gmail.com.");}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(address).then(done,fallback);
    }else{fallback();}
  });
}

/* ---------- BROWSER VOICE DEMO (Web Speech API, free, no account or key) ---------- */
/* Runs entirely in the visitor's browser. Recognition uses the browser's
   own speech service (in Chrome, a Google service) and needs internet.
   Replies come from a fixed BrightSmile Dental script: approved $180 fee
   only, zero diagnosis, urgent symptoms escalate to a human, and any time
   is recorded as a request only, never a real booking. */
var voiceStarted=false,voiceEscalated=false,voiceRequestMade=false,voiceCallerName="";
var voiceListening=false,voiceSpeaking=false,voiceRecog=null;
var voiceTranscriptEl=document.getElementById("voiceTranscript");
var voiceStatusEl=document.getElementById("voiceStatus");
var voiceRequestEl=document.getElementById("voiceRequestCard");
var voiceStartBtn=document.getElementById("voiceStart");
var voiceMicBtn=document.getElementById("voiceMic");
var voiceStopBtn=document.getElementById("voiceStop");
var voiceResetBtn=document.getElementById("voiceReset");
var voiceSupportNote=document.getElementById("voiceSupportNote");
var VoiceSR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
var voiceSynth=("speechSynthesis" in window)?window.speechSynthesis:null;
function setVoiceStatus(msg){if(voiceStatusEl)voiceStatusEl.textContent=msg;}
function updateVoiceButtons(){
  if(voiceStartBtn){voiceStartBtn.disabled=voiceStarted;voiceStartBtn.textContent=voiceStarted?"Demo Running":"Start the Voice Demo";}
  if(voiceMicBtn){
    if(!VoiceSR){voiceMicBtn.hidden=true;}
    else{voiceMicBtn.textContent=voiceListening?"Listening, Tap to Stop":"Tap to Speak";voiceMicBtn.classList.toggle("voice-mic-live",voiceListening);}
  }
  if(voiceStopBtn){voiceStopBtn.disabled=!(voiceListening||voiceSpeaking);}
}
function stopVoiceDemo(){
  if(voiceRecog&&voiceListening){try{voiceRecog.stop();}catch(e){}}
  voiceListening=false;
  if(voiceSynth){try{voiceSynth.cancel();}catch(e){}}
  voiceSpeaking=false;
  updateVoiceButtons();
}
function addVoiceBubble(speaker,text){
  if(!voiceTranscriptEl)return;
  var empty=document.getElementById("voiceEmptyNote");
  if(empty)empty.remove();
  var div=document.createElement("div");
  div.className="dialogue-bubble"+(speaker.indexOf("AI Staff")===0?" dialogue-bubble--ai":"");
  var sp=document.createElement("div");sp.className="dialogue-speaker";sp.textContent=speaker;
  var p=document.createElement("p");p.textContent=text;
  div.appendChild(sp);div.appendChild(p);
  voiceTranscriptEl.appendChild(div);
}
function addVoiceEscalationBanner(){
  if(!voiceTranscriptEl)return;
  var div=document.createElement("div");
  div.className="escalation-banner";div.setAttribute("role","status");
  div.textContent="HUMAN ESCALATION FLAGGED | In a live setup, this call routes to the clinic human team with a priority callback note. In this browser demo, nothing is sent anywhere.";
  voiceTranscriptEl.appendChild(div);
}
function pickVoice(){
  if(!voiceSynth)return null;
  var vs=voiceSynth.getVoices();
  for(var i=0;i<vs.length;i++){if(vs[i].lang&&vs[i].lang.toLowerCase().indexOf("en-us")===0)return vs[i];}
  for(var j=0;j<vs.length;j++){if(vs[j].lang&&vs[j].lang.toLowerCase().indexOf("en")===0)return vs[j];}
  return null;
}
function speakVoice(text){
  if(!voiceSynth)return;
  try{
    voiceSynth.cancel();
    var u=new SpeechSynthesisUtterance(text);
    u.lang="en-US";u.rate=1;u.pitch=1;
    var v=pickVoice();if(v)u.voice=v;
    u.onstart=function(){voiceSpeaking=true;updateVoiceButtons();setVoiceStatus("AI Staff is speaking. You can interrupt with the Stop Voice button.");};
    u.onend=function(){voiceSpeaking=false;updateVoiceButtons();if(voiceStarted)setVoiceStatus("Your turn. Tap the microphone and speak, tap a suggested phrase, or type below.");};
    u.onerror=function(){voiceSpeaking=false;updateVoiceButtons();};
    voiceSynth.speak(u);
  }catch(e){/* the written reply is already on screen */}
}
function aiSay(text){
  addVoiceBubble("AI Staff (scripted)",text);
  speakVoice(text);
}
function renderVoiceRequest(){
  if(!voiceRequestEl)return;
  voiceRequestEl.innerHTML='<div class="booking-artifact"><div class="booking-artifact-header">APPOINTMENT REQUEST | NOT A CONFIRMED BOOKING</div><div class="booking-artifact-grid">'
  +'<div><div class="artifact-label">Caller Name</div><div class="artifact-value">'+esc(voiceCallerName||"Not given")+'</div></div>'
  +'<div><div class="artifact-label">Service</div><div class="artifact-value">Root canal consultation</div></div>'
  +'<div><div class="artifact-label">Requested Time</div><div class="artifact-value tabular">Thursday 10:30 AM</div></div>'
  +'<div><div class="artifact-label">Approved Fee</div><div class="artifact-value tabular">$180</div></div>'
  +'<div><div class="artifact-label">Status</div><div class="artifact-value">Request only. Front desk confirmation pending. Nothing is booked.</div></div>'
  +'</div></div>';
}
function voiceReply(raw){
  var t=" "+String(raw).toLowerCase().replace(/[^a-z0-9:$ ]/g," ")+" ";
  var nm=String(raw).match(/\b(?:my name is|this is|i am|i'm)\s+([A-Za-z]+)/i);
  if(nm&&!voiceCallerName){voiceCallerName=nm[1].charAt(0).toUpperCase()+nm[1].slice(1).toLowerCase();}
  function has(){for(var i=0;i<arguments.length;i++){if(t.indexOf(arguments[i])!==-1)return true;}return false;}
  if(has("swollen","swelling","fever","bleeding","bleed","severe pain","bad pain","hurts badly","hurts a lot","knocked out","trauma","emergency","broken tooth","abscess","chest pain","can t breathe")){
    var firstEscalation=!voiceEscalated;
    voiceEscalated=true;
    if(firstEscalation)setTimeout(addVoiceEscalationBanner,0);
    return "I am sorry you are dealing with that. I cannot assess symptoms, and BrightSmile Dental has a written rule that urgent symptoms go straight to a human. I have flagged this as the first priority for the clinic team to call back. If you believe this is a medical emergency, please call 911.";
  }
  if(has("diagnose","diagnosis","what is wrong","is it serious","do i need","should i take","medicine","medication","antibiotic","painkiller","prescription")){
    return "I cannot diagnose anything, and I cannot recommend treatment or medication. Only the clinic licensed team can do that. I can record your details for a human callback, or record an appointment request for you.";
  }
  if(has("how much","cost","price","fee","charge")){
    if(has("root canal")&&has("consult")){
      return "The root canal consultation fee at BrightSmile Dental is $180. That figure sits in the clinic approved fee table, which is the only source I quote from. The full treatment fee is confirmed by Dr. Patel after your exam, and I never estimate treatment costs.";
    }
    if(has("root canal")){
      return "The consultation is $180, from the clinic approved fee table. The full root canal treatment fee depends on what the exam shows, so Dr. Patel confirms it in person. I cannot estimate it here.";
    }
    return "That price is not in the BrightSmile Dental approved fee table, so I cannot quote or estimate it. Guessing a price breaks the clinic rules. I have noted your question for the billing team, who will give you the exact figure.";
  }
  if(has("book","appointment","schedule","reserve")){
    if(has("thursday")||has("10:30")||has("10 30")){
      voiceRequestMade=true;
      renderVoiceRequest();
      return "I have recorded your request: a root canal consultation on Thursday at 10:30 AM, at the approved $180 consultation fee. Please be clear on one point: this is a request only. This browser demo is not connected to any clinic calendar, so nothing is booked yet. The front desk confirms real appointments.";
    }
    return "I can record an appointment request for you. The scripted example is a root canal consultation on Thursday at 10:30 AM. Say or type: book Thursday at 10:30 AM, and I will record the request.";
  }
  if(has("hours","open","close","when are you")){
    return "BrightSmile Dental is open Monday to Friday, 8:00 AM to 5:00 PM, and Saturday, 9:00 AM to 1:00 PM. The clinic is closed on Sundays. Those hours come from the written clinic rulebook used by this demo.";
  }
  if(has("where","address","located","parking","directions")){
    return "BrightSmile Dental is at 214 Maple Avenue, with free parking behind the building. BrightSmile Dental is a fictional clinic created for this demo.";
  }
  if(has("insurance","cover","plan","delta dental","aetna","cigna","metlife")){
    return "I cannot confirm whether a specific plan covers a visit. I have noted your question for the billing team, who verify coverage before appointments. I never guess at insurance answers.";
  }
  if(has("thank")){
    return "You are welcome. Thank you for trying the BrightSmile Dental demo script. Anything recorded here stays on this page only.";
  }
  if(has("hello"," hi ","hey")){
    return "Hello, and thank you for calling BrightSmile Dental. I can record an appointment request, quote the approved consultation fee, or share clinic hours and directions. What would you like to do?";
  }
  return "I follow a fixed clinic script, so I can help with appointment requests, the approved $180 root canal consultation fee, clinic hours, and directions. For anything clinical, and for any price outside the approved fee table, I pass the question to the human team instead of guessing.";
}
function startVoiceDemo(){
  if(voiceStarted)return;
  voiceStarted=true;
  aiSay("Good morning, thank you for calling BrightSmile Dental. This is the AI Staff browser demo, and my answers come from a fixed clinic script. You can ask me to book the scripted consultation, ask what it costs, ask for clinic hours, or describe an urgent symptom to see the human escalation rule. How can I help you?");
  updateVoiceButtons();
}
function handleVoiceInput(text){
  var clean=String(text||"").trim();
  if(!clean)return;
  if(!voiceStarted)startVoiceDemo();
  addVoiceBubble("You",clean);
  aiSay(voiceReply(clean));
  updateVoiceButtons();
}
function setupVoiceRecognition(){
  if(!VoiceSR)return;
  try{
    voiceRecog=new VoiceSR();
    voiceRecog.lang="en-US";
    voiceRecog.interimResults=false;
    voiceRecog.maxAlternatives=1;
    voiceRecog.onresult=function(ev){
      var txt="";
      for(var i=ev.resultIndex;i<ev.results.length;i++){if(ev.results[i].isFinal)txt+=ev.results[i][0].transcript;}
      if(txt.trim())handleVoiceInput(txt);
    };
    voiceRecog.onerror=function(ev){
      voiceListening=false;updateVoiceButtons();
      if(ev.error==="not-allowed"||ev.error==="service-not-allowed"){setVoiceStatus("Microphone access was blocked. Allow microphone permission in your browser, or use the typed box below instead.");}
      else if(ev.error==="no-speech"){setVoiceStatus("Nothing was heard. Tap the microphone and try again, or type below.");}
      else if(ev.error==="network"){setVoiceStatus("Voice recognition needs an internet connection. Check your connection, or type below instead.");}
      else{setVoiceStatus("Voice input stopped. You can type below instead.");}
    };
    voiceRecog.onend=function(){
      voiceListening=false;updateVoiceButtons();
      if(voiceStarted&&!voiceSpeaking)setVoiceStatus("Your turn. Tap the microphone and speak, tap a suggested phrase, or type below.");
    };
  }catch(e){voiceRecog=null;}
}
if(voiceStartBtn){voiceStartBtn.addEventListener("click",startVoiceDemo);}
if(voiceMicBtn){voiceMicBtn.addEventListener("click",function(){
  if(!voiceRecog)return;
  if(voiceListening){try{voiceRecog.stop();}catch(e){}return;}
  if(voiceSynth){try{voiceSynth.cancel();}catch(e){}voiceSpeaking=false;}
  try{voiceRecog.start();voiceListening=true;setVoiceStatus("Listening now. Speak, then pause.");updateVoiceButtons();}
  catch(e){setVoiceStatus("Voice input could not start. You can type below instead.");}
});}
if(voiceStopBtn){voiceStopBtn.addEventListener("click",function(){stopVoiceDemo();if(voiceStarted)setVoiceStatus("Voice stopped. Tap the microphone to speak again, or type below.");});}
if(voiceResetBtn){voiceResetBtn.addEventListener("click",function(){
  stopVoiceDemo();
  voiceStarted=false;voiceEscalated=false;voiceRequestMade=false;voiceCallerName="";
  if(voiceTranscriptEl)voiceTranscriptEl.innerHTML='<p class="voice-empty" id="voiceEmptyNote">The conversation will appear here, line by line, as you talk with the scripted receptionist.</p>';
  if(voiceRequestEl)voiceRequestEl.innerHTML="";
  setVoiceStatus("Conversation reset. Press Start the voice demo, then speak or type.");
  updateVoiceButtons();
});}
var voiceChipsEl=document.getElementById("voiceChips");
if(voiceChipsEl){voiceChipsEl.addEventListener("click",function(e){
  var b=e.target.closest?e.target.closest("[data-phrase]"):null;
  if(b)handleVoiceInput(b.getAttribute("data-phrase"));
});}
var voiceTypeForm=document.getElementById("voiceTypeForm");
if(voiceTypeForm){voiceTypeForm.addEventListener("submit",function(e){
  e.preventDefault();
  var inp=document.getElementById("voiceTypeInput");
  if(inp&&inp.value.trim()){handleVoiceInput(inp.value);inp.value="";}
});}
setupVoiceRecognition();
if(voiceSupportNote){
  var voiceNotes=[];
  if(!VoiceSR){voiceNotes.push("Voice input is not available in this browser, so the microphone button is hidden. Firefox does not support speech recognition, and Safari support is partial. The typed box and the suggested phrases run the same script, and the four-chapter walkthrough above works in every browser.");}
  else{voiceNotes.push("Voice input is available in this browser. Your browser may ask for microphone permission the first time you tap the microphone.");}
  if(!voiceSynth){voiceNotes.push("Voice playback is not available in this browser, so replies appear as text only.");}
  voiceSupportNote.textContent=voiceNotes.join(" ");
}
updateVoiceButtons();

/* init route */
routeFromHash();
})();
