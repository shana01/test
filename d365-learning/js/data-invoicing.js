/*
 * Invoicing (customer & vendor): every invoice type in D365 F&O, end to
 * end — sales order invoices, partial and summary invoicing, free text and
 * recurring invoices, credit notes, vendor invoices with matching and
 * approval, what each invoice posts, printing/emailing and troubleshooting,
 * plus an AX 2012 tab. Inserted into the Finance area right after
 * Accounts Receivable. Loaded after data.js.
 */

(function () {
  const invoicing = {
    id: "invoicing",
    name: "Invoicing (Customer & Vendor)",
    area: "finance",
    summary: "Every kind of invoice in D365 F&O, step by step: sales order invoices, partial and summary invoicing, free text and recurring invoices, credit notes, vendor invoices with matching and approval, and what each one posts to the ledger.",
    related: ["ar", "ap", "sales", "procurement", "einvoicing", "ax2012inv"],
    overview: [
      "An invoice is the document that turns a business transaction into money owed. A customer (sales) invoice creates an amount the customer owes you. A vendor (purchase) invoice creates an amount you owe a supplier. In D365 F&O, posting an invoice is the moment the general ledger is updated: revenue or cost, sales tax, and the customer or vendor balance.",
      "There are several kinds of customer invoices. Sales order invoices bill goods and services from a sales order. Free text invoices bill anything that isn't on a sales order (fees, services, rent) and post straight to ledger accounts. Project invoices bill project hours and expenses. Credit notes reduce or cancel an invoice. Pro forma invoices are previews that post nothing.",
      "Vendor invoices are entered from the supplier's paper or PDF invoice. If they relate to a purchase order, D365 matches them to the order and the product receipt (two- or three-way matching) before posting. If not, they are entered in an invoice journal straight to expense accounts. Approval workflows can make sure the right person approves each invoice.",
      "A posted invoice can't be edited or deleted. This is a legal requirement. You correct mistakes with a credit note (and a new invoice if needed). That's why it matters to understand the posting dialog, quantities and dates before you select OK.",
      "This module goes deeper than Accounts Receivable and Accounts Payable. Use those modules for customer and vendor master data and payments, and the E-Invoicing module for sending invoices electronically to tax authorities.",
    ],
    concepts: [
      { term: "Sales order invoice", def: "A customer invoice created by posting a sales order (Invoice > Generate > Invoice). It bills shipped items and other order lines, and updates inventory financially." },
      { term: "Free text invoice", def: "A customer invoice without a sales order. Each line has a description, main account (revenue), quantity and price. Use it for services, fees, rent and similar." },
      { term: "Pro forma invoice", def: "A preview of an invoice (for customs or prepayment requests) that posts nothing and can be produced as often as needed." },
      { term: "Credit note", def: "A negative invoice that reduces or reverses a posted invoice. It has its own number sequence and references the original invoice." },
      { term: "Partial invoicing", def: "Invoicing only part of an order, usually what has been shipped (Quantity = Packing slip). The rest stays open as a backorder." },
      { term: "Summary update", def: "Combining several orders into one invoice, e.g. all orders for the same invoice account, controlled by Summary update for (Order, Invoice account, Automatic)." },
      { term: "Batch invoicing", def: "Invoicing many sales orders at once, often as a scheduled batch job (Accounts receivable > Invoices > Batch invoicing > Invoice)." },
      { term: "Recurring invoice", def: "A free text invoice template assigned to customers with a schedule, used for subscriptions, rent or service contracts." },
      { term: "Invoice account", def: "The customer who receives and pays the invoice. It can differ from the order customer (e.g. head office pays for branches)." },
      { term: "Pending vendor invoice", def: "A vendor invoice that is entered but not yet posted, usually linked to a purchase order and waiting for matching or approval." },
      { term: "Two-way / three-way matching", def: "Comparing the invoice with the purchase order (two-way), or with the order and the product receipt (three-way), on price and quantity within tolerances." },
      { term: "Price tolerance", def: "The allowed percentage difference between the PO price and the invoice price before a match is flagged as a discrepancy." },
      { term: "Invoice register / invoice approval journal", def: "A two-step vendor invoice process. The register records the invoice to an interim account when it arrives; the approval journal posts it to the final accounts once approved." },
      { term: "Invoice journal (inquiry)", def: "The list of posted invoices, where you can reprint (Copy or Original), view the voucher, see the lines, or send the invoice electronically." },
      { term: "Voucher", def: "The ledger entry created by posting the invoice: the debit and credit lines it wrote to the general ledger." },
      { term: "Print management", def: "Setup that decides the report format, number of copies and destination (printer, screen, email, file) for each document type, per company and per customer." },
    ],
    tasks: [
      {
        title: "Invoice a sales order",
        path: "Sales and marketing > Sales orders > All sales orders",
        steps: [
          "Open the sales order. Check that it is confirmed and that the goods have been shipped (packing slip posted), unless you invoice without a packing slip.",
          "On the Action Pane, open the Invoice tab and select Generate > Invoice.",
          "On the Parameters FastTab, set Quantity = Packing slip (invoice only what was shipped) or All (everything on the order).",
          "Check that Posting = Yes. Set Print invoice = Yes, or use Use print management destination to email it.",
          "Open the Overview and Lines tabs to check the invoice date, quantities and amounts.",
          "Select OK. The order status changes to Invoiced (or stays Open order if lines remain).",
        ],
        tip: "Use Generate > Pro forma invoice first if you want to see exactly what the invoice will look like without posting anything.",
      },
      {
        title: "Invoice only what was shipped (partial invoicing)",
        path: "Sales and marketing > Sales orders > All sales orders > Invoice > Generate > Invoice",
        steps: [
          "Post a packing slip for the quantity actually shipped (for example 6 of 10).",
          "Generate the invoice with Quantity = Packing slip. Only the 6 shipped units are invoiced.",
          "The remaining 4 units stay on the order as a backorder (Deliver remainder).",
          "When the rest is shipped, post another packing slip and another invoice. The order is Invoiced only when every line is fully invoiced.",
        ],
        tip: "If a customer won't take the rest, reduce Deliver remainder to 0 on the line (Update line > Deliver remainder) so the order can close.",
      },
      {
        title: "Invoice many orders at once (summary update / batch)",
        path: "Accounts receivable > Invoices > Batch invoicing > Invoice",
        steps: [
          "Select Select to filter which orders to include, for example all orders with status Delivered for a date range.",
          "Set Quantity = Packing slip.",
          "Set Summary update for = Invoice account to make one invoice per customer that covers all their orders, or Order for one invoice per order.",
          "Select Arrange to see how the orders will be combined into invoices.",
          "On the Batch tab, set Batch processing = Yes and a recurrence, to run nightly. Select OK.",
        ],
        tip: "Summary update rules (which fields must match to combine orders, such as currency or delivery address) are set in Accounts receivable parameters > Summary update.",
      },
      {
        title: "Create a free text invoice in detail",
        path: "Accounts receivable > Invoices > All free text invoices",
        steps: [
          "Select New and choose the Customer account. The currency, terms of payment and sales tax group come from the customer.",
          "On the line, enter a Description, the Main account (the revenue account for this kind of charge), Quantity and Unit price.",
          "Check the Financial dimensions on the line (e.g. department) and the Sales tax group / Item sales tax group, which decide the VAT.",
          "Select Sales tax on the Action Pane to check the calculated tax before posting.",
          "Select Post. The invoice gets its number from the free text invoice number sequence.",
        ],
        tip: "Add attachments (for example a signed delivery note) before posting; they stay linked to the posted invoice.",
      },
      {
        title: "Set up recurring invoices",
        path: "Accounts receivable > Invoices > Recurring invoices > Recurring free text invoice templates",
        steps: [
          "Create a template with the lines to bill every period (e.g. \"Monthly support fee\", main account, amount).",
          "Assign the template to customers with a start date, end date and frequency (e.g. monthly) through the customer's recurring invoice templates.",
          "Each period, run Accounts receivable > Invoices > Recurring invoices > Generate recurring invoices. It creates free text invoices for everything due.",
          "Review the generated invoices in All free text invoices and post them, or post them all with Post recurring invoices.",
        ],
      },
      {
        title: "Credit a sales invoice (credit note)",
        path: "Sales and marketing > Sales orders > All sales orders > Sell > Create > Credit note",
        steps: [
          "Open the original sales order (or create a new one for the same customer) and select Sell > Create > Credit note.",
          "Select the posted invoice and the lines and quantities to credit. Credit lines get negative quantities.",
          "Choose a Return reason code if your company tracks reasons.",
          "Post the packing slip (if goods come back) and then invoice the order. The posted document is a credit note.",
          "Settle the credit note against the original invoice (Accounts receivable > Customers > Settle transactions) if it isn't settled automatically.",
        ],
        tip: "For physical returns with inspection, use Sales returns > All return orders (RMA) instead. For free text invoices, post a new free text invoice with negative amounts, or use the Correct function where your version offers it.",
      },
      {
        title: "Print, email and reprint invoices",
        path: "Accounts receivable > Setup > Forms > Form setup > Print management",
        steps: [
          "Open Print management, expand Customer invoice > Original <Default> and set the Report format and Destination (e.g. Email with the customer's invoice email address).",
          "Add a condition to send a different format or destination for specific customers, or override it on the customer itself.",
          "When posting, set Use print management destination = Yes so the invoice goes where print management says.",
          "To reprint or resend: Accounts receivable > Inquiries and reports > Invoices > Invoice journal, select the invoice, and choose Print > Copy (or Original), or Preview.",
          "From the same invoice journal, open Voucher to see what the invoice posted to the ledger.",
        ],
        tip: "Use Business document management (Organization administration > Electronic reporting > Business document management) to change the invoice layout in Word or Excel without developer help.",
      },
      {
        title: "Set up vendor invoice matching",
        path: "Accounts payable > Setup > Accounts payable parameters > Invoice validation",
        steps: [
          "Turn on Enable invoice matching validation.",
          "Choose the Line matching policy: Two-way (invoice to PO price and quantity) or Three-way (also against the product receipt quantity).",
          "Turn on Match invoice totals if the total of the invoice should be checked against the header total.",
          "Set price tolerances (Accounts payable > Setup > Price tolerances), e.g. 5%, overall or per vendor and item.",
          "Decide how to handle discrepancies: post with a warning, or require approval through workflow.",
        ],
        tip: "Start with three-way matching for stocked items. It catches invoices for goods that never arrived.",
      },
      {
        title: "Enter and post a vendor invoice for a purchase order",
        path: "Accounts payable > Invoices > Pending vendor invoices",
        steps: [
          "Select New and enter the Invoice account, the vendor's invoice Number and the Invoice date.",
          "Select Default from: Product receipt quantity to bring in the received lines, or Add from purchase order.",
          "Compare the lines and total with the vendor's PDF. Correct prices or quantities to what the vendor actually invoiced.",
          "Select Sales tax and use Adjustment if the vendor's tax differs by rounding.",
          "Open Matching details. Green means OK. Warnings show price or quantity differences beyond tolerance.",
          "Select Post (or Submit if a workflow is active). The invoice moves to the vendor transactions, ready for payment.",
        ],
      },
      {
        title: "Route vendor invoices for approval (workflow)",
        path: "Accounts payable > Setup > Accounts payable workflows",
        steps: [
          "Select New and choose Vendor invoice workflow.",
          "In the workflow editor, drag in an Approve vendor invoice element and connect Start → approval → End.",
          "Set who approves: e.g. the PO requester, a manager hierarchy, or a fixed person above a certain amount.",
          "Add conditions (e.g. only invoices with matching discrepancies, or above 10,000) and save, then Activate.",
          "Invoices are now submitted instead of posted. Approvers act from their workspace or email, and the final step can post automatically.",
        ],
      },
    ],
    tips: [
      "Always check the invoice date and posting date. They decide the period, the due date and the exchange rate. Posting into a closed period fails.",
      "Invoice from the packing slip quantity by default. Invoicing All can bill goods that haven't shipped yet.",
      "Use pro forma invoices to check complicated orders (charges, discounts, multiple tax rates) before the real posting.",
      "Never \"fix\" a posted invoice in another system. Credit it in D365 and reinvoice, so the ledger, the customer balance and tax reporting stay in step.",
      "Schedule batch invoicing outside working hours for high volumes, and review the batch job log the next morning.",
      "Keep invoice number sequences continuous where the law requires it (many countries do), and never reuse numbers.",
      "For vendor invoices, store the PDF as an attachment on the pending invoice. Auditors will ask for it.",
    ],
    quiz: [
      { q: "Which document creates the customer balance and posts revenue?", options: ["Sales order confirmation", "Packing slip", "Sales invoice", "Pro forma invoice"], answer: 2, explain: "Posting the invoice writes revenue, sales tax and the customer balance to the ledger." },
      { q: "You shipped 6 of 10 ordered units. Which Quantity option invoices only those 6?", options: ["All", "Packing slip", "Deliver now", "Ordered"], answer: 1, explain: "Quantity = Packing slip invoices what has been shipped. The other 4 stay as a backorder." },
      { q: "How do you put three orders for the same customer on one invoice?", options: ["Merge them by hand", "Summary update for = Invoice account", "Use a pro forma invoice", "Post three credit notes"], answer: 1, explain: "Summary update combines orders with the same invoice account (and matching criteria) into one invoice." },
      { q: "When do you use a free text invoice?", options: ["To bill items from a sales order", "To bill a charge that isn't on a sales order, such as a fee, service or rent", "To pay a vendor", "To preview an invoice"], answer: 1, explain: "Free text invoices post straight to the main accounts you enter, with no sales order." },
      { q: "A posted invoice has a wrong price. What do you do?", options: ["Edit the posted invoice", "Delete it", "Create a credit note for it and post a new, correct invoice", "Change the voucher in the general journal"], answer: 2, explain: "Posted invoices can't be changed. Credit and reinvoice." },
      { q: "PO price 50.00, invoice price 54.00, price tolerance 5%. What happens with matching turned on?", options: ["Nothing, it's within tolerance", "A price discrepancy is flagged (8% > 5%)", "The invoice is deleted", "The PO is cancelled"], answer: 1, explain: "54 is 8% above 50, which is more than the 5% tolerance, so matching flags it." },
      { q: "What does a pro forma invoice post to the ledger?", options: ["Revenue only", "Sales tax only", "Nothing", "Inventory only"], answer: 2, explain: "Pro forma invoices are previews and post nothing." },
      { q: "Where do you reprint a copy of a posted customer invoice?", options: ["Feature management", "Invoice journal (Accounts receivable > Inquiries and reports > Invoices), Print > Copy", "The sales order lines", "Number sequences"], answer: 1, explain: "The invoice journal lists posted invoices and lets you print a copy or the original, or view the voucher." },
    ],
    examples: [
      // ----------------------------------------------------------- Part 1
      {
        title: "Invoice types at a glance",
        group: "Understand it",
        desc: "Which invoice to use, where to find it, and what it does.",
        table: {
          head: ["Invoice type", "Use it for", "Where (D365 F&O)", "Updates inventory?"],
          rows: [
            ["Sales order invoice", "Goods and services sold on a sales order", "Sales and marketing > Sales orders > All sales orders > Invoice > Generate > Invoice", "Yes (financially)"],
            ["Free text invoice", "Fees, services, rent: anything without a sales order", "Accounts receivable > Invoices > All free text invoices", "No"],
            ["Recurring invoice", "The same charge every period (subscriptions, contracts)", "Accounts receivable > Invoices > Recurring invoices", "No"],
            ["Project invoice", "Billable project hours, expenses and fees", "Project management and accounting > Project invoices > Project invoice proposals", "Only for item lines"],
            ["Credit note", "Reducing or reversing a posted invoice", "Sales order > Sell > Create > Credit note (or negative free text invoice)", "Yes, if goods return"],
            ["Pro forma invoice", "A preview for customs or prepayment requests", "Sales order > Invoice > Generate > Pro forma invoice", "No (posts nothing)"],
            ["Vendor invoice (PO)", "A supplier invoice for a purchase order", "Accounts payable > Invoices > Pending vendor invoices", "Yes (financially)"],
            ["Vendor invoice (non-PO)", "Supplier invoices for expenses without an order", "Accounts payable > Invoices > Invoice journal", "No"],
          ],
        },
      },
      {
        title: "The life of a customer invoice",
        group: "Understand it",
        desc: "From order to cash: where the invoice fits and what each step changes.",
        explain: [
          "Sales order created and confirmed. Nothing is posted to the ledger yet; it's only a promise.",
          "Packing slip posted. The goods have left the warehouse, and inventory is reduced physically. Optionally a physical ledger posting is made.",
          "Invoice posted. Revenue, sales tax, cost of goods sold and the customer balance are posted. The invoice gets its number, and the due date comes from the terms of payment.",
          "Invoice sent: printed, emailed through print management, or sent electronically (see E-Invoicing).",
          "Payment received. The customer payment journal posts the payment, which is settled against the invoice so both are closed.",
          "If something was wrong: a credit note reverses all or part of the invoice, and a new invoice is posted if needed.",
        ],
      },
      // ----------------------------------------------------------- Part 2
      {
        title: "Worked example: partial invoicing",
        group: "Customer (sales) invoices",
        desc: "Order SO-000201 for customer US-001: 10 laptop stands at 150.00 with 15% VAT. Only 6 can be shipped this week.",
        explain: [
          "Day 1: post the packing slip for 6 units. 4 units remain to be delivered.",
          "Day 1: invoice with Quantity = Packing slip. Invoice CI-000301 bills 6 × 150.00 = 900.00 + VAT 135.00 = 1,035.00.",
          "The order status stays Open order, because 4 units are still open.",
          "Day 8: the last 4 are shipped. Post the packing slip for 4, then invoice again with Quantity = Packing slip. Invoice CI-000315 bills 4 × 150.00 = 600.00 + VAT 90.00 = 690.00.",
          "Now every line is fully invoiced, so the order status becomes Invoiced. The customer got two invoices totalling 1,725.00.",
        ],
        table: {
          head: ["Step", "Shipped", "Invoiced", "Net", "VAT 15%", "Invoice total", "Still open"],
          rows: [
            ["Order", "0", "0", "", "", "", "10"],
            ["Packing slip 1 + invoice CI-000301", "6", "6", "900.00", "135.00", "1,035.00", "4"],
            ["Packing slip 2 + invoice CI-000315", "4", "4", "600.00", "90.00", "690.00", "0"],
          ],
          foot: ["Total", "10", "10", "1,500.00", "225.00", "1,725.00", "0"],
        },
      },
      {
        title: "Worked example: one invoice for several orders (summary update)",
        group: "Customer (sales) invoices",
        desc: "Three delivered orders are invoiced together in batch invoicing with Summary update for = Invoice account.",
        explain: [
          "SO-101 and SO-102 have the same invoice account (C-001), currency and terms, so they are combined into one invoice.",
          "SO-103 belongs to another customer (C-002), so it gets its own invoice.",
          "Select Arrange on the posting dialog to see this grouping before you select OK.",
          "If C-001's orders had different currencies or delivery addresses (depending on your summary update parameters), they would be split into separate invoices.",
        ],
        table: {
          head: ["Sales order", "Invoice account", "Net amount", "Ends up on invoice"],
          rows: [
            ["SO-101", "C-001", "1,000.00", "CI-000320 (C-001)"],
            ["SO-102", "C-001", "250.00", "CI-000320 (C-001)"],
            ["SO-103", "C-002", "400.00", "CI-000321 (C-002)"],
          ],
        },
        note: "One invoice per customer per period means fewer documents for customers and fewer payments to match in Accounts receivable.",
      },
      {
        title: "The sales invoice posting dialog, field by field",
        group: "Customer (sales) invoices",
        desc: "The fields that matter when you select Generate > Invoice, and what to choose.",
        table: {
          head: ["Field", "What it does", "Usual choice"],
          rows: [
            ["Quantity", "Which quantity to invoice: All, Packing slip, Deliver now…", "Packing slip"],
            ["Summary update for", "Combine orders: Order (none), Invoice account, Automatic", "Order for single orders; Invoice account in batch"],
            ["Posting", "Yes = post the invoice. No = a simulation that isn't saved", "Yes"],
            ["Print invoice", "Print or send the invoice straight after posting", "Yes"],
            ["Use print management destination", "Send it where print management says (e.g. email to the customer)", "Yes"],
            ["Late selection", "Recalculate which lines to include when the batch actually runs", "Yes, for batch invoicing"],
            ["Invoice date (Overview tab)", "Date on the invoice. Drives the due date and period", "Today, or the agreed date"],
            ["Arrange (button)", "Regroup orders after changing the summary update", "Use it after changing Summary update"],
          ],
        },
      },
      // ----------------------------------------------------------- Part 3
      {
        title: "Worked example: three-way matching",
        group: "Vendor invoices",
        desc: "PO-000450 orders 10 units at 50.00 from vendor V-100. Price tolerance is 5%. Three invoices are tested against it.",
        explain: [
          "Case A: the vendor invoices 10 units at 52.00. The price is 4% higher, within the 5% tolerance, and the quantity matches the receipt, so it's OK to post.",
          "Case B: the vendor invoices 10 units at 54.00. The price is 8% higher, which exceeds the tolerance, so a price discrepancy is flagged and, depending on setup, approval is needed.",
          "Case C: the vendor invoices 12 units at 50.00, but only 10 were received (product receipt). A quantity discrepancy is flagged, and you can't pay for goods you didn't receive.",
          "Open Matching details on the pending invoice to see each check, and Accept or correct as your policy allows.",
        ],
        table: {
          head: ["Case", "PO", "Received", "Invoiced", "Price diff.", "Result"],
          rows: [
            ["A", "10 × 50.00", "10", "10 × 52.00", "+4%", "✓ Within tolerance"],
            ["B", "10 × 50.00", "10", "10 × 54.00", "+8%", "✗ Price discrepancy"],
            ["C", "10 × 50.00", "10", "12 × 50.00", "0%", "✗ Quantity discrepancy"],
          ],
        },
      },
      {
        title: "Two-step vendor invoices: register, then approve",
        group: "Vendor invoices",
        desc: "Used when invoices arrive before anyone has approved them, but must be recorded right away (for accruals and VAT).",
        explain: [
          "Invoice register (Accounts payable > Invoices > Invoice register): AP records the vendor, invoice number, amount and date as soon as the invoice arrives. It posts to an interim (pending) account, so the liability is visible.",
          "The invoice is assigned to an approver (the Approved by field).",
          "Invoice approval journal (Accounts payable > Invoices > Invoice approval): after approval, AP finds the registered invoice, enters the final expense accounts and dimensions, and posts.",
          "Posting the approval reverses the interim account and posts to the real expense accounts. The vendor balance stays the same throughout.",
        ],
      },
      // ----------------------------------------------------------- Part 4
      {
        title: "What a sales invoice posts (voucher)",
        group: "Accounting and corrections",
        desc: "Invoice CI-000300: 4 laptop stands at 150.00 (cost 90.00 each) + installation service 400.00, VAT 15%. Exact accounts come from your posting profiles and item groups.",
        explain: [
          "The customer owes the full amount including VAT: the AR summary account is debited 1,150.00.",
          "Revenue is credited 1,000.00: 600.00 for the item (item group revenue account) and 400.00 for the service.",
          "Sales tax payable is credited 150.00, which you'll pay to the tax authority.",
          "Cost of goods sold is debited and inventory credited at cost: 4 × 90.00 = 360.00.",
          "Debits equal credits (1,510.00 each), as every voucher must.",
        ],
        table: {
          head: ["Ledger account", "Debit", "Credit"],
          rows: [
            ["Customer balance (AR summary)", "1,150.00", ""],
            ["Sales revenue – items", "", "600.00"],
            ["Sales revenue – services", "", "400.00"],
            ["Sales tax payable", "", "150.00"],
            ["Cost of goods sold", "360.00", ""],
            ["Inventory", "", "360.00"],
          ],
          foot: ["Total", "1,510.00", "1,510.00"],
        },
        note: "If the packing slip already posted physical inventory to the ledger, the invoice reverses those packing slip entries and posts the final ones. Open the Voucher button on the invoice journal to see your real accounts.",
      },
      {
        title: "What a vendor invoice posts (voucher)",
        group: "Accounting and corrections",
        desc: "Vendor invoice VI-7781 for PO-000450: 10 units at 50.00, VAT 15%.",
        explain: [
          "Inventory (or the expense account for non-stock items) is debited with the net amount, 500.00.",
          "Sales tax receivable (input VAT) is debited 75.00. You can reclaim it from the tax authority.",
          "The vendor balance (AP summary) is credited 575.00: what you owe the supplier.",
          "If the product receipt had already posted an accrual, the invoice reverses it.",
        ],
        table: {
          head: ["Ledger account", "Debit", "Credit"],
          rows: [
            ["Inventory receipt", "500.00", ""],
            ["Sales tax receivable", "75.00", ""],
            ["Vendor balance (AP summary)", "", "575.00"],
          ],
          foot: ["Total", "575.00", "575.00"],
        },
      },
      {
        title: "What a credit note posts",
        group: "Accounting and corrections",
        desc: "The customer returns 1 laptop stand from invoice CI-000300 (price 150.00, cost 90.00), and it goes back into stock.",
        explain: [
          "A credit note is the mirror image of the invoice lines it reverses.",
          "The customer's balance goes down by 172.50 (150.00 + 22.50 VAT).",
          "Revenue and sales tax payable are reduced (debited).",
          "Because the item comes back into stock, inventory is increased and cost of goods sold reduced at the original cost (90.00).",
          "Settle the credit note against the original invoice, so the customer's open amount is correct.",
        ],
        table: {
          head: ["Ledger account", "Debit", "Credit"],
          rows: [
            ["Sales revenue – items", "150.00", ""],
            ["Sales tax payable", "22.50", ""],
            ["Customer balance (AR summary)", "", "172.50"],
            ["Inventory", "90.00", ""],
            ["Cost of goods sold", "", "90.00"],
          ],
          foot: ["Total", "262.50", "262.50"],
        },
      },
      {
        title: "Post a sales order invoice from X++",
        group: "Accounting and corrections",
        desc: "For developers: posting an invoice in code, for example from an integration or a custom batch job. This is the same FormLetter framework the Invoice button uses, so the result is identical to posting by hand.",
        explain: [
          "Find the sales order and stop if it is already invoiced.",
          "SalesFormLetter::construct(DocumentStatus::Invoice) creates the invoice posting class, the same one the Generate > Invoice dialog uses.",
          "update() posts it. The arguments are the order, the invoice date, the quantity (SalesUpdate::PackingSlip = only what's shipped), no summary update, not pro forma, and don't print.",
          "parmJournalRecord() returns the posted invoice header (CustInvoiceJour), so you can return or log the invoice number.",
          "Errors (closed period, missing posting setup) are thrown as exceptions with the Infolog message, just as in the dialog.",
        ],
        lang: "x++",
        code: `public static InvoiceId postSalesInvoice(SalesId _salesId)
{
    SalesTable salesTable = SalesTable::find(_salesId);

    if (!salesTable)
    {
        throw error(strFmt("Sales order %1 not found.", _salesId));
    }
    if (salesTable.SalesStatus == SalesStatus::Invoiced)
    {
        throw error(strFmt("Sales order %1 is already invoiced.", _salesId));
    }

    SalesFormLetter salesFormLetter = SalesFormLetter::construct(DocumentStatus::Invoice);

    salesFormLetter.update(salesTable,
                           DateTimeUtil::getToday(DateTimeUtil::getUserPreferredTimeZone()), // invoice date
                           SalesUpdate::PackingSlip,   // invoice what has been shipped
                           AccountOrder::None,         // no summary update
                           NoYes::No,                  // not pro forma
                           NoYes::No);                 // don't print

    CustInvoiceJour custInvoiceJour = salesFormLetter.parmJournalRecord();
    info(strFmt("Posted invoice %1 for %2", custInvoiceJour.InvoiceId, custInvoiceJour.InvoiceAmount));
    return custInvoiceJour.InvoiceId;
}`,
        note: "Run it in a transaction-safe context (not inside your own ttsBegin, so the FormLetter controls its own transaction). Test it in a sandbox with an order that has a posted packing slip.",
      },
      // ----------------------------------------------------------- Part 5
      {
        title: "How to check an invoice posted correctly",
        group: "Test it and fix problems",
        desc: "A quick review after posting, especially for your first invoices or after setup changes.",
        explain: [
          "Order status: the sales order shows Invoiced (or Open order with only the expected lines left).",
          "Invoice journal: the invoice is listed with the right number, date, customer and amount. Preview it to see what the customer receives.",
          "Voucher: from the invoice journal, open Voucher. Debits equal credits, and the revenue, tax and customer accounts are the ones you expect.",
          "Customer transactions (Accounts receivable > Customers > All customers > Transactions): the invoice is open with the right due date.",
          "Sales tax: open Posted sales tax from the invoice journal to check the tax codes and amounts.",
          "Delivery: if print management emails invoices, check that the email reached the customer, or check the email history (System administration > Inquiries > Email history).",
        ],
      },
      {
        title: "Troubleshooting invoice posting",
        group: "Test it and fix problems",
        desc: "Messages you're likely to see when posting invoices, and what to do.",
        table: {
          head: ["Message or symptom", "Likely cause", "Fix"],
          rows: [
            ["\"Period … is not open\" / \"is on hold\"", "The invoice date is in a closed or on-hold ledger period", "Use a date in an open period, or ask Finance to open it (General ledger > Calendars > Ledger calendars)"],
            ["\"Account number for transaction type … does not exist\"", "Posting profile or item group missing a ledger account", "Complete the item group or posting profile setup for that transaction type"],
            ["Nothing to invoice / invoice has no lines", "Quantity = Packing slip but no packing slip posted", "Post the packing slip first, or use Quantity = All if appropriate"],
            ["\"Number sequence … not set up\"", "Invoice or credit note number sequence missing", "Set it in Accounts receivable parameters > Number sequences"],
            ["Credit limit exceeded / order on hold", "Credit management blocking rules", "Release the hold (Credit management) or raise the customer's limit"],
            ["Wrong VAT on the invoice", "Sales tax group or item sales tax group wrong", "Correct the groups on the customer or item, then credit and reinvoice"],
            ["Vendor invoice: matching discrepancy", "Price or quantity outside tolerance", "Check Matching details; correct the invoice, receive the goods, or get approval"],
            ["Vendor invoice: \"Invoice number already used\"", "Duplicate vendor invoice number for the same vendor", "Check whether it's a real duplicate before posting; never change the number to get around it"],
          ],
        },
      },
    ],
    ax2012: {
      intro: [
        "Invoicing works the same way in AX 2012: the same documents (sales order invoice, free text invoice, credit note, pending vendor invoice), the same FormLetter posting framework, and the same vouchers. Mostly the menus and screens differ.",
        "AX 2012 menus use Common, Journals, Periodic, Inquiries and Setup instead of D365's workspace-style menus. Batch invoicing is called Sales update, and vendor invoice entry is under Common > Vendor invoices.",
        "Printing uses Print management (SSRS reports) as in D365. There is no Business document management, so invoice layout changes need a developer to change the SSRS report design.",
      ],
      tasks: [
        {
          title: "Invoice a sales order (AX 2012)",
          path: "Accounts receivable > Common > Sales orders > All sales orders > Invoice tab > Generate > Invoice",
          steps: [
            "Open the sales order and post the packing slip if you haven't already (Pick and pack > Generate > Packing slip).",
            "On the Invoice tab, select Generate > Invoice.",
            "Set Quantity = Packing slip, Posting = Yes, and Print invoice as needed.",
            "Check the Overview and Lines tabs, then select OK.",
          ],
        },
        {
          title: "Batch invoicing (AX 2012)",
          path: "Accounts receivable > Periodic > Sales update > Invoice",
          steps: [
            "Select Select to choose the orders.",
            "Set Quantity = Packing slip and Summary update for = Invoice account if you want one invoice per customer.",
            "Select Arrange, then OK. Use Batch to schedule it.",
          ],
        },
        {
          title: "Free text invoice (AX 2012)",
          path: "Accounts receivable > Common > Free text invoices > All free text invoices",
          steps: [
            "Select New free text invoice and choose the customer.",
            "Enter lines with Description, Main account, Quantity and Unit price, and check the financial dimensions.",
            "Select Post > Post.",
          ],
        },
        {
          title: "Credit note (AX 2012)",
          path: "Accounts receivable > Common > Sales orders > All sales orders > Sell tab > Create > Credit note",
          steps: [
            "Select the posted invoice and the lines or quantities to credit.",
            "Post the packing slip (if goods return) and the invoice. It posts as a credit note.",
          ],
        },
        {
          title: "Reprint an invoice and view the voucher (AX 2012)",
          path: "Accounts receivable > Inquiries > Journals > Invoice",
          steps: [
            "Find the invoice and select Preview/Print > Copy (or Original).",
            "Select Voucher to see the ledger postings, and Lines to see the invoiced lines.",
          ],
        },
        {
          title: "Vendor invoices and matching (AX 2012)",
          path: "Accounts payable > Common > Vendor invoices > Pending vendor invoices",
          steps: [
            "Set up matching in Accounts payable > Setup > Accounts payable parameters > Invoice validation (Enable invoice matching validation, line matching policy).",
            "Create the invoice from the PO (Purchase order > Invoice tab > Generate > Invoice) or from Pending vendor invoices, and select Default quantity for lines = Product receipt quantity.",
            "Check Matching details, then Post. For non-PO invoices use Accounts payable > Journals > Invoices > Invoice journal.",
            "Two-step processing: Accounts payable > Journals > Invoices > Invoice register, then Invoice approval.",
          ],
        },
      ],
      examples: [
        {
          title: "Menu paths: AX 2012 vs D365 F&O",
          desc: "The same task in both versions.",
          table: {
            head: ["Task", "AX 2012", "D365 F&O"],
            rows: [
              ["Invoice a sales order", "AR > Common > Sales orders > All sales orders > Invoice > Generate > Invoice", "Sales and marketing > Sales orders > All sales orders > Invoice > Generate > Invoice"],
              ["Batch invoicing", "AR > Periodic > Sales update > Invoice", "AR > Invoices > Batch invoicing > Invoice"],
              ["Free text invoices", "AR > Common > Free text invoices > All free text invoices", "AR > Invoices > All free text invoices"],
              ["Posted invoices", "AR > Inquiries > Journals > Invoice", "AR > Inquiries and reports > Invoices > Invoice journal"],
              ["Pending vendor invoices", "AP > Common > Vendor invoices > Pending vendor invoices", "AP > Invoices > Pending vendor invoices"],
              ["Vendor invoice journal", "AP > Journals > Invoices > Invoice journal", "AP > Invoices > Invoice journal"],
              ["Print management", "AR > Setup > Forms > Form setup > Print management", "AR > Setup > Forms > Form setup > Print management"],
              ["Invoice layout changes", "Developer changes the SSRS report", "Business document management (Word/Excel) or SSRS"],
            ],
          },
        },
        {
          title: "AX 2012: post a sales order invoice from X++",
          desc: "The same FormLetter call as in D365. The differences are the AX 2012 style (declarations at the top) and systemDateGet() for today's date.",
          explain: [
            "All variables are declared at the top of the method, as AX 2012 requires.",
            "SalesFormLetter::construct(DocumentStatus::Invoice) creates the invoice posting class.",
            "update() posts the invoice for the shipped quantity, with no summary update, not pro forma and without printing.",
            "parmJournalRecord() gives back the posted CustInvoiceJour, with the invoice number and amount.",
          ],
          lang: "x++",
          code: `static void PostSalesInvoice(Args _args)
{
    SalesTable      salesTable = SalesTable::find("SO-000123");
    SalesFormLetter salesFormLetter;
    CustInvoiceJour custInvoiceJour;

    if (!salesTable || salesTable.SalesStatus == SalesStatus::Invoiced)
    {
        throw error("Order not found or already invoiced.");
    }

    salesFormLetter = SalesFormLetter::construct(DocumentStatus::Invoice);
    salesFormLetter.update(salesTable,
                           systemDateGet(),            // invoice date
                           SalesUpdate::PackingSlip,   // invoice what has been shipped
                           AccountOrder::None,         // no summary update
                           NoYes::No,                  // not pro forma
                           NoYes::No);                 // don't print

    custInvoiceJour = salesFormLetter.parmJournalRecord();
    info(strFmt("Posted invoice %1 for %2", custInvoiceJour.InvoiceId, custInvoiceJour.InvoiceAmount));
}`,
        },
      ],
      tips: [
        "The same rule applies in AX 2012: posted invoices are final. Correct them with credit notes.",
        "Customizations to invoice posting (FormLetter classes) are a common upgrade risk. List them before moving to D365.",
        "AX 2012 invoice reports are SSRS (SalesInvoice, FreeTextInvoice). Back up the designs before changing them.",
      ],
    },
  };

  // Show it in the Finance area directly after Accounts Receivable.
  const list = window.D365_MODULES;
  const at = list.findIndex((m) => m.id === "ar");
  list.splice(at >= 0 ? at + 1 : list.length, 0, invoicing);
})();
