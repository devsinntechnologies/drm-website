import type { BlogPost } from "../types";
import { SNOOKER_GUIDE, type GuideLessonData } from "@/lib/snooker-media";

const lessons: GuideLessonData[] = [
  {
    id: "sign-in", title: "Sign in and open your club",
    instructions: [
      "Open the DigiNizam app supplied for your club and find MEMBER LOGIN.",
      "Enter your staff email in Type Your Email and your password in Type Your Password.",
      "Select LOGIN. Wait for Loading enabled features… to finish.",
      "Check that your club opens before choosing Counter / POS. If the club or access is wrong, ask your manager before starting an order.",
    ],
    outcome: "Your club is open and the modules allowed for your staff account are available.",
    screen: "login", secondaryScreen: "loading",
  },
  {
    id: "start-session", title: "Start your first table session",
    instructions: [
      "Open Counter / POS. From the active-order list, select Create New Order.",
      "Choose Snooker and select an AVAILABLE table. The example selects TABLE NO 2.",
      "In Order Summary, check Game type and Duration. The capture shows Single, 15 minutes and Rs 100; your club’s rates may differ.",
      "Select Place Order to start the order, then find the same table in the active-order list.",
    ],
    outcome: "An active order for the selected table, with its booked duration, timer and amount.",
    note: "Place Order is verified in the app source but falls below the supplied capture. Confirm the label in your installed version during training.",
    screen: "selection",
  },
  {
    id: "check-timer", title: "Check the remaining time",
    instructions: [
      "In Counter / POS, find your table’s active order by its table number.",
      "Read the countdown and the booked duration. TABLE NO 2 shows 14:27 remaining on a 15-minute Single session in this example.",
      "Check START, END and PLAYED in the full screen view when you need to confirm the session timing.",
      "Use Pause only according to your club’s timing policy. The +5 control adds time; check your club’s charging rule before using it.",
    ],
    outcome: "The correct table’s countdown, booked duration and amount together. The capture is a still image; the timer moves in the app.",
    screen: "timer",
  },
  {
    id: "finish-game", title: "Finish the game and issue a bill",
    instructions: [
      "Find the correct table in Counter / POS and select Complete when play ends.",
      "In Complete order, choose the payment tile: Cash, Card, Bank transfer, JazzCash, Easypaisa or Credit / Udhar. The screenshot shows Cash selected.",
      "Select Complete at the bottom of the Complete order screen.",
      "Review the generated invoice shown in the Complete Order screen. Check the amount and payment method before finishing.",
    ],
    outcome: "The completed order screen shows its generated invoice and selected payment method.",
    note: "For Credit / Udhar, confirm the customer selection and account steps with your manager before recording a balance.",
    screen: "settlement", secondaryScreen: "receipt",
  },
  {
    id: "reprint-bill", title: "Find and reprint a bill",
    instructions: [
      "Open Invoices.",
      "Choose Daily, Weekly or Monthly for the bill you need. Weekly is selected in the example and is labelled Last 7 days.",
      "Find the invoice and select the eye icon under Preview to check it.",
      "With the printer connected, select Print on the same row. If needed, use Connect Printer before printing.",
    ],
    outcome: "The intended invoice opens in Preview and prints from that same row.",
    screen: "invoices",
  },
  {
    id: "place-canteen-order", title: "Place a canteen order",
    instructions: [
      "Open Counter / POS and choose tuck shop.",
      "Select the canteen product cards you need. Check the selected items in the order panel.",
      "Use + or − to change a quantity. Enter a Discount if one applies.",
      "Check Grand Total, then select Place Order.",
    ],
    outcome: "The Counter / POS order shows the selected canteen items and total.",
    screen: "counterOrder",
  },
  {
    id: "add-items-to-live-game", title: "Add canteen items to a live game",
    instructions: [
      "In Counter / POS, find the running table order by its table number.",
      "Select Edit on that active order.",
      "Add the requested tuck shop items to the table's order, then confirm the edit using the action shown in your club's edit panel.",
      "Check that the table charge and canteen items appear together while the session timer is still running.",
    ],
    outcome: "The active table order shows its timer, table charge and added canteen products. The supplied capture shows Table 2 with cup cake and local sigrat.",
    note: "This capture shows the Edit control and the resulting combined order. It does not show the opened edit panel, so confirm its save action in your club setup.",
    screen: "sessionAddons",
  },
  {
    id: "check-udhar", title: "Check outstanding udhar",
    instructions: [
      "Open Credit / Udhar.",
      "Select Refresh balances to refresh the summary.",
      "Read Total outstanding for the amount still to collect. Check Outstanding accounts and Settled accounts for account counts.",
      "If you need an individual account, use Search name, phone, or email in your club account. Use Outstanding to narrow the list, then select the customer to review their balance.",
    ],
    outcome: "The outstanding total, account counts and customer account list.",
    screen: "udhar",
  },
  {
    id: "record-expense", title: "Record and review an expense",
    instructions: [
      "Open Expenses and select Add expense.",
      "Choose Category, enter Title and Amount (Rs), and check Payment source and Paid by. Use your actual expense details.",
      "Check Expense date, add Description (optional) if useful, and select Save expense.",
      "Return to Expenses and check the amount, category, payment method and date on the saved entry. The owner reviews costs in this same list.",
    ],
    outcome: "The new cost appears in Expenses. A successful sync is labelled Synced; check the recorded amount and date before leaving the screen.",
    note: "The expense form labels and Save expense are verified in the app source. A capture of the open Add expense form is still needed; this screenshot shows the saved expense list.",
    screen: "expenses",
  },
  {
    id: "review-sales", title: "Review sales and download a report",
    instructions: [
      "Open Reports.",
      "Choose Today, 7 days, This month or Custom for the period you need.",
      "Check From and To, then review SALES and INVOICES. This example has This month selected for 01 Nov 2026 to 23 Nov 2026.",
      "Select Download PDF to download the report for the selected period.",
    ],
    outcome: "A sales summary and PDF for the period you selected. The capture shows Rs 2,510 in sales and 12 invoices for 1–23 November 2026.",
    screen: "reports",
  },
  {
    id: "staff-access", title: "Review staff access with your manager",
    instructions: [
      "Open Staff & Access with an account allowed to manage staff.",
      "Check the Store manager and Cashier role summaries and Total.",
      "Select the role tab you want to review in your club account. Ask your manager to confirm the access each role should have before changing a staff account.",
    ],
    outcome: "The staff totals for your club and the selected role’s accounts. The public capture contains only the role summary.",
    note: "The capture does not show a permission editor or the Add form. Adding staff, assigning access and changing permissions need a verified demonstration; those steps are not documented here.",
    screen: "staff",
  },
  {
    id: "parking-slips", title: "Print parking slips, when applicable",
    instructions: [
      "Open Parking if this facility is enabled for your club.",
      "In Free parking slips, check the slip preview.",
      "Enter the number of slips in Quantity. With the printer connected, select Print Tickets.",
      "Fill in the blank Name and Bike/Car No. lines by hand when handing out a slip.",
    ],
    outcome: "The requested number of blank free parking slips. Free slips do not record a parking charge or sale.",
    screen: "parking",
  },
];

