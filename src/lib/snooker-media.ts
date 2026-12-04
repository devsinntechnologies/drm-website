export type ScreenCrop = { file: string; width: number; height: number; alt: string };
export type ScreenSpec = ScreenCrop & {
  fullFile?: string;
  fullWidth?: number;
  fullHeight?: number;
  displayFull?: boolean;
  caption: string;
  mobile?: ScreenCrop[];
  detail?: ScreenCrop;
};

export const snookerScreens = {
  session: {
    file: "active-session-mobile", width: 740, height: 335,
    fullFile: "original/active-session", fullWidth: 1917, fullHeight: 997,
    alt: "Table 2 with Rs 100.00, a 14:27 countdown and a 15-minute Single session",
    caption: "Table 2 session: 15 minutes booked, Rs 100, with 14:27 remaining in this capture.",
  },
  selection: {
    file: "table-selection", width: 1888, height: 673,
    fullFile: "original/table-selection", fullWidth: 1917, fullHeight: 991,
    alt: "Table 2 selected with Single game type and 15 minutes at Rs 100 in Order Summary",
    caption: "Table 2 is selected. Order Summary shows Single and 15 minutes at Rs 100.",
    mobile: [
      { file: "selected-table", width: 264, height: 274, alt: "TABLE NO 2 selected in the table selection screen" },
      { file: "table-selection-mobile", width: 704, height: 374, alt: "Order Summary: Game type Single; Duration 15 minutes; Rs 100" },
    ],
  },
  timer: {
    file: "active-session", width: 1889, height: 354,
    fullFile: "original/active-session", fullWidth: 1917, fullHeight: 997,
    alt: "Table 2 running a 15-minute Single session at Rs 100, with Pause, +5 and Complete controls",
    caption: "The same Table 2 is now running. Check the countdown, booked time and amount before completing the game.",
    mobile: [{ file: "active-session-mobile", width: 740, height: 335, alt: "Table 2, Rs 100.00 and 14:27 remaining on the session timer" }],
  },
  settlement: {
    file: "settlement", width: 1917, height: 993,
    fullFile: "original/settlement", fullWidth: 1917, fullHeight: 993,
    alt: "Complete order payment choices: Cash, Card, Bank transfer, JazzCash, Easypaisa and Credit / Udhar; Cash is selected",
    caption: "Complete order: select a payment method, then select Complete. Cash is selected in this capture.",
    mobile: [{ file: "settlement-mobile", width: 1030, height: 875, alt: "Cash selected with payment choices and the Complete button" }],
  },
  receipt: {
    file: "receipt", width: 1917, height: 992,
    fullFile: "original/receipt", fullWidth: 1917, fullHeight: 992,
    alt: "Completed snooker order modal showing its generated invoice preview",
    caption: "After completion, the generated invoice appears in the Complete Order screen.",
    mobile: [{ file: "receipt-mobile", width: 872, height: 850, alt: "Completed order with its generated invoice preview" }],
  },
  receiptDetail: {
    file: "receipt-detail", width: 645, height: 635,
    fullFile: "original/receipt-detail", fullWidth: 645, fullHeight: 635,
    alt: "Receipt detail showing the item, quantity, total, QR code and DigiNizam footer",
    caption: "Receipt detail from the same generated bill.",
  },
  tuckShop: {
    file: "tuck-shop-products", width: 1917, height: 992,
    fullFile: "original/tuck-shop-products", fullWidth: 1917, fullHeight: 992,
    alt: "Products screen with the tuck shop category selected and its canteen products",
    caption: "The Products screen shows the tuck shop catalogue used for canteen items.",
  },
  snookerTables: {
    file: "snooker-products", width: 1917, height: 992,
    fullFile: "original/snooker-products", fullWidth: 1917, fullHeight: 992,
    alt: "Products screen with the Snooker category selected and table cards with Edit controls",
    caption: "The Snooker category lists the club's tables, with an Edit action on each card.",
  },
  counterOrder: {
    file: "counter-order", width: 1917, height: 992,
    fullFile: "original/counter-order", fullWidth: 1917, fullHeight: 992,
    alt: "Counter / POS with tuck shop selected, products in the order, quantity controls, discount and Place Order",
    caption: "In Counter / POS, select tuck shop products, adjust quantities or discount, then choose Place Order.",
  },
  sessionAddons: {
    file: "session-addons", width: 1917, height: 993,
    fullFile: "original/session-addons", fullWidth: 1917, fullHeight: 993,
    alt: "Table 2 active with 14:17 remaining and cup cake and local sigrat listed alongside the table charge",
    caption: "This live Table 2 order shows the timer and canteen products together; Edit is available on the order.",
  },
  dashboard: {
    file: "dashboard", width: 928, height: 148,
    fullFile: "original/dashboard", fullWidth: 1917, fullHeight: 1017,
    alt: "Dashboard showing Today's Sales Rs 440.00, 12 invoices today and Active Orders 0, None in progress",
    caption: "Dashboard example: Today’s Sales are Rs 440 across 12 invoices; Active Orders shows 0. This is a shift overview, not a live timer.",
    mobile: [
      { file: "dashboard-sales", width: 457, height: 148, alt: "Today's Sales Rs 440.00, 12 invoices today" },
      { file: "dashboard-orders", width: 457, height: 148, alt: "Active Orders 0, None in progress" },
    ],
  },
  invoices: {
    file: "invoices", width: 1870, height: 609,
    fullFile: "original/invoices", fullWidth: 1917, fullHeight: 992,
    alt: "Invoices with Weekly selected, invoice rows, Preview and Print actions",
    caption: "Weekly is selected for the last 7 days. Use Preview to check a bill, then Print on that same row.",
    mobile: [
      { file: "invoice-period", width: 382, height: 86, alt: "Period selector: Daily, Weekly selected, Monthly" },
      { file: "invoice-actions", width: 325, height: 163, alt: "One invoice row with the eye icon under Preview and the green Print button" },
    ],
  },
  udhar: {
    file: "udhar", width: 1860, height: 321,
    fullFile: "original/udhar", fullWidth: 1917, fullHeight: 995,
    alt: "Credit / Udhar outstanding summary: Rs 435.00 total outstanding, 2 outstanding accounts and 0 settled accounts",
    caption: "Credit / Udhar shows how much is still to collect: Rs 435 outstanding across two accounts.",
    mobile: [{ file: "udhar-mobile", width: 610, height: 190, alt: "Total outstanding Rs 435.00, Amount to collect" }],
  },
  expenses: {
    file: "expense-entry", width: 1880, height: 194,
    fullFile: "original/expenses", fullWidth: 1917, fullHeight: 990,
    alt: "Expenses list with original entries, Add expense button and payment details",
    caption: "Expenses list showing recorded costs and the Add expense action.",
    mobile: [{ file: "expense-entry-mobile", width: 530, height: 43, alt: "Expense status and category: Synced, Paid, Business, Other, Cash, 2026-10-19" }],
    detail: { file: "expense-add", width: 218, height: 88, alt: "The Add expense button in the Expenses screen" },
  },
  reports: {
    file: "reports", width: 1870, height: 290,
    fullFile: "original/reports", fullWidth: 1917, fullHeight: 988,
    alt: "Reports with This month selected, From 01 Nov 2026 to 23 Nov 2026, Sales Rs 2510 and Download PDF",
    caption: "This month is selected in this capture: 1–23 November 2026. Sales are Rs 2,510. Download PDF exports the selected reporting period.",
    mobile: [
      { file: "report-filters", width: 491, height: 64, alt: "Report filters: Today, 7 days, This month selected, Custom" },
      { file: "report-sales", width: 615, height: 100, alt: "Sales summary: Rs 2,510.00" },
    ],
    detail: { file: "report-download", width: 218, height: 56, alt: "Download PDF button" },
  },
  staff: {
    file: "staff", width: 1870, height: 355,
    fullFile: "original/staff", fullWidth: 1917, fullHeight: 988,
    alt: "Staff & Access role summary and staff profile list",
    caption: "Staff & Access shows role counts and staff details.",
    mobile: [
      { file: "staff-manager", width: 610, height: 110, alt: "Store manager role count: 1" },
      { file: "staff-cashier", width: 610, height: 110, alt: "Cashier role count: 1" },
    ],
  },
  parking: {
    file: "parking", width: 614, height: 278,
    fullFile: "original/parking", fullWidth: 1917, fullHeight: 992,
    alt: "Parking screen with free parking slip preview, Quantity field and Print Tickets button",
    caption: "Optional parking facility: set Quantity and choose Print Tickets for blank, free parking slips. No parking sale is recorded.",
    mobile: [{ file: "parking", width: 614, height: 278, alt: "Free parking slips with a Quantity field and Print Tickets button" }],
  },
  login: {
    file: "login", width: 608, height: 445,
    fullFile: "original/login", fullWidth: 1917, fullHeight: 1025,
    alt: "Generic MEMBER LOGIN with Type Your Email, Type Your Password and LOGIN",
    caption: "The generic member sign-in screen. Use the staff login supplied for your club.",
  },
  loading: {
    file: "loading", width: 776, height: 108,
    fullFile: "original/loading", fullWidth: 1911, fullHeight: 1017,
    alt: "Loading enabled features progress bar at 10 percent after sign-in",
    caption: "After signing in, wait for Loading enabled features… to finish before opening the counter.",
  },
  branding: {
    file: "club-branding", width: 762, height: 359,
    fullFile: "original/club-branding", fullWidth: 1917, fullHeight: 1015,
    alt: "Original club-branded login screen with its logo, club name and sign-in details",
    caption: "Original club-branded sign-in screen.",
  },
} satisfies Record<string, ScreenSpec>;

export type SnookerScreenId = keyof typeof snookerScreens;
export type GuideLessonData = {
  id: string;
  title: string;
  instructions: string[];
  outcome: string;
  note?: string;
  screen?: SnookerScreenId;
  secondaryScreen?: SnookerScreenId;
};
export const SNOOKER_GUIDE = "/blog/snooker-quick-start-guide";
