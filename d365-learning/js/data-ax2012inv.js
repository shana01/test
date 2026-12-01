/*
 * AX 2012 Invoice Integrations (Inbound & Outbound): how Dynamics AX 2012
 * sends invoices to other systems and receives invoices and invoice
 * requests from them, using AIF document services, custom services,
 * outbound/inbound ports, batch processing and middleware.
 * Shown right after "AX 2012 Integrations". Loaded after data-ax2012.js.
 */

(function () {
  const mod = {
    id: "ax2012inv",
    name: "AX 2012 Invoice Integrations (Inbound & Outbound)",
    area: "integration",
    summary: "Invoice integrations in Dynamics AX 2012, in both directions. Outbound: send posted sales invoices as XML, automatically and reliably. Inbound: receive vendor invoices, free text invoices, posting requests and e-invoice status updates.",
    related: ["invoicing", "ax2012int", "einvoicing", "integrations"],
    overview: [
      "Invoices are among the most integrated documents in any ERP. Customers, EDI networks and tax authorities want your sales invoices. Scanning (OCR) solutions, suppliers and billing platforms want to deliver invoices into AX. This module shows how to build both directions in AX 2012 with the Application Integration Framework (AIF).",
      "Outbound means AX sends data out. The typical case is a posted customer invoice (CustInvoiceJour) exported as XML with the standard SalesSalesInvoiceService document service, through an outbound port that writes a file or calls a web service. Outbound messages are queued and sent by AIF batch jobs.",
      "Inbound means another system sends data in. Vendor invoices arrive through VendVendInvoiceService and become pending vendor invoices. Free text invoices arrive through CustFreeTextInvoiceService. Requests such as \"post the invoice for order SO-123\" or \"invoice INV-9 was accepted by the tax authority\" come in through custom services you write in X++.",
      "Every integration here follows the same rules: a dedicated port and service user, the AIF batch jobs running, logging switched on while testing, duplicate protection (message IDs and invoice numbers), and someone who monitors AIF Exceptions every day. Invoices are financial documents, so a lost or doubled invoice is a real problem.",
      "Before this module, read AX 2012 Integrations (AIF basics, custom services and ports) and Invoicing (Customer & Vendor), which explains the invoice documents themselves.",
    ],
    concepts: [
      { term: "Outbound integration", def: "AX sends data to another system. For invoices: posted sales invoices as XML or PDF to a customer, EDI network, e-invoicing middleware or data warehouse." },
      { term: "Inbound integration", def: "Another system sends data into AX. For invoices: vendor invoices from OCR or EDI, free text invoices from a billing system, posting requests, and status updates." },
      { term: "SalesSalesInvoiceService", def: "Standard AIF document service (external name SalesInvoiceService) that reads posted sales invoices (CustInvoiceJour + CustInvoiceTrans). Outbound only: read and find." },
      { term: "VendVendInvoiceService", def: "Standard AIF document service (external name VendInvoiceService, AX 2012 R2/R3) that creates and reads pending vendor invoices (VendInvoiceInfoTable / VendInvoiceInfoLine)." },
      { term: "CustFreeTextInvoiceService", def: "Standard AIF document service (external name FreeTextInvoiceService) that creates and reads free text invoices (CustInvoiceTable / CustInvoiceLine)." },
      { term: "Outbound port", def: "Sends documents out through an adapter (File system, MSMQ, HTTP…). Documents are queued and sent by the AifOutboundProcessingService and AifGatewaySendService batch tasks." },
      { term: "Inbound port", def: "Receives documents. With the File system or MSMQ adapters it is asynchronous: files are picked up by AifGatewayReceiveService and processed by AifInboundProcessingService. With NetTcp or HTTP, callers get an immediate response." },
      { term: "AIF message envelope", def: "The XML wrapper around every AIF document: a Header (MessageId, Company, Action) and a Body containing MessageParts with the document." },
      { term: "Action", def: "The header value that names the service operation, e.g. http://schemas.microsoft.com/dynamics/2008/01/services/VendInvoiceService/create." },
      { term: "MessageId", def: "A unique GUID per message. AIF rejects a second message with the same ID on the same port, which protects you from processing a file twice." },
      { term: "Data policies", def: "Per-port settings that decide which document fields are allowed. A field you send that isn't enabled in the inbound port's data policy causes an error." },
      { term: "Value mapping", def: "Translating external codes (the vendor's own item number, unit or tax code) to AX values, in the port, the XSLT transform or the middleware." },
      { term: "Outbox table", def: "A custom table that records every invoice to send and its status (New, Sent, Failed). A batch job sends and retries, so nothing is lost if the partner is down." },
      { term: "AifSendService::submitDefault", def: "X++ method that queues a document for sending through the outbound ports configured for a service operation. It is how you send invoices from code instead of the Send electronically button." },
      { term: "Idempotency", def: "Making a repeated request harmless: if the same invoice or message arrives twice, the second one doesn't create a duplicate." },
    ],
    tasks: [
      // ---------------------------------------------------------- outbound
      {
        title: "OUTBOUND: Send posted sales invoices as XML (port setup)",
        path: "System administration > Setup > Services and Application Integration Framework > Outbound ports",
        steps: [
          "Select New. Enter Port name = InvoiceOut and a description.",
          "Adapter = File system adapter. URI = the shared folder the partner or middleware reads, e.g. \\\\fileserver\\invoices\\out. The AOS service account needs write access.",
          "Service contract customizations > Service operations: add SalesSalesInvoiceService.read.",
          "Processing options: if the partner needs another format (UBL, EDIFACT XML, a customer's own schema), select Transform all responses and add the XSLT from Manage transforms.",
          "Troubleshooting: set Logging mode = All document versions while testing, to keep the message before and after the transform.",
          "Select Activate.",
        ],
        tip: "Use one outbound port per partner or format. Then a change for one customer can't break another.",
      },
      {
        title: "OUTBOUND: Send invoices manually and check the result",
        path: "Accounts receivable > Inquiries > Journals > Invoice",
        steps: [
          "Select one or more posted invoices and select Send electronically > Original (or Copy).",
          "Choose the InvoiceOut port in the dialog and select OK. The document is now in the AIF outbound queue.",
          "Check System administration > Periodic > Services and Application Integration Framework > Queue manager: the message is waiting.",
          "When the AIF batch jobs run, an XML file appears in the folder. Check it against the example in Part 2.",
        ],
      },
      {
        title: "BOTH DIRECTIONS: Run the AIF batch jobs",
        path: "System administration > Inquiries > Batch jobs",
        steps: [
          "Create a batch job \"AIF outbound\" with two tasks: AifOutboundProcessingService (builds the XML from the queue) and AifGatewaySendService (writes it to the adapter).",
          "Create a batch job \"AIF inbound\" with AifGatewayReceiveService (reads incoming files) and AifInboundProcessingService (creates the AX records). The inbound part of this module needs it.",
          "Set both to recur every 1–5 minutes on a batch server, and set them to Waiting.",
          "Check the batch job history daily. If these jobs stop, nothing is sent or received.",
        ],
        tip: "Give each task a dependency on the previous one (outbound processing, then gateway send), so a message is built before the send step runs.",
      },
      {
        title: "OUTBOUND: Send every new invoice automatically (outbox pattern)",
        path: "AOT > Data Dictionary > Tables / Classes (ContosoInvoiceOutbox, ContosoInvoiceOutboxSend)",
        steps: [
          "Create the table ContosoInvoiceOutbox with fields InvoiceRecId (RefRecId to CustInvoiceJour), InvoiceId, Status (enum New/Sent/Failed), Attempts (int) and LastError (str 255).",
          "Add a post-event handler on CustInvoiceJour.insert that inserts an outbox record with Status = New for the invoice customers you integrate with. It runs inside the posting transaction, so an invoice and its outbox row are always saved together.",
          "Create the batch class ContosoInvoiceOutboxSend. For each New or Failed row (fewer than 5 attempts) it calls AifSendService::submitDefault for SalesSalesInvoiceService, then sets Status = Sent, or Failed with the error.",
          "Schedule it every 5 minutes, before the AIF outbound batch job.",
          "Add a simple form or list page on the outbox so AR users can see what was sent, and re-queue a Failed row by setting it back to New.",
        ],
        tip: "The outbox gives you an audit trail (which invoice was sent when) and automatic retries, which the Send electronically button alone doesn't.",
      },
      {
        title: "OUTBOUND: Feed invoice data to a database or middleware",
        path: "SQL Server Management Studio / SSIS / BizTalk",
        steps: [
          "For reporting or BI, which isn't a business transaction, read posted invoices with a read-only SQL view over CUSTINVOICEJOUR and CUSTINVOICETRANS (see Data Export & Databases > In AX 2012).",
          "For middleware that needs invoices but can't read files, let it call SalesSalesInvoiceService.find or read through a NetTcp or HTTP inbound port. It pulls invoices instead of AX pushing them.",
          "Use a watermark (the last RecId or ModifiedDateTime processed) so each run only reads new invoices.",
          "Never let middleware write to AX tables directly. Use the inbound services in the next guides.",
        ],
      },
      // ---------------------------------------------------------- inbound
      {
        title: "INBOUND: Receive vendor invoices (OCR / EDI → pending vendor invoices)",
        path: "System administration > Setup > Services and Application Integration Framework > Inbound ports",
        steps: [
          "Select New. Port name = VendInvoiceIn. Adapter = File system adapter (the OCR or EDI tool drops XML files in a folder) or HTTP (it calls a web service).",
          "For the file adapter, set the URI to the inbound folder, and set the Response address (an outbound port or folder) if the sender wants replies.",
          "Service operations: add VendVendInvoiceService.create (and .read for checks).",
          "Data policies: open Document data policies and enable every field the sender fills (invoice number, dates, account, PO, lines, prices…). Required fields are already enabled.",
          "Processing options: add value mapping or an inbound XSLT transform if the sender's format or codes differ from AX's.",
          "Under Security, restrict the port to the companies it may post into. Then select Activate.",
          "AP users find the result in Accounts payable > Common > Vendor invoices > Pending vendor invoices. Matching and approval work as for invoices entered by hand.",
        ],
        tip: "Let inbound vendor invoices land as pending, never auto-posted. Matching and a human check catch OCR mistakes before they become payments.",
      },
      {
        title: "INBOUND: Receive free text invoices from a billing system",
        path: "Inbound ports > New (FreeTextInvoiceIn) with CustFreeTextInvoiceService.create",
        steps: [
          "Create an inbound port with CustFreeTextInvoiceService.create. Use HTTP or NetTcp if the billing system needs an immediate answer, or File system for batches.",
          "Enable the data policy fields for the header (customer account, invoice date, currency) and lines (description, ledger account/dimensions, quantity, unit price, sales tax groups).",
          "Agree how ledger accounts and dimensions are sent: as the DisplayValue string that matches your account structure, or mapped in the middleware.",
          "Created invoices appear in Accounts receivable > Common > Free text invoices > All free text invoices. Post them manually, or with a batch job you build if they must post automatically.",
        ],
      },
      {
        title: "INBOUND: Custom service that posts a sales invoice on request",
        path: "AOT > Classes / Services / Service groups (SalesInvoicePostService)",
        steps: [
          "Use this when another system (web shop, WMS) decides when an order should be invoiced, for example after it ships.",
          "Create the data contracts SalesInvoicePostRequest (SalesId, InvoiceDate) and SalesInvoicePostResponse (InvoiceId, InvoiceAmount, CurrencyCode, Status, Message).",
          "Create the service class with postInvoice(...), using SalesFormLetter to invoice the shipped quantity (see the code in Part 3).",
          "Add an AOT service and a service group (AutoDeploy = Yes), deploy, and run Generate Incremental CIL.",
          "Add a ServiceOperation privilege for SalesInvoicePostService.postInvoice to the integration role.",
        ],
        tip: "Make it idempotent: if the order is already invoiced, return the existing invoice number with Status = AlreadyInvoiced instead of an error. Retries are then harmless.",
      },
      {
        title: "INBOUND: E-invoice status write-back from middleware",
        path: "AOT > Tables / Classes / Services (ContosoEInvoiceStatus, EInvoiceStatusService)",
        steps: [
          "Create the table ContosoEInvoiceStatus: InvoiceId, InvoiceDate, Status (Submitted/Accepted/Rejected), AuthorityUUID, QRCode (memo), Message, ModifiedDateTime.",
          "Create EInvoiceStatusService.updateStatus(EInvoiceStatusRequest), which validates the invoice exists and inserts or updates the status row.",
          "Publish it in a service group, generate CIL, and add the privilege to the middleware's integration role.",
          "Add the status to the invoice journal form (a FactBox or field), and print the QR code on the invoice report (see E-Invoicing > In AX 2012).",
          "Create a list page of Rejected invoices for the AR team to correct (with a credit note and a new invoice).",
        ],
      },
      {
        title: "Monitor, reprocess and fix messages",
        path: "System administration > Periodic > Services and Application Integration Framework",
        steps: [
          "Queue manager: messages waiting or in error, per port. You can resume or delete a stuck message.",
          "Exceptions: every error with the Infolog text, e.g. \"Field X is not enabled in the data policy\" or \"Invoice already exists\".",
          "History: every processed message. Select Document logs to see the XML before and after transforms.",
          "Inbound files that fail stay in the queue with an error. Fix the cause (data policy, value mapping, master data) and resume the message, or ask the sender to resend with a new MessageId.",
          "Set up a daily check (or an alert) on Exceptions and on the outbox's Failed rows.",
        ],
      },
    ],
    tips: [
      "Use one port per partner and direction (InvoiceOut-CustomerA, VendInvoiceIn-OCR). Logging, security and changes then stay separate.",
      "Generate the XML schema for each service from the port's WSDL/XSD, and give it to the partner. Most integration problems are schema mismatches.",
      "Always send a unique MessageId (a GUID) per inbound file, and keep the sender's invoice number unique per vendor. AX uses both to stop duplicates.",
      "Keep inbound vendor invoices pending, not auto-posted. Matching and approval are your safety net against OCR or supplier errors.",
      "Turn logging down to Original document or Off in production once stable, because full logging grows the AIF tables quickly. Clean up old history regularly (Periodic > Services and AIF > History > Clear).",
      "Write a one-page runbook per integration: what it does, the port, folders, batch jobs, the partner contact, and how to reprocess a failed message.",
      "Plan the D365 future: each pattern here has a D365 equivalent (see Part 5), so document fields and mappings in a way you can reuse.",
    ],
    quiz: [
      { q: "Which standard AX 2012 service exports posted sales invoices as XML?", options: ["VendVendInvoiceService", "SalesSalesInvoiceService (read)", "LedgerGeneralJournalService", "CustCustomerService"], answer: 1, explain: "SalesSalesInvoiceService reads posted customer invoices (CustInvoiceJour) for outbound messages." },
      { q: "Which service creates pending vendor invoices from an OCR or EDI file?", options: ["SalesSalesInvoiceService", "VendVendInvoiceService (create)", "CustFreeTextInvoiceService", "The Send electronically button"], answer: 1, explain: "VendVendInvoiceService.create creates pending vendor invoices (VendInvoiceInfoTable/Line)." },
      { q: "Files are written to the inbound folder, but nothing appears in AX. What's most likely?", options: ["The SSRS report is broken", "The AIF inbound batch tasks (AifGatewayReceiveService, AifInboundProcessingService) aren't running", "The customer is on hold", "CIL is out of date"], answer: 1, explain: "File adapter messages are only picked up and processed by the AIF inbound batch tasks." },
      { q: "An inbound message fails with \"field … is not enabled\". What do you change?", options: ["The number sequence", "The inbound port's document data policies, to enable that field", "The vendor group", "Nothing, resend it"], answer: 1, explain: "Inbound ports only accept fields enabled in their data policies." },
      { q: "Why use an outbox table instead of only the Send electronically button?", options: ["It's faster to print", "Every invoice is queued automatically at posting, with status, retries and an audit trail", "It avoids AIF completely", "It changes the invoice number"], answer: 1, explain: "The outbox makes outbound sending automatic, reliable and traceable." },
      { q: "The same inbound file is dropped twice. What stops a duplicate vendor invoice?", options: ["Nothing", "The MessageId check on the port and the unique vendor invoice number", "The batch server", "Print management"], answer: 1, explain: "AIF rejects a repeated MessageId on the same port, and AP rejects a duplicate invoice number for the same vendor (if set up)." },
      { q: "Should inbound vendor invoices be posted automatically?", options: ["Yes, always", "Usually not. Keep them pending so matching and approval check them first", "Only on Fridays", "Only if they have no lines"], answer: 1, explain: "Pending invoices go through matching and approval, which catch OCR and supplier errors." },
      { q: "What is the D365 F&O equivalent of the AX 2012 outbox + AIF outbound pattern?", options: ["Dual-write", "Business events (e.g. an invoice-posted event) to Service Bus or Power Automate, plus OData or a custom service to read the invoice", "BYOD", "Print management"], answer: 1, explain: "D365 business events notify that an invoice was posted, and the receiver reads the details through APIs." },
    ],
    examples: [
      // ============================================================ Part 1
      {
        title: "What are we building? (in plain words)",
        group: "Understand it",
        desc: "The invoice integrations in this module, without technical terms.",
        explain: [
          "Outbound: whenever AR posts a sales invoice, AX also produces a structured file of it and delivers it to the customer, an EDI network or the e-invoicing middleware. No one has to email PDFs by hand.",
          "Outbound, reliably: every new invoice is written to an outbox list. A background job sends it, retries if the partner is down, and records when it was sent.",
          "Inbound: supplier invoices scanned by an OCR tool, or received by EDI, arrive in AX as pending vendor invoices. AP only checks, matches and posts them, instead of typing them.",
          "Inbound: an external billing system can create free text invoices in AX (for subscriptions or services), so billing and accounting stay in step.",
          "Inbound requests: a web shop or warehouse system can ask AX to invoice an order once it has shipped, and gets the invoice number back.",
          "Inbound status: the e-invoicing middleware tells AX whether the tax authority accepted each invoice, and AX stores the status, UUID and QR code.",
        ],
      },
      {
        title: "Inbound and outbound invoice integrations at a glance",
        group: "Understand it",
        desc: "Every scenario in this module: which way it goes, what it uses in AX, and how it's triggered.",
        table: {
          head: ["Scenario", "Direction", "AX 2012 object", "Port / adapter", "Triggered by"],
          rows: [
            ["Posted sales invoice as XML", "Outbound", "SalesSalesInvoiceService.read", "Outbound port, File system (or HTTP via BizTalk)", "Send electronically, or the outbox batch"],
            ["Every new invoice, automatically", "Outbound", "Outbox table + AifSendService::submitDefault", "Same outbound port", "Post-event handler at posting + batch job"],
            ["Invoice data for BI / middleware pull", "Outbound", "SQL view, or SalesSalesInvoiceService.find", "Read-only SQL, or NetTcp/HTTP inbound port", "The other system, on its schedule"],
            ["Vendor invoices from OCR / EDI", "Inbound", "VendVendInvoiceService.create", "Inbound port, File system or HTTP", "Sender drops a file or calls the service"],
            ["Free text invoices from billing", "Inbound", "CustFreeTextInvoiceService.create", "Inbound port, NetTcp/HTTP or File system", "Billing system"],
            ["Post a sales invoice on request", "Inbound", "Custom service SalesInvoicePostService", "Basic NetTcp port or HTTP", "Web shop / WMS after shipping"],
            ["E-invoice status write-back", "Inbound", "Custom service EInvoiceStatusService", "Basic NetTcp port or HTTP", "E-invoicing middleware"],
          ],
        },
      },
      {
        title: "How the pieces fit together",
        group: "Understand it",
        desc: "Both directions in one picture. Read outbound from top to bottom, and inbound from bottom to top.",
        explain: [
          "Outbound starts inside AX, when an invoice is posted, and ends in a folder or partner system.",
          "Inbound starts outside AX, with a file or web-service call, and ends as an AX record (a pending vendor invoice, free text invoice, posted invoice or status row).",
          "Asynchronous paths (files) always go through the AIF queue and the AIF batch jobs. Synchronous paths (NetTcp/HTTP) answer the caller immediately.",
          "The middleware box (BizTalk, Logic Apps with the on-premises data gateway, or a custom service) connects AX to partners that need other formats, protocols or security.",
        ],
        lang: "text",
        code: `                          ┌──────────────────────── Dynamics AX 2012 (AOS) ────────────────────────┐
 OUTBOUND                 │                                                                        │
 Invoice posted ─────────►│ CustInvoiceJour.insert ─► post-event handler ─► ContosoInvoiceOutbox   │
                          │                                                     │ (Status = New)    │
                          │ ContosoInvoiceOutboxSend (batch, 5 min) ◄───────────┘                   │
                          │   └─► AifSendService::submitDefault(SalesSalesInvoiceService)           │
                          │         └─► AIF outbound queue ─► AifOutboundProcessingService          │
                          │               └─► XSLT (optional) ─► AifGatewaySendService ─────────────┼──► \\\\fileserver\\invoices\\out
                          │                                                                        │        │
 INBOUND                  │                                                                        │        ▼
 OCR / EDI files ─────────┼──► \\\\fileserver\\vendinvoices\\in ─► AifGatewayReceiveService           │   Middleware / EDI / customer
                          │        └─► AifInboundProcessingService ─► VendVendInvoiceService.create  │
                          │              └─► Pending vendor invoice ─► matching ─► AP posts it       │
 Billing system ──────────┼──► CustFreeTextInvoiceService.create ─► Free text invoice               │
 Web shop / WMS ──────────┼──► SalesInvoicePostService.postInvoice ─► SalesFormLetter ─► Invoice    │
 E-invoice middleware ────┼──► EInvoiceStatusService.updateStatus ─► ContosoEInvoiceStatus         │
                          └────────────────────────────────────────────────────────────────────────┘`,
      },
      {
        title: "Before you start: checklist",
        group: "Understand it",
        desc: "Check these before building any of the integrations.",
        table: {
          head: ["Check", "Why it matters", "Where to check"],
          rows: [
            ["AIF is installed and services are deployed", "All the ports here run through AIF", "System administration > Setup > Services and AIF > Inbound / Outbound ports"],
            ["A batch server is running", "The AIF batch jobs and the outbox job need it", "System administration > Setup > System > Server configuration (Is batch server)"],
            ["Shared folders exist, with AOS account rights", "The file adapters read and write there", "Windows: the folder's Security tab (AOS service account: Modify)"],
            ["An integration user and role", "Inbound calls and processing run as this user", "System administration > Common > Users"],
            ["Invoicing works by hand", "Integrations post the same documents", "Post one sales invoice and one vendor invoice manually first"],
            ["Duplicate invoice number check for vendors", "Stops the same vendor invoice twice", "Accounts payable parameters > Invoice validation / Number sequences"],
            ["The partner's schema or format", "You need it for the transform and data policies", "From the partner or EDI provider"],
            ["A test company or environment", "Never test integrations in production", "Your AX test environment"],
          ],
        },
      },
      // ============================================================ Part 2
      {
        title: "Outbound: what the exported invoice XML looks like",
        group: "Outbound: AX sends invoices",
        desc: "The file written by the InvoiceOut port without a transform (shortened). This is the input for your XSLT or the partner's import.",
        explain: [
          "The Envelope Header says which company (usmf) and which operation (SalesInvoiceService/read) produced it. MessageId is unique for every file.",
          "Body > MessageParts holds the SalesInvoice document.",
          "CustInvoiceJour is the invoice header: number, date, customer, currency and totals.",
          "Each CustInvoiceTrans is one invoice line: item, quantity, price and line amount.",
          "Field names are the AX table field names. A transform renames them to the partner's format (for example UBL: cbc:ID, cbc:IssueDate…).",
        ],
        lang: "xml",
        code: `<?xml version="1.0" encoding="utf-8"?>
<Envelope xmlns="http://schemas.microsoft.com/dynamics/2011/01/documents/Message">
  <Header>
    <MessageId>{6B1F8A9E-0C4D-4B7A-9D1E-3F2A5C7B8D90}</MessageId>
    <Company>usmf</Company>
    <Action>http://schemas.microsoft.com/dynamics/2008/01/services/SalesInvoiceService/read</Action>
  </Header>
  <Body>
    <MessageParts xmlns="http://schemas.microsoft.com/dynamics/2011/01/documents/Message">
      <SalesInvoice xmlns="http://schemas.microsoft.com/dynamics/2008/01/documents/SalesInvoice">
        <CustInvoiceJour class="entity">
          <InvoiceId>CINV-000300</InvoiceId>
          <InvoiceDate>2026-12-01</InvoiceDate>
          <InvoiceAccount>US-001</InvoiceAccount>
          <SalesId>SO-000201</SalesId>
          <CurrencyCode>USD</CurrencyCode>
          <SalesBalance>1000.00</SalesBalance>
          <SumTax>150.00</SumTax>
          <InvoiceAmount>1150.00</InvoiceAmount>
          <DueDate>2026-12-31</DueDate>
          <CustInvoiceTrans class="entity">
            <ItemId>D0001</ItemId>
            <Name>Laptop stand</Name>
            <Qty>4</Qty>
            <SalesPrice>150.00</SalesPrice>
            <LineAmount>600.00</LineAmount>
          </CustInvoiceTrans>
          <CustInvoiceTrans class="entity">
            <ItemId>S0002</ItemId>
            <Name>Installation service</Name>
            <Qty>2</Qty>
            <SalesPrice>200.00</SalesPrice>
            <LineAmount>400.00</LineAmount>
          </CustInvoiceTrans>
        </CustInvoiceJour>
      </SalesInvoice>
    </MessageParts>
  </Body>
</Envelope>`,
        note: "The exact element list depends on your AX version and on the outbound port's data policies. Send one test invoice and use that file as the reference.",
      },
      {
        title: "Outbound: send an invoice from X++ (instead of the button)",
        group: "Outbound: AX sends invoices",
        desc: "The code behind automatic sending: it queues one posted invoice for every outbound port that has SalesSalesInvoiceService.read. The outbox batch class below calls it.",
        explain: [
          "AifEntityKey identifies the record to send: the table (CustInvoiceJour), its RecId, and its key fields (getKeyData).",
          "AifConstraintList is required by the API. NoConstraint means \"no specific partner restriction\", so the configured ports decide where it goes.",
          "AifSendService::submitDefault queues the document for SalesSalesInvoiceService. Async means it's processed by the AIF batch jobs, not immediately.",
          "Nothing is written to the folder by this code. The AIF outbound batch tasks do that a few minutes later.",
        ],
        lang: "x++",
        code: `public static void sendInvoice(CustInvoiceJour _custInvoiceJour)
{
    AifEntityKey       entityKey      = AifEntityKey::construct();
    AifConstraintList  constraintList = new AifConstraintList();
    AifConstraint      constraint     = new AifConstraint();

    // which record to send
    entityKey.parmTableId(_custInvoiceJour.TableId);
    entityKey.parmRecId(_custInvoiceJour.RecId);
    entityKey.parmKeyDataMap(SysDictTable::getKeyData(_custInvoiceJour));

    // no partner-specific constraint: the configured outbound ports decide
    constraint.parmType(AifConstraintType::NoConstraint);
    constraintList.addConstraint(constraint);

    // queue it for every outbound port with SalesSalesInvoiceService.read
    AifSendService::submitDefault(classNum(SalesSalesInvoiceService),
                                  entityKey,
                                  constraintList,
                                  AifSendMode::Async);
}`,
        note: "Test in a test environment first, and check the exact submitDefault parameters in your AOT (AifSendService class). Some versions add optional property bag or processing-mode parameters.",
      },
      {
        title: "Outbound: the outbox (table, event handler and batch job)",
        group: "Outbound: AX sends invoices",
        desc: "Reliable automatic sending. An event handler adds every new invoice to the outbox, and a batch job sends it with retries.",
        explain: [
          "Table ContosoInvoiceOutbox: InvoiceRecId, InvoiceId, Status (New/Sent/Failed), Attempts and LastError. Add an index on Status.",
          "onCustInvoiceJourInserted is a post-event handler on CustInvoiceJour.insert. It runs inside the posting transaction, so if posting fails, no outbox row is left behind.",
          "The handler only adds invoices for customers set up for electronic invoices (here: a custom checkbox on the customer, ContosoSendEInvoice).",
          "ContosoInvoiceOutboxSend.run() loops over New rows and Failed rows with fewer than 5 attempts.",
          "Each row is sent in its own transaction. On success: Status = Sent. On error: the exception is caught, and a new transaction saves Failed, the attempt count and the Infolog text.",
          "Errors in one invoice don't stop the others, and nothing is sent twice because only New or Failed rows are picked up.",
        ],
        lang: "x++",
        code: `// ---- 1. Post-event handler on CustInvoiceJour.insert (AOT: method > New Event Handler Subscription)
public static void onCustInvoiceJourInserted(XppPrePostArgs _args)
{
    CustInvoiceJour      custInvoiceJour = _args.getThis();
    ContosoInvoiceOutbox outbox;

    if (CustTable::find(custInvoiceJour.InvoiceAccount).ContosoSendEInvoice)
    {
        outbox.InvoiceRecId = custInvoiceJour.RecId;
        outbox.InvoiceId    = custInvoiceJour.InvoiceId;
        outbox.Status       = ContosoOutboxStatus::New;
        outbox.insert();
    }
}

// ---- 2. Batch class that sends the outbox
class ContosoInvoiceOutboxSend extends RunBaseBatch
{
    #define.MaxAttempts(5)

    public void run()
    {
        ContosoInvoiceOutbox outbox;
        RecId                outboxRecId;
        str                  errorText;

        while select RecId from outbox
            where outbox.Status == ContosoOutboxStatus::New
               || (outbox.Status == ContosoOutboxStatus::Failed && outbox.Attempts < #MaxAttempts)
        {
            outboxRecId = outbox.RecId;
            try
            {
                ttsBegin;
                this.sendOne(outboxRecId);
                ttsCommit;
            }
            catch (Exception::Error)
            {
                errorText = ContosoInvoiceOutboxSend::lastInfologText();
                ttsBegin;
                this.markFailed(outboxRecId, errorText);
                ttsCommit;
            }
        }
    }

    private void sendOne(RecId _outboxRecId)
    {
        ContosoInvoiceOutbox outbox = ContosoInvoiceOutbox::findRecId(_outboxRecId, true);

        ContosoInvoiceOutboxSend::sendInvoice(CustInvoiceJour::findRecId(outbox.InvoiceRecId));  // see previous example
        outbox.Status    = ContosoOutboxStatus::Sent;
        outbox.LastError = "";
        outbox.update();
    }

    private void markFailed(RecId _outboxRecId, str _error)
    {
        ContosoInvoiceOutbox outbox = ContosoInvoiceOutbox::findRecId(_outboxRecId, true);

        outbox.Status    = ContosoOutboxStatus::Failed;
        outbox.Attempts  = outbox.Attempts + 1;
        outbox.LastError = subStr(_error, 1, 255);
        outbox.update();
    }

    private static str lastInfologText()
    {
        SysInfologEnumerator enumerator = SysInfologEnumerator::newData(infolog.cut());
        str                  text;

        while (enumerator.moveNext())
        {
            text += enumerator.currentMessage() + " ";
        }
        return text;
    }

    public container pack()                      { return conNull(); }   // no dialog fields to save
    public boolean   unpack(container _packedClass) { return true; }

    public static ClassDescription description()
    {
        return "Send invoices from the outbox";
    }

    public static void main(Args _args)
    {
        ContosoInvoiceOutboxSend sender = new ContosoInvoiceOutboxSend();
        if (sender.prompt())
        {
            sender.runOperation();
        }
    }
}`,
        note: "ContosoInvoiceOutbox::findRecId, ContosoOutboxStatus and ContosoSendEInvoice are new objects you create (a table find method, a base enum and a customer field). Put sendInvoice from the previous example on this class as a static method. Have a developer review and test it before production.",
      },
      // ============================================================ Part 3
      {
        title: "Inbound: a vendor invoice message (OCR / EDI → AX)",
        group: "Inbound: AX receives invoices and requests",
        desc: "The XML file the OCR tool drops into the VendInvoiceIn folder. AX creates a pending vendor invoice for PO-000450 from it (shortened).",
        explain: [
          "MessageId must be a new GUID for every file. If the same file is dropped again with the same ID, AIF rejects it as a duplicate.",
          "Company decides the legal entity. Action names the operation: VendInvoiceService/create.",
          "VendInvoiceInfoTable is the invoice header: the vendor's invoice number (Num), the vendor account, PO and dates.",
          "Each VendInvoiceInfoLine links to a PO line and says how much is invoiced and at what price. Matching later compares this to the PO and the product receipt.",
          "Every field sent must be enabled in the inbound port's data policies, or the message fails.",
        ],
        lang: "xml",
        code: `<?xml version="1.0" encoding="utf-8"?>
<Envelope xmlns="http://schemas.microsoft.com/dynamics/2011/01/documents/Message">
  <Header>
    <MessageId>{1D7C2B4E-9A3F-4E21-8B6D-5C0E7A9F1B23}</MessageId>
    <Company>usmf</Company>
    <Action>http://schemas.microsoft.com/dynamics/2008/01/services/VendInvoiceService/create</Action>
  </Header>
  <Body>
    <MessageParts xmlns="http://schemas.microsoft.com/dynamics/2011/01/documents/Message">
      <VendorInvoice xmlns="http://schemas.microsoft.com/dynamics/2008/01/documents/VendorInvoice">
        <VendInvoiceInfoTable class="entity">
          <Num>VI-7781</Num>                         <!-- vendor's invoice number -->
          <InvoiceAccount>V-100</InvoiceAccount>
          <OrderAccount>V-100</OrderAccount>
          <PurchId>PO-000450</PurchId>
          <DocumentDate>2026-11-28</DocumentDate>   <!-- date printed on the invoice -->
          <CurrencyCode>USD</CurrencyCode>
          <VendInvoiceInfoLine class="entity">
            <PurchId>PO-000450</PurchId>
            <ItemId>M0010</ItemId>
            <ReceiveNow>10</ReceiveNow>             <!-- quantity invoiced -->
            <PurchPrice>50.00</PurchPrice>
            <LineAmount>500.00</LineAmount>
          </VendInvoiceInfoLine>
        </VendInvoiceInfoTable>
      </VendorInvoice>
    </MessageParts>
  </Body>
</Envelope>`,
        note: "Generate the exact schema from the inbound port's WSDL/XSD and give it to the OCR/EDI provider. Lines usually also need the PO line reference (e.g. InventTransId or LineNum) so AX links them to the right PO line.",
      },
      {
        title: "Inbound: create a vendor invoice from C# (web-service variant)",
        group: "Inbound: AX receives invoices and requests",
        desc: "Instead of dropping files, the OCR or EDI system calls the service directly through an HTTP or NetTcp inbound port and gets the result immediately. The service reference is named VendInvoiceRef.",
        explain: [
          "Visual Studio generates VendInvoiceServiceClient and the Axd… classes from the port's WSDL (Add Service Reference).",
          "AxdEntity_VendInvoiceInfoTable is the header and AxdEntity_VendInvoiceInfoLine a line, the same as in the XML example.",
          "CallContext.Company picks the legal entity. MessageId gives the call a unique ID for duplicate protection.",
          "create() returns the EntityKey of the new pending invoice. A FaultException carries AX's error text, for example a duplicate invoice number or a missing data policy field.",
        ],
        lang: "csharp",
        code: `using System;
using VendInvoiceRef;

class Program
{
    static void Main()
    {
        var client  = new VendInvoiceServiceClient();
        var context = new CallContext { Company = "usmf", MessageId = Guid.NewGuid().ToString() };

        var line = new AxdEntity_VendInvoiceInfoLine
        {
            PurchId    = "PO-000450",
            ItemId     = "M0010",
            ReceiveNow = 10m,  ReceiveNowSpecified = true,
            PurchPrice = 50m,  PurchPriceSpecified = true,
            LineAmount = 500m, LineAmountSpecified = true
        };

        var header = new AxdEntity_VendInvoiceInfoTable
        {
            Num            = "VI-7781",
            InvoiceAccount = "V-100",
            OrderAccount   = "V-100",
            PurchId        = "PO-000450",
            DocumentDate   = new DateTime(2026, 11, 28), DocumentDateSpecified = true,
            CurrencyCode   = "USD",
            VendInvoiceInfoLine = new[] { line }
        };

        try
        {
            EntityKey[] keys = client.create(context, new AxdVendorInvoice { VendInvoiceInfoTable = new[] { header } });
            Console.WriteLine("Pending vendor invoice created: " + keys[0].KeyData[0].Value);
            client.Close();
        }
        catch (System.ServiceModel.FaultException ex)
        {
            Console.WriteLine("AX rejected the invoice: " + ex.Message);
            client.Abort();
        }
    }
}`,
        note: "Generated class and property names (including the …Specified flags) depend on your WSDL and AX version. Use IntelliSense on the generated proxy.",
      },
      {
        title: "Inbound: a free text invoice from a billing system",
        group: "Inbound: AX receives invoices and requests",
        desc: "A monthly subscription charge created in AX by the billing platform (shortened).",
        explain: [
          "Action: FreeTextInvoiceService/create. CustInvoiceTable is the header and CustInvoiceLine a line.",
          "OrderAccount and InvoiceAccount are the customer. InvoiceDate decides the period and due date.",
          "Each line has a description, a quantity and unit price, and the revenue ledger account.",
          "The ledger account is sent as a ledger dimension: the main account plus the dimension values your account structure needs, as the DisplayValue string.",
          "The invoice is created unposted. AR reviews and posts it, or a batch job you build posts it.",
        ],
        lang: "xml",
        code: `<Envelope xmlns="http://schemas.microsoft.com/dynamics/2011/01/documents/Message">
  <Header>
    <MessageId>{A4E2C9F1-7B3D-4C8E-9F21-6D0B5E8A3C47}</MessageId>
    <Company>usmf</Company>
    <Action>http://schemas.microsoft.com/dynamics/2008/01/services/FreeTextInvoiceService/create</Action>
  </Header>
  <Body>
    <MessageParts xmlns="http://schemas.microsoft.com/dynamics/2011/01/documents/Message">
      <FreeTextInvoice xmlns="http://schemas.microsoft.com/dynamics/2008/01/documents/FreeTextInvoice">
        <CustInvoiceTable class="entity">
          <OrderAccount>US-001</OrderAccount>
          <InvoiceAccount>US-001</InvoiceAccount>
          <InvoiceDate>2026-12-01</InvoiceDate>
          <CurrencyCode>USD</CurrencyCode>
          <CustInvoiceLine class="entity">
            <Description>Support subscription, December 2026</Description>
            <Quantity>1</Quantity>
            <UnitPrice>250.00</UnitPrice>
            <LedgerDimension>
              <DisplayValue>401200-022</DisplayValue>   <!-- main account + department -->
            </LedgerDimension>
          </CustInvoiceLine>
        </CustInvoiceTable>
      </FreeTextInvoice>
    </MessageParts>
  </Body>
</Envelope>`,
        note: "The ledger dimension format follows your account structure. Generate the XSD and test one invoice with a real account combination before agreeing the format with the billing team.",
      },
      {
        title: "Inbound: custom service that posts a sales invoice on request (X++)",
        group: "Inbound: AX receives invoices and requests",
        desc: "The web shop or WMS sends a sales order number, and AX posts the invoice for what was shipped and returns the invoice number. It's idempotent, so calling it twice is safe.",
        explain: [
          "The request has SalesId and an optional InvoiceDate. The response returns InvoiceId, amount, currency, Status and Message.",
          "If the order is already fully invoiced, it doesn't fail. It returns the last invoice with Status = AlreadyInvoiced, so retries are harmless.",
          "If no packing slip has been posted for the order yet, it returns Status = NothingToInvoice instead of trying to post.",
          "Otherwise SalesFormLetter posts the invoice for the packing slip quantity, exactly like Invoice > Generate > Invoice.",
          "parmJournalRecord() gives the new CustInvoiceJour, whose number and amount go back to the caller.",
        ],
        lang: "x++",
        code: `[DataContractAttribute]
class SalesInvoicePostRequest
{
    SalesId     salesId;
    InvoiceDate invoiceDate;

    [DataMemberAttribute('SalesId')]
    public SalesId parmSalesId(SalesId _v = salesId)                { salesId = _v; return salesId; }

    [DataMemberAttribute('InvoiceDate')]
    public InvoiceDate parmInvoiceDate(InvoiceDate _v = invoiceDate) { invoiceDate = _v; return invoiceDate; }
}

[DataContractAttribute]
class SalesInvoicePostResponse
{
    InvoiceId    invoiceId;
    AmountCur    invoiceAmount;
    CurrencyCode currencyCode;
    str          status;
    str          message;

    [DataMemberAttribute('InvoiceId')]     public InvoiceId    parmInvoiceId(InvoiceId _v = invoiceId)          { invoiceId = _v; return invoiceId; }
    [DataMemberAttribute('InvoiceAmount')] public AmountCur    parmInvoiceAmount(AmountCur _v = invoiceAmount)  { invoiceAmount = _v; return invoiceAmount; }
    [DataMemberAttribute('CurrencyCode')]  public CurrencyCode parmCurrencyCode(CurrencyCode _v = currencyCode) { currencyCode = _v; return currencyCode; }
    [DataMemberAttribute('Status')]        public str          parmStatus(str _v = status)                     { status = _v; return status; }
    [DataMemberAttribute('Message')]       public str          parmMessage(str _v = message)                   { message = _v; return message; }
}

class SalesInvoicePostService
{
    [SysEntryPointAttribute(true)]
    public SalesInvoicePostResponse postInvoice(SalesInvoicePostRequest _request)
    {
        SalesInvoicePostResponse response   = new SalesInvoicePostResponse();
        SalesTable               salesTable = SalesTable::find(_request.parmSalesId());
        InvoiceDate              invDate    = _request.parmInvoiceDate() ? _request.parmInvoiceDate() : systemDateGet();
        SalesFormLetter          salesFormLetter;
        CustInvoiceJour          custInvoiceJour;
        CustPackingSlipTrans     packingSlipTrans;

        if (!salesTable)
        {
            throw error(strFmt("Sales order %1 does not exist in company %2.", _request.parmSalesId(), curext()));
        }

        // idempotent: already invoiced -> return the latest invoice
        if (salesTable.SalesStatus == SalesStatus::Invoiced)
        {
            select firstonly custInvoiceJour
                order by InvoiceDate desc, RecId desc
                where custInvoiceJour.SalesId == salesTable.SalesId;

            response.parmInvoiceId(custInvoiceJour.InvoiceId);
            response.parmInvoiceAmount(custInvoiceJour.InvoiceAmount);
            response.parmCurrencyCode(custInvoiceJour.CurrencyCode);
            response.parmStatus("AlreadyInvoiced");
            return response;
        }

        // nothing shipped yet (no packing slip posted) -> nothing to invoice
        select firstonly RecId from packingSlipTrans
            where packingSlipTrans.SalesId == salesTable.SalesId;

        if (!packingSlipTrans.RecId)
        {
            response.parmStatus("NothingToInvoice");
            response.parmMessage("Post the packing slip before invoicing.");
            return response;
        }

        salesFormLetter = SalesFormLetter::construct(DocumentStatus::Invoice);
        salesFormLetter.update(salesTable, invDate, SalesUpdate::PackingSlip,
                               AccountOrder::None, NoYes::No, NoYes::No);

        custInvoiceJour = salesFormLetter.parmJournalRecord();
        response.parmInvoiceId(custInvoiceJour.InvoiceId);
        response.parmInvoiceAmount(custInvoiceJour.InvoiceAmount);
        response.parmCurrencyCode(custInvoiceJour.CurrencyCode);
        response.parmStatus("Posted");
        return response;
    }
}`,
        note: "If packing slips exist but everything shipped is already invoiced, SalesFormLetter throws a \"nothing to invoice\" error, which the caller receives as a SOAP fault. In the AOT each method is its own node; the listing puts them together for reading. Publish the class (AOT service + service group), generate CIL, and add the ServiceOperation privilege.",
      },
      {
        title: "Inbound: e-invoice status write-back service (X++)",
        group: "Inbound: AX receives invoices and requests",
        desc: "The e-invoicing middleware calls this after the tax authority replies, so AX knows which invoices were accepted or rejected, and stores the UUID and QR code.",
        explain: [
          "The request has InvoiceId, Status (Submitted/Accepted/Rejected), AuthorityUUID, QRCode and Message.",
          "It checks the invoice exists in CustInvoiceJour, so a typo can't create an orphan status row.",
          "It inserts the status row the first time and updates it on later calls, so the middleware can safely send Submitted and then Accepted.",
          "The service returns nothing. If it doesn't throw, the update was saved, and errors come back to the caller as SOAP faults.",
        ],
        lang: "x++",
        code: `[DataContractAttribute]
class EInvoiceStatusRequest
{
    InvoiceId invoiceId;
    str       status, authorityUUID, qrCode, message;

    [DataMemberAttribute('InvoiceId')]     public InvoiceId parmInvoiceId(InvoiceId _v = invoiceId) { invoiceId = _v; return invoiceId; }
    [DataMemberAttribute('Status')]        public str parmStatus(str _v = status)                   { status = _v; return status; }
    [DataMemberAttribute('AuthorityUUID')] public str parmAuthorityUUID(str _v = authorityUUID)     { authorityUUID = _v; return authorityUUID; }
    [DataMemberAttribute('QRCode')]        public str parmQRCode(str _v = qrCode)                   { qrCode = _v; return qrCode; }
    [DataMemberAttribute('Message')]       public str parmMessage(str _v = message)                 { message = _v; return message; }
}

class EInvoiceStatusService
{
    [SysEntryPointAttribute(true)]
    public void updateStatus(EInvoiceStatusRequest _request)
    {
        CustInvoiceJour       custInvoiceJour;
        ContosoEInvoiceStatus statusRow;

        select firstonly custInvoiceJour
            where custInvoiceJour.InvoiceId == _request.parmInvoiceId();

        if (!custInvoiceJour)
        {
            throw error(strFmt("Invoice %1 does not exist in company %2.", _request.parmInvoiceId(), curext()));
        }

        ttsBegin;
        select forUpdate firstonly statusRow
            where statusRow.InvoiceId   == custInvoiceJour.InvoiceId
               && statusRow.InvoiceDate == custInvoiceJour.InvoiceDate;

        statusRow.InvoiceId     = custInvoiceJour.InvoiceId;
        statusRow.InvoiceDate   = custInvoiceJour.InvoiceDate;
        statusRow.Status        = _request.parmStatus();
        statusRow.AuthorityUUID = _request.parmAuthorityUUID();
        statusRow.QRCode        = _request.parmQRCode();
        statusRow.Message       = _request.parmMessage();

        if (statusRow.RecId)
        {
            statusRow.update();
        }
        else
        {
            statusRow.insert();
        }
        ttsCommit;
    }
}`,
      },
      {
        title: "Value mapping: translating partner codes to AX",
        group: "Inbound: AX receives invoices and requests",
        desc: "Partners rarely use AX's codes. Decide for each field where the translation happens.",
        table: {
          head: ["Field", "Partner sends", "AX needs", "Where to map"],
          rows: [
            ["Vendor", "Supplier's VAT/registration number", "Vendor account V-100", "Middleware lookup, or by tax registration number"],
            ["Item", "Supplier's item number ABC-55", "Item M0010", "External item numbers on the vendor (AX), or XSLT"],
            ["Unit", "PCE / EA / C62", "ea", "Unit conversion and value mapping in the port, or XSLT"],
            ["Tax code", "S / 15%", "Sales tax group and item sales tax group", "Usually derived from the vendor and item in AX, so don't send it"],
            ["Currency", "ISO code USD", "USD", "No mapping needed (AX uses ISO codes)"],
            ["Company", "Buyer's registration number", "usmf", "Middleware sets the Company in the header"],
            ["Ledger account (free text)", "Revenue type SUBSCRIPTION", "401200-022", "Billing system mapping table"],
          ],
        },
      },
      // ============================================================ Part 4
      {
        title: "How to check it worked",
        group: "Test, monitor and fix",
        desc: "Test each integration end to end in a test environment, in this order.",
        explain: [
          "Outbound manual: post an invoice, Send electronically > Original to InvoiceOut, and wait for the batch. The XML appears in the out folder and matches the posted invoice.",
          "Outbound automatic: post another invoice for a customer with ContosoSendEInvoice. An outbox row appears (New), becomes Sent after the outbox batch, and a file appears after the AIF batch.",
          "Outbound failure: make the folder read-only and post an invoice. The outbox row becomes Failed with an error, and after fixing the folder it is retried and sent.",
          "Inbound vendor invoice: drop the example XML in the in folder. After the batch, a pending vendor invoice VI-7781 exists for PO-000450 with the right lines, and matching runs.",
          "Inbound duplicate: drop the same file again (same MessageId). AIF Exceptions shows a duplicate message, and no second invoice is created.",
          "Inbound services: call postInvoice twice for a shipped order. The first returns Posted, the second AlreadyInvoiced with the same invoice number.",
          "Status write-back: call updateStatus with Submitted, then Accepted. One status row exists, showing Accepted with the UUID and QR.",
        ],
      },
      {
        title: "Troubleshooting invoice integrations",
        group: "Test, monitor and fix",
        desc: "The problems you're most likely to meet, and what to do.",
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["No file appears in the out folder", "AIF outbound batch tasks not running, or no port has the operation", "Check Batch jobs; check that InvoiceOut is active with SalesSalesInvoiceService.read"],
            ["Outbound message stuck in Queue manager with an error", "Folder rights or transform error", "Give the AOS account Modify rights; test the XSLT; then resume the message"],
            ["Inbound file isn't picked up", "AifGatewayReceiveService not running, or wrong folder/URI", "Check the inbound batch job and the port URI; check the file is .xml and not locked"],
            ["\"Field … is not enabled in the data policy\"", "The sender fills a field the port doesn't allow", "Enable it under the port's Document data policies, or stop sending it"],
            ["\"The message with ID … has already been received\"", "Same MessageId sent twice", "Expected for real duplicates; for corrected files the sender must use a new MessageId"],
            ["\"Invoice number already used\" for a vendor", "Duplicate vendor invoice", "Check it's a real duplicate before deleting anything; never alter the number to get around it"],
            ["Pending vendor invoice created but lines don't link to the PO", "Missing PO line reference", "Send the PO line reference (InventTransId/LineNum) and match units and items"],
            ["Custom service changes have no effect", "CIL not regenerated or service group not redeployed", "Generate Incremental CIL, redeploy the service group, and refresh the client's service reference"],
            ["Outbox rows stay New", "Outbox batch job not running, or the event handler isn't firing", "Check the batch job and the handler subscription in the AOT"],
          ],
        },
      },
      // ============================================================ Part 5
      {
        title: "Moving to D365: the same integrations in D365 F&O",
        group: "Moving to D365",
        desc: "Every AX 2012 pattern here has a D365 equivalent. Use this when planning the upgrade.",
        table: {
          head: ["AX 2012 integration", "D365 F&O equivalent"],
          rows: [
            ["Outbound port + SalesSalesInvoiceService.read", "Business event (invoice posted) + OData read of the invoice entities, or Electronic reporting to a file/endpoint"],
            ["Outbox table + batch + submitDefault", "Business events with retry (Service Bus) or a recurring export data project. Usually no custom outbox is needed"],
            ["VendVendInvoiceService.create (OCR/EDI)", "Vendor invoice entities via OData or Data management, or Invoice capture (Copilot) for PDF/OCR"],
            ["CustFreeTextInvoiceService.create", "Free text invoice entities via OData or Data management"],
            ["Custom service postInvoice", "Custom service under /api/services (REST/JSON), same SalesFormLetter logic"],
            ["Status write-back service", "Custom entity or custom service; with Microsoft's Electronic invoicing service this is built in"],
            ["File adapter folders", "Azure Blob storage / SFTP via Logic Apps, or recurring integrations (/api/connector/enqueue)"],
            ["Windows authentication", "Microsoft Entra ID app registration + integration user"],
          ],
        },
      },
    ],
  };

  // Show it right after "AX 2012 Integrations".
  const list = window.D365_MODULES;
  const at = list.findIndex((m) => m.id === "ax2012int");
  list.splice(at >= 0 ? at + 1 : list.length, 0, mod);
})();