export const snookerQuickStart: BlogPost = {
  slug: "snooker-quick-start-guide",
  category: "Snooker Club Software",
  title: "Snooker Quick Start Guide",
  excerpt: "A practical cashier guide to table sessions, canteen orders, cash and udhar, invoices, expenses and reports. Open a lesson and follow it at your counter.",
  author: "DigiNizam Team",
  publishedAt: "2026-12-03T12:00:00+05:00",
  modifiedAt: "2026-12-03T12:00:00+05:00",
  readTime: "10 min read",
  featuredImage: "/blog/snooker-club-pos-dashboard-terminal.webp",
  imageAlt: "DigiNizam snooker club dashboard on a POS terminal beside a green snooker table",
  seoTitle: "Snooker Quick Start Guide for Cashiers | DigiNizam",
  metaDescription: "Follow DigiNizam’s snooker cashier guide: sign in, start a table session, check the timer, issue and reprint bills, review udhar, record costs and download reports.",
  canonicalPath: SNOOKER_GUIDE,
  content: [
    { type: "paragraphs", paragraphs: ["Keep this guide beside your counter during your first shift. Choose the task you need below. Each Lesson link opens that task directly, so support can copy and send it on WhatsApp."] },
    { type: "callout", title: "Before your first shift", text: "Use your own staff login. Ask your manager to confirm table rates, time-extension rules, credit access and the receipt printer. Screens show example club data; the colours and enabled modules can differ in your club." },
    { type: "jump-links", title: "Go to a lesson", items: lessons.map(lesson => ({ href: `#${lesson.id}`, label: lesson.title })) },
    ...lessons.map(lesson => ({ type: "lesson" as const, lesson })),
    { type: "cta", title: "See the workflow with your club setup", body: "Book a snooker demo to review your table rates, payment steps, staff access and printer. You can also return to the visual product walkthrough.", buttonLabel: "Book a Snooker Demo", href: "/demo", secondaryButtonLabel: "Product walkthrough", secondaryHref: "/products/snooker#game-walkthrough" },
  ],
};
