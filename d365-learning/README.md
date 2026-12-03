# D365 F&O Academy

A self-paced learning app for **Microsoft Dynamics 365 Finance & Operations** (Finance and Supply Chain Management). It explains what each module does and walks you through how to use it.

## Features

- **24 modules** in five areas:
  - **Foundations:** Getting started and navigation; Organization and system administration
  - **Finance:** General ledger, Accounts payable, Accounts receivable, Cash and bank, Fixed assets, Budgeting, Invoicing (customer and vendor, with worked examples, vouchers and an AX 2012 tab), E-invoicing
  - **Supply chain:** Product information, Procurement, Sales, Inventory, Warehouse, Production, Master planning
  - **Projects and people:** Project management and accounting, Human resources
  - **Integrations and data:** Integrations and connectors (OData, custom services, business events, the Power Automate / Logic Apps connector, recurring integrations, dual-write); Data export and databases (BYOD to Azure SQL, change tracking, Synapse Link / Fabric, database movement); AX 2012 integrations (AIF custom services, with a worked example: a web service that takes a customer ID and returns the customer account statement as a PDF); AX 2012 invoice integrations (inbound and outbound: AIF invoice export, an outbox with retries, vendor and free text invoice import, a posting-request service and e-invoice status write-back); D365 F&O Statement PDF Service (the same example as a REST/JSON custom service, with an Entra ID token, in-memory PDF rendering and a Logic App wrapper)
- Each module has an **overview**, **key concepts**, **step-by-step how-to guides** with menu paths, **tips**, and a **quiz**.
- **E-invoicing** also has 22 worked **examples** in six parts: how it works and the e-invoice life cycle; PEPPOL/UBL XML and field mapping; country deep dives (Saudi ZATCA Phase 2 with QR, hash chain and invoice types, Egypt ETA, India IRN, upcoming mandates); daily operations, corrections and archiving; project plan, go-live checklist and roles; rejection reasons and an FAQ and an **In AX 2012** tab covering AIF, the XSLT transform, middleware and an X++ QR helper. The integration modules have the same Examples and In AX 2012 tabs (HTTP calls, X++, C#, SQL).
- **End-to-end processes** (Procure-to-Pay, Order-to-Cash, Record-to-Report, Plan-to-Produce) show how the modules connect.
- A **glossary** of every term, with filters
- **Flashcards** for every term (keyboard: Space flips the card, ← → move between cards)
- **Search** across modules, guides and terms
- **Progress tracking** (stored in your browser's localStorage) and **light and dark themes**

## Running it

The app is plain HTML, CSS and JavaScript, with no build step and no dependencies.

- Open `d365-learning/index.html` in a browser, or
- serve the folder: `python3 -m http.server -d d365-learning 8000`, then go to <http://localhost:8000>, or
- publish it with GitHub Pages.

## Installing it on a phone

The app is a Progressive Web App: it gets a home-screen icon, opens full screen, and works offline once it has loaded.

- **iPhone or iPad (Safari):** open the site, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the site, tap **⋮**, then **Install app** (or **Add to Home screen**).

Live site: <https://shana01.github.io/test/d365-learning/>

When you change a cached file, the app shows the update on its next launch. If you add or rename files, bump `CACHE` in `sw.js`.

## Adding or editing content

All learning content is in [`js/data.js`](js/data.js), the Integrations & Data modules are in [`js/data-integrations.js`](js/data-integrations.js), AX 2012 Integrations is in [`js/data-ax2012.js`](js/data-ax2012.js), and the D365 F&O Statement PDF Service is in [`js/data-d365stmt.js`](js/data-d365stmt.js). To add a module, add an object to `D365_MODULES` with these fields:

```js
{
  id: "unique-id",
  name: "Module name",
  area: "finance",            // foundation | finance | scm | projects
  summary: "One-line description",
  overview: ["Paragraph", "..."],
  concepts: [{ term: "Term", def: "Definition" }],
  tasks: [{ title: "Do something", path: "Module > Menu > Page", steps: ["Step 1", "..."], tip: "Optional" }],
  tips: ["..."],
  quiz: [{ q: "Question?", options: ["A", "B", "C"], answer: 1, explain: "Why B is right" }],

  // optional: adds an "Examples" tab
  examples: [{ title: "...", desc: "...", table: { head: [], rows: [[]], foot: [] }, lang: "xml", code: "...", note: "..." }],
  // optional: adds an "In AX 2012" tab
  ax2012: { intro: ["..."], tasks: [/* same shape as tasks */], examples: [/* same shape as examples */], tips: ["..."] },
  // optional: "Related modules" buttons on the Overview tab
  related: ["module-id", "..."],
}
```

The app picks up the new module automatically: home page, glossary, flashcards, search and quiz.

> This is an unofficial study aid. Menu paths follow the standard product but can vary by version and configuration, so always confirm them on Microsoft Learn.
