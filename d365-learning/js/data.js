/*
 * Learning content for the D365 Finance & Operations learning app.
 *
 * Each module has:
 *   id, name, area, summary, overview (paragraphs),
 *   concepts  : key terms with definitions
 *   tasks     : step-by-step "how to" walkthroughs with a navigation path
 *   tips      : practical advice
 *   quiz      : multiple-choice questions (answer = index of correct option)
 *
 * Navigation paths reflect the standard D365 F&O menu structure. Menu labels
 * can vary slightly by version and configuration.
 */

window.D365_AREAS = [
  { id: "foundation", name: "Foundations", color: "#5b6b7f" },
  { id: "finance", name: "Finance", color: "#2563eb" },
  { id: "scm", name: "Supply Chain", color: "#0d9488" },
  { id: "projects", name: "Projects & People", color: "#9333ea" },
];

window.D365_MODULES = [
  // ---------------------------------------------------------------- FOUNDATIONS
  {
    id: "basics",
    name: "Getting Started & Navigation",
    area: "foundation",
    summary: "Find your way around the D365 F&O web client: navigation pane, workspaces, legal entities, filters and personalization.",
    overview: [
      "Dynamics 365 Finance and Supply Chain Management (often still called \"F&O\" — Finance and Operations) is Microsoft's ERP for mid-size and large organizations. It runs in the browser and shares one database across all modules, so a purchase order, an inventory receipt and the resulting ledger posting are all linked.",
      "Almost everything you do follows the same pattern: open a list page, pick or create a record, fill in the details form, and post or confirm it. Once you learn the layout of one page, you can work in all of them.",
      "Data belongs to a legal entity (company). The company picker in the top-right navigation bar decides which company's data you are viewing and creating.",
    ],
    concepts: [
      { term: "Navigation pane", def: "The left-hand menu (open with the hamburger icon) that holds Favorites, Recent, Workspaces and Modules." },
      { term: "Workspace", def: "A role-focused page with tiles, lists and links that bring together the tasks for one activity, such as Vendor invoice entry or Financial period close." },
      { term: "List page", def: "A grid of records (for example All vendors). Use it to search, filter and open records." },
      { term: "Details page", def: "The form for a single record, organized into FastTabs (collapsible sections)." },
      { term: "Action Pane", def: "The ribbon of tabs and buttons at the top of a page used to run actions (New, Post, Confirm, etc.)." },
      { term: "Legal entity", def: "A company with its own ledger and financial statements. Most data is stored per legal entity." },
      { term: "Shared data", def: "Data available across all legal entities, such as global address book parties and products." },
      { term: "FastTab", def: "A collapsible section on a details form that groups related fields." },
      { term: "Fact box", def: "A side panel showing related information about the selected record." },
      { term: "Personalization", def: "User-level changes to a page — hiding, moving or renaming fields — saved as a view." },
    ],
    tasks: [
      {
        title: "Switch the company (legal entity)",
        path: "Navigation bar (top right) > Company picker",
        steps: [
          "Select the company code shown in the top-right navigation bar.",
          "Type or select the legal entity you want to work in.",
          "The page reloads with data for that company. Check the code before entering transactions.",
        ],
        tip: "You can set your default company under Settings (gear icon) > User options > Default company.",
      },
      {
        title: "Find any page with navigation search",
        path: "Navigation bar > Search for a page",
        steps: [
          "Select the search box (magnifying glass) in the navigation bar.",
          "Type part of the page name, for example \"all vendors\" or \"general journal\".",
          "Select the result. The breadcrumb under the result shows which module it belongs to.",
        ],
        tip: "Add pages you use every day to Favorites with the star icon in the navigation pane.",
      },
      {
        title: "Filter a list page",
        path: "Any list page > Filter pane / grid column headers",
        steps: [
          "Use the Filter field above the grid to search on the main fields quickly.",
          "Select a column header to filter on that column (for example \"begins with\" or \"is one of\").",
          "Open the Filter pane (funnel icon) to combine several conditions.",
          "Save the result as a personal view so you can reuse it.",
        ],
        tip: "Ctrl+G toggles grid filtering, which adds a filter row under the column headers.",
      },
      {
        title: "Export a list to Excel",
        path: "Any list page > Open in Microsoft Office (Office icon)",
        steps: [
          "Filter the list to the records you need.",
          "Select the Office icon in the Action Pane.",
          "Choose Export to Excel and download the file.",
        ],
        tip: "\"Open in Excel\" with the Excel Data Connector lets you edit and publish changes back to D365, if the entity supports it.",
      },
    ],
    tips: [
      "Keyboard shortcuts: Alt+N creates a new record, Alt+S saves, Alt+F9 deletes. Microsoft Learn has the full shortcut list.",
      "The page title and breadcrumb tell you which module you are in, which helps when searching documentation.",
      "Use Task recorder (Settings > Task recorder) to record a process as documentation or training material.",
      "Many dates default to the session date. You can change it under Settings > Session date and time when you test period-end scenarios.",
    ],
    quiz: [
      { q: "Which element decides which company's data you see?", options: ["The navigation pane", "The company picker in the navigation bar", "The Action Pane", "The Fact box"], answer: 1, explain: "The company (legal entity) picker in the top-right navigation bar sets your current legal entity." },
      { q: "What is a workspace?", options: ["A personal Excel file", "A role-focused page that groups tiles, lists and links for an activity", "A sandbox environment", "A type of journal"], answer: 1, explain: "Workspaces bring together everything a role needs for an activity." },
      { q: "Collapsible sections on a details form are called…", options: ["Fact boxes", "Tiles", "FastTabs", "Views"], answer: 2, explain: "FastTabs group related fields and can be expanded or collapsed." },
      { q: "Which shortcut creates a new record?", options: ["Alt+N", "Ctrl+N", "Alt+S", "F5"], answer: 0, explain: "Alt+N creates a new record in D365 F&O." },
    ],
  },
  {
    id: "orgadmin",
    name: "Organization & System Administration",
    area: "foundation",
    summary: "Legal entities, number sequences, users and security roles, batch jobs and the Data management framework.",
    overview: [
      "Before any module works, the organization must be set up: legal entities, operating units, number sequences and users with the right security roles.",
      "Security in D365 F&O is role-based. Roles are made of duties, and duties are made of privileges. Users are assigned roles, optionally limited to specific legal entities.",
      "The Data management framework (DMF) is the standard tool for importing and exporting data with data entities — used for migrations, integrations and copying configuration between environments.",
    ],
    concepts: [
      { term: "Number sequence", def: "Generates unique, readable IDs for records and documents (vendors, purchase orders, vouchers)." },
      { term: "Security role", def: "A set of duties that matches a job, such as Accounts payable clerk." },
      { term: "Duty / Privilege", def: "A duty is a set of privileges for a business task; a privilege grants access to menu items and tables." },
      { term: "Segregation of duties", def: "Rules that prevent one user from holding conflicting duties, such as creating and approving vendor payments." },
      { term: "Data entity", def: "An abstraction over one or more tables used to import/export data in a business-friendly format." },
      { term: "Data project", def: "A DMF definition of what entities and files to import or export." },
      { term: "Batch job", def: "A process that runs on the server in the background, on demand or on a schedule." },
      { term: "Workflow", def: "A configurable approval or review process (for example purchase requisition approval)." },
      { term: "Operating unit", def: "A unit such as a department, cost center or business unit used to organize and report." },
    ],
    tasks: [
      {
        title: "Create a legal entity",
        path: "Organization administration > Organizations > Legal entities",
        steps: [
          "Select New.",
          "Enter the Name, Company (a code of up to 4 characters) and Country/region.",
          "Select OK, then complete addresses, contact info and tax registration on the FastTabs.",
          "Set up the ledger (chart of accounts, currency, fiscal calendar) for the new company in General ledger.",
        ],
        tip: "Use the configuration copy feature or data packages to copy setup from an existing company.",
      },
      {
        title: "Set up number sequences",
        path: "Organization administration > Number sequences > Number sequences",
        steps: [
          "Select Generate to run the wizard that creates default sequences for all modules, or select New to create one manually.",
          "Set the Scope (Shared, Legal entity, Operating unit…) and the Segments (constants and alphanumeric part).",
          "Set Smallest/Largest and decide on Continuous (no gaps — slower) or not.",
          "Link the sequence to a reference in the module's parameters page (for example Accounts payable parameters > Number sequences).",
        ],
        tip: "Only use Continuous sequences where legally required (for example invoice numbers in some countries).",
      },
      {
        title: "Create a user and assign roles",
        path: "System administration > Users > Users",
        steps: [
          "Select New (or Import users from Microsoft Entra ID).",
          "Enter the User ID, name and email, then save.",
          "On the User's roles FastTab, select Assign roles and choose the roles.",
          "Optionally select Assign organizations to restrict a role to specific legal entities.",
        ],
        tip: "Security configuration (System administration > Security > Security configuration) lets you build custom roles and duties.",
      },
      {
        title: "Import data with Data management",
        path: "System administration > Workspaces > Data management",
        steps: [
          "Select the Import tile.",
          "Enter a group name, choose the Entity name and Source data format (for example Excel or CSV).",
          "Upload the file and check the mapping (View map).",
          "Select Import. Review the execution summary for errors and fix them in staging if needed.",
        ],
        tip: "Export a few records first to get a file template with the correct columns.",
      },
      {
        title: "Check batch jobs",
        path: "System administration > Inquiries > Batch jobs",
        steps: [
          "Filter on Status to find Executing, Waiting or Error jobs.",
          "Open a job and check Batch tasks and the Log for messages.",
          "Use Change status to put a job on hold or set it back to Waiting.",
        ],
      },
    ],
    tips: [
      "Keep a configuration plan: which settings are shared and which are per company.",
      "Run the number sequence wizard early in a project — many forms fail with errors if sequences are missing.",
      "Use data packages (exported DMF projects) to move configuration between test and production.",
    ],
    quiz: [
      { q: "Security roles are built from…", options: ["Users and groups", "Duties, which contain privileges", "Workflows", "Number sequences"], answer: 1, explain: "Role > Duty > Privilege is the security hierarchy." },
      { q: "What tool is used to import master data from Excel or CSV?", options: ["Task recorder", "Data management framework", "Batch jobs", "Workflow editor"], answer: 1, explain: "The Data management framework imports and exports via data entities." },
      { q: "What does a Continuous number sequence guarantee?", options: ["Faster performance", "No gaps in numbers", "Shared across companies", "Alphabetic IDs"], answer: 1, explain: "Continuous sequences avoid gaps but are slower; use only when required." },
    ],
  },

  // ---------------------------------------------------------------- FINANCE
  {
    id: "gl",
    name: "General Ledger",
    area: "finance",
    summary: "The heart of Finance: chart of accounts, financial dimensions, journals, fiscal calendars and period close.",
    overview: [
      "General ledger (GL) records every financial transaction in the legal entity. Subledgers — Accounts payable, Accounts receivable, Inventory, Fixed assets, Bank — post to GL automatically through posting profiles.",
      "D365 F&O separates the main account (what) from financial dimensions (who/where — department, cost center, business unit). Account structures decide which dimension combinations are allowed for which main accounts.",
      "The chart of accounts is shared and can be used by several legal entities. Each legal entity's Ledger page links it to a chart of accounts, currencies, a fiscal calendar and account structures.",
    ],
    concepts: [
      { term: "Main account", def: "An account in the chart of accounts, such as 110110 Bank or 601200 Office supplies." },
      { term: "Financial dimension", def: "An attribute such as Department or Cost center used to analyze transactions." },
      { term: "Account structure", def: "Rules that define which dimensions are used and allowed with which main accounts." },
      { term: "Ledger account", def: "The combination of a main account and dimension values, for example 601200-022-OU_3566." },
      { term: "Fiscal calendar", def: "Defines the fiscal years and periods. Periods can be Open, On hold or Permanently closed per module." },
      { term: "Journal", def: "A document for entering transactions. Lines are added and the journal is then validated and posted." },
      { term: "Voucher", def: "The number that groups debit and credit lines of one balanced transaction." },
      { term: "Posting profile / Posting definition", def: "Setup that decides which ledger accounts subledger transactions post to." },
      { term: "Accounting currency / Reporting currency", def: "Accounting currency is the company's main currency; a reporting currency can be added for group reporting." },
      { term: "Year-end close", def: "The process that transfers profit and loss balances to retained earnings and opens the new year." },
    ],
    tasks: [
      {
        title: "Create a main account",
        path: "General ledger > Chart of accounts > Accounts > Main accounts",
        steps: [
          "Select New.",
          "Enter the Main account number and Name.",
          "Set Main account type (for example Expense, Revenue, Balance sheet).",
          "On the Setup FastTab, decide whether the account can be used for manual entry (Do not allow manual entry) and add a default currency if needed.",
          "Save. Make sure the account is covered by an active account structure.",
        ],
      },
      {
        title: "Create and post a general journal",
        path: "General ledger > Journal entries > General journals",
        steps: [
          "Select New and choose a journal Name (for example GenJrn). Enter a Description.",
          "Select Lines.",
          "On each line enter Date, Account type (Ledger, Vendor, Customer, Bank…), Account, Description, and Debit or Credit amount.",
          "Enter an Offset account, or add more lines until the voucher balances.",
          "Select Validate to check for errors, then select Post.",
        ],
        tip: "Use Alt+N on the lines grid to add lines quickly, and \"Post and transfer\" to move lines with errors to a new journal so the rest can post.",
      },
      {
        title: "Define a financial dimension",
        path: "General ledger > Chart of accounts > Dimensions > Financial dimensions",
        steps: [
          "Select New.",
          "In Use values from, choose an existing entity (for example Departments) or <Custom dimension>.",
          "Enter a Dimension name and save.",
          "Select Dimension values to see or add values.",
          "Select Activate to make the dimension available (this runs in maintenance mode in production).",
        ],
      },
      {
        title: "Manage ledger periods",
        path: "General ledger > Calendars > Ledger calendars",
        steps: [
          "Select the fiscal calendar and the fiscal year.",
          "For each period, set Period status: Open, On hold, or Permanently closed.",
          "Use Module access level to allow posting only for some modules (for example close AP while GL stays open).",
        ],
        tip: "Permanently closed cannot be reversed — use On hold during the month-end close.",
      },
      {
        title: "View trial balance",
        path: "General ledger > Inquiries and reports > Trial balance",
        steps: [
          "Set From date and To date.",
          "Choose the Financial dimension set (for example Main account only, or Main account + Department).",
          "Select Calculate balances.",
          "Drill down on a balance to see the transactions behind it.",
        ],
      },
    ],
    tips: [
      "Keep the number of dimensions practical — every extra dimension adds data-entry effort.",
      "Use Financial period close workspace to plan, assign and track month-end tasks.",
      "Allocation rules and Periodic journals automate recurring entries such as rent.",
      "Financial reporting (previously Management Reporter) builds statements like P&L and balance sheet from GL data.",
    ],
    quiz: [
      { q: "What decides which financial dimensions can be combined with a main account?", options: ["Fiscal calendar", "Account structure", "Number sequence", "Journal name"], answer: 1, explain: "Account structures define allowed dimension combinations per main account range." },
      { q: "Which period status allows reopening later?", options: ["Permanently closed", "On hold", "Archived", "Locked"], answer: 1, explain: "On hold stops posting but can be reopened; Permanently closed cannot." },
      { q: "How do subledgers like AP post to the general ledger?", options: ["Manually by the accountant", "Through posting profiles/definitions", "Via Excel uploads", "They don't post to GL"], answer: 1, explain: "Posting profiles map subledger transactions to ledger accounts." },
      { q: "A voucher in a general journal must…", options: ["Contain only one line", "Balance (debits = credits)", "Use a vendor account", "Be in a reporting currency"], answer: 1, explain: "Each voucher must balance before it can be posted." },
    ],
  },
  {
    id: "ap",
    name: "Accounts Payable",
    area: "finance",
    summary: "Manage vendors, record vendor invoices, match them to purchase orders, and pay suppliers.",
    related: ["invoicing", "procurement", "cash"],
    overview: [
      "Accounts payable (AP) handles what the organization owes its suppliers. It covers vendor master data, invoice entry, invoice matching and approval, and payments.",
      "Vendor invoices can be linked to a purchase order (PO invoice) or entered without one (non-PO invoice in an invoice journal). Matching policies compare invoice to PO and product receipt to catch differences.",
      "Payments are created in the vendor payment journal, often with Generate payments / payment proposals, and exported to the bank in a payment format.",
    ],
    concepts: [
      { term: "Vendor", def: "A supplier record holding address, payment terms, currency, posting group and bank accounts." },
      { term: "Vendor group", def: "Groups vendors and sets default posting profile and terms." },
      { term: "Pending vendor invoice", def: "An invoice that is entered but not yet posted, often waiting for matching or workflow approval." },
      { term: "Three-way matching", def: "Compares invoice, purchase order and product receipt quantities and prices." },
      { term: "Invoice journal / Invoice register", def: "Journals for invoices that are not linked to a purchase order." },
      { term: "Terms of payment", def: "Defines the due date (for example Net 30)." },
      { term: "Cash discount", def: "A discount offered for paying early (for example 2% in 10 days)." },
      { term: "Method of payment", def: "How a vendor is paid — check, electronic, etc. — and the export format." },
      { term: "Settlement", def: "Matching a payment against an invoice so both are closed." },
    ],
    tasks: [
      {
        title: "Create a vendor",
        path: "Accounts payable > Vendors > All vendors",
        steps: [
          "Select New.",
          "Enter the Vendor account (if not auto-numbered), Name and Group.",
          "Fill in Addresses and Contact information.",
          "On the Purchase and Payment FastTabs, set currency, Terms of payment and Method of payment.",
          "Add the vendor's bank account (Set up > Bank accounts in the Action Pane).",
        ],
        tip: "Enable Vendor collaboration or a vendor approval workflow if you want new vendors reviewed before use.",
      },
      {
        title: "Enter a vendor invoice for a purchase order",
        path: "Accounts payable > Invoices > Pending vendor invoices",
        steps: [
          "Select New.",
          "Enter the Invoice account (vendor), Number (the vendor's invoice number) and Invoice date.",
          "Select Default from: Product receipt quantity in the Action Pane, or add the PO with \"Add from purchase order\".",
          "Check the lines and totals against the paper/PDF invoice.",
          "Select Matching details to review price and quantity matching.",
          "Select Post (or Submit if a workflow is active).",
        ],
        tip: "The Vendor invoice entry workspace shows invoices on hold, with mismatches or waiting for approval.",
      },
      {
        title: "Enter an invoice without a purchase order",
        path: "Accounts payable > Invoices > Invoice journal",
        steps: [
          "Select New and pick a journal Name.",
          "Select Lines.",
          "Enter the Account (vendor), Invoice number, Description and Credit amount.",
          "Enter the Offset account (the expense ledger account with dimensions).",
          "Validate and Post.",
        ],
      },
      {
        title: "Pay vendors",
        path: "Accounts payable > Payments > Vendor payment journal",
        steps: [
          "Select New, choose a journal name and open Lines.",
          "Select Payment proposal > Create payment proposal, set the selection criteria (due date, method of payment) and select OK.",
          "Review the proposal, remove invoices you don't want to pay, and Transfer.",
          "Select Generate payments to create the bank file or checks.",
          "Post the journal. Invoices are settled automatically.",
        ],
        tip: "Use Settle transactions on a line to manually pick which invoices a payment pays.",
      },
    ],
    tips: [
      "Use vendor holds (Invoice, Payment, All) to stop transactions with a vendor temporarily.",
      "Invoice capture (Copilot) can read PDF invoices and create pending vendor invoices automatically.",
      "Run the Vendor aging report regularly to see what is due.",
    ],
    quiz: [
      { q: "Which journal do you use for an invoice without a purchase order?", options: ["Vendor payment journal", "Invoice journal", "Movement journal", "Fixed assets journal"], answer: 1, explain: "Invoice journals (and invoice registers) handle non-PO invoices." },
      { q: "Three-way matching compares…", options: ["Invoice, PO and product receipt", "Invoice, budget and GL", "PO, vendor and bank", "Payment, invoice and bank statement"], answer: 0, explain: "Three-way matching uses the invoice, the PO and the product receipt." },
      { q: "What does settlement do?", options: ["Deletes an invoice", "Matches a payment to an invoice so both close", "Creates a vendor", "Approves a PO"], answer: 1, explain: "Settlement closes open transactions against each other." },
      { q: "Where do you set a vendor's due date rules?", options: ["Method of payment", "Terms of payment", "Vendor group only", "Number sequence"], answer: 1, explain: "Terms of payment determines how the due date is calculated." },
    ],
  },
  {
    id: "ar",
    name: "Accounts Receivable & Credit",
    area: "finance",
    summary: "Customers, free text invoices, customer payments, collections and credit management.",
    related: ["invoicing", "sales", "einvoicing"],
    overview: [
      "Accounts receivable (AR) tracks what customers owe. Invoices come from sales orders (Sales and marketing) or from free text invoices for services and non-stock charges.",
      "Customer payments are recorded in the customer payment journal and settled against open invoices. Collections tools help follow up on overdue balances.",
      "Credit management lets you set credit limits and place orders on credit hold when customers exceed them.",
    ],
    concepts: [
      { term: "Customer", def: "A party you sell to, with address, currency, terms of payment and customer group." },
      { term: "Customer group", def: "Groups customers and provides default posting profile and terms." },
      { term: "Free text invoice", def: "An invoice not linked to a sales order, with lines posting to ledger accounts." },
      { term: "Customer payment journal", def: "Journal used to record incoming payments." },
      { term: "Aging", def: "Breaks open balances into buckets (Current, 30, 60, 90+ days) based on due date." },
      { term: "Collections", def: "Tools to contact customers about overdue invoices, track activities and charge interest." },
      { term: "Credit limit", def: "The maximum balance allowed for a customer before orders are blocked." },
      { term: "Interest note / Collection letter", def: "Documents to charge interest or remind customers about overdue amounts." },
    ],
    tasks: [
      {
        title: "Create a customer",
        path: "Accounts receivable > Customers > All customers",
        steps: [
          "Select New.",
          "Enter Name, Customer group, Currency and Address.",
          "Select Save, then complete the Credit and collections, Invoice and delivery, and Payment defaults FastTabs.",
          "Set a Credit limit if credit management is used.",
        ],
      },
      {
        title: "Create a free text invoice",
        path: "Accounts receivable > Invoices > All free text invoices",
        steps: [
          "Select New.",
          "Select the Customer account.",
          "Add lines: Description, Main account (revenue account), Quantity and Unit price.",
          "Select Post. Optionally print or email the invoice.",
        ],
        tip: "Use Recurring invoices for subscriptions or monthly services.",
      },
      {
        title: "Record a customer payment",
        path: "Accounts receivable > Payments > Customer payment journal",
        steps: [
          "Select New, choose a journal name, and open Lines.",
          "Enter the Customer account, Credit amount and the Offset account (bank account).",
          "Select Settle transactions and mark the invoices this payment pays.",
          "Validate and Post.",
        ],
        tip: "The Enter customer payments page is a faster entry screen for many payments.",
      },
      {
        title: "Work with collections",
        path: "Credit and collections > Collections > Collections",
        steps: [
          "Open the customer's collections page.",
          "Review the aging and open transactions.",
          "Log an activity (call, email) and set a follow-up date.",
          "Send a collection letter or create an interest note if needed.",
        ],
      },
    ],
    tips: [
      "Run Customer aging snapshot as a batch job so collections pages show current aging.",
      "Use payment schedules for invoices paid in installments.",
      "Customer statements can be emailed in bulk via print management.",
    ],
    quiz: [
      { q: "Which invoice type is not linked to a sales order?", options: ["Pro forma invoice", "Free text invoice", "Packing slip", "Vendor invoice"], answer: 1, explain: "Free text invoices are created directly in AR without a sales order." },
      { q: "When recording a customer payment, what closes the invoice?", options: ["Printing it", "Settling the payment against it", "Changing the due date", "Deleting the line"], answer: 1, explain: "Settlement marks the invoice as paid." },
      { q: "What happens when a customer exceeds their credit limit (with credit management on)?", options: ["Nothing", "Orders can be placed on credit hold", "The customer is deleted", "Prices increase"], answer: 1, explain: "Credit management blocking rules can place orders on hold." },
    ],
  },
  {
    id: "cash",
    name: "Cash & Bank Management",
    area: "finance",
    summary: "Bank accounts, bank reconciliation, deposit slips, checks and cash flow forecasting.",
    overview: [
      "Cash and bank management keeps track of the organization's bank accounts. Every payment or receipt posted with a bank offset creates a bank transaction.",
      "Bank reconciliation compares bank transactions in D365 with the bank's statement. Advanced bank reconciliation imports electronic statements and matches them with rules.",
      "Cash flow forecasting uses open AR, AP, sales and purchase orders to predict future cash positions.",
    ],
    concepts: [
      { term: "Bank account", def: "A record for a company bank account linked to a ledger account." },
      { term: "Bank statement", def: "The bank's record of transactions, imported or entered manually." },
      { term: "Reconciliation matching rule", def: "Rules that match statement lines to bank transactions automatically." },
      { term: "Check layout", def: "Defines how checks are printed for a bank account." },
      { term: "Deposit slip", def: "Groups customer payments deposited together." },
      { term: "Cash flow forecast", def: "Projection of incoming and outgoing cash based on open documents." },
    ],
    tasks: [
      {
        title: "Create a bank account",
        path: "Cash and bank management > Bank accounts > Bank accounts",
        steps: [
          "Select New.",
          "Enter the Bank account ID, Name, Routing number/SWIFT and Bank account number or IBAN.",
          "Select the Main account (the GL bank account).",
          "Set Currency and save.",
        ],
      },
      {
        title: "Reconcile a bank statement (advanced)",
        path: "Cash and bank management > Bank statement reconciliation > Bank statements",
        steps: [
          "Import the electronic statement file (Import statement).",
          "Open Bank reconciliation and create a reconciliation for the account.",
          "Run matching rules to auto-match.",
          "Manually match remaining lines, or create new transactions for fees/interest.",
          "When the unreconciled difference is zero, select Mark as reconciled.",
        ],
        tip: "Start with simple matching rules (amount + date + document number) and add more over time.",
      },
      {
        title: "Transfer money between bank accounts",
        path: "General ledger > Journal entries > General journals",
        steps: [
          "Create a general journal and open Lines.",
          "Account type = Bank, account = the source bank account, Credit amount.",
          "Offset account type = Bank, offset = the destination bank account.",
          "Validate and Post.",
        ],
      },
    ],
    tips: [
      "Use the Cash overview workspace to see bank balances and forecasts.",
      "Positive pay files help prevent check fraud by sending issued checks to the bank.",
    ],
    quiz: [
      { q: "What does bank reconciliation compare?", options: ["Vendors and customers", "Bank transactions in D365 with the bank statement", "Budget and actuals", "POs and invoices"], answer: 1, explain: "Reconciliation compares system bank transactions to the statement." },
      { q: "What automates matching in advanced bank reconciliation?", options: ["Matching rules", "Number sequences", "Workflows", "Posting profiles"], answer: 0, explain: "Reconciliation matching rules auto-match statement lines." },
    ],
  },
  {
    id: "fa",
    name: "Fixed Assets",
    area: "finance",
    summary: "Track long-term assets from acquisition through depreciation to disposal.",
    overview: [
      "Fixed assets manages buildings, vehicles, machines and other long-lived items. Each asset has one or more books that calculate depreciation (for example one for financial reporting and one for tax).",
      "Assets can be acquired through a purchase order, a vendor invoice, or a fixed asset journal. Depreciation is calculated with Depreciation proposals and posted periodically.",
      "When an asset is sold or scrapped, a disposal transaction removes it and posts gain or loss.",
    ],
    concepts: [
      { term: "Fixed asset group", def: "Groups similar assets and provides defaults (books, service life, number sequence)." },
      { term: "Book", def: "Defines depreciation method and posting layer for an asset. An asset can have several books." },
      { term: "Depreciation profile", def: "The method (straight line, reducing balance, etc.) and period frequency." },
      { term: "Service life", def: "The number of years the asset will be depreciated." },
      { term: "Acquisition", def: "The transaction that records the asset's cost." },
      { term: "Disposal (sale / scrap)", def: "Removing the asset, posting proceeds and gain/loss." },
    ],
    tasks: [
      {
        title: "Create a fixed asset",
        path: "Fixed assets > Fixed assets > Fixed assets",
        steps: [
          "Select New.",
          "Select a Fixed asset group — books are added automatically from the group.",
          "Enter a Name and other details (location, serial number).",
          "Select Books to check service life and depreciation profile.",
        ],
      },
      {
        title: "Post depreciation",
        path: "Fixed assets > Journal entries > Fixed assets journal",
        steps: [
          "Create a new journal and open Lines.",
          "Select Proposals > Depreciation proposal.",
          "Choose the Book and the To date, select OK.",
          "Review the generated lines, then Validate and Post.",
        ],
        tip: "Schedule the depreciation proposal as a batch job for large asset registers.",
      },
      {
        title: "Dispose of an asset",
        path: "Fixed assets > Journal entries > Fixed assets journal",
        steps: [
          "Create a journal line for the asset with Transaction type = Disposal - sale or Disposal - scrap.",
          "For a sale, enter the sale amount; the system calculates gain/loss.",
          "Post the journal. Alternatively, sell the asset through a free text invoice.",
        ],
      },
    ],
    tips: [
      "Acquire assets directly from a PO line by setting \"New fixed asset\" on the line.",
      "Use the Fixed asset roll forward report at year-end.",
    ],
    quiz: [
      { q: "Why might an asset have more than one book?", options: ["To track different locations", "To calculate depreciation differently for different purposes (e.g. tax vs financial)", "To store pictures", "Books are not used"], answer: 1, explain: "Multiple books support different depreciation rules, such as tax and GAAP." },
      { q: "Which feature generates depreciation lines?", options: ["Depreciation proposal", "Payment proposal", "Master planning", "Cost rollup"], answer: 0, explain: "Depreciation proposal creates the depreciation journal lines." },
    ],
  },
  {
    id: "budget",
    name: "Budgeting",
    area: "finance",
    summary: "Basic budgeting, budget control and budget planning to compare plans with actuals.",
    overview: [
      "Budgeting lets you enter budget amounts by ledger account and dimensions and compare them with actual results.",
      "Budget control can check available budget when documents (purchase requisitions, POs, journals) are entered and warn or block when the budget is exceeded.",
      "Budget planning provides a workflow-driven process for preparing budgets with worksheets and Excel templates.",
    ],
    concepts: [
      { term: "Budget model", def: "A named version of a budget, e.g. FY27 Original or Forecast." },
      { term: "Budget code", def: "Classifies budget register entries (Original budget, Transfer, Revision)." },
      { term: "Budget register entry", def: "The document used to enter budget amounts." },
      { term: "Budget control", def: "Checks budget funds available when source documents are entered." },
      { term: "Budget cycle", def: "The time span used by budget control (usually a fiscal year)." },
    ],
    tasks: [
      {
        title: "Enter a budget",
        path: "Budgeting > Budget register entries",
        steps: [
          "Select New, choose the Budget model and Budget code.",
          "Add lines with Date, Ledger account (main account + dimensions) and Amount.",
          "Select Complete (or submit to workflow) to make the entry active.",
        ],
      },
      {
        title: "Compare budget with actuals",
        path: "Budgeting > Inquiries and reports > Budget control statistics",
        steps: [
          "Select the budget cycle and dimensions.",
          "Review revised budget, actual expenditure, encumbrances and available funds.",
        ],
      },
    ],
    tips: [
      "Start with basic budgeting for reporting; add budget control only when you need enforcement.",
      "Allocation terms can spread an annual amount evenly across periods.",
    ],
    quiz: [
      { q: "What does budget control do?", options: ["Posts depreciation", "Checks available budget when source documents are entered", "Prints budget reports only", "Creates vendors"], answer: 1, explain: "Budget control validates documents against available funds." },
    ],
  },

  {
    id: "einvoicing",
    name: "E-Invoicing",
    area: "finance",
    summary: "Send invoices to tax authorities and customers in a legally required electronic format, using Electronic reporting and the Electronic invoicing service. Includes worked examples and an AX 2012 guide.",
    related: ["invoicing", "integrations", "ax2012inv", "ax2012int", "dataexport", "ar"],
    overview: [
      "An electronic invoice (e-invoice) is a structured file, usually XML or JSON, that a computer can read without a person retyping it. A PDF sent by email is not an e-invoice. Many countries now require e-invoicing by law, and the rules differ a lot between countries.",
      "There are two main models. In the clearance model, the invoice must be sent to the tax authority and approved before (or right after) it is issued: for example Saudi Arabia (ZATCA Phase 2 for B2B), Egypt (ETA), India (IRN), Italy (SDI) and Mexico (CFDI). In the post-audit model, invoices go directly between companies, often over the PEPPOL network, and the tax authority checks them later.",
      "D365 F&O handles e-invoicing in two layers. Electronic reporting (ER) turns posted invoices into the required file format using configurations from Microsoft's Global repository. The Electronic invoicing service is managed in the Globalization Studio workspace. It signs the file, sends it to the tax authority or network, and returns the response (status, unique ID, QR code), which is stored against the invoice.",
      "You keep posting sales invoices, free text invoices and project invoices exactly as before. E-invoicing adds a submission step after posting, and a log where you follow up rejected documents.",
      "Getting e-invoicing right is mostly about data quality and process, not technology. Every invoice must carry correct tax registration numbers, addresses, item and unit codes and tax categories, and someone must watch for rejections every day, because a rejected invoice may not be legally valid.",
      "Mandates keep spreading: Saudi Arabia, Egypt, India, Mexico and Italy already require clearance. Belgium, Poland, France and Germany are rolling out B2B mandates from 2025 to 2028, the UAE is introducing e-invoicing, and the EU's VAT in the Digital Age (ViDA) package plans e-invoicing for cross-border B2B trade from 2030. Plan e-invoicing as an ongoing capability, not a one-off project.",
    ],
    concepts: [
      { term: "E-invoice", def: "A structured, machine-readable invoice file (XML/JSON) in a format defined by law or a standard. A scanned image or PDF does not count." },
      { term: "Clearance model", def: "The tax authority must validate and approve each invoice in real time before it is legally valid (e.g. ZATCA B2B, Egypt ETA, India IRN, Mexico CFDI)." },
      { term: "Post-audit / reporting model", def: "Invoices are exchanged between companies and reported or audited later (e.g. many EU countries using PEPPOL)." },
      { term: "PEPPOL", def: "A European-origin network and set of standards for exchanging e-documents between companies through certified Access Points." },
      { term: "UBL", def: "Universal Business Language, an XML standard for business documents. PEPPOL BIS Billing 3.0 and ZATCA are based on UBL 2.1." },
      { term: "Electronic reporting (ER)", def: "D365's configurable engine that generates and parses electronic documents from data models, model mappings and formats." },
      { term: "ER configuration", def: "A versioned package (data model, model mapping or format) imported from the Global repository, such as Customer invoice context model or a country's Sales e-invoice format." },
      { term: "Electronic invoicing service", def: "A Microsoft-hosted service, managed in Globalization Studio, that runs a country feature: it transforms, signs, submits and processes responses for e-invoices." },
      { term: "Electronic invoicing feature", def: "A country-specific package for the service (e.g. Saudi Arabian ZATCA submission, Egyptian e-invoice) containing setups and processing actions." },
      { term: "Digital certificate / Key Vault", def: "Certificates and secrets used to sign invoices, stored in Azure Key Vault and referenced by the service." },
      { term: "Submission log", def: "The D365 page that shows the status of each submitted electronic document and the tax authority's response." },
      { term: "UUID / IRN", def: "The unique ID given to an invoice. In some countries, such as India (IRN), the tax authority issues it." },
      { term: "QR code (ZATCA)", def: "A code printed on Saudi invoices containing seller, VAT number, time stamp and totals encoded as TLV in Base64." },
      { term: "Credit note", def: "Corrections to a cleared e-invoice are normally made with a credit note that references the original. You can't simply delete or change the original." },
      { term: "Standard vs simplified tax invoice (KSA)", def: "Saudi standard tax invoices are B2B/B2G and must be cleared by ZATCA before they go to the buyer. Simplified tax invoices are B2C and are reported to ZATCA within 24 hours." },
      { term: "CSID (Cryptographic Stamp Identifier)", def: "The certificate ZATCA issues to each invoicing unit after onboarding. First a compliance CSID for testing, then a production CSID. It's used to stamp (sign) every invoice." },
      { term: "Invoice hash and PIH", def: "Each Saudi invoice contains its own SHA-256 hash and the Previous Invoice Hash (PIH) of the invoice before it, forming a chain that makes deleting or changing invoices detectable." },
      { term: "ICV (Invoice Counter Value)", def: "A sequential counter per invoicing unit in Saudi invoices that can't be reset, so gaps can be detected." },
      { term: "Cryptographic stamp", def: "An electronic signature (in KSA, ECDSA with XAdES) that proves who issued the invoice and that it hasn't changed." },
      { term: "IRN and IRP (India)", def: "The Invoice Registration Portal (IRP) validates Indian B2B e-invoices and returns an Invoice Reference Number (IRN, a 64-character hash) and a signed QR code." },
      { term: "GSTIN / EGS / GS1 codes", def: "Identifiers tax authorities validate: India's GST registration number (GSTIN), and Egypt's item codes, either internal codes registered with ETA (EGS) or global GS1 barcodes." },
      { term: "Peppol access point (4-corner model)", def: "Sender, sender's access point, receiver's access point, receiver. In the 5-corner model, used for example by the UAE, the tax authority receives a copy as the fifth corner." },
      { term: "EN 16931", def: "The European standard for the e-invoice semantic data model and business rules (BR-…), on which Peppol BIS Billing 3.0 and many national formats are built." },
      { term: "Debit note", def: "A document that increases the amount of an earlier invoice, e.g. for a missed charge. In UBL it uses type code 383; credit notes use 381." },
      { term: "Archiving", def: "Keeping the legally valid e-invoice (usually the signed XML, not the PDF) unchanged and readable for the legal period, often 6–10 years." },
    ],
    tasks: [
      {
        title: "Turn on the e-invoicing features",
        path: "System administration > Workspaces > Feature management",
        steps: [
          "Search for \"Electronic invoicing integration\" and select Enable now.",
          "Search for and enable any country-specific features your legal entity needs (for example the e-invoicing feature for your country's localization).",
          "Check that the legal entity's country/region in its primary address is correct, because country features depend on it.",
        ],
        tip: "Feature names change between versions. If you can't find one, check the e-invoicing country page on Microsoft Learn for your country.",
      },
      {
        title: "Import the ER configurations",
        path: "Organization administration > Workspaces > Electronic reporting",
        steps: [
          "Select Repositories, choose Global (Microsoft) and select Open.",
          "Import the Customer invoice context model, and the format your country needs (for example a PEPPOL or country-specific \"Sales e-invoice\" format).",
          "Imported configurations show in the Configurations tree with their version. Importing a format also brings in the data model and mapping it depends on.",
        ],
        tip: "Import Microsoft's configurations rather than building formats yourself. Microsoft updates them when the law changes.",
      },
      {
        title: "Set up the Electronic invoicing service",
        path: "Globalization Studio workspace > Electronic invoicing",
        steps: [
          "Import the e-invoicing feature for your country from the Global repository (for example Saudi Arabian ZATCA submission).",
          "Create a new version of the feature under your organization and open its Setups.",
          "Fill in the country-specific parameters, and point certificate and secret fields to your Azure Key Vault.",
          "Complete and Deploy the feature to the environment that is connected to your D365 F&O environment.",
        ],
        tip: "In older versions this was done in Regulatory Configuration Service (RCS) and Lifecycle Services. The idea is the same.",
      },
      {
        title: "Connect D365 F&O to the service",
        path: "Organization administration > Setup > Parameters > Electronic document parameters",
        steps: [
          "On the Electronic invoicing tab, enter the Endpoint URL for your region's service and the Environment name you deployed to.",
          "On the Electronic document tab, check which tables are enabled (Customer invoice journal, Project invoice) and which ER context is used.",
          "On the Features tab, enable the country's e-invoicing feature if it appears there.",
        ],
      },
      {
        title: "Prepare master data",
        path: "Organization administration > Organizations > Legal entities / Accounts receivable > Customers > All customers",
        steps: [
          "On the legal entity, enter the VAT/tax registration number and a complete address (street, building number, postal code, city).",
          "On each customer, enter the VAT number, tax exempt number and address the format requires. B2B and B2C customers are often handled differently.",
          "Check units of measure, item codes and sales tax codes, because tax authorities validate them (for example ETA item codes and UN/ECE units).",
        ],
        tip: "Most rejections are caused by missing or badly formatted master data, not by the invoice itself.",
      },
      {
        title: "Post an invoice and submit it",
        path: "Organization administration > Periodic > Electronic documents > Submit electronic documents",
        steps: [
          "Post a sales order invoice or free text invoice as usual.",
          "Open Submit electronic documents, filter on the document type and date, and select OK. In production, schedule this as a batch job.",
          "The service converts, signs and sends the invoice, and the response is saved against the invoice.",
        ],
      },
      {
        title: "Monitor and fix rejected documents",
        path: "Organization administration > Periodic > Electronic documents > Electronic document submission log",
        steps: [
          "Filter on Submission status to find failed or rejected documents.",
          "Open the log entry to read the response and any error messages from the tax authority.",
          "Correct the master data or setup, then use Resubmit. If the invoice was already accepted, correct it with a credit note instead.",
          "Open the accepted log entry to see the returned files (for example the signed XML or the QR code).",
        ],
      },
      {
        title: "Store certificates and secrets in Azure Key Vault",
        path: "Azure portal > Key vaults > Create",
        steps: [
          "Create a Key Vault in the same region as your D365 environment, owned by your company's Azure subscription.",
          "Import or generate the signing certificates (e.g. the ETA e-seal or the ZATCA CSID) under Certificates, and add API secrets (client IDs, passwords) under Secrets.",
          "Give the Electronic invoicing service read access (Get/List on secrets and certificates), as described on Microsoft Learn for your service version.",
          "In Globalization Studio, register the Key Vault for your service environment and reference the certificate and secret names in the feature's setups.",
          "Write down each certificate's expiry date and set a reminder. An expired certificate stops all submissions.",
        ],
        tip: "Use a separate Key Vault, or at least separate secrets, for test and production, so a test setup can never sign live invoices.",
      },
      {
        title: "Onboard with the tax authority (example: Saudi ZATCA Phase 2)",
        path: "ZATCA Fatoora portal + D365 (Microsoft's Saudi Arabia e-invoicing setup guide)",
        steps: [
          "Sign in to the Fatoora portal and generate a one-time password (OTP) for each invoicing unit (e.g. each branch or system).",
          "In D365, follow Microsoft's Saudi onboarding steps: generate a certificate signing request (CSR) with your VAT number and unit details, and submit it with the OTP.",
          "ZATCA returns a compliance CSID. Run the compliance checks: submit sample standard and simplified invoices, credit notes and debit notes.",
          "When all checks pass, request the production CSID and store it in Key Vault. The invoicing unit can now clear and report live invoices.",
          "Repeat for every invoicing unit, and renew CSIDs before they expire.",
        ],
        tip: "Do the whole onboarding in the ZATCA simulation environment first. Production onboarding is quick once you have a working sandbox setup.",
      },
      {
        title: "Correct an accepted e-invoice (credit or debit note)",
        path: "Sales and marketing > Sales orders > Sell > Create > Credit note / Accounts receivable > Invoices > All free text invoices",
        steps: [
          "Never change or cancel a cleared invoice in D365. It's final at the tax authority.",
          "Create a credit note that references the original invoice (to reduce or cancel it), or a debit note (to increase it).",
          "Enter the reason: most authorities require a reason code or text on credit and debit notes (e.g. KSA requires the reason and the original invoice reference).",
          "Post it and submit it like any invoice. It's validated and gets its own UUID and QR.",
          "If the whole invoice was wrong, post a new, correct invoice after the credit note.",
        ],
        tip: "Some countries allow cancellation instead of a credit note within a short window (e.g. India within 24 hours on the IRP, Egypt within a few days). Check your country's rule before choosing.",
      },
      {
        title: "Receive vendor e-invoices",
        path: "Organization administration > Setup > Electronic document parameters / Organization administration > Periodic > Electronic documents > Receive electronic documents",
        steps: [
          "Check that your country's Electronic invoicing feature supports import (several do, e.g. Peppol-based and some clearance countries).",
          "Set up the import channel in the feature and in Electronic document parameters (for example a mailbox, SharePoint folder, Azure storage or your Peppol provider).",
          "Run Receive electronic documents, or schedule it as a batch job. Received e-invoices become pending vendor invoices.",
          "Vendors are found by tax registration number and items by vendor item numbers, so keep both up to date.",
          "AP then matches, approves and posts them as usual (see Invoicing > Vendor invoices).",
        ],
        tip: "Keep the received XML attached to the pending invoice. It's the legal original, not the PDF.",
      },
      {
        title: "Daily monitoring routine",
        path: "Organization administration > Periodic > Electronic documents > Electronic document submission log",
        steps: [
          "Every morning, filter the submission log on failed and rejected statuses from the last days.",
          "Check that the submit batch job ran on schedule (System administration > Inquiries > Batch jobs).",
          "Fix master data errors (addresses, registration numbers, item codes), then resubmit. Fix content errors with a credit note and a new invoice.",
          "Compare the number of posted invoices with submitted and accepted ones for the day. They should match.",
          "Report recurring errors to the master data owners so they're fixed at the source.",
        ],
        tip: "Clearance countries can impose penalties for late or missing submissions. Treat a growing rejected list as an incident, not a backlog.",
      },
      {
        title: "Go-live cut-over",
        path: "Project plan / Feature management / Electronic document parameters",
        steps: [
          "Before the go-live date: complete onboarding in production, deploy the feature to the production service environment, and point D365 production to it.",
          "Clean master data: run a check of customer VAT numbers and addresses, item codes and units, and fix the gaps.",
          "On the go-live date: enable the features and the submit batch job. Post a first low-value real invoice and follow it through to Accepted.",
          "Agree the fallback if the authority is down (keep posting, queue submissions, retry) and who decides.",
          "For the first 2 weeks, hold a daily check-in between AR, IT and the tax team on the submission log.",
        ],
      },
    ],
    tips: [
      "Start in a sandbox connected to the tax authority's test (simulation) portal. Most countries provide one, and you should test there before going live.",
      "Agree with Finance on what happens when the tax portal is down: queue and retry, and whether invoices can still be printed.",
      "Keep a checklist per country of required fields (tax registration numbers, address parts, item/unit codes). Validate them when creating customers and products.",
      "Timing matters: clearance countries often require submission within a fixed time after posting (for example within 24 hours for ZATCA B2C reporting). Run the submit batch frequently.",
      "Mandate dates and rules change often. Check Microsoft Learn's country e-invoicing pages and the tax authority's website before every go-live.",
      "Run a master data clean-up before go-live: VAT and registration numbers, full addresses (building number, postal code), item codes (GS1/EGS/HS) and units of measure.",
      "Archive the legally valid file (signed XML plus the authority's response), not just the PDF, for the legal retention period.",
      "Monitor certificate and secret expiry dates. They are the most common cause of a sudden total stop.",
      "Keep test and production strictly separate: different Key Vault secrets, service environments and authority endpoints.",
    ],
    quiz: [
      { q: "Which of these is an e-invoice in the legal sense?", options: ["A PDF invoice sent by email", "A scanned paper invoice", "A structured XML/JSON invoice in the required format", "A printed invoice with a stamp"], answer: 2, explain: "An e-invoice must be structured and machine-readable, in the format the law or standard defines." },
      { q: "In the clearance model…", options: ["Invoices are only checked during audits", "The tax authority validates each invoice before it is legally valid", "Invoices are sent by post", "Only B2C invoices are reported"], answer: 1, explain: "Clearance requires real-time approval by the tax authority (e.g. ZATCA B2B, Egypt ETA, India IRN)." },
      { q: "Which D365 component turns a posted invoice into the required file layout?", options: ["Number sequences", "Electronic reporting (ER) configurations", "Print management", "Workflow"], answer: 1, explain: "ER data models, mappings and formats generate the electronic document." },
      { q: "Where do you check whether a submitted e-invoice was accepted?", options: ["Trial balance", "Electronic document submission log", "Batch job history only", "Customer aging"], answer: 1, explain: "The submission log shows status and the authority's response for each document." },
      { q: "An e-invoice was already cleared by the tax authority but has an error. What do you do?", options: ["Delete the invoice", "Edit the posted invoice", "Issue a credit note referencing the original", "Resubmit the same invoice"], answer: 2, explain: "Cleared invoices are final. Correct them with a credit (or debit) note." },
      { q: "What does the ZATCA QR code contain?", options: ["The full invoice XML", "TLV-encoded seller name, VAT number, timestamp, total and VAT, in Base64", "Only the invoice number", "A link to the company website"], answer: 1, explain: "Phase 1 QR tags 1–5 are seller name, VAT number, timestamp, invoice total and VAT total, TLV-encoded and Base64'd. Phase 2 adds hash and signature tags." },
      { q: "In AX 2012, which framework is normally used to export invoices as XML?", options: ["Electronic invoicing service", "Application Integration Framework (AIF)", "Globalization Studio", "Power Automate only"], answer: 1, explain: "AX 2012 has no Electronic invoicing service. Invoices are exported with AIF document services (SalesSalesInvoiceService) plus a transform and middleware." },
      { q: "In Saudi Arabia, what happens to a standard (B2B) tax invoice before it goes to the buyer?", options: ["Nothing, it's sent directly", "It's cleared by ZATCA, which validates and stamps it", "It's printed and stamped by hand", "It's reported once a month"], answer: 1, explain: "Standard tax invoices follow the clearance model. Simplified (B2C) invoices are reported within 24 hours." },
      { q: "What is the Previous Invoice Hash (PIH) for?", options: ["Faster printing", "Chaining each invoice to the one before, so deleted or changed invoices are detectable", "Calculating VAT", "Storing the customer's address"], answer: 1, explain: "Each invoice carries the hash of the previous one, forming a tamper-evident chain." },
      { q: "What does India's IRP return for a valid B2B e-invoice?", options: ["A PDF", "An IRN (64-character hash) and a signed QR code", "A payment link", "Nothing"], answer: 1, explain: "The Invoice Registration Portal returns the IRN and a signed QR code that must be printed on the invoice." },
      { q: "Which file should you archive as the legal e-invoice?", options: ["Only the PDF", "The signed XML (plus the authority's response)", "A screenshot", "The Excel export"], answer: 1, explain: "The structured, signed file is the legal original. The PDF is just a visual copy." },
      { q: "Submissions suddenly fail for every invoice since this morning. What do you check first?", options: ["Customer credit limits", "Certificate or secret expiry, and the connection to the authority", "Number sequences", "The chart of accounts"], answer: 1, explain: "When everything fails at once, it's usually an expired certificate or secret, or a connectivity problem, not invoice data." },
    ],

    examples: [
      {
        title: "What is e-invoicing? (in plain words)",
        group: "Understand it",
        desc: "The whole idea in six steps, without technical terms.",
        explain: [
          "You sell something and post the invoice in D365 as usual.",
          "Instead of (or as well as) emailing a PDF, D365 turns the invoice into a structured file (XML or JSON) that computers can read.",
          "The file is signed electronically, so nobody can change it unnoticed.",
          "Depending on the country, it goes to the tax authority to be approved (clearance), is reported to them (reporting), or goes straight to the customer over a network like Peppol.",
          "The authority's answer comes back: accepted with a unique ID and QR code, or rejected with reasons. D365 stores it with the invoice.",
          "The customer receives a legally valid invoice, and the tax authority already knows about it. That is why rejections must be fixed quickly.",
        ],
      },
      {
        title: "The life of an e-invoice in D365",
        group: "Understand it",
        desc: "From posting to acceptance, with the statuses you'll see in the submission log (names vary slightly by version and country).",
        explain: [
          "Posted: the invoice is posted in D365 as usual. Nothing has been sent yet.",
          "Submitted: the submit job (or batch) sends it to the Electronic invoicing service.",
          "Processing: the service converts it with the ER format, signs it with the certificate from Key Vault, and sends it to the authority or network.",
          "Accepted or completed: the authority's response (UUID, IRN, QR, signed file) is saved in the submission log and can be printed on the invoice.",
          "Rejected or failed: the log shows the error. Fix the data and resubmit, or correct it with a credit note if it was already accepted.",
        ],
        lang: "text",
        code: `  D365 F&O                               Electronic invoicing service              Tax authority / network
  ────────                               ────────────────────────────              ───────────────────────
  Post invoice ──► Submit electronic ──► transform (ER) ──► sign (Key Vault) ──► validate / clear / report
                   documents (batch)                                                   │
  Submission log ◄─────────────── response: status, UUID / IRN, QR, signed XML ◄────────┘
       │
       ├─ Accepted  → print QR on invoice, archive the signed XML
       └─ Rejected  → fix master data → Resubmit   (already accepted? → credit note)`,
      },
      {
        title: "Clearance, reporting and post-audit compared",
        group: "Understand it",
        desc: "The three e-invoicing models and what they mean for your daily work.",
        table: {
          head: ["", "Clearance", "Real-time reporting", "Post-audit / exchange"],
          rows: [
            ["What happens", "The authority must validate the invoice before it's valid or sent", "The invoice is valid when issued, and a copy is reported within hours", "Invoices go between companies; the authority audits later"],
            ["Examples", "KSA B2B (standard), Egypt, India (IRN), Italy (SDI), Mexico (CFDI), Poland (KSeF)", "KSA B2C (simplified, within 24 hours)", "Peppol in the Nordics and Benelux, EU cross-border today"],
            ["If the authority is down", "You may not be able to issue valid invoices, so you need a fallback plan", "Queue and report later, within the deadline", "Little impact"],
            ["Daily effort", "High: watch rejections constantly", "Medium: watch the reporting deadline", "Low: watch delivery failures"],
            ["D365 support", "Electronic invoicing features per country", "Same features (reporting mode)", "Peppol formats via ER + an access point provider"],
          ],
        },
      },
      {
        title: "Worked example: a simple 15% VAT invoice",
        group: "Build the invoice data",
        explain: [
          "Each line's net amount is quantity × unit price: 4 × 150.00 = 600.00 and 2 × 200.00 = 400.00.",
          "VAT is calculated per line or per rate: 15% of 600.00 = 90.00 and 15% of 400.00 = 60.00.",
          "The invoice totals are the sums: net 1,000.00, VAT 150.00, payable 1,150.00.",
          "E-invoice validators recalculate these totals. If your rounding (per line vs per invoice) differs from the format's rules, the invoice is rejected.",
        ],
        desc: "The numbers every e-invoice format needs. Line amounts are calculated before tax, tax is calculated per VAT rate, and the payable amount is the total including tax.",
        table: {
          head: ["Line", "Item", "Qty", "Unit price", "Line net", "VAT 15%", "Line total"],
          rows: [
            ["1", "Laptop stand", "4", "150.00", "600.00", "90.00", "690.00"],
            ["2", "Installation service", "2", "200.00", "400.00", "60.00", "460.00"],
          ],
          foot: ["", "Invoice totals", "", "", "1,000.00", "150.00", "1,150.00"],
        },
        note: "These totals are used in the PEPPOL and ZATCA examples below: net 1,000.00, VAT 150.00, payable 1,150.00.",
      },
      {
        title: "Field mapping: D365 invoice to e-invoice (UBL)",
        group: "Build the invoice data",
        explain: [
          "Left column: the field on the posted invoice in D365.",
          "Middle column: where D365 gets the value, which is where you fix it when it's wrong.",
          "Right column: the UBL element in the e-invoice that the tax authority or receiver validates.",
          "When a rejection names a UBL element (e.g. a missing buyer CompanyID), use this table to find the D365 field to fix.",
        ],
        desc: "How fields on a posted D365 customer invoice end up in a UBL-based e-invoice (PEPPOL BIS 3.0 or ZATCA). The ER format does this mapping for you; this table helps you understand rejections.",
        table: {
          head: ["D365 field", "Where it comes from", "UBL element"],
          rows: [
            ["Invoice number", "Customer invoice journal > Invoice", "cbc:ID"],
            ["Invoice date", "Customer invoice journal > Date", "cbc:IssueDate"],
            ["Currency", "Invoice currency", "cbc:DocumentCurrencyCode"],
            ["Seller VAT number", "Legal entity > Tax registration", "cac:AccountingSupplierParty/…/cac:PartyTaxScheme/cbc:CompanyID"],
            ["Buyer VAT number", "Customer > Tax exempt number / registration", "cac:AccountingCustomerParty/…/cac:PartyTaxScheme/cbc:CompanyID"],
            ["Item / description", "Invoice line item or text", "cac:InvoiceLine/cac:Item/cbc:Name"],
            ["Quantity and unit", "Invoice line qty + unit (mapped to UN/ECE code)", "cbc:InvoicedQuantity @unitCode"],
            ["Line net amount", "Line amount excl. tax", "cac:InvoiceLine/cbc:LineExtensionAmount"],
            ["VAT amount", "Sales tax transactions", "cac:TaxTotal/cbc:TaxAmount"],
            ["Total payable", "Invoice amount incl. tax", "cac:LegalMonetaryTotal/cbc:PayableAmount"],
          ],
        },
      },
      {
        title: "PEPPOL BIS Billing 3.0 (UBL 2.1), abbreviated",
        group: "Build the invoice data",
        explain: [
          "CustomizationID and ProfileID say which standard the invoice follows (Peppol BIS Billing 3.0). Receivers validate against it.",
          "ID, IssueDate and InvoiceTypeCode (380 = invoice, 381 = credit note) identify the document.",
          "AccountingSupplierParty and AccountingCustomerParty hold seller and buyer, including their Peppol EndpointID (the network address) and VAT number.",
          "TaxTotal gives the VAT per category and rate. LegalMonetaryTotal gives net, tax-inclusive and payable amounts.",
          "Each InvoiceLine has quantity with a UN/ECE unit code, net amount, item name, tax category and price.",
        ],
        desc: "The XML generated for the worked example and sent to a PEPPOL Access Point. Address blocks, payment means and the second line are left out to keep it short. The 15% rate is kept from the worked example for consistency; use your country's real rate (for example 21% in Belgium).",
        lang: "xml",
        code: `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>CINV-000123</cbc:ID>
  <cbc:IssueDate>2026-11-30</cbc:IssueDate>
  <cbc:DueDate>2026-12-30</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>          <!-- 380 = invoice, 381 = credit note -->
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>

  <cac:AccountingSupplierParty><cac:Party>
    <cbc:EndpointID schemeID="0208">0123456789</cbc:EndpointID>   <!-- 0208 = Belgian enterprise no. -->
    <cac:PartyTaxScheme>
      <cbc:CompanyID>BE0123456789</cbc:CompanyID>
      <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
    </cac:PartyTaxScheme>
    <cac:PartyLegalEntity><cbc:RegistrationName>Contoso Supplies</cbc:RegistrationName></cac:PartyLegalEntity>
  </cac:Party></cac:AccountingSupplierParty>

  <cac:AccountingCustomerParty><cac:Party>
    <cbc:EndpointID schemeID="0208">0987654321</cbc:EndpointID>
    <cac:PartyLegalEntity><cbc:RegistrationName>Fabrikam Ltd</cbc:RegistrationName></cac:PartyLegalEntity>
  </cac:Party></cac:AccountingCustomerParty>

  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">150.00</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">1000.00</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">150.00</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID><cbc:Percent>15</cbc:Percent>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>

  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">1000.00</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">1000.00</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1150.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1150.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>

  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="C62">4</cbc:InvoicedQuantity>   <!-- C62 = "one" (piece) -->
    <cbc:LineExtensionAmount currencyID="EUR">600.00</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>Laptop stand</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID><cbc:Percent>15</cbc:Percent>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price><cbc:PriceAmount currencyID="EUR">150.00</cbc:PriceAmount></cac:Price>
  </cac:InvoiceLine>
  <!-- line 2 (Installation service, 2 x 200.00) omitted -->
</Invoice>`,
      },
      {
        title: "Saudi Arabia (ZATCA): QR code contents",
        group: "Countries in detail",
        explain: [
          "Take the five values: seller name, VAT number, timestamp, total with VAT, and VAT total.",
          "For each value write 1 byte for the tag number, 1 byte for its length in bytes, then the value's UTF-8 bytes (TLV).",
          "Join the five TLV blocks into one byte string.",
          "Base64-encode the bytes. That text is what's printed as the QR code.",
          "In Phase 2, tags 6–9 (invoice hash, signature, public key, and ZATCA's stamp signature for simplified invoices) are added by the Electronic invoicing service.",
        ],
        desc: "Every Saudi tax invoice and simplified (B2C) invoice carries a QR code. Phase 1 needs 5 fields. Each field is written as Tag (1 byte), Length (1 byte), Value (UTF-8 bytes), the fields are joined, and the result is Base64-encoded. Phase 2 adds tags for the invoice hash, the signature and the public key, which the Electronic invoicing service generates.",
        table: {
          head: ["Tag", "Field", "Example value"],
          rows: [
            ["1", "Seller name", "Al Noor Trading Co."],
            ["2", "Seller VAT registration number", "300000000000003"],
            ["3", "Invoice date and time (ISO 8601)", "2026-11-30T10:15:00Z"],
            ["4", "Invoice total including VAT", "1150.00"],
            ["5", "VAT total", "150.00"],
          ],
        },
        lang: "text",
        code: `Bytes (hex) start:  01 13 41 6c 20 4e 6f 6f 72 ...   → tag 1, length 19, "Al Noor..."
                    02 0f 33 30 30 ...               → tag 2, length 15, "300..."

Base64 printed in the QR code:
ARNBbCBOb29yIFRyYWRpbmcgQ28uAg8zMDAwMDAwMDAwMDAwMDMDFDIwMjYtMTEtMzBUMTA6MTU6MDBaBAcxMTUwLjAwBQYxNTAuMDA=`,
        note: "A Saudi VAT number is 15 digits and starts and ends with 3. ZATCA's Fatoora portal and test tools can decode the QR to check it.",
      },
      {
        title: "Saudi Arabia (ZATCA) Phase 2: what changes",
        group: "Countries in detail",
        desc: "Phase 1 (generation, December 2021) required electronic invoices with a QR code. Phase 2 (integration, from 2023 in waves by revenue) connects your system to ZATCA's Fatoora platform.",
        explain: [
          "Every invoice is a UBL 2.1 XML following ZATCA's rules, with a UUID, an invoice counter (ICV) and the previous invoice's hash (PIH).",
          "Each invoice is hashed (SHA-256) and stamped with your CSID certificate (ECDSA signature).",
          "Standard (B2B) invoices are sent for clearance. ZATCA validates and stamps them, and only the cleared invoice may be given to the buyer.",
          "Simplified (B2C) invoices are given to the customer straight away (with a QR code) and reported to ZATCA within 24 hours.",
          "Credit and debit notes must reference the original invoice and give a reason.",
          "Your system must be onboarded per invoicing unit (OTP → CSR → compliance CSID → compliance checks → production CSID).",
        ],
        table: {
          head: ["Document", "InvoiceTypeCode", "name attribute", "Flow"],
          rows: [
            ["Standard tax invoice (B2B)", "388", "0100000", "Clearance"],
            ["Simplified tax invoice (B2C)", "388", "0200000", "Reporting (24 h)"],
            ["Standard credit note", "381", "0100000", "Clearance"],
            ["Simplified credit note", "381", "0200000", "Reporting"],
            ["Standard debit note", "383", "0100000", "Clearance"],
            ["Simplified debit note", "383", "0200000", "Reporting"],
          ],
        },
      },
      {
        title: "ZATCA Phase 2 XML: the Saudi-specific parts",
        group: "Countries in detail",
        desc: "A simplified (B2C) invoice header with the elements ZATCA adds on top of standard UBL (shortened). Parties, totals and lines look like the Peppol example.",
        explain: [
          "UBLExtensions holds the cryptographic stamp (XAdES signature). It is added by the signing step, not typed in.",
          "ProfileID reporting:1.0 and a UUID identify the document. Every invoice needs a new UUID.",
          "InvoiceTypeCode 388 with name 0200000 means a simplified tax invoice (0100000 would be standard).",
          "The ICV reference holds the invoice counter value, which increases by one for every invoice of the invoicing unit.",
          "The PIH reference holds the Base64 hash of the previous invoice. The very first invoice uses ZATCA's fixed starting value, the hash of \"0\", shown here.",
          "The QR reference holds the TLV/Base64 QR content, including the Phase 2 tags.",
        ],
        lang: "xml",
        code: `<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
         xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2">
  <ext:UBLExtensions>
    <!-- cryptographic stamp (XAdES / ECDSA signature), added by the signing step -->
  </ext:UBLExtensions>
  <cbc:ProfileID>reporting:1.0</cbc:ProfileID>
  <cbc:ID>SINV-000001</cbc:ID>
  <cbc:UUID>3cf5ee18-ee25-44ea-a444-2c37ba7f28be</cbc:UUID>
  <cbc:IssueDate>2026-11-30</cbc:IssueDate>
  <cbc:IssueTime>10:15:00</cbc:IssueTime>
  <cbc:InvoiceTypeCode name="0200000">388</cbc:InvoiceTypeCode>   <!-- simplified tax invoice -->
  <cbc:DocumentCurrencyCode>SAR</cbc:DocumentCurrencyCode>
  <cbc:TaxCurrencyCode>SAR</cbc:TaxCurrencyCode>

  <cac:AdditionalDocumentReference>
    <cbc:ID>ICV</cbc:ID>
    <cbc:UUID>1</cbc:UUID>                                         <!-- invoice counter value -->
  </cac:AdditionalDocumentReference>

  <cac:AdditionalDocumentReference>
    <cbc:ID>PIH</cbc:ID>                                           <!-- previous invoice hash -->
    <cac:Attachment>
      <cbc:EmbeddedDocumentBinaryObject mimeCode="text/plain">NWZlY2ViNjZmZmM4NmYzOGQ5NTI3ODZjNmQ2OTZjNzljMmRiYzIzOWRkNGU5MWI0NjcyOWQ3M2EyN2ZiNTdlOQ==</cbc:EmbeddedDocumentBinaryObject>
    </cac:Attachment>
  </cac:AdditionalDocumentReference>

  <cac:AdditionalDocumentReference>
    <cbc:ID>QR</cbc:ID>
    <cac:Attachment>
      <cbc:EmbeddedDocumentBinaryObject mimeCode="text/plain">ARNBbCBOb29yIFRyYWRpbmcgQ28uAg8zMDAw…</cbc:EmbeddedDocumentBinaryObject>
    </cac:Attachment>
  </cac:AdditionalDocumentReference>

  <cac:Signature>
    <cbc:ID>urn:oasis:names:specification:ubl:signature:Invoice</cbc:ID>
    <cbc:SignatureMethod>urn:oasis:names:specification:ubl:dsig:enveloped:xades</cbc:SignatureMethod>
  </cac:Signature>

  <!-- seller, buyer, tax totals, monetary totals and lines follow, as in the Peppol example -->
</Invoice>`,
        note: "Follow ZATCA's current XML implementation standard and validate sample files with ZATCA's SDK or the simulation portal. The Electronic invoicing service builds all of this for you from the posted D365 invoice.",
      },
      {
        title: "Egypt (ETA): invoice JSON, abbreviated",
        group: "Countries in detail",
        explain: [
          "issuer and receiver identify both parties by tax registration number (type B = business) and address.",
          "documentType I = invoice (C = credit note, D = debit note), with version 1.0.",
          "Each invoice line needs an ETA-registered item code (EGS or GS1), a unit type, quantity, unit value, and tax items (T1 = VAT, with subtype and rate).",
          "Totals are repeated at document level (sales total, net amount, tax totals, total amount) and must add up exactly.",
          "Before submission the document is signed with the company's e-seal certificate, which adds the signatures block.",
        ],
        desc: "Egypt's Tax Authority receives signed JSON documents. Every item needs an EGS or GS1 code registered with ETA, and every tax line uses ETA tax types (T1 = VAT). This is the 1,000 EGP + 14% VAT version of a single-line invoice.",
        lang: "json",
        code: `{
  "issuer":   { "type": "B", "id": "123456789", "name": "Contoso Egypt",
                "address": { "country": "EG", "governate": "Cairo", "regionCity": "Nasr City",
                             "street": "Abbas El Akkad", "buildingNumber": "10", "branchID": "0" } },
  "receiver": { "type": "B", "id": "987654321", "name": "Fabrikam Egypt" },
  "documentType": "I",
  "documentTypeVersion": "1.0",
  "dateTimeIssued": "2026-11-30T10:15:00Z",
  "taxpayerActivityCode": "4620",
  "internalID": "CINV-000124",
  "invoiceLines": [{
    "description": "Laptop stand",
    "itemType": "EGS",
    "itemCode": "EG-123456789-1001",
    "unitType": "EA",
    "quantity": 4,
    "unitValue": { "currencySold": "EGP", "amountEGP": 250.00 },
    "salesTotal": 1000.00,
    "netTotal": 1000.00,
    "taxableItems": [{ "taxType": "T1", "subType": "V009", "rate": 14, "amount": 140.00 }],
    "total": 1140.00
  }],
  "totalSalesAmount": 1000.00,
  "netAmount": 1000.00,
  "taxTotals": [{ "taxType": "T1", "amount": 140.00 }],
  "totalAmount": 1140.00,
  "signatures": [ "… added by the signing step …" ]
}`,
        note: "ETA returns a UUID and a long ID for each accepted document. D365 stores them in the submission log so they can be printed on the invoice.",
      },
      {
        title: "Egypt (ETA): the process step by step",
        group: "Countries in detail",
        desc: "What's needed around the JSON above for Egyptian e-invoicing.",
        explain: [
          "Register on the ETA portal and register your ERP system to get a client ID and secret for the API.",
          "Register your item codes: internal EGS codes approved by ETA, or global GS1 barcodes. Every invoice line must use one.",
          "Get an e-seal (signing certificate, often on a USB token or HSM) from an approved provider. In D365 it's used through the Electronic invoicing feature and Key Vault, or a signing service, depending on the setup.",
          "Each posted invoice is converted to ETA JSON, signed, and submitted via the ETA API. ETA validates it and returns a UUID and long ID.",
          "Issuers can cancel, and receivers can reject, documents only within a short window after submission (currently 7 days, but check the current rule). After that, use credit or debit notes.",
          "B2C sales are covered by the separate e-receipt system, which has its own rollout.",
        ],
      },
      {
        title: "India: e-invoicing with IRN",
        group: "Countries in detail",
        desc: "B2B invoices of businesses above the turnover threshold are registered on the Invoice Registration Portal (IRP).",
        explain: [
          "The invoice is sent to the IRP as JSON in the government schema (supplier and buyer GSTIN, HSN codes, values).",
          "The IRP validates it and generates the IRN: a 64-character SHA-256 hash of the supplier GSTIN, financial year, document type and document number.",
          "The IRP returns the IRN, an acknowledgement number and date, and a signed QR code. The QR must be printed on the invoice.",
          "An IRN can be cancelled on the IRP within 24 hours. After that, corrections need a credit note.",
          "The e-invoice can also generate the e-way bill (the transport document) from the same data.",
          "Duplicate document numbers are rejected, because the IRN is derived from the number. Keep number sequences unique per financial year.",
        ],
        table: {
          head: ["Printed on the invoice", "Comes from"],
          rows: [
            ["IRN (64 characters)", "IRP response"],
            ["Acknowledgement number and date", "IRP response"],
            ["Signed QR code", "IRP response (contains GSTINs, number, date, value, main HSN, IRN)"],
          ],
        },
      },
      {
        title: "Other mandates to watch",
        group: "Countries in detail",
        desc: "A snapshot of announced e-invoicing timelines. Dates move often, so always confirm with the authority and Microsoft's country pages before planning.",
        table: {
          head: ["Country / region", "What and when (as announced)", "Model"],
          rows: [
            ["Belgium", "B2B e-invoicing mandatory from 1 January 2026", "Peppol exchange"],
            ["Poland", "KSeF mandatory for large taxpayers from February 2026, others from April 2026", "Clearance"],
            ["France", "All companies must receive e-invoices from September 2026; issuing phased 2026–2027", "Exchange via certified platforms + reporting"],
            ["Germany", "Must be able to receive since 2025; issuing phased 2027–2028", "Exchange (EN 16931 formats)"],
            ["United Arab Emirates", "Phased introduction starting 2026–2027, larger businesses first", "Peppol 5-corner (DCTCE)"],
            ["European Union (ViDA)", "E-invoicing and digital reporting for intra-EU B2B from July 2030", "Exchange + digital reporting"],
          ],
        },
        note: "This table is a planning aid, not legal advice. Thresholds, phases and dates change, so check official sources before committing to a plan.",
      },
      {
        title: "Country quick reference",
        group: "Countries in detail",
        desc: "Examples of e-invoicing regimes D365 F&O supports through Electronic invoicing features. Rules and dates change, so always confirm on the tax authority's site.",
        table: {
          head: ["Country", "System / format", "Model"],
          rows: [
            ["Saudi Arabia", "ZATCA FATOORA, UBL 2.1 XML + QR", "Clearance (B2B), reporting within 24h (B2C)"],
            ["Egypt", "ETA e-invoice, signed JSON/XML", "Clearance"],
            ["India", "GST e-invoice via IRP, JSON → IRN + QR", "Clearance"],
            ["Italy", "SDI, FatturaPA XML", "Clearance"],
            ["Mexico", "CFDI 4.0 XML via a PAC", "Clearance"],
            ["EU / Nordics / Belgium, etc.", "PEPPOL BIS Billing 3.0 (UBL)", "Exchange via PEPPOL, post-audit"],
          ],
        },
      },
      {
        title: "Corrections and cancellations by country",
        group: "Run it day to day",
        desc: "What to do when an e-invoice is wrong. The rules differ, so check before acting.",
        table: {
          head: ["Country", "Cancel the original?", "Otherwise"],
          rows: [
            ["Saudi Arabia", "No, cleared or reported invoices are final", "Credit note (381) or debit note (383) referencing the original, with a reason"],
            ["Egypt", "Issuer can cancel (and receiver reject) within a short window (currently 7 days)", "Credit note (C) or debit note (D)"],
            ["India", "Cancel the IRN on the IRP within 24 hours", "Credit note after 24 hours"],
            ["Peppol countries", "No cancellation message in the standard", "Credit note (381)"],
            ["Mexico (CFDI)", "Cancellation through the SAT, sometimes needing the receiver's acceptance", "Credit note (egreso) CFDI"],
          ],
        },
      },
      {
        title: "Daily operations: what AR does each day",
        group: "Run it day to day",
        desc: "A simple routine that keeps e-invoicing healthy.",
        explain: [
          "Morning: open the submission log and filter on failed or rejected documents from the last 3 days.",
          "Group the errors by cause (master data, tax setup, content, connectivity) and fix each group at its source.",
          "Resubmit fixed documents. For invoices already accepted but wrong, create credit or debit notes.",
          "Check the counts: invoices posted yesterday = submitted = accepted (plus known exceptions).",
          "Check deadlines: for reporting countries (e.g. KSA B2C within 24 hours) nothing should be older than the limit.",
          "Weekly: check certificate and secret expiry dates, and look at recurring errors with the master data owners.",
        ],
      },
      {
        title: "Archiving and audit",
        group: "Run it day to day",
        desc: "What to keep, and for how long. Ask your tax adviser for the exact legal periods in each country.",
        table: {
          head: ["Keep", "Why", "Where (D365 setup)"],
          rows: [
            ["The signed XML/JSON sent", "It's the legal invoice", "Submission log attachments, or archive storage via ER destinations"],
            ["The authority's response (status, UUID/IRN, stamped file)", "Proof of clearance or reporting", "Submission log"],
            ["The PDF/visual copy", "For customers and users; not the legal original", "Print archive / attachments"],
            ["Received vendor e-invoices (XML)", "Legal original for input VAT", "Attached to the vendor invoice"],
            ["Change history of e-invoicing setup", "Audit trail", "Feature versions in Globalization Studio, database log on parameters"],
          ],
        },
        note: "Retention is typically 6–10 years depending on the country. Make sure the storage survives environment refreshes and upgrades.",
      },
      {
        title: "Project plan: implementing e-invoicing",
        group: "Project and go-live",
        desc: "Typical phases for one country. Allow more time for clearance countries.",
        table: {
          head: ["Phase", "Key activities", "Typical duration"],
          rows: [
            ["1. Assess", "Read the mandate, scope legal entities and document types, gap-check master data, decide Microsoft service vs provider", "2–4 weeks"],
            ["2. Set up", "Features, ER configurations, Key Vault, service environment, parameters, number sequences", "2–4 weeks"],
            ["3. Onboard and test", "Authority sandbox onboarding, test all document types (invoice, credit/debit notes, B2B/B2C), negative tests", "3–6 weeks"],
            ["4. Clean data", "Fix VAT numbers, addresses, item and unit codes; add validations for new records", "In parallel with 2–3"],
            ["5. Go-live", "Production onboarding, cut-over, first invoices end to end, daily war-room", "1–2 weeks"],
            ["6. Run", "Daily monitoring, certificate renewals, updates when rules change", "Ongoing"],
          ],
        },
      },
      {
        title: "Go-live checklist",
        group: "Project and go-live",
        desc: "Tick all of these before the first real invoice.",
        explain: [
          "Production onboarding is completed with the authority, and production certificates are in the production Key Vault.",
          "The feature is deployed to the production service environment, and D365 production points to it (endpoint and environment).",
          "Every document type has been tested end to end in the sandbox: invoice, credit note, debit note, B2B and B2C, foreign currency.",
          "Master data checks are clean for active customers and items.",
          "The submit batch job is scheduled, and the people who watch the submission log know their routine.",
          "A fallback for authority downtime is agreed and written down.",
          "Invoice layouts show what the law requires (QR code, UUID/IRN, the authority's stamp).",
          "Archiving is configured and tested.",
        ],
      },
      {
        title: "Who does what (roles)",
        group: "Project and go-live",
        desc: "E-invoicing touches several teams. Agree responsibilities early.",
        table: {
          head: ["Task", "Finance / tax", "Accounts receivable", "IT / D365 team", "Master data owners"],
          rows: [
            ["Interpret the law and deadlines", "Owns", "Informed", "Consulted", "Informed"],
            ["Set up features, Key Vault, parameters", "Consulted", "Informed", "Owns", "-"],
            ["Customer VAT numbers and addresses", "Consulted", "Consulted", "-", "Owns"],
            ["Item codes and units", "Consulted", "-", "Consulted", "Owns"],
            ["Daily monitoring and resubmission", "Informed", "Owns", "Supports", "Fixes data"],
            ["Certificate renewal", "Informed", "-", "Owns", "-"],
          ],
        },
      },
      {
        title: "Common rejection reasons and fixes",
        group: "Fix problems",
        desc: "Grouped by cause. The exact error codes differ per country (e.g. EN 16931 BR-… rules or country-specific rules).",
        table: {
          head: ["Error type", "Typical message idea", "Fix"],
          rows: [
            ["Buyer data", "Buyer VAT or registration number missing or invalid", "Correct the customer's tax registration, then resubmit"],
            ["Address", "Street, building number, postal code or country missing", "Complete the customer or legal entity address"],
            ["Item codes", "Item code not registered (EGS/GS1) or HSN missing", "Register or map the code on the item"],
            ["Units", "Unit code not a valid UN/ECE code", "Map D365 units to UN/ECE codes (e.g. ea → C62/EA)"],
            ["Tax", "Tax category or rate inconsistent with amounts", "Check sales tax codes and groups; check rounding"],
            ["Totals", "Sum of lines doesn't equal the total", "Check line and invoice-level discounts and charges, and rounding rules"],
            ["Duplicates", "Document number already used", "Check number sequences (unique per year or unit); don't resubmit as new"],
            ["Signature / certificate", "Invalid or expired certificate, signature invalid", "Renew the certificate in Key Vault and check the feature setup"],
            ["Connectivity", "Timeout, 401/403 from the authority", "Check credentials, endpoints and authority status; resubmit later"],
          ],
        },
      },
      {
        title: "Frequently asked questions",
        group: "Fix problems",
        desc: "Short answers to questions users ask most.",
        explain: [
          "Can I still email PDFs? Yes, as a copy for convenience, but in clearance countries the legal invoice is the accepted electronic one, and the PDF must match it (with the QR code).",
          "What if the tax portal is down? Follow your agreed fallback: keep posting, queue submissions, and resubmit when it's back, within the legal deadline.",
          "Can I edit a rejected invoice? You can't edit a posted invoice. Fix the master data and resubmit the same invoice, or credit it and post a new one.",
          "Do I need Microsoft's service? Not always. Some companies use a certified provider. Microsoft's service is preferred when it supports your country, because Microsoft updates it.",
          "Does e-invoicing affect vendor invoices? Yes. In many countries you must receive e-invoices too, and use the received XML as the legal document.",
          "Is AX 2012 supported? Not by Microsoft's service. AX 2012 needs middleware or an ISV (see the In AX 2012 tab and AX 2012 Invoice Integrations).",
        ],
      },
    ],

    ax2012: {
      intro: [
        "Dynamics AX 2012 R3 has no Electronic invoicing service and no Globalization Studio. Mainstream support ended in October 2021 and extended support in January 2023, so Microsoft doesn't ship new e-invoicing formats for it.",
        "E-invoicing in AX 2012 is therefore built from three parts: (1) AIF exports each posted invoice as XML using the standard SalesSalesInvoiceService document service, (2) an XSLT transform reshapes that XML into the required format, and (3) middleware or an ISV connector signs the file, sends it to the tax authority or PEPPOL access point, and returns the result. For countries such as Mexico (CFD/CFDI), Denmark (OIOUBL) and Norway (EHF), some AX 2012 localizations include e-invoice features. Look for them in the country localization documentation.",
        "For new mandates such as ZATCA Phase 2 or Egypt ETA, AX 2012 users typically use an ISV add-on or middleware, or upgrade to D365 F&O, where these countries are supported out of the box.",
        "For a complete, step-by-step design of AX 2012 invoice integrations in both directions (outbound invoices with an outbox and retries, inbound vendor invoices, and status write-back from e-invoicing middleware), see the AX 2012 Invoice Integrations (Inbound & Outbound) module.",
      ],
      tasks: [
        {
          title: "Load the XSLT transform",
          path: "System administration > Setup > Services and Application Integration Framework > Manage transforms",
          steps: [
            "Select New and enter a Name (for example UBL_Invoice).",
            "Set Type = XSL and select Load to upload your .xslt file. See the XSLT example below.",
            "Save. The transform can now be used on outbound ports.",
          ],
          tip: "Test the XSLT outside AX first with a sample AIF invoice XML. It is much faster to debug.",
        },
        {
          title: "Create an outbound port for invoices",
          path: "System administration > Setup > Services and Application Integration Framework > Outbound ports",
          steps: [
            "Select New. Enter Port name (e.g. EInvoiceOut) and a Description.",
            "Adapter = File system adapter. URI = a shared folder the AOS service account can write to (e.g. \\\\fileserver\\einvoice\\out).",
            "Under Service contract customizations, select Service operations and add SalesSalesInvoiceService.read.",
            "Under Processing options, select Transform all responses, then Outbound transforms, and add the UBL_Invoice transform.",
            "Under Troubleshooting, set Logging mode to All document versions while testing.",
            "Select Activate.",
          ],
        },
        {
          title: "Run the AIF batch services",
          path: "System administration > Inquiries > Batch jobs",
          steps: [
            "Create a batch job, for example \"AIF outbound\".",
            "Open Batch tasks and add two tasks with Class names AifOutboundProcessingService and AifGatewaySendService.",
            "On the batch job, set Recurrence (e.g. every 1–5 minutes) and change status to Waiting.",
          ],
          tip: "Without these batch tasks, documents stay in the AIF queue and no files are written.",
        },
        {
          title: "Send invoices electronically",
          path: "Accounts receivable > Inquiries > Journals > Invoice",
          steps: [
            "Post the sales order or free text invoice as usual.",
            "In the Invoice journal list, select the invoice(s) and select Send electronically > Original.",
            "Choose the EInvoiceOut port in the dialog and select OK. The document is queued in AIF.",
            "After the batch runs, check the XML file in the shared folder.",
          ],
        },
        {
          title: "Monitor and troubleshoot AIF",
          path: "System administration > Periodic > Services and Application Integration Framework",
          steps: [
            "Queue manager shows documents waiting or in error.",
            "Exceptions shows error messages (e.g. folder permissions, transform errors).",
            "History and Document logs show the message sent, before and after the transform.",
          ],
        },
        {
          title: "Submit to the tax authority (middleware)",
          path: "Outside AX: middleware / ISV connector",
          steps: [
            "The middleware (e.g. an ISV connector, BizTalk, or Azure Logic Apps or Functions) picks up the XML from the folder.",
            "It adds what the country requires: signing with the company certificate, hash, UUID, QR data.",
            "It sends the file to the tax authority API or PEPPOL access point and receives the response.",
            "It writes the status, UUID and QR back to AX, usually through an inbound AIF port or a custom table, so they can be printed on the invoice and checked in AX.",
          ],
          tip: "Plan the write-back from the start. Users need to see in AX which invoices were accepted or rejected.",
        },
        {
          title: "Print the QR code on the invoice (customization)",
          path: "AOT > SSRS Reports > SalesInvoice (and FreeTextInvoice)",
          steps: [
            "Add a field for the QR string to the invoice temp table (e.g. SalesInvoiceHeaderFooterTmp).",
            "Fill it in the report's data provider (SalesInvoiceDP) using a helper like the X++ example below.",
            "Render it as an image in the SSRS design with a barcode/QR library.",
            "Deploy the report and test the printed QR with a scanner app or the tax authority's validator.",
          ],
          tip: "This needs a developer (X++/SSRS) and a test environment. Don't develop directly in production.",
        },
      ],
      examples: [
        {
          title: "AX 2012: AIF sales invoice XML (simplified)",
          group: "Build it in AX 2012",
          desc: "Roughly what SalesSalesInvoiceService.read produces before the transform. The XSLT below reads these elements.",
          lang: "xml",
          code: `<SalesInvoice xmlns="http://schemas.microsoft.com/dynamics/2008/01/documents/SalesInvoice">
  <CustInvoiceJour class="entity">
    <InvoiceId>CINV-000123</InvoiceId>
    <InvoiceDate>2026-11-30</InvoiceDate>
    <InvoiceAccount>US-001</InvoiceAccount>
    <CurrencyCode>EUR</CurrencyCode>
    <SalesBalance>1000.00</SalesBalance>
    <SumTax>150.00</SumTax>
    <InvoiceAmount>1150.00</InvoiceAmount>
    <CustInvoiceTrans class="entity">
      <ItemId>D0001</ItemId>
      <Name>Laptop stand</Name>
      <Qty>4</Qty>
      <SalesPrice>150.00</SalesPrice>
      <LineAmount>600.00</LineAmount>
    </CustInvoiceTrans>
  </CustInvoiceJour>
</SalesInvoice>`,
        },
        {
          title: "AX 2012: XSLT transform to UBL (starter)",
          group: "Build it in AX 2012",
          desc: "A starting point for the transform loaded in Manage transforms. Real formats need many more elements (parties, tax subtotals, units), but every element follows the same pattern.",
          lang: "xml",
          code: `<xsl:stylesheet version="1.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:ax="http://schemas.microsoft.com/dynamics/2008/01/documents/SalesInvoice"
    xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
    xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
    xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
    exclude-result-prefixes="ax">
  <xsl:output method="xml" indent="yes" encoding="UTF-8"/>

  <xsl:template match="/">
    <!-- AIF wraps documents in an Envelope; //ax: finds the invoice either way -->
    <xsl:apply-templates select="//ax:CustInvoiceJour"/>
  </xsl:template>

  <xsl:template match="ax:CustInvoiceJour">
    <Invoice>
      <cbc:ID><xsl:value-of select="ax:InvoiceId"/></cbc:ID>
      <cbc:IssueDate><xsl:value-of select="ax:InvoiceDate"/></cbc:IssueDate>
      <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
      <cbc:DocumentCurrencyCode><xsl:value-of select="ax:CurrencyCode"/></cbc:DocumentCurrencyCode>
      <cac:TaxTotal>
        <cbc:TaxAmount currencyID="{ax:CurrencyCode}"><xsl:value-of select="ax:SumTax"/></cbc:TaxAmount>
      </cac:TaxTotal>
      <cac:LegalMonetaryTotal>
        <cbc:TaxExclusiveAmount currencyID="{ax:CurrencyCode}"><xsl:value-of select="ax:SalesBalance"/></cbc:TaxExclusiveAmount>
        <cbc:PayableAmount currencyID="{ax:CurrencyCode}"><xsl:value-of select="ax:InvoiceAmount"/></cbc:PayableAmount>
      </cac:LegalMonetaryTotal>
      <xsl:for-each select="ax:CustInvoiceTrans">
        <cac:InvoiceLine>
          <cbc:ID><xsl:value-of select="position()"/></cbc:ID>
          <cbc:InvoicedQuantity unitCode="C62"><xsl:value-of select="ax:Qty"/></cbc:InvoicedQuantity>
          <cbc:LineExtensionAmount currencyID="{../ax:CurrencyCode}"><xsl:value-of select="ax:LineAmount"/></cbc:LineExtensionAmount>
          <cac:Item><cbc:Name><xsl:value-of select="ax:Name"/></cbc:Name></cac:Item>
          <cac:Price><cbc:PriceAmount currencyID="{../ax:CurrencyCode}"><xsl:value-of select="ax:SalesPrice"/></cbc:PriceAmount></cac:Price>
        </cac:InvoiceLine>
      </xsl:for-each>
    </Invoice>
  </xsl:template>
</xsl:stylesheet>`,
        },
        {
          title: "AX 2012: X++ helper for the ZATCA QR string",
          group: "Build it in AX 2012",
          desc: "Builds the Base64 TLV string (tags 1–5) from the worked example, for printing on the SSRS invoice. Illustrative: put it in a class such as ZatcaQrHelper and test it in your environment.",
          lang: "x++",
          code: `public static str buildZatcaQr(str _sellerName, str _vatNumber,
                              str _timestamp,  str _totalInclVat, str _vatTotal)
{
    System.IO.MemoryStream  stream;
    System.Text.Encoding    utf8;
    System.Byte[]           bytes;
    container               values = [_sellerName, _vatNumber, _timestamp, _totalInclVat, _vatTotal];
    int                     tag, len;
    str                     result;

    // CLR interop must be asserted when this runs on the AOS (server)
    new InteropPermission(InteropKind::ClrInterop).assert();

    stream = new System.IO.MemoryStream();
    utf8   = System.Text.Encoding::get_UTF8();

    for (tag = 1; tag <= conLen(values); tag++)
    {
        bytes = utf8.GetBytes(conPeek(values, tag));
        len   = bytes.get_Length();          // each value must be < 256 bytes
        stream.WriteByte(tag);               // T
        stream.WriteByte(len);               // L
        stream.Write(bytes, 0, len);         // V
    }

    result = System.Convert::ToBase64String(stream.ToArray());
    CodeAccessPermission::revertAssert();
    return result;
}

// buildZatcaQr("Al Noor Trading Co.", "300000000000003",
//              "2026-11-30T10:15:00Z", "1150.00", "150.00")
// returns  ARNBbCBOb29yIFRyYWRpbmcgQ28uAg8zMDAw...BQYxNTAuMDA=`,
          note: "This covers ZATCA Phase 1 (generation) only. Phase 2 (integration) also needs XML signing, invoice hashing and API submission to ZATCA, which is normally done by middleware or an ISV solution, not in X++.",
        },
      ],
      tips: [
        "Compare options before building: an ISV e-invoicing add-on for AX 2012 is often cheaper and safer than custom development, especially for clearance countries.",
        "If an upgrade to D365 F&O is planned, weigh the cost of building e-invoicing in AX against bringing the upgrade forward. D365 supports many countries' e-invoicing with standard features.",
        "Keep the AIF transform and the middleware under source control, and test with the tax authority's sandbox.",
        "Grant the AOS service account write access to the AIF folder. Permission errors are the most common AIF failure.",
      ],
    },
  },

  // ---------------------------------------------------------------- SUPPLY CHAIN
  {
    id: "pim",
    name: "Product Information Management",
    area: "scm",
    summary: "Products, released products, variants, dimension groups and item model groups.",
    overview: [
      "Products are defined once as shared products and then released to each legal entity that uses them. The released product holds company-specific settings: prices, costing, warehouses.",
      "Dimension groups control which inventory dimensions (site, warehouse, location, batch, serial…) are tracked. Item model groups control the costing method and inventory policies.",
      "Product masters with variants (size, color, style, configuration) let you manage families of similar items.",
    ],
    concepts: [
      { term: "Product vs Released product", def: "A product is shared master data; a released product is the company-specific version." },
      { term: "Product type / subtype", def: "Item (stocked) or Service; Product (single) or Product master (with variants)." },
      { term: "Storage dimension group", def: "Defines which of Site, Warehouse, Location, Inventory status, License plate are used." },
      { term: "Tracking dimension group", def: "Defines whether Batch and/or Serial numbers are tracked." },
      { term: "Item model group", def: "Sets the inventory model (FIFO, Weighted average, Standard cost…) and policies like 'Stocked product'." },
      { term: "Item group", def: "Groups items for posting (inventory, COGS, revenue accounts)." },
      { term: "Unit of measure / conversion", def: "Units (ea, box, kg) and conversions between them." },
    ],
    tasks: [
      {
        title: "Create and release a product",
        path: "Product information management > Products > Released products",
        steps: [
          "Select New.",
          "Choose Product type (Item or Service) and Product subtype (Product or Product master).",
          "Enter Product number and Product name.",
          "Select Item model group, Item group, Storage dimension group and Tracking dimension group.",
          "Select OK. The product is created and released to the current company.",
          "Complete the Purchase, Sell, Manage inventory and Cost FastTabs.",
        ],
        tip: "To release to other companies, use Product information management > Products > Products > Release products.",
      },
      {
        title: "Set up variants",
        path: "Product information management > Products > Product masters",
        steps: [
          "Create a product master with a Product dimension group (e.g. Size and Color).",
          "Select Product dimensions and add the allowed sizes and colors.",
          "Select Product variants > Variant suggestions to generate the combinations.",
          "Release the variants to the legal entity.",
        ],
      },
    ],
    tips: [
      "Decide dimension groups carefully — they are hard to change once transactions exist.",
      "Use Engineering change management if you need product versions and approvals.",
    ],
    quiz: [
      { q: "Where do you set the costing method (FIFO, Standard cost)?", options: ["Item group", "Item model group", "Storage dimension group", "Unit of measure"], answer: 1, explain: "The inventory model is set on the item model group." },
      { q: "Which group controls whether batch and serial numbers are tracked?", options: ["Tracking dimension group", "Storage dimension group", "Item group", "Customer group"], answer: 0, explain: "Tracking dimension groups handle batch and serial numbers." },
      { q: "A released product is…", options: ["A product that has been sold", "The company-specific version of a shared product", "A discontinued product", "A product variant"], answer: 1, explain: "Releasing a product makes it available in a legal entity." },
    ],
  },
  {
    id: "procurement",
    name: "Procurement & Sourcing",
    area: "scm",
    summary: "Purchase requisitions, requests for quotation, purchase orders, receipts and vendor agreements.",
    overview: [
      "Procurement and sourcing manages how the organization buys goods and services — from an employee's request to the confirmed purchase order and the receipt of goods.",
      "Purchase requisitions capture internal demand and go through approval workflows. Approved requisitions can be released to purchase orders or to requests for quotation (RFQs) to get bids from vendors.",
      "A purchase order (PO) is confirmed, the goods are received (product receipt), and the vendor invoice is posted in Accounts payable. This end-to-end flow is called Procure-to-Pay.",
    ],
    concepts: [
      { term: "Purchase requisition", def: "An internal request to buy, which is reviewed and approved before purchasing." },
      { term: "Request for quotation (RFQ)", def: "A request sent to vendors to bid for supplying goods." },
      { term: "Purchase order (PO)", def: "The document sent to a vendor to order goods/services." },
      { term: "Confirmation", def: "Fixes the PO version sent to the vendor; changes after this create a new version." },
      { term: "Product receipt", def: "Records that goods were received, updating inventory physically." },
      { term: "Purchase agreement", def: "A contract committing to buy a quantity or value over a period at agreed prices." },
      { term: "Trade agreement", def: "Price and discount records for vendors and items." },
      { term: "Procurement category", def: "Hierarchical categories for classifying purchases, especially non-stock items." },
      { term: "Change management", def: "Requires approval workflows when POs are changed." },
    ],
    tasks: [
      {
        title: "Create a purchase order",
        path: "Procurement and sourcing > Purchase orders > All purchase orders",
        steps: [
          "Select New.",
          "Select the Vendor account and select OK.",
          "On the lines, add Item number, Quantity and check Unit price.",
          "Select Purchase > Confirm (or Submit if a workflow is active).",
          "Optionally send the PO to the vendor via print management (email/PDF).",
        ],
      },
      {
        title: "Receive goods (product receipt)",
        path: "Procurement and sourcing > Purchase orders > All purchase orders",
        steps: [
          "Open the confirmed PO.",
          "Select Receive > Product receipt.",
          "Enter the Product receipt number (e.g. the packing slip number).",
          "Set Quantity to Ordered quantity or Receive now, check lines and select OK.",
        ],
        tip: "With Warehouse management enabled, receipts are typically done on the mobile app instead.",
      },
      {
        title: "Create and approve a purchase requisition",
        path: "Procurement and sourcing > Purchase requisitions > All purchase requisitions",
        steps: [
          "Select New, enter a Name and the Requested date.",
          "Add lines from the procurement catalog or with a Procurement category and description.",
          "Select Submit to send it to the approval workflow.",
          "Approved lines are released to purchase orders (automatically or by Release approved purchase requisitions).",
        ],
      },
      {
        title: "Set up a purchase price (trade agreement)",
        path: "Procurement and sourcing > Prices and discounts > Trade agreement journals",
        steps: [
          "Create a new journal with a price/discount journal name.",
          "Add lines: Relation = Price (purch.), Account code = Table, Account = vendor, Item, Amount, From/To dates.",
          "Select Post. The price now defaults on PO lines.",
        ],
      },
    ],
    tips: [
      "The Purchase order preparation and Purchase order receipt and follow-up workspaces help manage open POs.",
      "Use Vendor collaboration so vendors can confirm POs in a portal.",
      "Use charges codes for freight and handling on POs.",
    ],
    quiz: [
      { q: "Which step updates inventory physically for a PO?", options: ["Confirmation", "Product receipt", "Invoice approval", "RFQ"], answer: 1, explain: "The product receipt updates the physical inventory." },
      { q: "What does an RFQ do?", options: ["Pays a vendor", "Requests bids from vendors", "Receives goods", "Creates an item"], answer: 1, explain: "Requests for quotation collect bids from vendors." },
      { q: "Where are vendor prices typically maintained?", options: ["Trade agreements", "Number sequences", "Fiscal calendars", "Item model groups"], answer: 0, explain: "Trade agreements store purchase prices and discounts." },
    ],
  },
  {
    id: "sales",
    name: "Sales & Marketing",
    area: "scm",
    summary: "Sales quotations, sales orders, pricing, packing slips and invoicing — the Order-to-Cash process.",
    related: ["invoicing", "ar", "inventory"],
    overview: [
      "Sales and marketing covers quotations, sales orders, pricing and discounts, and the documents sent to customers.",
      "A typical sales order goes through: create order > confirm > reserve and pick > packing slip (ship) > invoice. Each step updates inventory and, at invoice, the general ledger and accounts receivable.",
      "Pricing comes from trade agreements, sales agreements, discounts and (optionally) Pricing management.",
    ],
    concepts: [
      { term: "Sales quotation", def: "An offer to a customer, which can be converted to a sales order." },
      { term: "Sales order", def: "The customer's order for goods or services." },
      { term: "Order confirmation", def: "Document confirming the order details to the customer." },
      { term: "Reservation", def: "Allocates on-hand inventory to the order line." },
      { term: "Packing slip", def: "Records that goods were shipped; reduces physical inventory." },
      { term: "Sales invoice", def: "Bills the customer; posts revenue, COGS and the customer balance." },
      { term: "Sales agreement", def: "A contract with committed quantities/values and prices." },
      { term: "Delivery terms / Mode of delivery", def: "Who pays freight and how goods are shipped." },
    ],
    tasks: [
      {
        title: "Create and confirm a sales order",
        path: "Sales and marketing > Sales orders > All sales orders",
        steps: [
          "Select New.",
          "Select the Customer account and select OK.",
          "Add lines: Item number, Quantity, check Unit price and Site/Warehouse.",
          "Select Sell > Confirm sales order.",
        ],
      },
      {
        title: "Ship and invoice a sales order",
        path: "Sales and marketing > Sales orders > All sales orders",
        steps: [
          "Open the order. Reserve inventory if needed (Inventory > Reservation on the line).",
          "Select Pick and pack > Post packing slip, set Quantity to All and select OK.",
          "Select Invoice > Generate > Invoice, then OK to post the invoice.",
          "Check the order status: Invoiced.",
        ],
        tip: "With warehouse management enabled, release the order to the warehouse and pick with the mobile app before the packing slip.",
      },
      {
        title: "Create a sales quotation",
        path: "Sales and marketing > Sales quotations > All quotations",
        steps: [
          "Select New and choose the customer (or a prospect).",
          "Add lines and prices.",
          "Send the quotation, then select Follow up > Confirm to convert it into a sales order when accepted.",
        ],
      },
    ],
    tips: [
      "The Sales order processing and inquiry workspace shows orders on hold, backorders and today's deliveries.",
      "Use delivery date control (ATP/CTP) to promise realistic delivery dates.",
      "Return orders (RMAs) handle customer returns and credit notes.",
    ],
    quiz: [
      { q: "Which document reduces physical inventory when goods leave?", options: ["Order confirmation", "Packing slip", "Quotation", "Sales agreement"], answer: 1, explain: "Posting the packing slip records shipment and reduces physical inventory." },
      { q: "When does a sales order post revenue to the general ledger?", options: ["At confirmation", "At reservation", "At invoice", "At quotation"], answer: 2, explain: "The invoice posts revenue, COGS and the customer balance." },
      { q: "What process does create order > ship > invoice > receive payment describe?", options: ["Procure-to-Pay", "Order-to-Cash", "Record-to-Report", "Plan-to-Produce"], answer: 1, explain: "This is the Order-to-Cash process." },
    ],
  },
  {
    id: "inventory",
    name: "Inventory Management",
    area: "scm",
    summary: "On-hand inventory, inventory journals, transfer orders, counting, quality and costing.",
    overview: [
      "Inventory management keeps track of how much of each item is in stock and where. All receipts and issues create inventory transactions with a status (e.g. Ordered, Received, Purchased, Sold, Deducted).",
      "Journals adjust inventory for movements, counting, transfers and BOMs. Transfer orders move stock between warehouses with shipping and receiving steps.",
      "Inventory closing (for FIFO, LIFO, weighted average) settles issues against receipts and adjusts cost.",
    ],
    concepts: [
      { term: "On-hand", def: "Physical and available quantities per item and inventory dimension." },
      { term: "Inventory dimensions", def: "Site, warehouse, location, batch, serial, inventory status, etc." },
      { term: "Movement journal", def: "Adjusts inventory with a user-selected offset ledger account." },
      { term: "Inventory adjustment journal", def: "Adjusts inventory with offset from posting profile setup." },
      { term: "Counting journal", def: "Records physical counts and posts differences." },
      { term: "Transfer order", def: "Moves inventory between warehouses with ship and receive steps." },
      { term: "Inventory closing", def: "Periodic process that settles issues against receipts and adjusts cost." },
      { term: "Quality order", def: "Inspection of items against test groups." },
    ],
    tasks: [
      {
        title: "View on-hand inventory",
        path: "Inventory management > Inquiries and reports > On-hand list",
        steps: [
          "Filter by Item number, Site or Warehouse.",
          "Select Dimensions display to show additional dimensions (location, batch).",
          "Review Physical inventory, Reserved and Available physical quantities.",
        ],
      },
      {
        title: "Adjust inventory with a movement journal",
        path: "Inventory management > Journal entries > Items > Movement",
        steps: [
          "Select New, choose the journal name.",
          "Add lines: Item number, Site, Warehouse, Quantity (positive to add, negative to remove), and Offset account.",
          "Validate and Post.",
        ],
      },
      {
        title: "Count inventory",
        path: "Inventory management > Journal entries > Item counting > Counting",
        steps: [
          "Create a new counting journal.",
          "Select Create lines > On-hand to load expected quantities.",
          "Enter Counted quantities; the system calculates differences.",
          "Post the journal to adjust on-hand.",
        ],
      },
      {
        title: "Move stock with a transfer order",
        path: "Inventory management > Outbound orders > Transfer order",
        steps: [
          "Select New. Choose From warehouse and To warehouse.",
          "Add item lines and quantities.",
          "Select Ship > Ship transfer order.",
          "When the goods arrive, select Receive > Receive.",
        ],
      },
    ],
    tips: [
      "Run inventory recalculation or closing monthly so costs are accurate.",
      "Inventory visibility add-in gives a near real-time, cross-system view of on-hand.",
      "Use Inventory blocking to stop items from being used, e.g. while waiting for quality inspection.",
    ],
    quiz: [
      { q: "Which journal is used to record a physical count?", options: ["Movement journal", "Counting journal", "Transfer journal", "General journal"], answer: 1, explain: "Counting journals record counted quantities and post differences." },
      { q: "What process settles issue transactions against receipts for FIFO/average costing?", options: ["Master planning", "Inventory closing", "Cost rollup", "Settlement"], answer: 1, explain: "Inventory closing adjusts issue cost based on receipts." },
      { q: "A transfer order moves inventory…", options: ["Between legal entities only", "Between warehouses, with ship and receive steps", "To a customer", "To a vendor"], answer: 1, explain: "Transfer orders move stock between warehouses." },
    ],
  },
  {
    id: "wms",
    name: "Warehouse Management",
    area: "scm",
    summary: "Advanced warehousing: locations, license plates, waves, work, location directives and the mobile app.",
    overview: [
      "Warehouse management (WMS) adds detailed, location-level control for warehouses that use it. Warehouse workers do their tasks on the Warehouse Management mobile app.",
      "Work is created for receiving, putaway, picking and moving. Location directives decide where items are put away or picked from. Waves group outbound shipments for picking.",
      "Items must use a storage dimension group with 'Use warehouse management processes' and warehouses must be enabled for WMS.",
    ],
    concepts: [
      { term: "Location", def: "A specific place in the warehouse (aisle-rack-shelf-bin)." },
      { term: "Location profile", def: "Defines properties of a location such as license plate tracking and mixed items." },
      { term: "License plate (LP)", def: "An ID for a pallet, box or container used to track goods." },
      { term: "Work", def: "Instructions for warehouse workers (pick, put) executed on the mobile app." },
      { term: "Work template", def: "Defines how work is created for a work order type." },
      { term: "Location directive", def: "Rules for where to pick and put items." },
      { term: "Wave", def: "Groups shipments for releasing and picking together." },
      { term: "Mobile device menu item", def: "Configures a task (e.g. Purchase receiving) on the mobile app." },
    ],
    tasks: [
      {
        title: "Enable a warehouse for WMS",
        path: "Warehouse management > Setup > Warehouse > Warehouses",
        steps: [
          "Open the warehouse.",
          "Set Use warehouse management processes = Yes.",
          "Set the default receipt and issue locations on the Warehouse FastTab.",
          "Create locations with the location setup wizard or Locations page.",
        ],
      },
      {
        title: "Release a sales order to the warehouse",
        path: "Warehouse management > Release to warehouse > Release to warehouse",
        steps: [
          "Select the orders to release (or open the sales order and select Warehouse > Release to warehouse).",
          "The system creates shipments, loads and waves and processes the wave to create picking work.",
          "Workers pick with the mobile app; then post the packing slip.",
        ],
      },
      {
        title: "Review warehouse work",
        path: "Warehouse management > Work > All work",
        steps: [
          "Filter by Work status (Open, In process, Closed).",
          "Open the work to see pick and put lines.",
          "Assign work to a worker, or cancel/unload work if needed.",
        ],
      },
    ],
    tips: [
      "Start with a simple layout and a few location directives, then add complexity.",
      "Use warehouse management workspaces (Outbound work monitoring, Inbound) to monitor progress.",
    ],
    quiz: [
      { q: "What decides where received goods are put away?", options: ["Work templates", "Location directives", "Waves", "Trade agreements"], answer: 1, explain: "Location directives determine pick and put locations." },
      { q: "What is a license plate?", options: ["A vehicle registration", "An ID for a pallet or container", "A user login", "A product variant"], answer: 1, explain: "License plates identify pallets/containers in WMS." },
    ],
  },
  {
    id: "production",
    name: "Production Control",
    area: "scm",
    summary: "BOMs, routes, resources and production orders — making products from components.",
    overview: [
      "Production control supports discrete, process and lean manufacturing. Discrete manufacturing uses bills of materials (BOMs) and routes; process manufacturing uses formulas.",
      "A production order goes through statuses: Created > Estimated > Scheduled > Released > Started > Reported as finished > Ended.",
      "Shop floor workers can report progress using the Production floor execution interface.",
    ],
    concepts: [
      { term: "Bill of materials (BOM)", def: "The list of components and quantities to make a product." },
      { term: "Route", def: "The sequence of operations and the resources needed." },
      { term: "Resource / Resource group", def: "Machines, people or tools that perform operations." },
      { term: "Production order", def: "An order to produce a quantity of a product." },
      { term: "Estimation", def: "Calculates material and resource consumption and costs." },
      { term: "Picking list", def: "Journal that consumes BOM components." },
      { term: "Report as finished", def: "Records finished goods into inventory." },
      { term: "Cost rollup", def: "Calculates a product's standard cost from BOM and route." },
    ],
    tasks: [
      {
        title: "Create a BOM",
        path: "Product information management > Bills of materials and formulas > Bills of materials",
        steps: [
          "Select New, enter a Name and save.",
          "Add lines: Item number of each component and Quantity.",
          "Select Approve, then link the BOM to the finished item via BOM versions and Activate it.",
        ],
      },
      {
        title: "Run a production order",
        path: "Production control > Production orders > All production orders",
        steps: [
          "Select New production order, pick the Item number and Quantity.",
          "Select Production order > Estimate.",
          "Schedule (Operations scheduling or Job scheduling).",
          "Select Release, then Start (this can post the picking list).",
          "Select Report as finished, then End to calculate final costs.",
        ],
      },
    ],
    tips: [
      "Use Master planning to create planned production orders from demand.",
      "Run cost rollup (Cost management > Predetermined cost policies) when using standard cost.",
    ],
    quiz: [
      { q: "Which production order step records finished goods into inventory?", options: ["Estimate", "Release", "Report as finished", "Schedule"], answer: 2, explain: "Report as finished adds the produced quantity to inventory." },
      { q: "A route defines…", options: ["Components needed", "Operations and resources", "Shipping routes to customers", "Approval workflows"], answer: 1, explain: "Routes describe operations, sequence and resources." },
    ],
  },
  {
    id: "mrp",
    name: "Master Planning",
    area: "scm",
    summary: "Calculate supply needs from demand: coverage settings, planned orders and Planning Optimization.",
    overview: [
      "Master planning (MRP) looks at demand — sales orders, forecasts, safety stock — and supply — on-hand, open POs, production — and suggests planned orders to fill the gaps.",
      "Item coverage settings tell the engine how to plan each item (minimum/maximum, period, requirement). Planned orders are then firmed into purchase, transfer or production orders.",
      "Planning Optimization is the modern, fast planning engine that runs as a service.",
    ],
    concepts: [
      { term: "Master plan", def: "A planning run definition (e.g. DynamicPlan, StaticPlan)." },
      { term: "Coverage group", def: "Defines the coverage code and time fences used for items." },
      { term: "Coverage code", def: "Period, Requirement, Min/Max or Manual — how planned orders are created." },
      { term: "Planned order", def: "A suggestion to purchase, transfer or produce." },
      { term: "Firming", def: "Converting a planned order to an actual order." },
      { term: "Demand forecast", def: "Expected future demand used in planning." },
      { term: "Safety stock", def: "Minimum inventory kept to protect against variability." },
    ],
    tasks: [
      {
        title: "Run master planning",
        path: "Master planning > Master planning > Run > Master planning",
        steps: [
          "Select the Master plan.",
          "Optionally filter items, then select OK (run in batch for large data).",
          "Open Master planning > Master planning > Planned orders to review the results.",
        ],
      },
      {
        title: "Firm planned orders",
        path: "Master planning > Master planning > Planned orders",
        steps: [
          "Select the planned orders you want to convert.",
          "Select Firm.",
          "The system creates purchase, transfer or production orders.",
        ],
      },
      {
        title: "Set item coverage",
        path: "Product information management > Products > Released products > Plan > Item coverage",
        steps: [
          "Select New and enter Site/Warehouse.",
          "Enter Minimum and Maximum quantities or rely on the coverage group.",
          "Optionally set Lead times and preferred vendor.",
        ],
      },
    ],
    tips: [
      "Use action and futures messages to see where orders should be moved or changed.",
      "Keep lead times accurate — they drive planned order dates.",
    ],
    quiz: [
      { q: "What does firming a planned order do?", options: ["Deletes it", "Converts it to a real purchase/production/transfer order", "Sends it to the bank", "Prints it"], answer: 1, explain: "Firming creates the actual order." },
      { q: "Which coverage code plans to keep stock between two levels?", options: ["Requirement", "Period", "Min/Max", "Manual"], answer: 2, explain: "Min/Max replenishes up to maximum when below minimum." },
    ],
  },

  // ---------------------------------------------------------------- PROJECTS & PEOPLE
  {
    id: "projects",
    name: "Project Management & Accounting",
    area: "projects",
    summary: "Projects, contracts, estimates, time and expense, and project invoicing.",
    overview: [
      "Project management and accounting tracks costs and revenue for projects — internal, time and material, or fixed price.",
      "Projects belong to project contracts that define funding sources and billing. Hours, expenses and items are recorded against projects and categories.",
      "Project invoice proposals bring billable transactions together into customer invoices.",
    ],
    concepts: [
      { term: "Project type", def: "Time and material, Fixed price, Investment, Cost project, Internal, or Time." },
      { term: "Project contract", def: "The agreement with the customer, with funding sources and billing rules." },
      { term: "Project category", def: "Classifies transactions (hour, expense, item, fee)." },
      { term: "Work breakdown structure (WBS)", def: "A hierarchy of tasks with effort and schedule." },
      { term: "Timesheet", def: "Workers record hours against projects." },
      { term: "Invoice proposal", def: "Collects billable transactions to create a project invoice." },
      { term: "Revenue recognition / WIP", def: "Recognizing revenue for fixed-price projects as work progresses." },
    ],
    tasks: [
      {
        title: "Create a project",
        path: "Project management and accounting > Projects > All projects",
        steps: [
          "Select New.",
          "Choose Project type, Project group, enter Name and Project contract ID (or create a new contract).",
          "Select Create project.",
          "Plan tasks in the Work breakdown structure if needed.",
        ],
      },
      {
        title: "Record hours on a timesheet",
        path: "Project management and accounting > Timesheets > My timesheets",
        steps: [
          "Select New, choose the week.",
          "Add a line with Project ID, Activity, Category and enter hours per day.",
          "Submit for approval. Approved timesheets post to the project.",
        ],
      },
      {
        title: "Invoice a project",
        path: "Project management and accounting > Project invoices > Project invoice proposals",
        steps: [
          "Select New > Invoice proposal and choose the contract/project.",
          "Select which transactions to include and select OK.",
          "Review the proposal and select Post.",
        ],
      },
    ],
    tips: [
      "Use Project Operations integration if you need advanced resourcing and sales capabilities.",
      "Use Expense management for employee expense reports linked to projects.",
    ],
    quiz: [
      { q: "Which project type bills the customer for actual hours and costs?", options: ["Fixed price", "Time and material", "Internal", "Investment"], answer: 1, explain: "Time and material projects bill actual consumption." },
      { q: "What collects billable project transactions into an invoice?", options: ["Payment proposal", "Invoice proposal", "Depreciation proposal", "Planned order"], answer: 1, explain: "Project invoice proposals group billable transactions." },
    ],
  },
  {
    id: "hr",
    name: "Human Resources",
    area: "projects",
    summary: "Workers, positions, jobs, departments, leave and benefits.",
    overview: [
      "Human resources stores information about workers (employees and contractors), the organization structure and positions.",
      "Workers are assigned to positions; positions belong to departments and jobs. This data is used across modules — for approvals, timesheets, expenses and security.",
      "Leave and absence, benefits management and compensation are managed in the same module.",
    ],
    concepts: [
      { term: "Worker", def: "An employee or contractor." },
      { term: "Job", def: "A generic role (e.g. Accountant) with tasks and skills." },
      { term: "Position", def: "A specific instance of a job in a department, filled by one worker." },
      { term: "Department", def: "An operating unit in the organization hierarchy." },
      { term: "Employment", def: "The worker's employment record with a legal entity and dates." },
      { term: "Leave plan", def: "Defines accrual rules for leave types like vacation." },
    ],
    tasks: [
      {
        title: "Hire a new worker",
        path: "Human resources > Workers > Workers",
        steps: [
          "Select New.",
          "Enter First name, Last name and Employment start date.",
          "Select the Position (or create one) and legal entity.",
          "Select Hire.",
        ],
      },
      {
        title: "Create a position",
        path: "Human resources > Positions > Positions",
        steps: [
          "Select New.",
          "Enter Position ID, Description, Department and Job.",
          "Set Reports to position to place it in the hierarchy.",
          "Save. Then assign a worker on the Worker assignment FastTab.",
        ],
      },
    ],
    tips: [
      "Position hierarchies drive approval workflows (e.g. 'manager of submitter').",
      "Employee self service lets workers update their own information and request leave.",
    ],
    quiz: [
      { q: "What is the difference between a job and a position?", options: ["No difference", "A job is generic; a position is a specific seat in a department filled by one worker", "A position is generic; a job is specific", "Jobs are only for contractors"], answer: 1, explain: "Positions are instances of jobs in the organization." },
    ],
  },
];

