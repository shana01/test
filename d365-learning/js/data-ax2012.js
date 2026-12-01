/*
 * AX 2012 Integrations: building AIF services in Dynamics AX 2012 R3,
 * with a complete worked example — a web service that receives a customer
 * account and returns the Customer account statement report as a PDF.
 * Loaded after data.js and data-integrations.js.
 */

window.D365_MODULES.push({
  id: "ax2012int",
  name: "AX 2012 Integrations",
  area: "integration",
  summary: "Build integrations in Dynamics AX 2012 with AIF services and ports. Worked example: a web service that receives a customer ID and returns the Customer account statement as a PDF.",
  related: ["ax2012inv", "d365stmt", "integrations", "ar", "dataexport"],
  overview: [
    "Dynamics AX 2012 (R2/R3) exposes business logic to other systems through the Application Integration Framework (AIF). An external system calls a web service (SOAP over WCF). AX runs X++ code on the AOS in the company you choose, and sends a response back.",
    "There are three kinds of AIF services. Document services exchange business documents such as sales orders and customers (CustCustomerService). System services are built in for queries and metadata. Custom services are X++ classes you write yourself, for any logic that isn't a plain document, such as \"give me this customer's statement as a PDF\".",
    "A custom service is made of data contracts (the request and response messages), a service class (the logic), an AOT service that publishes the class's methods as operations, and a service group that is deployed to an inbound port. The port gives you a WSDL address that callers use. Services run as .NET CIL on the AOS, so you must generate CIL after every code change.",
    "Worked example in this module: the caller sends a customer account (plus optional dates). AX runs the standard Customer account statement SSRS report for that customer only, saves it as a PDF, encodes the file as Base64 text, and returns it in the response. The caller decodes the Base64 and saves or shows the PDF.",
  ],
  concepts: [
    { term: "AIF (Application Integration Framework)", def: "The AX 2012 framework that exposes X++ logic and documents as WCF web services and exchanges messages through ports." },
    { term: "Custom service", def: "An X++ class whose methods (marked [SysEntryPointAttribute]) are published as service operations through an AOT service." },
    { term: "Data contract", def: "An X++ class marked [DataContractAttribute] whose parm methods, marked [DataMemberAttribute], become the fields of a request or response message." },
    { term: "Service group", def: "An AOT node that groups services. Deploying it (AutoDeploy = Yes) creates a basic inbound port with the same name." },
    { term: "Inbound port (basic / enhanced)", def: "A WCF endpoint for a service group. A basic port is created on deployment (NetTcp). An enhanced port is created manually and can use the HTTP adapter on IIS, logging, transforms and security restrictions." },
    { term: "WSDL", def: "The service description address (e.g. http://<AOS>:8101/DynamicsAx/Services/<Port>) that callers use to generate a client (service reference)." },
    { term: "CallContext", def: "The SOAP header that tells AX which company (and language) to run the call in. Without it, the user's default company is used." },
    { term: "CIL (Common Intermediate Language)", def: "Services run as compiled .NET IL on the AOS. After changing service code, run Generate Incremental CIL, or the old code keeps running." },
    { term: "SrsReportRunController", def: "The X++ controller that runs an SSRS report. Report-specific controllers (e.g. CustAccountStatementExtController) extend it." },
    { term: "SRSPrintDestinationSettings", def: "The print settings on a report contract. Set the medium to File and the format to PDF to render a report to a PDF file without a dialog." },
    { term: "Base64", def: "A text encoding of binary data. It lets a PDF travel inside an XML/SOAP message; the caller decodes it back to bytes." },
    { term: "Service operation privilege", def: "A security privilege with an entry point of type ServiceOperation. Non-admin users need it to call a custom service operation." },
  ],
  tasks: [
    {
      title: "Check the report manually first",
      path: "Accounts receivable > Reports > External > Customer account statement",
      steps: [
        "Run the report for one customer with a date range and print to screen. Make sure it works and shows the expected transactions.",
        "Note the parameters on the dialog (from/to date, aging options, only open transactions, etc.). Your service will set the same ones in code.",
        "In the AOT, find the report's classes: CustAccountStatementExtController (controller), CustAccountStatementExtContract (parameters) and the SSRS report CustAccountStatementExt. Open the contract and note the exact parm method names in your version.",
        "If you use a customized statement (another report or design), use that report's controller and contract in the service instead.",
      ],
      tip: "If the report doesn't print here, the service won't work either. Fix the Reporting Services setup first (System administration > Setup > Business intelligence > Reporting Services > Report servers).",
    },
    {
      title: "Create the request and response data contracts",
      path: "AOT > Classes > New class (CustStatementRequest, CustStatementResponse)",
      steps: [
        "Create the CustStatementRequest class with [DataContractAttribute] and parm methods for CustAccount, FromDate and ToDate, each marked [DataMemberAttribute('<Name>')].",
        "Create the CustStatementResponse class with CustAccount, FileName, PdfBase64, Status and Message.",
        "Compile both classes. See the Examples tab for the full code.",
      ],
      tip: "The names in [DataMemberAttribute('…')] are the XML element names callers see. Choose them carefully, because changing them later breaks callers.",
    },
    {
      title: "Write the service class",
      path: "AOT > Classes > New class (CustStatementService)",
      steps: [
        "Add the public method getStatementPdf(CustStatementRequest _request) returning CustStatementResponse, and mark it [SysEntryPointAttribute(true)].",
        "Validate the request: the customer must exist in the current company (CustTable::exist), and the dates must be valid.",
        "Run the statement report with CustAccountStatementExtController. Set no dialog, the contract dates, a query range on CustTable.AccountNum, and print settings File + PDF to a unique temp file.",
        "Read the file bytes, convert them to Base64, delete the temp file, and fill the response.",
        "Compile. Fix any best-practice warnings about missing permissions (InteropPermission is needed for the System.IO calls).",
      ],
      tip: "Use a unique file name per call (e.g. with a GUID). Two callers asking for statements at the same time must never share a file.",
    },
    {
      title: "Test the logic with an X++ job",
      path: "AOT > Jobs > New job (TestCustStatementPdf)",
      steps: [
        "Create a job that builds a CustStatementRequest, calls new CustStatementService().getStatementPdf(request) and shows the status and Base64 length in the Infolog.",
        "Run it for a customer with transactions and for one that doesn't exist (you should get a clear error).",
        "Optionally write the decoded bytes to a file and open it, to check the PDF really is the statement.",
      ],
      tip: "A job runs on the client tier, while the real service call runs on the AOS in CIL. The job proves the logic; the later SOAP test proves the deployment.",
    },
    {
      title: "Publish it: service, service group and CIL",
      path: "AOT > Services and AOT > Service groups",
      steps: [
        "AOT > Services > right-click > New Service. Name it CustStatementService and set Class = CustStatementService. Optionally set Namespace (e.g. http://contoso.com/ax/custstatement).",
        "Expand the service > Operations > right-click > Add operation, and tick getStatementPdf.",
        "AOT > Service groups > New Service Group named CustStatementServiceGroup. Set AutoDeploy = Yes, and drag the CustStatementService into it.",
        "Right-click the service group > Deploy Service Group. You should see a message that the service group was deployed.",
        "Run Build > Generate Incremental CIL (or right-click the AOT > Add-ins > Incremental CIL generation from X++).",
      ],
      tip: "Forgot CIL? The service then runs old code or fails with strange errors. Make Generate Incremental CIL part of every deployment.",
    },
    {
      title: "Allow users to call it (security)",
      path: "AOT > Security > Privileges",
      steps: [
        "Create a privilege, e.g. CustStatementServiceInvoke, with the label \"Get customer statement via service\".",
        "Under Entry Points, add a new entry point: ObjectType = ServiceOperation, ObjectName = CustStatementService.getStatementPdf, AccessLevel = Invoke.",
        "Add the privilege to a duty (or a new duty) and that duty to a role, e.g. a dedicated \"Integration – customer statements\" role.",
        "Assign the role to the AX user that the caller runs as (a service account). Check it under System administration > Common > Users.",
      ],
      tip: "The caller's Windows account must be an enabled AX user with this role. Otherwise the call fails with an authorization error, even if the port works.",
    },
    {
      title: "Get the port address (WSDL)",
      path: "System administration > Setup > Services and Application Integration Framework > Inbound ports",
      steps: [
        "Find the basic port CustStatementServiceGroup created by the deployment. Check it is Active.",
        "Copy the WSDL URI (like http://<AOS>:8101/DynamicsAx/Services/CustStatementServiceGroup). Internal .NET callers use the NetTcp endpoint net.tcp://<AOS>:8201/DynamicsAx/Services/CustStatementServiceGroup.",
        "For callers outside the Windows domain or not using .NET, create an enhanced port: select New, choose Adapter = HTTP, enter the IIS URI (e.g. http://<IIS server>/MicrosoftDynamicsAXAif60/CustStatement/xppservice.svc), add the operation CustStatementService.getStatementPdf, and select Activate. This needs the AIF web services component installed on IIS.",
        "On an enhanced port, use Configure (WCF configuration editor) to set the binding security and, if requests are large, maxReceivedMessageSize.",
      ],
    },
    {
      title: "Call it and save the PDF",
      path: "SoapUI / Visual Studio (C# client) / middleware",
      steps: [
        "Quick test: in SoapUI, create a project from the WSDL. Fill the CallContext Company and the request (CustAccount), run it, and check that PdfBase64 comes back.",
        "In Visual Studio, add a Service Reference to the WSDL URI. This generates CustStatementServiceClient, CustStatementRequest and CallContext.",
        "In the client configuration, raise maxReceivedMessageSize and readerQuotas (e.g. 50 MB). The WCF default of 64 KB is far too small for a PDF.",
        "Call getStatementPdf with CallContext.Company, decode the result with Convert.FromBase64String, and save it as a .pdf (or return it to your web page or app).",
        "Test the failure cases too: unknown customer, wrong company, user without the role, and SSRS stopped.",
      ],
      tip: "If the consumer wants REST (\"GET /statements/US-001 returns a PDF\"), put a small .NET Web API in front of AX that calls this service. See the REST wrapper example.",
    },
    {
      title: "Monitor and support it",
      path: "System administration > Periodic > Services and Application Integration Framework",
      steps: [
        "Exceptions: shows errors thrown by service calls (e.g. customer not found, report errors), with the Infolog text.",
        "History / Document logs (enhanced ports with logging on): show the messages received and sent.",
        "Check the AOS server's Windows Event Viewer (Application log, Microsoft Dynamics AX) for WCF and CIL errors.",
        "Watch the temp folder on the AOS. It should stay empty, because every call deletes its file.",
      ],
      tip: "Statements with thousands of lines take time. Agree a timeout with the caller (e.g. 2–5 minutes) and set sendTimeout / receiveTimeout on both sides.",
    },
  ],
  tips: [
    "Keep the service thin: validate, run the report, return. Put reusable logic (e.g. which report design to use) in normal classes the service calls.",
    "Always return a clear Status/Message for business errors, and throw error(...) for real failures. AIF turns thrown errors into SOAP faults that contain the Infolog messages.",
    "Run the caller as a dedicated AX service account with only the integration role, never as an administrator.",
    "Generate incremental CIL and redeploy the service group after every code change, in every environment (test, then production).",
    "PDFs make messages large. Raise WCF message size limits on the client, and keep the date range reasonable (e.g. at most 12 months by default).",
    "Plan for the upgrade: in D365 F&O the same requirement becomes a custom service (REST/JSON) that renders the report with SrsReportRunController and returns Base64. The pattern carries over almost unchanged.",
  ],
  quiz: [
    { q: "What makes an X++ class method callable as a custom service operation?", options: ["Making it static", "[SysEntryPointAttribute] on the method, plus adding it as an operation on an AOT service deployed in a service group", "Adding it to a menu item", "Running it as a batch job"], answer: 1, explain: "The method is marked [SysEntryPointAttribute], exposed as an operation on an AOT service, and the service group is deployed to a port." },
    { q: "Why must you run Generate Incremental CIL after changing service code?", options: ["To update the SSRS report", "Services run as compiled .NET CIL on the AOS. Without it, the old code keeps running", "To create the WSDL", "It clears the cache"], answer: 1, explain: "AIF services execute in CIL. Incremental CIL compiles your X++ changes for the AOS." },
    { q: "How does the PDF travel back to the caller inside the SOAP response?", options: ["As a file attachment by email", "As Base64-encoded text in a response field", "As a link to a network share", "As XML tags per page"], answer: 1, explain: "The PDF bytes are Base64-encoded into the PdfBase64 field, and the caller decodes them back to bytes." },
    { q: "Which print settings render the report to a PDF without a dialog?", options: ["printMediumType = Screen", "printMediumType = File, fileFormat = PDF, plus parmShowDialog(false) on the controller", "printMediumType = Printer", "fileFormat = Excel"], answer: 1, explain: "File + PDF on SRSPrintDestinationSettings, with the dialog turned off on the controller." },
    { q: "The call works for administrators but fails for the integration user. What's missing?", options: ["CIL", "A privilege with a ServiceOperation entry point for CustStatementService.getStatementPdf, in a role assigned to that user", "A new number sequence", "A bigger SQL database"], answer: 1, explain: "Non-admin users need a privilege whose entry point is the service operation." },
    { q: "The client gets \"The maximum message size quota for incoming messages (65536) has been exceeded\". What do you do?", options: ["Shrink the PDF to 64 KB", "Raise maxReceivedMessageSize and readerQuotas in the client's WCF binding", "Restart SSRS", "Remove the CallContext"], answer: 1, explain: "The WCF client default is 64 KB. A PDF in Base64 is much larger, so raise the client binding limits." },
    { q: "How does the caller choose the company (legal entity) for the statement?", options: ["It can't", "With the CallContext header (Company = usmf)", "By putting the company in the file name", "With a separate port per company only"], answer: 1, explain: "CallContext.Company sets the company the operation runs in, which must be where the customer exists." },
  ],
  examples: [
    {
      title: "What are we building? (in plain words)",
      group: "Understand it",
      desc: "Before any code, here is what the integration does from the point of view of the people using it.",
      explain: [
        "A system outside AX (for example a customer portal, a CRM or a collections tool) needs a customer's account statement.",
        "It sends AX a small request containing only the customer account, for example US-001, and optionally a date range.",
        "AX produces exactly the same Customer account statement a user would print from Accounts receivable, but only for that customer.",
        "Instead of printing it, AX saves it as a PDF and puts the PDF into the reply as text (Base64), because a web-service reply can only carry text.",
        "The caller turns the text back into a PDF file and shows, saves or emails it.",
        "If something is wrong (an unknown customer or invalid dates), AX replies with a clear error message instead of a PDF.",
      ],
    },
    {
      title: "How the integration works",
      group: "Understand it",
      explain: [
        "Read it from top to bottom. Each arrow is one hop of the request or the response.",
        "The caller only knows the port address and the request fields. Everything inside AX is hidden from it.",
        "Inside AX, three things happen in order: validate, run the report to a PDF file, and turn the file into Base64 text.",
        "The response goes back on the same connection. The caller doesn't need to poll or download anything separately.",
      ],
      desc: "The full round trip for one request. The caller only sends a customer account (dates are optional) and gets the statement PDF back.",
      lang: "text",
      code: `Caller (web portal / CRM / middleware)
   │  SOAP request:  CallContext.Company = "usmf"
   │                 CustAccount = "US-001", FromDate = 2026-01-01, ToDate = 2026-11-30
   ▼
AIF inbound port  CustStatementServiceGroup   (net.tcp :8201  or  HTTP on IIS)
   ▼
CustStatementService.getStatementPdf()        runs as CIL on the AOS, in company USMF
   ├─ 1. validate: customer exists, dates OK
   ├─ 2. CustAccountStatementExtController  → SSRS renders statement for US-001 only
   │        print destination = File, format = PDF, file = %TEMP%\\CustStatement_US-001_{guid}.pdf
   ├─ 3. read PDF bytes → Base64 text → delete temp file
   ▼
SOAP response:  Status = "OK", FileName = "Statement_US-001_20261130.pdf", PdfBase64 = "JVBERi0xLjQK…"
   ▼
Caller decodes Base64 → saves / displays / emails the PDF`,
      note: "A Base64 PDF always starts with JVBERi0 (that's \"%PDF-\" encoded). It's a quick way to check a response contains a PDF.",
    },
    {
      title: "Before you start: checklist",
      group: "Understand it",
      desc: "Check these first. Each one is a common reason the integration fails later.",
      table: {
        head: ["Check", "Why it matters", "Where to check"],
        rows: [
          ["The report prints for a customer", "The service runs the same report. If it fails manually, it fails in the service.", "Accounts receivable > Reports > External > Customer account statement"],
          ["Reporting Services (SSRS) is set up", "SSRS produces the PDF.", "System administration > Setup > Business intelligence > Reporting Services > Report servers"],
          ["You have developer access in a TEST environment", "You will create classes, a service and a privilege.", "AX client > Ctrl+D opens the AOT (never develop in production)"],
          ["An AX user for the caller", "The caller's Windows account must be an AX user with the right role.", "System administration > Common > Users"],
          ["AIF is running", "The service is published through AIF on the AOS.", "System administration > Setup > Services and Application Integration Framework > Inbound ports"],
          ["You know the company code", "Customers exist per company, and the request must name the company.", "Company picker, or Organization administration > Organizations > Legal entities"],
        ],
      },
    },
    {
      title: "Names used in this example",
      group: "Understand it",
      desc: "Every name you'll meet in the code, and what it is. Your own names can be different, but use them the same way everywhere.",
      table: {
        head: ["Name", "What it is", "Yours or standard?"],
        rows: [
          ["CustStatementRequest", "The message the caller sends: customer and dates", "Yours (new class)"],
          ["CustStatementResponse", "The message AX sends back: the PDF and status", "Yours (new class)"],
          ["CustStatementService (class)", "The X++ code that does the work", "Yours (new class)"],
          ["getStatementPdf", "The operation callers run", "Yours (method on the class)"],
          ["CustStatementService (AOT service)", "Publishes the class method as a web-service operation", "Yours (AOT > Services)"],
          ["CustStatementServiceGroup", "Deploys the service to a port. Its name is in the URL.", "Yours (AOT > Service groups)"],
          ["CustStatementServiceInvoke", "Security privilege that allows calling the operation", "Yours (AOT > Security > Privileges)"],
          ["CustAccountStatementExt", "The Customer account statement SSRS report", "Standard: don't change it"],
          ["CustAccountStatementExtController / …Contract", "Standard classes that run the report and hold its parameters", "Standard: your code uses them"],
          ["PdfBase64", "The response field that contains the PDF as text", "Yours (data member name)"],
        ],
      },
    },
    {
      title: "Request data contract (X++)",
      group: "Build it (X++)",
      explain: [
        "[DataContractAttribute] on the class tells AX that this class is a message that can travel over a web service.",
        "The three variables (custAccount, fromDate, toDate) each hold one value of the request.",
        "Each parm method is both a setter and a getter: call it with a value to set it, or without a value to read it.",
        "[DataMemberAttribute('CustAccount')] publishes the method as a field called CustAccount in the SOAP message. That is the name callers see.",
        "Only CustAccount is required. If the caller leaves the dates empty, the service fills in defaults.",
      ],
      desc: "What the caller sends. Only CustAccount is required. The service fills in default dates.",
      lang: "x++",
      code: `[DataContractAttribute]
class CustStatementRequest
{
    CustAccount custAccount;
    TransDate   fromDate;
    TransDate   toDate;

    [DataMemberAttribute('CustAccount')]
    public CustAccount parmCustAccount(CustAccount _custAccount = custAccount)
    {
        custAccount = _custAccount;
        return custAccount;
    }

    [DataMemberAttribute('FromDate')]
    public TransDate parmFromDate(TransDate _fromDate = fromDate)
    {
        fromDate = _fromDate;
        return fromDate;
    }

    [DataMemberAttribute('ToDate')]
    public TransDate parmToDate(TransDate _toDate = toDate)
    {
        toDate = _toDate;
        return toDate;
    }
}`,
    },
    {
      title: "Response data contract (X++)",
      group: "Build it (X++)",
      explain: [
        "Same pattern as the request, with five fields going back to the caller.",
        "PdfBase64 is a str with no length limit, so it can hold a whole PDF as text.",
        "Status is \"OK\" on success. Message gives a readable summary, such as the date range used.",
        "FileName gives the caller a sensible name to save the PDF under, like Statement_US-001_20261130.pdf.",
      ],
      desc: "What the caller receives. PdfBase64 holds the whole PDF as text.",
      lang: "x++",
      code: `[DataContractAttribute]
class CustStatementResponse
{
    CustAccount custAccount;
    str         fileName;
    str         pdfBase64;
    str         status;
    str         message;

    [DataMemberAttribute('CustAccount')]
    public CustAccount parmCustAccount(CustAccount _custAccount = custAccount)
    {
        custAccount = _custAccount;
        return custAccount;
    }

    [DataMemberAttribute('FileName')]
    public str parmFileName(str _fileName = fileName)
    {
        fileName = _fileName;
        return fileName;
    }

    [DataMemberAttribute('PdfBase64')]
    public str parmPdfBase64(str _pdfBase64 = pdfBase64)
    {
        pdfBase64 = _pdfBase64;
        return pdfBase64;
    }

    [DataMemberAttribute('Status')]
    public str parmStatus(str _status = status)
    {
        status = _status;
        return status;
    }

    [DataMemberAttribute('Message')]
    public str parmMessage(str _message = message)
    {
        message = _message;
        return message;
    }
}`,
    },
    {
      title: "Service class: run the statement as PDF and return it (X++)",
      group: "Build it (X++)",
      explain: [
        "getStatementPdf is the operation callers run. [SysEntryPointAttribute(true)] marks it as a service entry point and makes AX check the caller's security.",
        "Default dates: if ToDate is empty it uses today; if FromDate is empty it uses 1 January of that year (dateStartYr).",
        "Validation: CustTable::exist checks the customer exists in the company the call runs in (curext()). If not, throw error(...) sends a clear error back to the caller.",
        "runStatementToFile creates the standard report controller, turns off the dialog and the \"last used values\", and runs it synchronously, so the code waits for the PDF.",
        "It sets the From and To dates on the report contract. These are the same fields you see on the report dialog.",
        "It adds a range on CustTable.AccountNum so the report only includes this customer. Without it you'd get every customer's statement.",
        "The print settings send the output to a file, in PDF format, at a unique temp path, instead of to the screen.",
        "startOperation() runs the report. When it returns, the PDF exists in the AOS server's temp folder.",
        "fileToBase64AndDelete reads the file as bytes, converts the bytes to Base64 text, and deletes the file so the server doesn't fill up.",
        "Finally the response is filled in (customer, file name, PDF text, status, message) and returned to the caller.",
      ],
      desc: "The core of the integration. Each method has one job: validate, render the report to a temp PDF, and convert it to Base64. Check the contract's parm method names against CustAccountStatementExtContract in your AOT. They can differ between versions and customizations.",
      lang: "x++",
      code: `class CustStatementService
{
    // ---- the service operation --------------------------------------------
    [SysEntryPointAttribute(true)]
    public CustStatementResponse getStatementPdf(CustStatementRequest _request)
    {
        CustStatementResponse response    = new CustStatementResponse();
        CustAccount           custAccount = _request.parmCustAccount();
        TransDate             toDate      = _request.parmToDate()   ? _request.parmToDate()   : systemDateGet();
        TransDate             fromDate    = _request.parmFromDate() ? _request.parmFromDate() : dateStartYr(toDate);
        FilePath              filePath;

        if (!custAccount || !CustTable::exist(custAccount))
        {
            throw error(strFmt("Customer %1 does not exist in company %2.", custAccount, curext()));
        }
        if (fromDate > toDate)
        {
            throw error("FromDate must be on or before ToDate.");
        }

        filePath = CustStatementService::tempPdfPath(custAccount);
        CustStatementService::runStatementToFile(custAccount, fromDate, toDate, filePath);

        response.parmCustAccount(custAccount);
        response.parmFileName(strFmt("Statement_%1_%2.pdf", custAccount,
            date2Str(toDate, 321, DateDay::Digits2, DateSeparator::None,
                     DateMonth::Digits2, DateSeparator::None, DateYear::Digits4)));
        response.parmPdfBase64(CustStatementService::fileToBase64AndDelete(filePath));
        response.parmStatus("OK");
        response.parmMessage(strFmt("Statement %1 to %2", fromDate, toDate));
        return response;
    }

    // ---- 1. run the SSRS report for one customer into a PDF file -----------
    private static void runStatementToFile(CustAccount _custAccount, TransDate _fromDate,
                                           TransDate _toDate, FilePath _filePath)
    {
        CustAccountStatementExtController controller = new CustAccountStatementExtController();
        CustAccountStatementExtContract   contract;
        SRSPrintDestinationSettings       printSettings;
        Query                             query;

        controller.parmReportName(ssrsReportStr(CustAccountStatementExt, Report));
        controller.parmShowDialog(false);
        controller.parmLoadFromSysLastValue(false);
        controller.parmExecutionMode(SysOperationExecutionMode::Synchronous);

        // report parameters - same as the fields on the report dialog
        contract = controller.parmReportContract().parmRdpContract() as CustAccountStatementExtContract;
        contract.parmFromDate(_fromDate);
        contract.parmToDate(_toDate);

        // only this customer
        query = controller.getFirstQuery();
        SysQuery::findOrCreateRange(query.dataSourceTable(tableNum(CustTable)),
                                    fieldNum(CustTable, AccountNum)).value(queryValue(_custAccount));

        // print to a PDF file instead of the screen
        printSettings = controller.parmReportContract().parmPrintSettings();
        printSettings.printMediumType(SRSPrintMediumType::File);
        printSettings.fileFormat(SRSReportFileFormat::PDF);
        printSettings.overwriteFile(true);
        printSettings.fileName(_filePath);

        controller.startOperation();
    }

    // ---- 2. a unique temp file per call -------------------------------------
    private static FilePath tempPdfPath(CustAccount _custAccount)
    {
        str tempFolder;

        new InteropPermission(InteropKind::ClrInterop).assert();
        tempFolder = System.IO.Path::GetTempPath();
        CodeAccessPermission::revertAssert();

        return tempFolder + strFmt("CustStatement_%1_%2.pdf", _custAccount, guid2str(newGuid()));
    }

    // ---- 3. file -> Base64 text, then clean up -----------------------------
    private static str fileToBase64AndDelete(FilePath _filePath)
    {
        System.Byte[] bytes;
        str           base64;

        new InteropPermission(InteropKind::ClrInterop).assert();

        if (!System.IO.File::Exists(_filePath))
        {
            CodeAccessPermission::revertAssert();
            throw error("The statement PDF was not created. Check the Reporting Services configuration.");
        }

        bytes  = System.IO.File::ReadAllBytes(_filePath);
        base64 = System.Convert::ToBase64String(bytes);
        System.IO.File::Delete(_filePath);

        CodeAccessPermission::revertAssert();
        return base64;
    }
}`,
      note: "AX 2012 X++ has no finally block. If the report fails after the file is created, the temp file can stay behind, so clean the AOS temp folder now and then (or add a try/catch that deletes the file and rethrows).",
    },
    {
      title: "Test job (X++)",
      group: "Build it (X++)",
      explain: [
        "Builds a request the same way a caller would: customer US-001, from 1 January 2026 to today.",
        "Calls the service class directly, with no web service yet, so you can debug the logic first.",
        "Shows the result in the Infolog: status, file name and the length of the PDF text. Tens or hundreds of thousands of characters is normal.",
        "Decodes the Base64 back to bytes and saves the PDF to C:\\Temp, so you can open it and check it's the right statement.",
        "Run it again with a customer that doesn't exist. You should see the \"does not exist\" error.",
      ],
      desc: "Run it from the AOT before publishing the service. It also writes the decoded PDF to C:\\Temp so you can open it.",
      lang: "x++",
      code: `static void TestCustStatementPdf(Args _args)
{
    CustStatementService  service  = new CustStatementService();
    CustStatementRequest  request  = new CustStatementRequest();
    CustStatementResponse response;
    System.Byte[]         bytes;

    request.parmCustAccount("US-001");
    request.parmFromDate(mkDate(1, 1, 2026));
    request.parmToDate(systemDateGet());

    response = service.getStatementPdf(request);
    info(strFmt("%1 | %2 | %3 Base64 characters",
                response.parmStatus(), response.parmFileName(), strLen(response.parmPdfBase64())));

    // optional: save the PDF to look at it
    new InteropPermission(InteropKind::ClrInterop).assert();
    bytes = System.Convert::FromBase64String(response.parmPdfBase64());
    System.IO.File::WriteAllBytes(@"C:\\Temp\\" + response.parmFileName(), bytes);
    CodeAccessPermission::revertAssert();
}`,
    },
    {
      title: "AOT setup at a glance",
      group: "Build it (X++)",
      desc: "Everything you create in the AOT for this integration.",
      table: {
        head: ["AOT node", "Name", "Key properties"],
        rows: [
          ["Classes", "CustStatementRequest", "[DataContractAttribute]; parms CustAccount, FromDate, ToDate"],
          ["Classes", "CustStatementResponse", "[DataContractAttribute]; parms CustAccount, FileName, PdfBase64, Status, Message"],
          ["Classes", "CustStatementService", "getStatementPdf marked [SysEntryPointAttribute(true)]"],
          ["Services", "CustStatementService", "Class = CustStatementService; Operations: getStatementPdf; optional Namespace"],
          ["Service groups", "CustStatementServiceGroup", "AutoDeploy = Yes; contains CustStatementService; then Deploy Service Group"],
          ["Security > Privileges", "CustStatementServiceInvoke", "Entry point: ObjectType = ServiceOperation, ObjectName = CustStatementService.getStatementPdf, AccessLevel = Invoke"],
          ["Security > Roles", "(your integration role)", "Contains a duty with the privilege; assigned to the service account user"],
        ],
      },
    },
    {
      title: "SOAP request and response",
      group: "Call it from another system",
      explain: [
        "The Header carries CallContext. Company decides which legal entity the call runs in.",
        "The Body carries the request: CustAccount and the dates, named exactly as in the data contract.",
        "The response Body has the five response fields. PdfBase64 is very long, so here it is shortened with \"…\".",
        "Element names like CustStatementServiceGetStatementPdfRequest come from the service and operation names. Copy the real ones from your WSDL; SoapUI does this for you.",
        "If AX throws an error, you get a SOAP Fault instead of this response, with the error text inside.",
      ],
      desc: "What travels over the wire. Generate the exact shape from your WSDL with SoapUI. Namespaces depend on the service's Namespace property (http://tempuri.org when it is empty).",
      lang: "xml",
      code: `<!-- REQUEST -->
<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">
  <s:Header>
    <h:CallContext xmlns:h="http://schemas.microsoft.com/dynamics/2010/01/datacontracts"
                   xmlns="http://schemas.microsoft.com/dynamics/2010/01/datacontracts">
      <Company>usmf</Company>
      <Language>en-us</Language>
    </h:CallContext>
  </s:Header>
  <s:Body>
    <CustStatementServiceGetStatementPdfRequest xmlns="http://tempuri.org">
      <_request xmlns:b="http://schemas.datacontract.org/2004/07/Dynamics.Ax.Application">
        <b:CustAccount>US-001</b:CustAccount>
        <b:FromDate>2026-01-01</b:FromDate>
        <b:ToDate>2026-11-30</b:ToDate>
      </_request>
    </CustStatementServiceGetStatementPdfRequest>
  </s:Body>
</s:Envelope>

<!-- RESPONSE -->
<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/">
  <s:Body>
    <CustStatementServiceGetStatementPdfResponse xmlns="http://tempuri.org">
      <response xmlns:b="http://schemas.datacontract.org/2004/07/Dynamics.Ax.Application">
        <b:CustAccount>US-001</b:CustAccount>
        <b:FileName>Statement_US-001_20261130.pdf</b:FileName>
        <b:Message>Statement 1/1/2026 to 11/30/2026</b:Message>
        <b:PdfBase64>JVBERi0xLjQKJcfsj6IKNSAwIG9iago8PC9MZW5ndGggNiAwIFIvRmlsdGVyIC9GbGF0ZURlY29kZT4+…</b:PdfBase64>
        <b:Status>OK</b:Status>
      </response>
    </CustStatementServiceGetStatementPdfResponse>
  </s:Body>
</s:Envelope>`,
      note: "An unknown customer returns a SOAP Fault instead, whose detail contains the Infolog text \"Customer … does not exist in company …\".",
    },
    {
      title: "C# client: call the service and save the PDF",
      group: "Call it from another system",
      explain: [
        "CustStatementServiceClient, CallContext and CustStatementRequest are generated by Visual Studio from the WSDL (Add Service Reference).",
        "CallContext.Company = \"usmf\" chooses the company.",
        "client.getStatementPdf(...) sends the request and waits for the reply.",
        "Convert.FromBase64String turns the text back into PDF bytes, and File.WriteAllBytes saves them.",
        "The FaultException catch handles errors thrown in AX, such as an unknown customer, so the program can report them clearly.",
      ],
      desc: "A console app with a Service Reference named CustStatementRef added from the WSDL. The Windows account running it must be an AX user with the integration role.",
      lang: "csharp",
      code: `using System;
using System.IO;
using CustStatementRef;

class Program
{
    static void Main()
    {
        var client = new CustStatementServiceClient();   // endpoint + binding from App.config
        try
        {
            var context = new CallContext { Company = "usmf", Language = "en-us" };
            var request = new CustStatementRequest
            {
                CustAccount = "US-001",
                FromDate    = new DateTime(2026, 1, 1),
                ToDate      = DateTime.Today
            };

            CustStatementResponse response = client.getStatementPdf(context, request);

            byte[] pdf  = Convert.FromBase64String(response.PdfBase64);
            string path = Path.Combine(@"C:\\Statements", response.FileName);
            File.WriteAllBytes(path, pdf);
            Console.WriteLine("Saved " + path + " (" + pdf.Length + " bytes)");

            client.Close();
        }
        catch (System.ServiceModel.FaultException ex)
        {
            Console.WriteLine("AX returned an error: " + ex.Message);   // e.g. customer not found
            client.Abort();
        }
    }
}`,
      note: "With some proxy settings, generated date fields need FromDateSpecified = true. Check the generated CustStatementRequest class.",
    },
    {
      title: "Client App.config: allow large responses",
      group: "Call it from another system",
      explain: [
        "maxReceivedMessageSize and maxBufferSize set the largest reply the client accepts: 52428800 bytes, which is 50 MB.",
        "readerQuotas maxStringContentLength and maxArrayLength set the largest single text value. PdfBase64 is one big text value, so these must be large too.",
        "sendTimeout and receiveTimeout set how long to wait for a big statement: 5 minutes here.",
        "The endpoint address is the AOS server and port from the inbound port's WSDL.",
      ],
      desc: "Without this, the client fails with \"maximum message size quota (65536) exceeded\". 50 MB is generous; adjust it to your largest statement.",
      lang: "xml",
      code: `<system.serviceModel>
  <bindings>
    <netTcpBinding>
      <binding name="NetTcpBinding_CustStatementService"
               maxReceivedMessageSize="52428800"
               maxBufferSize="52428800"
               sendTimeout="00:05:00"
               receiveTimeout="00:05:00">
        <readerQuotas maxStringContentLength="52428800" maxArrayLength="52428800" />
      </binding>
    </netTcpBinding>
  </bindings>
  <client>
    <endpoint address="net.tcp://AOS01:8201/DynamicsAx/Services/CustStatementServiceGroup"
              binding="netTcpBinding"
              bindingConfiguration="NetTcpBinding_CustStatementService"
              contract="CustStatementRef.CustStatementService"
              name="NetTcpBinding_CustStatementService" />
  </client>
</system.serviceModel>`,
    },
    {
      title: "Optional REST wrapper: GET /api/statements/{customerId} returns a PDF",
      group: "Call it from another system",
      explain: [
        "This is a small web API that sits between modern callers and AX.",
        "A caller opens GET /api/statements/US-001?company=usmf in a browser or app.",
        "The API calls the AX SOAP service exactly like the console client does.",
        "It decodes the Base64 and returns the PDF bytes with Content-Type application/pdf, so browsers show it directly.",
        "An unknown customer becomes an HTTP 404 with the AX error message.",
      ],
      desc: "For callers that can't use SOAP (mobile apps, web shops, modern APIs): a small ASP.NET Web API 2 project on a Windows server in the domain. It calls the AX service and returns the PDF directly.",
      lang: "csharp",
      code: `using System;
using System.Net;
using System.Net.Http;
using System.Net.Http.Headers;
using System.ServiceModel;
using System.Web.Http;
using CustStatementRef;

public class StatementsController : ApiController
{
    // GET /api/statements/US-001?company=usmf
    [HttpGet, Route("api/statements/{customerId}")]
    public HttpResponseMessage Get(string customerId, string company = "usmf")
    {
        var client = new CustStatementServiceClient();
        try
        {
            var response = client.getStatementPdf(
                new CallContext { Company = company },
                new CustStatementRequest { CustAccount = customerId });
            client.Close();

            var result = new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new ByteArrayContent(Convert.FromBase64String(response.PdfBase64))
            };
            result.Content.Headers.ContentType = new MediaTypeHeaderValue("application/pdf");
            result.Content.Headers.ContentDisposition =
                new ContentDispositionHeaderValue("inline") { FileName = response.FileName };
            return result;
        }
        catch (FaultException ex)          // business error from AX, e.g. unknown customer
        {
            client.Abort();
            return Request.CreateErrorResponse(HttpStatusCode.NotFound, ex.Message);
        }
    }
}`,
      note: "Protect the API (HTTPS plus authentication, e.g. API keys or Entra ID) and check that the caller may see that customer's statement. Statements contain financial data.",
    },
    {
      title: "How to check it worked",
      group: "Test it and fix problems",
      desc: "Go through these checks in order. Each one proves one more link in the chain.",
      explain: [
        "Report: print the statement manually for the customer. It shows the expected transactions.",
        "Logic: run the TestCustStatementPdf job. The Infolog says OK, and the saved PDF opens.",
        "Deployment: on the AOS, open the WSDL address in a browser. The service description loads.",
        "Security: call it from SoapUI as the integration user. You get a response, not an authorization error.",
        "Result: decode PdfBase64 (or use the C# client). The PDF matches the manual print, for the right customer and dates.",
        "Errors: call it with an unknown customer and with a wrong company. You get a clear error, not a crash or an empty PDF.",
      ],
    },
    {
      title: "Troubleshooting",
      group: "Test it and fix problems",
      desc: "The errors you're most likely to meet when building and running this integration.",
      table: {
        head: ["Symptom", "Likely cause", "Fix"],
        rows: [
          ["Old behaviour after a code change, or \"method not found\"", "CIL not regenerated", "Generate Incremental CIL, redeploy the service group, and refresh the client's service reference"],
          ["\"Maximum message size quota (65536) exceeded\"", "WCF client default limits", "Raise maxReceivedMessageSize and readerQuotas in the client binding"],
          ["Works for admins, fails for the service user", "No privilege for the operation", "Add a ServiceOperation entry point privilege to the user's role"],
          ["\"Customer … does not exist\" for a valid customer", "Wrong company", "Send CallContext.Company, or set the user's default company"],
          ["\"The statement PDF was not created\"", "SSRS not reachable or report error", "Run the report manually; check Report servers setup and the SSRS log"],
          ["PDF shows every customer", "Query range not applied", "Check the range is set on the CustTable data source of the report's query"],
          ["Access denied writing the temp file", "AOS service account rights", "Give the AOS account write access to its temp folder"],
          ["Timeout on big statements", "Long report run", "Raise sendTimeout/receiveTimeout, or limit the date range"],
        ],
      },
    },
  ],
});
