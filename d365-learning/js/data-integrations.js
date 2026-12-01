/*
 * Integrations & Data: how D365 F&O exchanges data with other systems
 * (APIs, connectors, events, files) and how to get data into your own
 * database (BYOD, Synapse Link / Fabric). Loaded after data.js.
 */

window.D365_AREAS.push({ id: "integration", name: "Integrations & Data", color: "#d97706" });

window.D365_MODULES.push(
  // ======================================================================= INTEGRATIONS & CONNECTORS
  {
    id: "integrations",
    name: "Integrations & Connectors",
    area: "integration",
    summary: "Connect D365 F&O to other systems: OData APIs, custom services, business events, Power Automate / Logic Apps connectors, recurring file integrations and dual-write, including e-invoicing providers.",
    related: ["d365stmt", "ax2012int", "einvoicing", "dataexport", "orgadmin"],
    overview: [
      "Almost every D365 F&O project integrates with something: banks, e-invoicing portals, e-commerce, CRM, warehouses, payroll or a data warehouse. D365 F&O is a cloud service, so you never connect straight to its database. You integrate through supported APIs that run the normal business logic and security.",
      "Most integrations are built on data entities, a business-friendly view over one or more tables (for example CustomersV3 or SalesOrderHeadersV2). The same entity can be used by OData (real-time REST), by the Data management framework (files and packages), by dual-write and by BYOD export.",
      "Choose the pattern by asking three questions. Must the data move in real time or in batches? Who starts it: the other system (pull or push into D365) or D365 (an event)? How much data? A few records per call suits OData or custom services. Thousands of records suit Data management packages or recurring integrations.",
      "All calls from outside are authenticated with Microsoft Entra ID (formerly Azure AD). You register an application in Entra ID, then allow that application in D365 and map it to a D365 user whose security roles control what it can do.",
    ],
    concepts: [
      { term: "Data entity", def: "A view over one or more tables that hides normalization and exposes business fields. It is the building block for OData, Data management, dual-write and BYOD." },
      { term: "Public entity / OData", def: "An entity with IsPublic = Yes is available at https://<environment>/data/<EntitySetName> as a REST/OData v4 endpoint for create, read, update and delete." },
      { term: "Custom service", def: "An X++ class exposed as a service operation at /api/services/<group>/<service>/<operation>. Use it for logic that isn't a simple record (e.g. post an invoice, calculate a price)." },
      { term: "Business event", def: "A notification that D365 sends when something happens (e.g. an invoice is posted or a workflow is approved) to an endpoint such as Service Bus, Event Grid, HTTPS or Power Automate." },
      { term: "Endpoint (business events)", def: "The destination a business event is sent to. Its secret (connection string or URL) is kept in Azure Key Vault." },
      { term: "Fin & Ops Apps connector", def: "The Power Automate / Logic Apps connector for D365 F&O. It has the trigger 'When a Business Event occurs' and actions such as Create, Get, List, Update, Delete and Execute action." },
      { term: "Microsoft Entra application", def: "An app registration (client ID + secret or certificate) used by an external system to get a token. It must also be registered in D365 and mapped to a user." },
      { term: "Data management package API", def: "REST actions (ImportFromPackage, ExportToPackage, GetExecutionSummaryStatus…) to run Data management projects from outside, for large batches." },
      { term: "Recurring integration", def: "A scheduled Data management job that an external system feeds with enqueue and reads with dequeue, through /api/connector endpoints." },
      { term: "Dual-write", def: "Near real-time, two-way synchronization between D365 F&O entities and Dataverse tables (used by Dynamics 365 Sales, Power Apps, etc.)." },
      { term: "Virtual entity", def: "A Dataverse table (mserp_…) that reads D365 F&O data live, without copying it." },
      { term: "Throttling / priority-based throttling", def: "D365 limits how many API requests an integration can make. Too many calls return HTTP 429; the client must wait (Retry-After) and retry." },
      { term: "Synchronous vs asynchronous", def: "Synchronous: the caller waits for the answer (OData, custom service). Asynchronous: the work is queued and the caller checks later (packages, recurring integrations, events)." },
    ],
    tasks: [
      {
        title: "Register an application in Microsoft Entra ID",
        path: "Azure portal > Microsoft Entra ID > App registrations > New registration",
        steps: [
          "Enter a Name such as \"D365 Integration - EInvoice\", choose Single tenant, and select Register.",
          "Copy the Application (client) ID and the Directory (tenant) ID from the Overview page.",
          "Open Certificates & secrets > New client secret, enter a description and expiry, and copy the secret Value immediately. It is shown only once.",
          "Store the secret in Azure Key Vault or your middleware's secret store, never in code or email.",
        ],
        tip: "Use one app registration per integration. Then you can disable or rotate one integration without breaking the others.",
      },
      {
        title: "Allow the application in D365 F&O",
        path: "System administration > Setup > Microsoft Entra applications",
        steps: [
          "Select New.",
          "Paste the Client ID, enter a Name, and select a User ID.",
          "Pick a dedicated integration user (e.g. INT_EINV) whose security roles only allow what the integration needs. Don't use Admin.",
          "Save. Calls from this app now run as that user, in the user's default company unless the request says otherwise.",
        ],
        tip: "If calls return 401 Unauthorized, check that the Client ID is registered here and that the token's scope is your environment URL.",
      },
      {
        title: "Read and create data with OData",
        path: "https://<your-environment>.operations.dynamics.com/data/",
        steps: [
          "Get a token: POST to https://login.microsoftonline.com/<tenant>/oauth2/v2.0/token with grant_type=client_credentials, client_id, client_secret and scope=https://<environment>.operations.dynamics.com/.default.",
          "Send requests with the header Authorization: Bearer <token>.",
          "Read: GET /data/CustomersV3?$top=10&$select=CustomerAccount,OrganizationName. Add cross-company=true to read across legal entities.",
          "Create: POST /data/CustomersV3 with a JSON body. Include dataAreaId to choose the legal entity.",
          "Update: PATCH /data/CustomersV3(dataAreaId='usmf',CustomerAccount='US-999') with only the changed fields.",
        ],
        tip: "Test with Postman (or a similar tool) before writing code. Open /data/$metadata to see every public entity and its fields.",
      },
      {
        title: "Create a flow with the Fin & Ops Apps connector",
        path: "Power Automate (make.powerautomate.com) > Create > Automated cloud flow",
        steps: [
          "Choose the trigger \"When a Business Event occurs\" from the Fin & Ops Apps (Dynamics 365) connector.",
          "Select the Instance (your environment URL), the Category, the Business event and the Legal entity.",
          "Add actions such as \"Get a record\" (read extra data), an HTTP action (call an external API) or \"Update a record\" (write back to D365).",
          "Save. The flow registers itself as a business event endpoint in D365 automatically.",
          "Trigger the event in D365 (e.g. post an invoice) and check the run history in Power Automate.",
        ],
        tip: "Logic Apps uses the same connector. Use Logic Apps for business-critical, high-volume or IT-managed integrations, and Power Automate for departmental automation.",
      },
      {
        title: "Send business events to Azure Service Bus",
        path: "System administration > Setup > Business events > Business events catalog",
        steps: [
          "Create the Service Bus queue in Azure and save its connection string as a secret in Azure Key Vault.",
          "On the Endpoints tab, select New, choose Azure Service Bus Queue, and enter the queue name, the Microsoft Entra application ID and secret that can read Key Vault, the Key Vault DNS name and the secret name.",
          "On the Business event catalog tab, find the event (search for \"invoice\", for example) and select Activate.",
          "Choose the Legal entity and the Endpoint, then select OK.",
          "Use the Active events tab to see what is active, and the Errors tab to see failed sends.",
        ],
        tip: "Business events say that something happened, but carry little data. The receiver usually calls OData to fetch the full record.",
      },
      {
        title: "Set up a recurring file integration",
        path: "Data management workspace > Import (or Export) > Create recurring data job",
        steps: [
          "Create an import project with the entity (e.g. Customers V3) and a source format (CSV, XML or package).",
          "Select Create recurring data job. Enter a Name, the Application ID (from Entra ID), and set the processing recurrence.",
          "Copy the job's ID (activity ID).",
          "The external system uploads files with POST /api/connector/enqueue/<activity ID>?entity=<entity name> and checks the result with /api/connector/jobstatus/<activity ID>?jobId=<job ID>.",
          "For exports, the external system downloads with /api/connector/dequeue/<activity ID> and confirms with /api/connector/ack/<activity ID>.",
        ],
        tip: "Use recurring integrations or the package API for thousands of records. Looping through OData calls for bulk data is slow and gets throttled.",
      },
      {
        title: "Connect to Dataverse with dual-write",
        path: "Data management workspace > Dual-write",
        steps: [
          "Make sure the D365 F&O environment is linked to a Power Platform (Dataverse) environment in the Power Platform admin center.",
          "Open the Dual-write tile and complete the link wizard: choose the Dataverse environment and the legal entities.",
          "Select Apply solution to install the standard table maps (customers, vendors, products, etc.).",
          "Select the maps you need and Run them. Choose Initial sync if data already exists on one side.",
          "Monitor each map's status and the Activity log. Fix errors and rerun.",
        ],
        tip: "Dual-write is for keeping master data in sync with Dataverse apps. Don't use it for bulk or analytics exports; use BYOD, Synapse Link or Fabric for that.",
      },
      {
        title: "E-invoicing through a third-party provider",
        path: "Business events + Logic Apps / Power Automate + OData",
        steps: [
          "Use this pattern when you use an external e-invoicing provider or access point instead of Microsoft's Electronic invoicing service.",
          "Activate an invoice-posted business event to a Service Bus queue (or the Power Automate trigger).",
          "In Logic Apps: receive the event, call OData to read the invoice header and lines, and build the provider's format (or let ER generate the file to Azure Storage).",
          "Call the provider's API to submit, then write back the status, UUID and QR to D365 through a custom entity or custom service.",
          "Log failures to a dead-letter queue and alert someone. Invoices must not silently fail to reach the tax authority.",
        ],
        tip: "If Microsoft's Electronic invoicing service supports your country, prefer it. Microsoft keeps it updated when the law changes.",
      },
    ],
    tips: [
      "Always use a dedicated integration user and app registration per integration, with minimal security roles.",
      "Design for failure: retries with back-off on HTTP 429/5xx, idempotent writes (check whether the record exists before creating it), and dead-letter queues.",
      "Keep secrets in Azure Key Vault and rotate client secrets before they expire. An expired secret is a common cause of a broken integration.",
      "Prefer standard entities. Build custom entities when needed, but don't change standard ones; extend them instead.",
      "Test integrations in a sandbox that is refreshed from production, so that real data volumes and edge cases appear before go-live.",
      "Document each integration: direction, pattern, frequency, owner, error handling and the D365 user it runs as.",
    ],
    quiz: [
      { q: "What is the right way for an external system to read D365 F&O data in real time?", options: ["Connect directly to the production SQL database", "Use the OData endpoint /data/<entity> with an Entra ID token", "Email an Excel file", "Use the Task recorder"], answer: 1, explain: "Production has no direct database access. OData on public data entities is the supported real-time API." },
      { q: "Where do you allow an Entra ID app (client ID) to call D365 F&O?", options: ["Feature management", "System administration > Setup > Microsoft Entra applications", "Number sequences", "Business events catalog"], answer: 1, explain: "The client ID must be registered and mapped to a D365 user on the Microsoft Entra applications page." },
      { q: "Which option lets D365 notify another system when an invoice is posted?", options: ["Business events", "Number sequences", "BYOD", "Batch job history"], answer: 0, explain: "Business events push a notification to an endpoint (Service Bus, Event Grid, HTTPS, Power Automate…)." },
      { q: "You need to import 50,000 customer records every night. Which pattern fits best?", options: ["50,000 OData POST calls", "Data management package API or a recurring integration", "Dual-write", "Manual entry"], answer: 1, explain: "Bulk, asynchronous loads should use Data management packages or recurring integrations." },
      { q: "What does HTTP 429 from D365 mean?", options: ["The record was created", "Too many requests (throttled), so wait and retry", "Wrong password", "Entity not found"], answer: 1, explain: "Throttling returns 429 with Retry-After. Integrations must back off and retry." },
      { q: "Which connector trigger starts a Power Automate flow from D365?", options: ["When a file is created", "When a Business Event occurs", "Recurrence only", "When an email arrives"], answer: 1, explain: "The Fin & Ops Apps (Dynamics 365) connector's trigger is 'When a Business Event occurs'." },
      { q: "In AX 2012, what is the main framework for web-service integrations?", options: ["Business events", "AIF (Application Integration Framework) with inbound/outbound ports", "Dual-write", "OData v4 with write access"], answer: 1, explain: "AX 2012 integrations use AIF services exposed through inbound and outbound ports." },
    ],
    examples: [
      {
        title: "Which integration pattern should I use?",
        desc: "A quick decision table. Most real projects combine several of these.",
        table: {
          head: ["Pattern", "Direction / timing", "Best for", "Volume"],
          rows: [
            ["OData (/data/…)", "In or out, synchronous", "Look-ups, creating or updating a few records from another app", "Low–medium"],
            ["Custom service (/api/services/…)", "In, synchronous", "Running business logic: post, validate, calculate", "Low–medium"],
            ["Business events", "Out, near real time, event-driven", "Telling other systems that something happened (invoice posted, PO confirmed)", "Medium"],
            ["Fin & Ops Apps connector", "In and out, via Power Automate / Logic Apps", "Low-code workflows that combine D365 with email, Teams, SharePoint and APIs", "Low–medium"],
            ["Data management package API", "In or out, asynchronous", "Bulk loads, migrations, nightly files", "High"],
            ["Recurring integration (/api/connector/…)", "In or out, scheduled", "Regular file exchange with an external system", "High"],
            ["Dual-write", "Two-way, near real time", "Master data shared with Dataverse / Dynamics 365 CE apps", "Medium"],
            ["Virtual entities", "Dataverse reads D365 live", "Showing F&O data in Power Apps without copying", "Low"],
            ["BYOD / Synapse Link / Fabric", "Out, scheduled or near real time", "Reporting, analytics and data warehouses", "High"],
          ],
        },
      },
      {
        title: "Get an access token (client credentials)",
        desc: "Every external call starts by getting a token from Entra ID. Replace the values in <…>. The token is valid for about an hour, so cache it and reuse it.",
        lang: "http",
        code: `POST https://login.microsoftonline.com/<tenant-id>/oauth2/v2.0/token
Content-Type: application/x-www-form-urlencoded

grant_type=client_credentials
&client_id=<application-client-id>
&client_secret=<client-secret>
&scope=https://<environment>.operations.dynamics.com/.default

--- Response ---
{
  "token_type": "Bearer",
  "expires_in": 3599,
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOi..."
}`,
      },
      {
        title: "OData: read and create customers",
        desc: "Using the token from the previous example. The legal entity is chosen with dataAreaId (create) or cross-company=true (read across companies).",
        lang: "http",
        code: `### Read 2 customers from all legal entities
GET https://<environment>.operations.dynamics.com/data/CustomersV3?cross-company=true&$top=2&$select=dataAreaId,CustomerAccount,OrganizationName,CustomerGroupId
Authorization: Bearer <access_token>

--- Response ---
{
  "@odata.context": "https://<environment>.operations.dynamics.com/data/$metadata#CustomersV3(dataAreaId,CustomerAccount,OrganizationName,CustomerGroupId)",
  "value": [
    { "dataAreaId": "usmf", "CustomerAccount": "US-001", "OrganizationName": "Contoso Retail San Diego", "CustomerGroupId": "30" },
    { "dataAreaId": "usmf", "CustomerAccount": "US-002", "OrganizationName": "Contoso Retail Los Angeles", "CustomerGroupId": "30" }
  ]
}

### Create a customer in legal entity USMF
POST https://<environment>.operations.dynamics.com/data/CustomersV3
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "dataAreaId": "usmf",
  "CustomerAccount": "US-999",
  "OrganizationName": "Fabrikam Ltd",
  "CustomerGroupId": "30",
  "SalesCurrencyCode": "USD"
}

--- Response: 201 Created (the full record is returned) ---`,
        note: "Filter with $filter=OrganizationName eq 'Fabrikam Ltd'. Read only the fields you need with $select. Large results are paged with @odata.nextLink.",
      },
      {
        title: "Custom service in D365 F&O (X++)",
        desc: "Exposes an operation that returns the e-invoice status of a posted invoice. After building, add the class to a Service (operation getStatus) and a Service group (EInvoiceServices) in Visual Studio.",
        lang: "x++",
        code: `[DataContractAttribute]
class EInvStatusRequest
{
    str invoiceId;

    [DataMemberAttribute('InvoiceId')]
    public str parmInvoiceId(str _invoiceId = invoiceId)
    {
        invoiceId = _invoiceId;
        return invoiceId;
    }
}

class EInvStatusService
{
    public str getStatus(EInvStatusRequest _request)
    {
        CustInvoiceJour jour;

        select firstonly jour
            where jour.InvoiceId == _request.parmInvoiceId();

        if (!jour.RecId)
        {
            throw error(strFmt("Invoice %1 not found", _request.parmInvoiceId()));
        }
        // Read your e-invoice status field / log table here
        return strFmt("Invoice %1 posted on %2", jour.InvoiceId, jour.InvoiceDate);
    }
}

/* Call it:
POST https://<environment>.operations.dynamics.com/api/services/EInvoiceServices/EInvStatusService/getStatus
Authorization: Bearer <access_token>
Content-Type: application/json

{ "_request": { "InvoiceId": "CINV-000123" } }
*/`,
        note: "The JSON property name (_request) must match the X++ parameter name. Use custom services for actions; for plain record CRUD, a data entity with OData is simpler.",
      },
      {
        title: "Business event payload (what the receiver gets)",
        desc: "Every business event has the same envelope fields plus event-specific fields. Check the exact schema in the catalog: select the event and choose Download schema.",
        lang: "json",
        code: `{
  "BusinessEventId": "<event id from the catalog>",
  "BusinessEventLegalEntity": "USMF",
  "ControlNumber": 5637145326,
  "EventId": "8C4B3F2A-6E1D-4F7B-9A2C-0D5E7F1B2C3D",
  "EventTime": "/Date(1764497700000)/",
  "MajorVersion": 0,
  "MinorVersion": 0,
  "InitiatingUserAADObjectId": "{…}",

  "InvoiceId": "CINV-000123",
  "InvoiceAccount": "US-001",
  "InvoiceDate": "/Date(1764460800000)/",
  "InvoiceAmount": 1150.00,
  "CurrencyCode": "USD"
}`,
        note: "The ControlNumber increases with each event, so receivers can detect duplicates or gaps. Events can occasionally arrive twice; process them idempotently.",
      },
      {
        title: "Power Automate flow: posted invoice → e-invoice provider",
        desc: "The outline of a low-code e-invoicing integration using the Fin & Ops Apps connector. Each line is one step in the flow designer.",
        lang: "text",
        code: `1. Trigger   Fin & Ops Apps › When a Business Event occurs
              Instance: https://<environment>.operations.dynamics.com
              Category: Accounts receivable  ·  Event: (invoice posted event)  ·  Legal entity: USMF

2. Action    Data Operation › Parse JSON        (schema = downloaded event schema)

3. Action    Fin & Ops Apps › List items present in table
              Entity: SalesInvoiceHeadersV2 (or your custom entity)
              Filter: InvoiceNumber eq '@{body('Parse_JSON')?['InvoiceId']}'

4. Action    Fin & Ops Apps › List items present in table   (invoice lines)

5. Action    HTTP › POST https://api.<einvoice-provider>.com/v1/invoices
              Body: built from steps 3–4 (Compose / Select actions)

6. Condition status code = 200/201 ?
     Yes → Fin & Ops Apps › Update a record   (save UUID / QR / status on your custom entity)
     No  → Teams/Outlook › notify the AR team  +  Terminate (Failed)`,
        note: "Turn on retries for the HTTP and D365 actions, and put the flow in a Solution so it can be moved between test and production.",
      },
      {
        title: "Recurring integration: send a file to D365",
        desc: "The external system pushes a CSV to a recurring import job. The activity ID is shown on the recurring data job in D365.",
        lang: "http",
        code: `### 1. Enqueue the file
POST https://<environment>.operations.dynamics.com/api/connector/enqueue/<activity-id>?entity=Customers%20V3
Authorization: Bearer <access_token>
Content-Type: text/csv

CUSTOMERACCOUNT,ORGANIZATIONNAME,CUSTOMERGROUPID,SALESCURRENCYCODE
US-1001,Northwind Traders,30,USD
US-1002,Adventure Works,30,USD

--- Response: the message (job) ID, e.g. "{4A1F…}" ---

### 2. Check the status later
GET https://<environment>.operations.dynamics.com/api/connector/jobstatus/<activity-id>?jobId=<message-id>
Authorization: Bearer <access_token>`,
      },
      {
        title: "E-invoicing integration options compared",
        desc: "How the e-invoicing module connects to the outside world, depending on your setup.",
        table: {
          head: ["Option", "How it works", "Who maintains the format", "When to choose"],
          rows: [
            ["Microsoft Electronic invoicing service", "Feature in Globalization Studio; D365 submits and logs automatically", "Microsoft", "Your country is supported. This is the default choice."],
            ["Third-party provider / access point", "Business event → Logic App → provider API → write back via OData", "Provider + your team", "Country not supported, or the group already uses a provider"],
            ["ISV add-on inside D365", "Installed solution with its own setup pages", "ISV", "You want a packaged solution with support"],
            ["AX 2012 (legacy)", "AIF outbound port + XSLT + middleware", "Your team / ISV", "Only until you upgrade to D365"],
          ],
        },
      },
    ],
    ax2012: {
      intro: [
        "AX 2012 runs on-premises (AOS servers + SQL Server). Its integration options differ from D365: there are no business events, no dual-write and no Power Automate connector. Integrations are built with the Application Integration Framework (AIF), the Data Import/Export Framework (DIXF, R3) and, for older solutions, the .NET Business Connector.",
        "AIF exposes services through ports. Basic ports expose system services automatically. Enhanced ports are ones you create, choosing the services, adapter (NetTcp, HTTP via IIS, File system, MSMQ) and processing (transforms, value mapping, document filters). Inbound ports receive data; outbound ports send it.",
        "To connect AX 2012 to modern cloud services (e-invoicing portals, Logic Apps, APIs), you normally add middleware between them: an AIF port or file folder on one side and the cloud API on the other (BizTalk, Logic Apps with the on-premises data gateway, or a custom .NET service).",
      ],
      tasks: [
        {
          title: "Create an inbound port (web service)",
          path: "System administration > Setup > Services and Application Integration Framework > Inbound ports",
          steps: [
            "Select New and enter a Port name (e.g. CustomerIn).",
            "Choose the Adapter: NetTcp (default, for .NET clients on the network) or HTTP (requires AIF web services on IIS, for non-.NET or external callers).",
            "Under Service contract customizations, select Service operations and add operations, e.g. CustCustomerService.create, CustCustomerService.read, CustCustomerService.find.",
            "Under Security, restrict the port to the users and companies that should use it.",
            "Select Activate. Copy the WSDL URI. Callers add it as a service reference, e.g. net.tcp://<AOS>:8201/DynamicsAx/Services/CustomerIn.",
          ],
          tip: "Turn on logging (Troubleshooting > Logging mode) while testing. Then look at the messages under Periodic > Services and AIF > History.",
        },
        {
          title: "Create a custom service (X++)",
          path: "AOT > Classes / Services / Service groups",
          steps: [
            "Create a data contract class with [DataContractAttribute] and parm methods marked [DataMemberAttribute].",
            "Create the service class with public methods marked [SysEntryPointAttribute].",
            "In AOT > Services, create a service, set its Class, and add the operations.",
            "In AOT > Service groups, create a group, add the service, set AutoDeploy = Yes, and right-click > Deploy Service Group.",
            "The service appears as a basic inbound port. Use its WSDL from .NET or middleware.",
          ],
        },
        {
          title: "Bulk import with DIXF (AX 2012 R3)",
          path: "Data import/export framework > Common > Processing group",
          steps: [
            "Set up a Source data format first: Data import/export framework > Setup > Source data formats (e.g. CSV with comma delimiter).",
            "Create a Processing group and select Entities. Add an entity such as Customer, choose the source format and the sample file, then select Generate source mapping.",
            "Select Get staging data to load the file into staging, check it and fix errors.",
            "Select Copy data to target to write the data into AX.",
          ],
          tip: "DIXF is the AX 2012 ancestor of D365's Data management framework. Its entities and staging concept carry over to D365.",
        },
        {
          title: "Publish a read-only OData feed (AX 2012 R2/R3)",
          path: "Organization administration > Setup > Document management > Document data sources",
          steps: [
            "Create a new record: Module, Data source type = Query, and pick an AOT query (e.g. CustTableListPage).",
            "Select Activated.",
            "Read the feed at http://<AOS>:8101/DynamicsAx/Services/ODataQueryService/ (for example from Excel or Power BI).",
          ],
          tip: "AX 2012's OData is read-only. For writes, use AIF services.",
        },
        {
          title: "Call a cloud API from AX 2012 (via middleware)",
          path: "Outside AX: Logic Apps + on-premises data gateway, BizTalk, or a .NET service",
          steps: [
            "Let AX write to a file folder, a staging table or an AIF outbound port.",
            "Install the on-premises data gateway (for Logic Apps) on a server that can reach the folder or SQL.",
            "In the Logic App, use the File System or SQL Server connector through the gateway to pick up the data, then call the cloud API (e.g. an e-invoicing provider).",
            "Write results back to a staging table or an AIF inbound port so users can see them in AX.",
          ],
        },
      ],
      examples: [
        {
          title: "AX 2012: call an AIF service from C#",
          desc: "A .NET client using a service reference generated from the inbound port's WSDL (named CustomerInRef here). The CallContext chooses the company.",
          lang: "csharp",
          code: `using CustomerInRef;   // generated from net.tcp://<AOS>:8201/DynamicsAx/Services/CustomerIn

var client  = new CustomerServiceClient();
var context = new CallContext { Company = "usmf", Language = "en-us" };

// Find customers with AccountNum between US-000 and US-999
var criteria = new QueryCriteria
{
    CriteriaElement = new[]
    {
        new CriteriaElement
        {
            DataSourceName = "CustTable",
            FieldName      = "AccountNum",
            Operator       = Operator.Range,
            Value1         = "US-000",
            Value2         = "US-999"
        }
    }
};

AxdCustomer result = client.find(context, criteria);
foreach (var cust in result.CustTable)
{
    Console.WriteLine(cust.AccountNum);
}
client.Close();`,
          note: "Generated class names depend on your port and service reference name. Run the client as a Windows account that is an AX user and is allowed on the port.",
        },
        {
          title: "AX 2012 vs D365 F&O integration features",
          desc: "Useful when you plan an upgrade. Many AX 2012 integrations must be rebuilt.",
          table: {
            head: ["Need", "AX 2012", "D365 F&O"],
            rows: [
              ["Web service / API", "AIF inbound ports (SOAP)", "OData + custom services (REST/JSON)"],
              ["Bulk data", "DIXF (R3)", "Data management framework + package API"],
              ["Outbound messages", "AIF outbound ports, batch-driven", "Business events, recurring exports"],
              ["Low-code workflow", "Not available", "Power Automate / Logic Apps connector"],
              ["Sync with CRM", "Custom or connector products", "Dual-write, virtual entities"],
              ["Authentication", "Windows / Active Directory", "Microsoft Entra ID (OAuth tokens)"],
              ["Direct SQL access", "Possible (on-premises)", "Not in production; BYOD / Synapse Link / Fabric for data"],
            ],
          },
        },
      ],
      tips: [
        "Inventory all AIF ports and DIXF jobs before an upgrade. Each needs a D365 replacement.",
        "Never write directly to AX tables with SQL. It bypasses business logic, RecId allocation and caches.",
        "Keep AIF batch jobs (AifInboundProcessingService, AifOutboundProcessingService, AifGatewayReceiveService, AifGatewaySendService) running on a schedule, or messages stay queued.",
      ],
    },
  },

  // ======================================================================= DATA EXPORT & DATABASES
  {
    id: "dataexport",
    name: "Data Export & Databases (BYOD)",
    area: "integration",
    summary: "Get D365 F&O data into your own database or data lake for reporting: BYOD to Azure SQL, change tracking, scheduling, Synapse Link / Microsoft Fabric, and database access rules.",
    related: ["integrations", "einvoicing", "orgadmin"],
    overview: [
      "D365 F&O runs on a Microsoft-managed Azure SQL database. In production you can't connect to it directly, and you can't run SQL queries or reports against it. To report on the data with Power BI, SQL or a data warehouse, you export it to a store you own.",
      "Bring your own database (BYOD) exports data entities into your own Azure SQL Database through the Data management framework. You publish the entity schema to your database, then run full or incremental exports on a schedule. It is well-proven and easy to query with SQL.",
      "Azure Synapse Link for Dataverse and Microsoft Fabric link are Microsoft's current recommendations for analytics. They export D365 F&O tables in near real time to a data lake or Fabric OneLake without batch jobs. They replace the older Export to Data Lake feature, which was retired in 2024.",
      "In sandbox (tier 2+) environments you can get temporary SQL access through just-in-time access (for troubleshooting). You can also copy databases between environments with database movement operations (refresh, export to a .bacpac file). This is never possible in production.",
    ],
    concepts: [
      { term: "BYOD (Bring your own database)", def: "Exporting data entities from D365 F&O into an Azure SQL Database that you own, using Data management." },
      { term: "Configure entity export to database", def: "The Data management page where you register the target database (connection string) and publish entities to it." },
      { term: "Publish", def: "Creates the entity's table in the BYOD database so exports have a target." },
      { term: "Full push vs incremental push", def: "Full push deletes and reloads all rows. Incremental push sends only changed rows and needs change tracking on the entity." },
      { term: "Change tracking", def: "An entity setting (primary table, entire entity or custom query) that lets D365 detect changed records for incremental export." },
      { term: "Azure Synapse Link for Dataverse", def: "A continuous export of Dataverse and D365 F&O tables to Azure Data Lake Storage / Synapse for analytics." },
      { term: "Microsoft Fabric link", def: "Links Dataverse and D365 F&O tables into Microsoft Fabric (OneLake) without copying pipelines, for Power BI and analytics." },
      { term: "Entity store", def: "A built-in analytical store that powers embedded Power BI reports and workspaces inside D365." },
      { term: "Database movement", def: "Lifecycle operations such as refreshing a sandbox from production, exporting a sandbox database as a .bacpac, or point-in-time restore." },
      { term: "Just-in-time (JIT) SQL access", def: "Temporary, IP-restricted SQL credentials for a sandbox database, requested from Lifecycle Services (LCS) or the admin center, for troubleshooting." },
    ],
    tasks: [
      {
        title: "Create the Azure SQL Database",
        path: "Azure portal > SQL databases > Create",
        steps: [
          "Choose the Subscription and Resource group. Create a new Server (logical SQL server) in the same Azure region as your D365 environment if possible.",
          "Enter a Database name such as D365BYOD.",
          "Choose a service tier with enough capacity. vCore or DTU tiers both work; size it for your export volume and reporting load.",
          "Under Networking, allow Azure services and resources to access this server (D365 connects from Azure). Add your own IP to the firewall so you can query it.",
          "Create a SQL login for D365 to use (or use the server admin for a first test), and note the server name, database, user and password.",
        ],
        tip: "Use a separate database (or at least a separate schema and login) per D365 environment, so test exports never overwrite production reporting data.",
      },
      {
        title: "Register the database in D365 F&O",
        path: "Data management workspace > Configure entity export to database",
        steps: [
          "Select New.",
          "Enter a Source name (e.g. BYOD-PROD) and a Description. Type = Azure SQL DB.",
          "Paste the Connection string (see the example), then select Validate. It must say the connection succeeded.",
          "Optionally set Create clustered column store indexes (good for large analytical tables) and Enable triggers in target database (if your own SQL needs to react to loads).",
          "Save.",
        ],
        tip: "Validation fails most often because of the Azure SQL firewall or a typo in the server name (it must end in .database.windows.net).",
      },
      {
        title: "Publish entities to the database",
        path: "Data management workspace > Configure entity export to database > Publish",
        steps: [
          "Select your BYOD source and select Publish.",
          "Select the entities to export (e.g. Customers V3, Sales invoice headers V2, General journal account entry). Use the Target entity column to search.",
          "Select Publish. D365 creates one table per entity in your database.",
          "In SQL Server Management Studio or Azure Data Studio, check that the tables exist (e.g. CustCustomerV3Staging).",
        ],
        tip: "If you change an entity (add fields), publish it again so the table gets the new columns.",
      },
      {
        title: "Turn on change tracking (for incremental export)",
        path: "Data management workspace > Data entities",
        steps: [
          "Find the entity (e.g. Customers V3) and select it.",
          "Select Change tracking and choose Enable primary table (changes on the main table only) or Enable entire entity (changes on any table in the entity).",
          "Repeat for each entity you want to export incrementally.",
        ],
        tip: "Enable entire entity catches more changes but costs more performance. For transaction entities, primary table is often enough.",
      },
      {
        title: "Export and schedule",
        path: "Data management workspace > Export",
        steps: [
          "Enter a Group name (e.g. BYOD-Daily).",
          "Select Add entity. Choose the entity, set Target data format = your BYOD source (BYOD-PROD), and set Default refresh type = Incremental push only (or Full push only).",
          "Add the other entities to the same project.",
          "Select Export in batch and set a Recurrence (e.g. every hour or nightly). Select OK.",
          "Check progress in the Data management workspace (Job history) and in System administration > Inquiries > Batch jobs.",
        ],
        tip: "The first incremental run of a new entity does a full push. Plan big initial loads outside working hours.",
      },
      {
        title: "Set up Microsoft Fabric link / Synapse Link",
        path: "Power Apps maker portal (make.powerapps.com) > Tables > Analyze > Link to Microsoft Fabric (or Azure Synapse Link)",
        steps: [
          "Make sure the D365 F&O environment is linked to a Power Platform environment, and that you are a system administrator in both.",
          "Fabric: choose Link to Microsoft Fabric, then select or create the Fabric workspace. For Synapse Link, create the Azure storage account (and Synapse workspace) first, then choose New link.",
          "Add the D365 F&O tables you need. In the table list, select the Finance and operations tables (for example CustInvoiceJour) as well as Dataverse tables.",
          "Save. The tables sync continuously. Then build Power BI reports or SQL queries on top.",
        ],
        tip: "Fabric link and Synapse Link export tables, not entities, so joins and business names are your job (or use a semantic model). BYOD exports entities, which are easier to understand.",
      },
      {
        title: "Copy a sandbox database (database movement)",
        path: "LCS > Environment details > Maintain > Move database (or Power Platform admin center for unified environments)",
        steps: [
          "Refresh database: copy production (or another sandbox) into a sandbox to test with real data. Sensitive settings (batch jobs, email, integrations) should be reviewed after a refresh.",
          "Export database: create a .bacpac of a sandbox and import it into a developer machine's SQL Server.",
          "Point-in-time restore: restore a sandbox (or production via support) to an earlier time.",
        ],
        tip: "After a refresh, disable integrations and batch jobs that could send real emails, payments or e-invoices from the test environment.",
      },
    ],
    tips: [
      "Export only the entities and fields you report on. Exporting everything slows D365 and wastes database cost.",
      "Schedule large BYOD exports outside peak hours. BYOD runs as D365 batch jobs and uses D365 resources.",
      "Give report users a read-only SQL login on the BYOD database, never the login D365 writes with.",
      "For new analytics projects, consider Fabric link first. BYOD is still useful when you need SQL tables shaped like entities.",
      "Remember the data is a copy. BYOD is only as fresh as the last export; Synapse Link and Fabric are near real time.",
    ],
    quiz: [
      { q: "Can you run SQL reports directly against the D365 F&O production database?", options: ["Yes, with the admin password", "No. Export the data with BYOD, Synapse Link or Fabric", "Only on weekends", "Yes, through OData SQL"], answer: 1, explain: "Production SQL isn't accessible. Use BYOD, Synapse Link or Fabric link for reporting data." },
      { q: "Where do you register the Azure SQL connection string for BYOD?", options: ["Feature management", "Data management > Configure entity export to database", "Microsoft Entra applications", "Business events catalog"], answer: 1, explain: "Configure entity export to database is where BYOD sources are created, validated and published." },
      { q: "What does Publish do in BYOD?", options: ["Sends data to Power BI", "Creates the entity's table in your database", "Deletes old data", "Approves the export"], answer: 1, explain: "Publish creates the target schema (tables) in the BYOD database." },
      { q: "What is needed for an incremental push?", options: ["A larger database", "Change tracking enabled on the entity", "A new legal entity", "Dual-write"], answer: 1, explain: "Incremental export relies on change tracking to find changed records." },
      { q: "Which is Microsoft's current recommendation for near real-time analytics on F&O tables?", options: ["Export to Data Lake", "Fabric link / Azure Synapse Link for Dataverse", "Excel exports", "AIF"], answer: 1, explain: "Export to Data Lake was retired. Fabric link and Synapse Link for Dataverse replace it." },
      { q: "In AX 2012 (on-premises), how do you safely report from SQL?", options: ["Update tables directly", "Use a read-only login, filter on DATAAREAID and PARTITION, never write", "Delete old RecIds", "Turn off the AOS"], answer: 1, explain: "Direct read-only SQL is possible on-premises. Filter by company and partition, and never write to AX tables." },
    ],
    examples: [
      {
        title: "BYOD connection string",
        desc: "The format D365 expects in Configure entity export to database. Replace the values in <…>.",
        lang: "text",
        code: `Data Source=<yourserver>.database.windows.net,1433;Initial Catalog=D365BYOD;Integrated Security=False;User ID=<sql-user>;Password=<password>`,
        note: "If you use a password, keep it in a secure place, and change it in D365 when you rotate it. Newer D365 versions can also read the connection string from Azure Key Vault.",
      },
      {
        title: "Create a read-only reporting login (Azure SQL)",
        desc: "Run as the server admin. D365 writes with its own login; report users read with this one.",
        lang: "sql",
        code: `-- In the master database
CREATE LOGIN report_reader WITH PASSWORD = '<strong-password>';

-- In the D365BYOD database
CREATE USER report_reader FOR LOGIN report_reader;
ALTER ROLE db_datareader ADD MEMBER report_reader;`,
      },
      {
        title: "Query exported data in the BYOD database",
        desc: "BYOD tables are named after the entity's staging table, and each has a DATAAREAID column for the legal entity. The example joins customers to their invoices for a monthly sales report.",
        lang: "sql",
        code: `-- Invoiced sales per customer this year, legal entity USMF
SELECT  c.CUSTOMERACCOUNT,
        c.ORGANIZATIONNAME,
        COUNT(*)                     AS Invoices,
        SUM(h.TOTALINVOICEAMOUNT)    AS InvoicedAmount
FROM    dbo.SalesInvoiceHeaderV2Staging AS h
JOIN    dbo.CustCustomerV3Staging       AS c
          ON  c.CUSTOMERACCOUNT = h.INVOICECUSTOMERACCOUNTNUMBER
          AND c.DATAAREAID      = h.DATAAREAID
WHERE   h.DATAAREAID  = 'usmf'
  AND   h.INVOICEDATE >= '2026-01-01'
GROUP BY c.CUSTOMERACCOUNT, c.ORGANIZATIONNAME
ORDER BY InvoicedAmount DESC;`,
        note: "Column names follow the entity fields in upper case. Check them with SELECT TOP 1 * FROM <table> after publishing, because field names vary by version.",
      },
      {
        title: "BYOD vs Synapse Link vs Fabric link vs OData",
        desc: "Choosing the right way to get data out for reporting.",
        table: {
          head: ["Option", "Exports", "Freshness", "Destination", "Good for"],
          rows: [
            ["BYOD", "Data entities", "Scheduled batch (minutes–daily)", "Your Azure SQL Database", "SQL-based reporting with business-friendly tables"],
            ["Azure Synapse Link", "Tables", "Near real time", "Azure Data Lake / Synapse", "Data warehouses, large analytics"],
            ["Microsoft Fabric link", "Tables", "Near real time", "Fabric OneLake", "Power BI and Fabric analytics with little setup"],
            ["OData", "Entities, on request", "Live", "The calling app", "Small, live look-ups. Not for bulk reporting"],
            ["Entity store", "Aggregate measurements", "Scheduled refresh", "Inside D365", "Embedded Power BI workspaces in D365"],
          ],
        },
      },
    ],
    ax2012: {
      intro: [
        "AX 2012 runs on your own SQL Server, so you can read the business database directly. That is convenient for reporting, but you must never write to AX tables with SQL. AX keeps its own record IDs (RecId), caches and business rules, which a direct write would bypass.",
        "AX 2012 also includes OLAP cubes (SQL Server Analysis Services) for BI, deployed with the Analysis Services project wizard. Management Reporter has its own data mart for financial statements. For large reporting needs, companies often build a data warehouse fed by SSIS packages from read-only views.",
        "AX 2012 tables hold every company's data in the same table. Always filter on DATAAREAID (company) and, from R2 on, PARTITION (usually the default partition).",
      ],
      tasks: [
        {
          title: "Create a read-only reporting login",
          path: "SQL Server Management Studio > Security > Logins",
          steps: [
            "Create a login (Windows group preferred, e.g. DOMAIN\\AX-Report-Readers).",
            "Map it to the AX business database (e.g. MicrosoftDynamicsAX) with the db_datareader role only.",
            "Better still: create views in a separate reporting database that select from AX, and grant access only to those views.",
          ],
          tip: "Run heavy queries against a reporting copy (log shipping, an Always On readable secondary, or a nightly restore), not the live AX database.",
        },
        {
          title: "Find the right tables and fields",
          path: "AX client > Tools > Development tools > Application Object Tree (AOT) > Data Dictionary > Tables",
          steps: [
            "Open a form in AX, right-click a field and select Personalize to see the table and field name behind it.",
            "Look the table up in the AOT to see its fields, relations and indexes.",
            "In SQL, tables and columns have the same names in UPPER CASE (e.g. CUSTINVOICEJOUR.INVOICEAMOUNT).",
            "Enum fields are stored as numbers. Check the enum values in the AOT (Data Dictionary > Base Enums).",
          ],
        },
        {
          title: "Deploy the standard BI cubes",
          path: "AX client > Tools > Business intelligence (BI) tools > Analysis Services project wizard",
          steps: [
            "Run the wizard, choose Deploy, and select the standard project (Dynamics AX).",
            "Choose the SSAS server and the languages and currencies.",
            "Process the cubes, then schedule processing with SQL Server Agent.",
            "Use the cubes in Excel PivotTables, SSRS reports or role centers.",
          ],
        },
        {
          title: "Export data with DIXF (AX 2012 R3)",
          path: "Data import/export framework > Common > Processing group",
          steps: [
            "Create a processing group with the entities to export.",
            "Set the target as a file (CSV) and select Export to.",
            "Use it for migrations to D365 too. Many D365 data entities have the same structure as DIXF entities.",
          ],
        },
      ],
      examples: [
        {
          title: "AX 2012: invoice report straight from SQL (read-only)",
          desc: "Customer invoices with the customer's name. In AX 2012, names live in the global address book (DIRPARTYTABLE), linked through CUSTTABLE.PARTY.",
          lang: "sql",
          code: `SELECT  j.INVOICEID,
        j.INVOICEDATE,
        j.INVOICEACCOUNT,
        p.NAME            AS CUSTOMERNAME,
        j.CURRENCYCODE,
        j.SALESBALANCE    AS NETAMOUNT,
        j.SUMTAX          AS VATAMOUNT,
        j.INVOICEAMOUNT   AS TOTALAMOUNT
FROM    dbo.CUSTINVOICEJOUR AS j
JOIN    dbo.CUSTTABLE       AS c
          ON  c.ACCOUNTNUM = j.INVOICEACCOUNT
          AND c.DATAAREAID = j.DATAAREAID
          AND c.PARTITION  = j.PARTITION
JOIN    dbo.DIRPARTYTABLE   AS p
          ON  p.RECID      = c.PARTY
          AND p.PARTITION  = c.PARTITION
WHERE   j.DATAAREAID  = 'usmf'
  AND   j.INVOICEDATE >= '2026-01-01'
ORDER BY j.INVOICEDATE, j.INVOICEID;`,
          note: "Read-only. Never INSERT, UPDATE or DELETE in AX tables with SQL. Use AX forms, X++, AIF or DIXF to change data.",
        },
        {
          title: "AX 2012: a reporting view for e-invoicing follow-up",
          desc: "A view in a separate reporting database that lists invoices from the last 30 days, so a middleware or report can check that each one was sent. Adjust the database name to yours.",
          lang: "sql",
          code: `CREATE VIEW dbo.vw_RecentCustomerInvoices
AS
SELECT  j.DATAAREAID      AS Company,
        j.INVOICEID       AS InvoiceId,
        j.INVOICEDATE     AS InvoiceDate,
        j.INVOICEACCOUNT  AS CustomerAccount,
        j.INVOICEAMOUNT   AS TotalAmount,
        j.SUMTAX          AS VatAmount,
        j.CURRENCYCODE    AS Currency
FROM    MicrosoftDynamicsAX.dbo.CUSTINVOICEJOUR AS j
WHERE   j.INVOICEDATE >= DATEADD(DAY, -30, CAST(GETDATE() AS date));`,
        },
      ],
      tips: [
        "Filter on DATAAREAID and PARTITION in every query, or you will mix companies.",
        "Dates without a time are stored as midnight, and empty dates are stored as 1900-01-01.",
        "Plan the move from direct SQL reporting to BYOD or Fabric before upgrading to D365. Direct SQL won't be available any more.",
      ],
    },
  }
);