/* End-to-end business processes that span modules. */
window.D365_PROCESSES = [
  {
    id: "p2p",
    name: "Procure-to-Pay",
    summary: "Buying goods and services and paying suppliers.",
    steps: [
      { module: "procurement", title: "Purchase requisition", detail: "An employee requests goods; the request is approved through workflow." },
      { module: "procurement", title: "Purchase order", detail: "Purchasing creates and confirms a PO with the vendor." },
      { module: "inventory", title: "Product receipt", detail: "Goods are received and inventory increases (physically)." },
      { module: "ap", title: "Vendor invoice", detail: "AP matches and posts the vendor invoice — inventory becomes financially updated and a vendor balance is created." },
      { module: "ap", title: "Vendor payment", detail: "The payment journal pays the vendor and settles the invoice." },
      { module: "cash", title: "Bank reconciliation", detail: "The payment is matched with the bank statement." },
    ],
  },
  {
    id: "o2c",
    name: "Order-to-Cash",
    summary: "Selling to customers and collecting payment.",
    steps: [
      { module: "sales", title: "Sales quotation", detail: "An offer is sent to the customer (optional)." },
      { module: "sales", title: "Sales order", detail: "The order is entered and confirmed; credit is checked." },
      { module: "wms", title: "Pick & pack", detail: "The warehouse picks the goods (with WMS work if enabled)." },
      { module: "sales", title: "Packing slip", detail: "Shipment is posted and physical inventory decreases." },
      { module: "sales", title: "Sales invoice", detail: "Invoice posts revenue, COGS and a customer balance." },
      { module: "einvoicing", title: "E-invoice submission", detail: "Where required, the invoice is sent electronically to the tax authority or the customer's network and the response is logged." },
      { module: "ar", title: "Customer payment", detail: "Payment is recorded and settled against the invoice." },
    ],
  },
  {
    id: "r2r",
    name: "Record-to-Report",
    summary: "Closing the books and producing financial statements.",
    steps: [
      { module: "gl", title: "Subledger posting", detail: "AP, AR, inventory, fixed assets and bank post to the GL." },
      { module: "fa", title: "Depreciation", detail: "Monthly depreciation is posted." },
      { module: "inventory", title: "Inventory closing", detail: "Inventory costs are adjusted." },
      { module: "gl", title: "Accruals & allocations", detail: "Journals for accruals, allocations and adjustments." },
      { module: "gl", title: "Period close", detail: "Periods are put on hold/closed using the Financial period close workspace." },
      { module: "gl", title: "Financial reporting", detail: "Trial balance, P&L and balance sheet are produced." },
    ],
  },
  {
    id: "plan2produce",
    name: "Plan-to-Produce",
    summary: "Planning supply and manufacturing products.",
    steps: [
      { module: "mrp", title: "Demand forecast", detail: "Forecasts and sales orders create demand." },
      { module: "mrp", title: "Master planning", detail: "The planning run creates planned orders." },
      { module: "mrp", title: "Firm planned orders", detail: "Planned orders become production and purchase orders." },
      { module: "production", title: "Release & start", detail: "Production orders are released and components picked." },
      { module: "production", title: "Report as finished", detail: "Finished goods are added to inventory." },
      { module: "production", title: "End & cost", detail: "Ending the order calculates actual cost and variances." },
    ],
  },
];
