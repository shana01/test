/*
 * D365 F&O Statement PDF Service: the D365 Finance & Operations version of
 * the AX 2012 worked example — a custom service (REST/JSON) that receives a
 * customer account and returns the Customer account statement as a PDF.
 * Loaded after data-ax2012.js.
 */

window.D365_MODULES.push({
  id: "d365stmt",
  name: "D365 F&O Statement PDF Service",
  area: "integration",
  summary: "The D365 F&O version of the AX 2012 example: a REST/JSON custom service that receives a customer ID and returns the Customer account statement as a PDF, secured with Microsoft Entra ID.",
  related: ["ax2012int", "integrations", "ar"],
  overview: [
    "This module builds the same integration as the AX 2012 Integrations module, but for Dynamics 365 Finance & Operations. The caller sends a customer account (and optional dates), D365 runs the standard Customer account statement report for that customer, and the response contains the PDF as Base64 text.",
    "The idea is the same as in AX 2012 (data contracts, a service class, a service and a service group), but almost everything around it is modern. The service is called over HTTPS with JSON at /api/services/<group>/<service>/<operation>, not SOAP. Callers authenticate with a Microsoft Entra ID token, not Windows accounts. The report is rendered straight into memory, so there are no temporary files. And the code is deployed as a package through Lifecycle Services (LCS) or a pipeline, with no CIL step.",
    "Because the service speaks REST/JSON, anything can call it: a web portal, Power Automate or Logic Apps (with the HTTP action), Postman, or any language. The Examples tab includes a Logic App that turns it into a simple \"GET a PDF\" link, replacing the ASP.NET wrapper needed in AX 2012.",
    "Before starting, complete the general setup in the Integrations & Connectors module: register an app in Microsoft Entra ID and add it under System administration > Setup > Microsoft Entra applications, mapped to an integration user.",
  ],
  concepts: [
    { term: "Custom service (D365)", def: "An X++ class whose public methods are published as operations through an AxService and AxServiceGroup, and called with JSON at https://<environment>/api/services/<group>/<service>/<operation>." },
    { term: "Data contract", def: "An X++ class marked [DataContractAttribute] with parm methods marked [DataMemberAttribute('Name')]. It becomes the JSON request or response object." },
    { term: "AxService / AxServiceGroup", def: "The Visual Studio metadata objects that publish the class and its operations. The service group name is part of the URL." },
    { term: "SRSProxy.renderReportToByteArray", def: "Renders an SSRS report straight into a byte array (PDF) in memory, so no file is written. This is the usual D365 way to get a report as bytes." },
    { term: "SrsReportRunService", def: "Prepares the report: it runs the report's data provider (preRunReport) and builds the parameter map from the contract." },
    { term: "Microsoft Entra ID token", def: "Every call carries Authorization: Bearer <token>, obtained with client credentials for scope https://<environment>/.default." },
    { term: "Integration user", def: "The D365 user the Entra app is mapped to. Its roles must include a privilege for the service operation." },
    { term: "Deployable package", def: "The compiled model, deployed through LCS or a build pipeline to sandbox and then production. Code can't be changed directly in production." },
    { term: "Runnable class (job)", def: "A class with a static main method, run from the browser with ?mi=SysClassRunner&cls=<ClassName>. Use it to test logic." },
    { term: "Base64", def: "Text encoding of the PDF bytes so they fit in JSON. The caller decodes it (e.g. Convert.FromBase64String or base64ToBinary() in Logic Apps)." },
  ],
  tasks: [
    {
      title: "Check the report manually first",
      path: "Accounts receivable > Inquiries and reports > Customers > Customer account statement",
      steps: [
        "Run the statement for one customer and a date range, and print to screen. Make sure the output is what the caller expects.",
        "Note which parameters you use (dates, aging, only open transactions, etc.). The service will set the same ones.",
        "In Visual Studio Application Explorer, open CustAccountStatementExtController and CustAccountStatementExtContract. Note the contract's parm method names and check whether the controller sets anything in preRunModifyContract.",
        "If your company uses a customized statement (an extension or another design), use that report name and contract instead.",
      ],
    },
    {
      title: "Create a model and project in Visual Studio",
      path: "Visual Studio (dev VM / cloud-hosted environment) > Extensions > Dynamics 365 > Model Management > Create model",
      steps: [
        "Create a model (e.g. ContosoIntegrations) as an extension model that references ApplicationSuite and ApplicationPlatform (and ApplicationFoundation).",
        "Create a new Finance Operations project in that model, e.g. CustStatementService.",
        "Set the project's model in its properties and use your company prefix (e.g. Contoso) on new objects to avoid name clashes.",
      ],
      tip: "D365 code is always extensions, never changes to Microsoft's objects. A custom service is new code, so it fits naturally in your own model.",
    },
    {
      title: "Create the request and response data contracts",
      path: "Visual Studio > Add > New item > Class",
      steps: [
        "Add the class CustStatementRequest with [DataContractAttribute] and parm methods CustAccount, FromDate and ToDate marked [DataMemberAttribute('<Name>')].",
        "Add the class CustStatementResponse with CustAccount, FileName, PdfBase64, Status and Message.",
        "Build the project (Build > Build solution) to check for errors. See the Examples tab for the code.",
      ],
    },
    {
      title: "Write the service class (render the PDF in memory)",
      path: "Visual Studio > Add > New item > Class (CustStatementService)",
      steps: [
        "Add the public method getStatementPdf(CustStatementRequest _request) returning CustStatementResponse.",
        "Validate: the customer must exist in the current company, and FromDate must be on or before ToDate.",
        "Set up CustAccountStatementExtController with no dialog, the contract dates, a CustTable.AccountNum query range, and print settings File + PDF.",
        "Use SrsReportRunService (preRunReport, createParamMapFromContract) and SRSProxy.renderReportToByteArray to get the PDF as bytes, then System.Convert::ToBase64String.",
        "Fill and return the response. No temporary file is written, so there is nothing to clean up.",
      ],
      tip: "renderReportToByteArray bypasses the controller's startOperation, so code in the controller's preRunModifyContract doesn't run. If the statement needs it, call or copy that logic before rendering.",
    },
    {
      title: "Test with a runnable class",
      path: "Visual Studio > Add > New item > Runnable Class (Job)",
      steps: [
        "Create TestCustStatementPdf, which calls the service class for a customer and sends the PDF to your browser with File::SendFileToUser.",
        "Build, then run it from the browser: https://<environment>/?cmp=usmf&mi=SysClassRunner&cls=TestCustStatementPdf",
        "Check that the downloaded PDF is the right customer's statement. Also test an unknown customer to see the error.",
      ],
    },
    {
      title: "Publish it: AxService and AxServiceGroup",
      path: "Visual Studio > Add > New item > Services > Service / Service Group",
      steps: [
        "Add a Service named CustStatementService. Set Class = CustStatementService. Under Service Operations, add New Service Operation with Name and Method = getStatementPdf.",
        "Add a Service Group named CustStatementServices, set Auto Deploy = Yes, and add a New Service Reference pointing to CustStatementService.",
        "Build. On a development environment the service is available immediately at /api/services/CustStatementServices/CustStatementService/getStatementPdf.",
        "Open https://<environment>/api/services/CustStatementServices in a browser while signed in. It lists your service, which proves it's published.",
      ],
    },
    {
      title: "Secure it: privilege, role and integration user",
      path: "Visual Studio > Add > New item > Security > Security Privilege",
      steps: [
        "Add a privilege, e.g. CustStatementServiceInvoke. Under Entry Points, add an entry point: Object Type = ServiceOperation, Object Name = CustStatementService, Object Child Name = getStatementPdf, Grant = Invoke.",
        "Add the privilege to a new duty and role (e.g. Contoso customer statement integration), or extend an existing role.",
        "After deployment, assign the role to the integration user (System administration > Users > Users).",
        "Make sure the Entra app is registered under System administration > Setup > Microsoft Entra applications and mapped to that user.",
      ],
      tip: "Give the integration user only this role. An admin integration user is a big security risk.",
    },
    {
      title: "Deploy to sandbox and production",
      path: "Azure DevOps build pipeline / Visual Studio > Create deployment package > LCS (or Power Platform admin center)",
      steps: [
        "Check the code into source control (Azure DevOps). Build the model with your build pipeline, or create a deployable package from Visual Studio.",
        "Upload the package to the LCS Asset library and apply it to a sandbox (tier 2) environment. Test the whole flow there with Postman.",
        "After sign-off, schedule the production deployment from the sandbox package.",
        "Repeat the security setup (role assignment, Entra app mapping) in each environment, because user data isn't deployed with code.",
      ],
    },
    {
      title: "Call it and save the PDF",
      path: "Postman / C# / Logic Apps / any HTTP client",
      steps: [
        "Get a token: POST to https://login.microsoftonline.com/<tenant>/oauth2/v2.0/token with client_credentials and scope https://<environment>.operations.dynamics.com/.default.",
        "POST to https://<environment>.operations.dynamics.com/api/services/CustStatementServices/CustStatementService/getStatementPdf with the JSON body {\"_request\": {\"CustAccount\": \"US-001\"}}.",
        "Choose the company with the ?cmp=usmf query parameter on the URL. Without it, the integration user's default company is used.",
        "Read PdfBase64 from the JSON response, decode it, and save or show the PDF.",
        "Test the failure cases: unknown customer, wrong company, user without the role, and expired secret.",
      ],
      tip: "The JSON property name _request must match the X++ parameter name exactly, including the underscore.",
    },
  ],
  tips: [
    "Reuse the Entra app and integration user pattern from the Integrations & Connectors module: one app registration per integration, minimal roles, and secrets in Key Vault.",
    "Keep statements to a sensible date range. Large reports make big responses and can hit request timeouts. For very large outputs, consider asynchronous delivery (e.g. save to Azure Blob storage and return a link).",
    "Return business problems (no transactions, customer blocked) as Status/Message, and throw errors only for real failures. Thrown errors come back as HTTP 500 with the Infolog message.",
    "Add the service to your automated tests (e.g. a SysTest class) so upgrades to new D365 versions don't silently break it.",
    "Statements contain financial data. If a portal shows them to customers, the portal must check that the logged-in customer only gets their own account.",
    "D365 can also email statements to customers without any integration: run the Customer account statement report with the email destination or print management. Build the service only when another system needs the PDF on request.",
  ],
  quiz: [
    { q: "How does an external system call a D365 custom service?", options: ["SOAP over net.tcp with a Windows account", "HTTPS POST with JSON to /api/services/<group>/<service>/<operation> and an Entra ID bearer token", "By writing to the SQL database", "By email"], answer: 1, explain: "D365 custom services are JSON/REST endpoints under /api/services, authenticated with Microsoft Entra ID tokens." },
    { q: "How does the D365 example get the report as a PDF without writing a file?", options: ["Print to screen and screenshot", "SRSProxy.renderReportToByteArray returns the PDF bytes in memory", "Export to Excel", "Use a temp folder like AX 2012"], answer: 1, explain: "renderReportToByteArray renders the SSRS report directly into a byte array." },
    { q: "What replaces 'Generate Incremental CIL' when moving the code to production in D365?", options: ["Nothing is needed", "Building a deployable package and deploying it through LCS or a pipeline (sandbox first)", "Restarting the browser", "Running the job in production"], answer: 1, explain: "D365 code goes through build, deployable package and deployment. You can't change code directly in production." },
    { q: "Which JSON body calls getStatementPdf(CustStatementRequest _request)?", options: ["{\"CustAccount\": \"US-001\"}", "{\"_request\": {\"CustAccount\": \"US-001\"}}", "{\"request\": \"US-001\"}", "<CustAccount>US-001</CustAccount>"], answer: 1, explain: "The top-level property must match the X++ parameter name (_request), and it contains the data contract's members." },
    { q: "How does the caller choose the company?", options: ["A CallContext SOAP header", "The cmp query parameter (e.g. ?cmp=usmf), otherwise the integration user's default company", "It's in the token", "One URL per company is generated automatically"], answer: 1, explain: "Add ?cmp=<company> to the URL, or rely on the mapped user's default company." },
    { q: "The call returns 401 Unauthorized. What do you check first?", options: ["The SSRS report design", "The token: right tenant and scope, and the app registered in Microsoft Entra applications", "The customer's credit limit", "The number sequence"], answer: 1, explain: "401 means authentication failed. Check the token scope and the Entra app registration in D365." },
  ],
  examples: [
    {
      title: "What are we building? (in plain words)",
      group: "Understand it",
      desc: "Before any code, here is what the integration does from the point of view of the people using it.",
      explain: [
        "A system outside D365 (for example a customer portal, a CRM or a Logic App) needs a customer's account statement.",
        "It first signs in to Microsoft Entra ID with its app ID and secret, and gets a token that proves who it is.",
        "It sends D365 one HTTPS request with a small JSON body containing the customer account, for example US-001, and optionally dates.",
        "D365 checks the token, runs as the integration user, and produces the standard Customer account statement for that customer only.",
        "D365 creates the PDF in memory and puts it in the JSON reply as Base64 text. The caller turns the text back into a PDF file.",
        "If something is wrong (an unknown customer, a missing permission, bad dates), the reply is an HTTP error with a clear message.",
      ],
    },
    {
      title: "How the D365 version works",
      group: "Understand it",
      explain: [
        "Step 1 happens outside D365: the caller signs in to Microsoft Entra ID and gets an access token, like a temporary pass.",
        "Step 2 is one HTTPS POST to the service URL, with the token in the header and the request as JSON.",
        "Inside D365: validate, prepare the report, render it to PDF bytes in memory, and convert them to Base64.",
        "The reply is JSON. The caller reads PdfBase64 and decodes it into the PDF file.",
      ],
      desc: "The same request and response as the AX 2012 example, but over HTTPS/JSON with an Entra ID token and no temporary file.",
      lang: "text",
      code: `Caller (portal / Logic App / Postman / any app)
   │  1. POST login.microsoftonline.com/<tenant>/oauth2/v2.0/token   → access_token
   │  2. POST https://<env>.operations.dynamics.com/api/services/
   │           CustStatementServices/CustStatementService/getStatementPdf?cmp=usmf
   │     Authorization: Bearer <access_token>
   │     { "_request": { "CustAccount": "US-001", "FromDate": "2026-01-01T00:00:00", "ToDate": "2026-11-30T00:00:00" } }
   ▼
D365 F&O  (runs as the integration user mapped to the Entra app, in company USMF)
   ├─ validate: customer exists, dates OK
   ├─ CustAccountStatementExtController + contract + CustTable range
   ├─ SrsReportRunService.preRunReport()          → runs the statement's data provider
   ├─ SRSProxy.renderReportToByteArray(PDF)       → PDF bytes in memory (no file)
   └─ System.Convert::ToBase64String(bytes)
   ▼
HTTP 200  { "CustAccount": "US-001", "FileName": "Statement_US-001_20261130.pdf",
            "PdfBase64": "JVBERi0xLjQK…", "Status": "OK", "Message": "…" }
   ▼
Caller decodes PdfBase64 → saves / shows / emails the PDF`,
    },
    {
      title: "AX 2012 vs D365 F&O: the same integration side by side",
      group: "Understand it",
      desc: "What stays the same and what changes when you move the example from AX 2012 to D365.",
      table: {
        head: ["Part", "AX 2012", "D365 F&O"],
        rows: [
          ["Protocol", "SOAP (WCF) over net.tcp or HTTP", "REST, JSON over HTTPS"],
          ["URL", "net.tcp://<AOS>:8201/DynamicsAx/Services/<Port>", "https://<env>/api/services/<Group>/<Service>/<Operation>"],
          ["Authentication", "Windows account that is an AX user", "Microsoft Entra ID token for a registered app mapped to a user"],
          ["Company", "CallContext header", "?cmp=<company> or the user's default company"],
          ["Data contracts", "[DataContractAttribute] / [DataMemberAttribute]", "Same attributes, same code"],
          ["Report to PDF", "Print to a temp file, read, delete", "SRSProxy.renderReportToByteArray, in memory"],
          ["Publishing", "AOT service + service group, Deploy, Generate Incremental CIL", "AxService + AxServiceGroup, build, deployable package"],
          ["Security", "Privilege with a ServiceOperation entry point", "Same: privilege with a ServiceOperation entry point"],
          ["Large responses", "Raise WCF maxReceivedMessageSize on the client", "No WCF limits, but keep within request timeouts"],
          ["REST for other callers", "Build your own ASP.NET wrapper", "Already REST; a Logic App can return the raw PDF"],
        ],
      },
    },
    {
      title: "Before you start: checklist",
      group: "Understand it",
      desc: "Check these first. Each one is a common reason the integration fails later.",
      table: {
        head: ["Check", "Why it matters", "Where to check"],
        rows: [
          ["The report prints for a customer", "The service runs the same report. If it fails manually, it fails in the service.", "Accounts receivable > Inquiries and reports > Customers > Customer account statement"],
          ["A development environment with Visual Studio", "You will create classes, a service and a privilege.", "Cloud-hosted / developer environment (never develop in production)"],
          ["An app registration in Entra ID", "Callers need a client ID and secret to get a token.", "Azure portal > Microsoft Entra ID > App registrations (see Integrations & Connectors)"],
          ["The app is allowed in D365", "D365 must know the client ID and which user it runs as.", "System administration > Setup > Microsoft Entra applications"],
          ["An integration user", "The user's roles decide what the caller may do.", "System administration > Users > Users"],
          ["A sandbox for testing the deployment", "Code reaches production only through a tested package.", "LCS or Power Platform admin center"],
          ["You know the company code", "Customers exist per company. The call names it with ?cmp=.", "Company picker, or Organization administration > Organizations > Legal entities"],
        ],
      },
    },
    {
      title: "Names used in this example",
      group: "Understand it",
      desc: "Every name you'll meet in the code and the URL, and what it is.",
      table: {
        head: ["Name", "What it is", "Yours or standard?"],
        rows: [
          ["CustStatementRequest / CustStatementResponse", "The JSON request and response objects", "Yours (new classes)"],
          ["CustStatementService (class)", "The X++ code that does the work", "Yours (new class)"],
          ["getStatementPdf", "The operation, which is the last part of the URL", "Yours (method on the class)"],
          ["CustStatementService (AxService)", "Publishes the class method. It's the middle part of the URL.", "Yours (Visual Studio > Service)"],
          ["CustStatementServices (AxServiceGroup)", "Groups and deploys the service. It's the first part of the URL.", "Yours (Visual Studio > Service Group)"],
          ["CustStatementServiceInvoke", "Security privilege that allows calling the operation", "Yours (Visual Studio > Security Privilege)"],
          ["_request", "The JSON wrapper property, the same as the X++ parameter name", "Yours (parameter name)"],
          ["CustAccountStatementExt + …Controller / …Contract", "The standard statement report and its classes", "Standard: don't change them"],
          ["?cmp=usmf", "Chooses the company for the call", "Standard URL parameter"],
        ],
      },
    },
    {
      title: "Request and response data contracts (X++)",
      group: "Build it (X++)",
      explain: [
        "The code is identical to AX 2012, so you can copy the classes over.",
        "[DataContractAttribute] marks each class as a message; [DataMemberAttribute('Name')] publishes a field.",
        "In D365 the member names become JSON property names: {\"CustAccount\": \"US-001\"} in the request, and \"PdfBase64\": \"…\" in the response.",
        "Each parm method is both a setter and a getter.",
      ],
      desc: "Same as AX 2012. The member names become the JSON property names. Both classes go in your model.",
      lang: "x++",
      code: `[DataContractAttribute]
public class CustStatementRequest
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
}

[DataContractAttribute]
public class CustStatementResponse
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
      title: "Service class: render the statement to PDF bytes (X++)",
      group: "Build it (X++)",
      explain: [
        "getStatementPdf is the operation. In D365 any public method on the class can be published. Security comes from the privilege, not an attribute.",
        "Dates default to today and to 1 January of that year, using the user's time zone (DateTimeUtil::getToday).",
        "Validation throws error(...) for an unknown customer or for wrong dates. The caller receives HTTP 500 with that message.",
        "renderStatementPdf sets up the standard controller and contract the way the report dialog would: no dialog, the dates, and a CustTable range for this customer.",
        "The print settings say File + PDF. Here they tell the renderer which format to produce; no file is written.",
        "SrsReportRunService.preRunReport runs the report's data provider, which collects the statement lines into temporary tables.",
        "createParamMapFromContract and getParameterValueArray turn the contract into the parameter list SSRS expects.",
        "SRSProxy.renderReportToByteArray asks the report server for the PDF and returns it as bytes in memory.",
        "System.Convert::ToBase64String turns the bytes into text for the JSON response.",
      ],
      desc: "The D365 version of the service. Unlike AX 2012, it renders the report straight into memory with SRSProxy, so there are no temp files and no file permissions to worry about. Check the contract's parm method names against CustAccountStatementExtContract in your version.",
      lang: "x++",
      code: `using Microsoft.Dynamics.AX.Framework.Reporting.Shared.ReportingService;

public class CustStatementService
{
    // ---- the service operation --------------------------------------------
    public CustStatementResponse getStatementPdf(CustStatementRequest _request)
    {
        CustStatementResponse response    = new CustStatementResponse();
        CustAccount           custAccount = _request.parmCustAccount();
        TransDate             today       = DateTimeUtil::getToday(DateTimeUtil::getUserPreferredTimeZone());
        TransDate             toDate      = _request.parmToDate()   ? _request.parmToDate()   : today;
        TransDate             fromDate    = _request.parmFromDate() ? _request.parmFromDate() : dateStartYr(toDate);

        if (!custAccount || !CustTable::exist(custAccount))
        {
            throw error(strFmt("Customer %1 does not exist in company %2.", custAccount, curExt()));
        }
        if (fromDate > toDate)
        {
            throw error("FromDate must be on or before ToDate.");
        }

        System.Byte[] pdfBytes = CustStatementService::renderStatementPdf(custAccount, fromDate, toDate);

        response.parmCustAccount(custAccount);
        response.parmFileName(strFmt("Statement_%1_%2.pdf", custAccount,
            date2Str(toDate, 321, DateDay::Digits2, DateSeparator::None,
                     DateMonth::Digits2, DateSeparator::None, DateYear::Digits4)));
        response.parmPdfBase64(System.Convert::ToBase64String(pdfBytes));
        response.parmStatus("OK");
        response.parmMessage(strFmt("Statement %1 to %2, %3 bytes", fromDate, toDate, pdfBytes.Length));
        return response;
    }

    // ---- run the SSRS statement for one customer, return PDF bytes ---------
    private static System.Byte[] renderStatementPdf(CustAccount _custAccount, TransDate _fromDate, TransDate _toDate)
    {
        CustAccountStatementExtController controller = new CustAccountStatementExtController();
        controller.parmReportName(ssrsReportStr(CustAccountStatementExt, Report));
        controller.parmShowDialog(false);
        controller.parmLoadFromSysLastValue(false);

        SRSReportDataContract reportContract = controller.parmReportContract();

        // report parameters - same as the fields on the report dialog
        CustAccountStatementExtContract contract = reportContract.parmRdpContract() as CustAccountStatementExtContract;
        contract.parmFromDate(_fromDate);
        contract.parmToDate(_toDate);

        // only this customer
        Query query = controller.getFirstQuery();
        SysQuery::findOrCreateRange(query.dataSourceTable(tableNum(CustTable)),
                                    fieldNum(CustTable, AccountNum)).value(queryValue(_custAccount));

        // PDF output settings
        SRSPrintDestinationSettings printSettings = reportContract.parmPrintSettings();
        printSettings.printMediumType(SRSPrintMediumType::File);
        printSettings.fileFormat(SRSReportFileFormat::PDF);

        reportContract.parmReportServerConfig(SRSConfiguration::getDefaultServerConfiguration());
        reportContract.parmReportExecutionInfo(new SRSReportExecutionInfo());

        // run the data provider and build the report parameters
        SrsReportRunService runService = new SrsReportRunService();
        runService.getReportDataContract(reportContract.parmReportName());
        runService.preRunReport(reportContract);
        Map parameterMap = runService.createParamMapFromContract(reportContract);
        ParameterValue[] parameterValues = SrsReportRunUtil::getParameterValueArray(parameterMap);

        // render straight to memory
        SRSProxy proxy = SRSProxy::constructWithConfiguration(reportContract.parmReportServerConfig());
        return proxy.renderReportToByteArray(reportContract.parmReportPath(),
                                             parameterValues,
                                             printSettings.fileFormat(),
                                             printSettings.deviceinfo());
    }
}`,
      note: "If the statement prints the wrong data, compare with CustAccountStatementExtController.preRunModifyContract. This path doesn't call it, so copy any settings it makes into renderStatementPdf.",
    },
    {
      title: "Runnable class to test it (X++)",
      group: "Build it (X++)",
      explain: [
        "Run it from the browser URL shown above. No web service or token is needed.",
        "It calls the service class directly and shows the status, file name and size in the message bar.",
        "File::SendFileToUser downloads the decoded PDF in your browser so you can open it.",
        "Change US-001 to a customer that doesn't exist to see the error.",
      ],
      desc: "Runs the service logic and downloads the PDF in your browser. Start it with https://<environment>/?cmp=usmf&mi=SysClassRunner&cls=TestCustStatementPdf",
      lang: "x++",
      code: `internal final class TestCustStatementPdf
{
    public static void main(Args _args)
    {
        CustStatementRequest request = new CustStatementRequest();
        request.parmCustAccount("US-001");
        request.parmFromDate(mkDate(1, 1, 2026));

        CustStatementResponse response = new CustStatementService().getStatementPdf(request);
        info(strFmt("%1 | %2 | %3 Base64 characters",
                    response.parmStatus(), response.parmFileName(), strLen(response.parmPdfBase64())));

        // download the PDF to check it
        System.Byte[] bytes = System.Convert::FromBase64String(response.parmPdfBase64());
        System.IO.MemoryStream stream = new System.IO.MemoryStream(bytes);
        File::SendFileToUser(stream, response.parmFileName());
    }
}`,
    },
    {
      title: "Visual Studio objects at a glance",
      group: "Build it (X++)",
      desc: "Everything you add to the project for this integration.",
      table: {
        head: ["Object type", "Name", "Key properties"],
        rows: [
          ["Class", "CustStatementRequest", "[DataContractAttribute]; members CustAccount, FromDate, ToDate"],
          ["Class", "CustStatementResponse", "[DataContractAttribute]; members CustAccount, FileName, PdfBase64, Status, Message"],
          ["Class", "CustStatementService", "public method getStatementPdf(CustStatementRequest _request)"],
          ["Service", "CustStatementService", "Class = CustStatementService; Service Operation: Name/Method = getStatementPdf"],
          ["Service Group", "CustStatementServices", "Auto Deploy = Yes; Service reference → CustStatementService"],
          ["Security Privilege", "CustStatementServiceInvoke", "Entry point: ServiceOperation, CustStatementService / getStatementPdf, Grant Invoke"],
          ["Security Duty + Role", "(your integration duty and role)", "Contains the privilege; assigned to the integration user"],
          ["Runnable Class", "TestCustStatementPdf", "For testing only"],
        ],
      },
    },
    {
      title: "HTTP request and response",
      group: "Call it from another system",
      explain: [
        "The first line POSTs to /api/services/<service group>/<service>/<operation>. ?cmp=usmf picks the company.",
        "Authorization: Bearer <token> proves who is calling. The token comes from Entra ID.",
        "The body wraps the fields in _request, the same name as the X++ parameter.",
        "Dates are sent as 2026-01-01T00:00:00.",
        "200 OK returns the response contract as JSON. D365 adds $id, which you can ignore.",
        "Errors return 500 with a Message that contains the X++ error text.",
      ],
      desc: "What the caller sends and receives. Get the token first, as shown in the Integrations & Connectors module.",
      lang: "http",
      code: `POST https://<environment>.operations.dynamics.com/api/services/CustStatementServices/CustStatementService/getStatementPdf?cmp=usmf
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "_request": {
    "CustAccount": "US-001",
    "FromDate": "2026-01-01T00:00:00",
    "ToDate": "2026-11-30T00:00:00"
  }
}

--- Response: 200 OK ---
{
  "$id": "1",
  "CustAccount": "US-001",
  "FileName": "Statement_US-001_20261130.pdf",
  "PdfBase64": "JVBERi0xLjQKJcfsj6IKNSAwIG9iago8PC9MZW5ndGggNiAwIFIvRmlsdGVyIC9GbGF0ZURlY29kZT4+…",
  "Status": "OK",
  "Message": "Statement 1/1/2026 to 11/30/2026, 48213 bytes"
}

--- Unknown customer: 500 Internal Server Error ---
{
  "Message": "An exception occured when invoking the operation - Customer US-XYZ does not exist in company usmf.",
  …
}`,
      note: "To discover the published services and operations, sign in and open GET https://<environment>/api/services, then /api/services/CustStatementServices, and so on.",
    },
    {
      title: "C# client: token + call + save PDF",
      group: "Call it from another system",
      explain: [
        "MSAL (ConfidentialClientApplication) gets the token with the app ID and secret. The scope is your environment URL + /.default.",
        "HttpClient sends the POST with the token in the Authorization header.",
        "The body is built with JsonSerializer as { _request: { CustAccount = \"US-001\" } }.",
        "If D365 returns an error status, the program prints the message and stops.",
        "Otherwise it reads FileName and PdfBase64 from the JSON, decodes the PDF and saves it.",
      ],
      desc: "A .NET console app using MSAL (NuGet: Microsoft.Identity.Client) for the token and HttpClient for the call. Keep the secret out of code, for example in Key Vault or user secrets.",
      lang: "csharp",
      code: `using System;
using System.IO;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.Identity.Client;

class Program
{
    const string Tenant   = "<tenant-id>";
    const string ClientId = "<application-client-id>";
    const string EnvUrl   = "https://<environment>.operations.dynamics.com";

    static async Task Main()
    {
        string secret = Environment.GetEnvironmentVariable("D365_CLIENT_SECRET");

        // 1. token (client credentials)
        var app = ConfidentialClientApplicationBuilder.Create(ClientId)
            .WithClientSecret(secret)
            .WithAuthority("https://login.microsoftonline.com/" + Tenant)
            .Build();
        var token = await app.AcquireTokenForClient(new[] { EnvUrl + "/.default" }).ExecuteAsync();

        // 2. call the custom service
        using var http = new HttpClient { Timeout = TimeSpan.FromMinutes(5) };
        http.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token.AccessToken);

        string body = JsonSerializer.Serialize(new { _request = new { CustAccount = "US-001" } });
        var reply = await http.PostAsync(
            EnvUrl + "/api/services/CustStatementServices/CustStatementService/getStatementPdf?cmp=usmf",
            new StringContent(body, Encoding.UTF8, "application/json"));

        string json = await reply.Content.ReadAsStringAsync();
        if (!reply.IsSuccessStatusCode)
        {
            Console.WriteLine("D365 returned " + (int)reply.StatusCode + ": " + json);
            return;
        }

        // 3. decode and save
        using var doc = JsonDocument.Parse(json);
        string fileName = doc.RootElement.GetProperty("FileName").GetString();
        byte[] pdf = Convert.FromBase64String(doc.RootElement.GetProperty("PdfBase64").GetString());
        File.WriteAllBytes(Path.Combine(@"C:\\Statements", fileName), pdf);
        Console.WriteLine("Saved " + fileName + " (" + pdf.Length + " bytes)");
    }
}`,
    },
    {
      title: "Logic App: turn it into \"GET a PDF\" (no code)",
      group: "Call it from another system",
      explain: [
        "Step 1 gives the Logic App its own URL. Callers add ?customerId=US-001 (and optionally &company=usmf).",
        "Step 2 calls D365 with Active Directory OAuth. The Logic App gets the token for you, using the app ID and secret.",
        "Step 3 converts PdfBase64 back into a file with base64ToBinary() and returns it with Content-Type application/pdf, so a browser shows the PDF directly.",
        "Step 4 handles errors. Set its \"Configure run after\" to \"has failed\" on the HTTP step.",
      ],
      desc: "Replaces the ASP.NET wrapper from the AX 2012 example. Callers open a URL with ?customerId=US-001 and get the PDF back directly. Each line is one Logic App step.",
      lang: "text",
      code: `1. Trigger   Request › When a HTTP request is received        Method: GET
              (the URL includes the query parameters customerId and, optionally, company)

2. Action    HTTP
              Method:  POST
              URI:     https://<environment>.operations.dynamics.com/api/services/CustStatementServices/CustStatementService/getStatementPdf?cmp=@{coalesce(triggerOutputs()?['queries']?['company'], 'usmf')}
              Headers: Content-Type: application/json
              Body:    { "_request": { "CustAccount": "@{triggerOutputs()?['queries']?['customerId']}" } }
              Authentication: Active Directory OAuth
                 Tenant:    <tenant-id>
                 Audience:  https://<environment>.operations.dynamics.com
                 Client ID: <application-client-id>
                 Secret:    (from Key Vault)

3. Action    Response                   (run after HTTP succeeded)
              Status code: 200
              Headers:     Content-Type: application/pdf
                           Content-Disposition: inline; filename="@{body('HTTP')?['FileName']}"
              Body:        @{base64ToBinary(body('HTTP')?['PdfBase64'])}

4. Action    Response                   (run after HTTP failed)
              Status code: 404
              Body:        Customer statement not available`,
      note: "Protect the trigger URL (it contains a signature), or put the Logic App behind Azure API Management with proper authentication. Statements are financial data.",
    },
    {
      title: "How to check it worked",
      group: "Test it and fix problems",
      desc: "Go through these checks in order. Each one proves one more link in the chain.",
      explain: [
        "Report: print the statement manually for the customer. It shows the expected transactions.",
        "Logic: run TestCustStatementPdf from the browser. The PDF downloads and is the right statement.",
        "Publishing: while signed in, open https://<environment>/api/services/CustStatementServices. It lists CustStatementService.",
        "Token and security: in Postman, get a token, then call the operation. You get 200 OK with PdfBase64.",
        "Result: decode PdfBase64. The PDF matches the manual print, for the right customer and dates.",
        "Errors: try an unknown customer (500 with a message), a wrong ?cmp, and a user without the role. Each gives a clear error.",
        "Deployment: repeat these checks in the sandbox after deploying the package, before production.",
      ],
    },
    {
      title: "Troubleshooting",
      group: "Test it and fix problems",
      desc: "The errors you're most likely to meet in D365.",
      table: {
        head: ["Symptom", "Likely cause", "Fix"],
        rows: [
          ["401 Unauthorized", "Wrong token scope/tenant, or app not registered in D365", "Scope must be https://<env>/.default; add the client ID under Microsoft Entra applications"],
          ["403 Forbidden or \"no access\" error", "Integration user lacks the privilege", "Assign the role that contains the ServiceOperation privilege"],
          ["404 on /api/services/…", "Wrong group/service/operation name, or not deployed", "Check names (case-sensitive), browse /api/services, and redeploy the package"],
          ["500 \"Customer … does not exist\"", "Wrong company", "Add ?cmp=<company>, or set the user's default company"],
          ["500 about deserialization", "JSON doesn't match the contract", "Use the _request wrapper and the exact member names; send dates as yyyy-MM-ddT00:00:00"],
          ["PDF contains all customers or wrong data", "Query range or preRunModifyContract logic missing", "Check the CustTable range, and copy the controller's contract logic"],
          ["Timeout on big statements", "Report too large", "Limit the date range, or move to asynchronous delivery (Blob storage + link)"],
          ["Works in dev, fails in sandbox", "Security or Entra setup not done there", "Repeat the role assignment and Entra app mapping in each environment"],
        ],
      },
    },
  ],
});
