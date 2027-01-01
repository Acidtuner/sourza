export type ArticleBucket = "sourcing" | "policy" | "macro";

export type Article = {
  slug: string;
  title: string;
  date: string;
  /** Last substantive edit (YYYY-MM-DD); defaults to `date`. */
  updated?: string;
  summary: string;
  bucket: ArticleBucket;
  /**
   * Paragraphs. A string starting with "## " renders as an H2 subheading.
   * Inline [text](url) renders as a link (http(s), site-relative "/..." or "#...").
   * Plain strings render exactly as before.
   */
  body: string[];
  /**
   * Hero + share-card image, a site path like `/images/articles/<slug>.jpg`
   * (1200x630 JPG in public/images/articles/). Optional: without it the page
   * shows no hero and the share card falls back to the site-wide /og.jpg.
   */
  image?: string;
  /** Plain description of `image` for screen readers. Set whenever `image` is set. */
  imageAlt?: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "dimensional-inspection-report-for-machined-parts",
    title: "Dimensional inspection report for machined parts: what an Indian plant should send before dispatch",
    date: "2027-01-01",
    summary:
      "Send a dimensional inspection report with measured values against drawing tolerances, tied to the revision, PO line and batch, before sealing the crate.",
    bucket: "sourcing",
    body: [
      "Send a dimensional inspection report with measured values against drawing tolerances, tied to the revision, PO line and batch, before sealing the crate. When a Gulf buyer asks for a pre-dispatch inspection report or final inspection report from India, a sheet full of ticks confirms someone looked at the part—it does not show how close a bore, thread or mating face sat to its limit. Plain numbers on one clear sheet save document chases after the consignment has already left the plant.",
      "## What is the difference between a dimensional inspection report and a Mill Test Certificate?",
      "A Mill Test Certificate (MTC) proves what the raw material is; a dimensional inspection report proves what your machines actually cut. An MTC follows the metal—chemical composition, mechanical properties and the heat number—under the certificate type named in the request for quotation (RFQ), such as EN 10204 3.1 ([mill test certificates: ask for EN 10204 3.1 in the RFQ](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). Neither document replaces the other, and neither is a customs paper. Both belong in the quality documents an Indian plant sends with machined parts for the buyer's goods-in team, alongside the commercial invoice, packing list and bill of lading ([export documents for UAE buyers of machined parts](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)).",
      "## Which drawing features and measured values belong on the report?",
      "List every feature the PO or drawing marks as critical, every fit or mating dimension, and any geometric dimensioning and tolerancing (GD&T) callout the buyer asked you to check ([tolerances and GD&T on drawings for machined parts from India](https://sourza.com/resources/tolerances-and-gdt-on-drawings-for-machined-parts-from-india)). For each line, show the ballooned feature number, nominal value, upper and lower tolerance limits, unit, inspection method or instrument type (never a brand requirement unless the PO specifies one), and the actual reading recorded for each inspected piece. If you run lot-by-lot checks on a sample rather than measuring every piece, record the sampling basis agreed in the PO. Where two parties choose attribute sampling indexed by acceptance quality limit (AQL), ISO 2859-1:2026—the third edition published in January 2026, replacing the 1999 edition and its amendments—defines lot-by-lot sampling schemes ([ISO 2859-1:2026](https://www.iso.org/standard/2859-1)). Write down the actual sample count tested, never a vague note saying \"checked\". Flag any out-of-tolerance reading plainly before dispatch instead of leaving it to surface at the buyer's dock.",
      "## How should the report tie back to the drawing revision, PO line and batch or heat number?",
      "Put a traceability header at the top of every page: buyer name, PO number and line item, part number, exact drawing revision letter or number, material grade, lot or batch number, and the raw-material heat number linking straight back to the MTC. If the shipment builds on an earlier pilot run, note whether the same fixtures and setup were used as the approved first article ([first article inspection for machined parts from India](https://sourza.com/resources/first-article-inspection-for-machined-parts-from-india)). A report against an older drawing revision reads as a mismatch, not a pass. Add the inspection date, the name or role of the person who performed the check, and sign-off separate from the machine operator where your quality system requires it. If a dispute ever lands later, both sides go back to the drawing revision on the PO and the agreed report ([rejections in a quote to a Gulf buyer](https://sourza.com/resources/rejections-in-a-quote-to-a-gulf-buyer)). We don't inspect parts, sign off a rejection, or settle the claim. Your plant stays the exporter and keeps its own inspection records.",
      "## When should your plant send the inspection report—before packing or with the shipping documents?",
      "Send the final inspection report for export from India before packing closes, not inside a plastic sleeve buried inside the crate or attached only to the post-sailing invoice email. That lets the buyer raise a question while the parts are still on your shop floor—where rework, re-measurement or a concession note takes hours instead of a return shipment.",
      "Picture this: a crate leaves sealed, the buyer's incoming team finds a surface finish reading missing or a header stamped with the previous drawing revision, and dispatch paperwork stops the lot from being booked in.",
      "Email the PDF copy for review while the parts sit ready to pack, include a printed copy with the shipping documents, and keep the crate hold open until the buyer confirms they have everything agreed in the PO. If you quoted under a payment term such as 30/70 TT, clear paperwork before dispatch keeps both sides aligned on what has been delivered.",
      "In short: Send a dimensional inspection report with measured values against drawing tolerances, tied to the revision, PO line and batch, before sealing the crate. Keep it alongside your MTC and shipping papers so goods-in can check the lot without emailing your shop floor.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "cepa-certificate-of-origin-check-for-uae-buyers",
    title: "CEPA certificate of origin for UAE buyers: what to check before goods sail from India",
    date: "2026-12-30",
    summary:
      "Check the draft CEPA certificate of origin against your invoice, packing list and bill of lading before sailing so mismatches are fixed early.",
    bucket: "policy",
    body: [
      "Check the draft CEPA certificate of origin against your invoice, packing list and bill of lading before sailing so mismatches are fixed early. Ask your Indian plant for a scan of the draft India–UAE CEPA certificate of origin before the shipment sails, and check that the HS code, exporter details, weights and invoice number match the commercial invoice and bill of lading. Under the agreement, the plant applies as exporter through India's online platform at [trade.gov.in](https://www.trade.gov.in/)—covered in our [step-by-step CEPA certificate of origin guide](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step)—while your UAE importer of record presents it at India UAE CEPA customs clearance. Sourza takes no title, holds no funds and books no freight; we don't advise on duty classification or origin determination. Rules change; confirm with your advisor.",
      "## Why should a UAE buyer check the draft CEPA certificate of origin before the vessel sails?",
      "Fixing a draft before the issuing authority seals it takes an edit; fixing a sealed certificate after the ship sails can stall clearance. Under [Chapter 3 of the India–UAE CEPA](https://www.eicindia.gov.in/WebApp1/resources/PDF/India-UAE%20Comprehensive%20Economic%20Partnership%20Agreement.pdf) (Article 3.14), erasures and superimpositions are not allowed on a CEPA certificate of origin for UAE imports. Any change must be struck out, approved and certified by the issuing authority, or replaced with a fresh certificate. The agreement sets issue timing prior to, at, or within five working days of exportation, and each certificate is valid for 12 months from the date of issue for one import only. Reviewing the draft alongside the plant's [export document set](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts) catches typos and missing fields before the plant submits the final filing.",
      "## Which fields on the certificate must match the commercial invoice, packing list and bill of lading?",
      "Line up the draft CEPA certificate field by field against your commercial invoice, packing list and bill of lading. Under Article 3.14 and Annex 3E of the agreement, check these items together: the exporter's name, address and country (plus the manufacturer's details if different); the importer or consignee's name, address and country; transport details matching the vessel or airway bill; item description, marks, package count and HS code; gross weight or other quantity matching the packing list and bill of lading; and the commercial invoice number and date. The certificate must be in English, carry a unique sequential serial number, and bear an authorised signature and official seal once issued. If an intermediary issues the invoice instead of the plant, Article 3.15 requires third-party invoicing to be noted on the certificate with that company's name, address, country, and invoice number and date.",
      "Picture this: a shipment sails with the PO number printed where the commercial invoice number belongs, or a gross weight copied from an older packing draft—your customs broker cannot wave that through without checking whether it triggers a query.",
      "## How do you confirm the HS code and origin criterion with your customs broker?",
      "A draft check catches mismatches, not eligibility. Send the draft certificate, commercial invoice and part description to your customs broker before sailing and ask them to check the India–UAE CEPA certificate of origin on two points: first, that the HS code on the certificate matches the tariff code they will declare at UAE customs, and second, that the origin criterion matches the rule for that HS code. Under Annex 3E overleaf notes, the origin criterion uses the code \"WO\" (wholly obtained) or \"PSR\" (product-specific rule), and you can ask your broker to cross-check the issuing authority's authenticity through the official channel on [trade.gov.in](https://www.trade.gov.in/) once the final certificate is issued. For how the product-specific rules work on machined parts, see our [India–UAE CEPA rules of origin guide](https://sourza.com/resources/india-uae-cepa-rules-of-origin-for-machined-parts) and our note on [CEPA duty on engineering goods](https://sourza.com/resources/india-uae-cepa-duty-on-engineering-goods). Never ask a plant to pick an HS code or origin code to fit a lower rate; confirm the classification and origin basis with your broker and advisor. Rules change; confirm with your advisor.",
      "## What happens at UAE customs if the certificate is missing, late or has a mismatch?",
      "Treat timing and mismatches as clearance risks, not paperwork footnotes. Under Article 3.20, if an importer claims preferential treatment without presenting the original certificate at the time of import declaration, customs may deny preference and require a guarantee or other measure to preserve fiscal interests; where the goods qualified on arrival, the importer may apply for a refund of excess duties within the period set by UAE law. If the certificate missed the five-working-day issue window due to involuntary errors or other valid reasons, Article 3.14(11) allows retrospective issuance up to 12 months from the date of shipment, marked \"ISSUED RETROSPECTIVELY\" with written reasons. If an issued certificate is lost, stolen or destroyed, Article 3.14(12) lets the exporter request a \"CERTIFIED TRUE COPY\" within the original's 12-month validity period. For mismatches, Article 3.14(13) draws a clear line: minor typing or formatting errors do not automatically invalidate a certificate that corresponds to the shipment, whereas discrepancies in authorised signatures or seals are not treated as minor. Under Articles 3.21, 3.22 and 3.25, customs can request verification of authenticity, supporting records or origin determination—and failing to supply records or grant verification access can lead to denial of preference or recovery of unpaid duties.",
      "In short: Check the draft CEPA certificate of origin against your invoice, packing list and bill of lading before sailing so mismatches are fixed early. Confirm the HS code and origin criterion with your customs broker, and keep the final certificate clean and within its 12-month validity. Rules change; confirm with your advisor.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "sourcing-machined-parts-from-india-in-2027",
    title: "Sourcing machined parts from India in 2027: five buyer habits to rethink",
    date: "2026-12-28",
    summary:
      "To shortlist Indian machine shops cleanly in 2027, send complete RFQs, compare landed scope, align export papers early and keep a backup plant.",
    bucket: "sourcing",
    body: [
      "To shortlist Indian machine shops cleanly in 2027, send complete RFQs, compare landed scope, align export papers early and keep a backup plant. Procurement and engineering teams across the UAE and wider Gulf rarely lose weeks on the machining itself. Delays often happen before the purchase order (PO) is raised or after the parts are packed—when an incomplete specification triggers email rounds, quotes arrive on mismatched terms, or export paperwork surfaces at dispatch.",
      "## Why do incomplete RFQs slow down quotes from Indian machine shops?",
      "Sending a part sketch with a quantity and waiting for shops to ask follow-up questions turns every enquiry into rounds of follow-up email. When drawing revision, material grade, tolerances, surface finish, batch size and Incoterm are missing from the first request for quotation (RFQ), each Indian plant fills in the blanks differently ([RFQ for machined parts: what to put in it before you send](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). Moving to a clean, complete brief upfront lets plants quote the same part on the same basis without guessing.",
      "## Why should you compare landed scope instead of unit price alone?",
      "Lining up three PDFs and picking the lowest unit rate often hides what sits outside the line item. One plant may include tooling, mill test certificates (MTCs), split-lot schedules and export packing under DAP, while another quotes FOB with tooling ownership or partial-lot terms left open ([how to compare machined parts quotes from Indian plants](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants); [tooling in quotes from Indian plants](https://sourza.com/resources/tooling-in-quotes-from-indian-plants); [partial shipments to a Gulf buyer](https://sourza.com/resources/partial-shipments-to-a-gulf-buyer)). The plant stays the exporter on record; Sourza takes no title, holds no funds and books no freight. Comparing landed scope on a single checklist keeps the cheapest-looking quote from becoming the most expensive delivery.",
      "Picture this: Plant A quotes a lower unit price on FOB with tooling and export crating listed as extras, while Plant B quotes a higher unit price on DAP with tooling, packing and material certificates included. Until both quotes are placed on the same scope, the unit numbers do not compare.",
      "## When should export documents and CEPA paperwork be agreed?",
      "Treat the commercial invoice, packing list, HS code, wood-packing compliance and preferential origin certificate as part of the PO stage, not a dispatch-day chore ([export documents for UAE buyers of machined parts](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)). If you plan to claim India–UAE CEPA preference, agree early on whether the plant can supply the required Certificate of Origin and supporting declarations ([CEPA Certificate of Origin for exports to the UAE: step by step](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step)). Fixing a mismatched HS code or missing origin document after the container leaves port slows customs clearance and adds storage charges. Rules change; confirm with your advisor.",
      "## Why is relying on a single shop or a PDF brochure risky in 2027?",
      "A long-standing relationship with one reliable machine shop works smoothly until that shop hits a capacity bottleneck, a specialty-alloy delay or an unexpected shutdown. When a buyer has no ranked backup plant ready, a routine repeat order turns into a rushed search from scratch. Relying on glossy PDF company profiles carries a similar blind spot: generic brochures rarely show whether a shop can hold a specific tolerance, run the required machine envelope or handle your batch size. In 2027, Gulf buyers may get steadier lead times by shortlisting plants against a structured capability brief and keeping a ranked backup alongside their primary shop.",
      "In short: To shortlist Indian machine shops cleanly in 2027, send complete RFQs, compare landed scope, align export papers early and keep a backup plant. A clean brief and a ranked plant shortlist cut back-and-forth before the PO is raised.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "quote-validity-on-machined-parts-from-india",
    title: "Quote validity on machined parts from India: how long a price holds and what moves it",
    date: "2026-12-25",
    summary:
      "Check the quote validity date and which inputs it covers—raw material, currency and freight—before you compare bids or raise a PO.",
    bucket: "sourcing",
    body: [
      "Check the quote validity date and which inputs it covers—raw material, currency and freight—before you compare bids or raise a PO. An export quote validity period is not a formality at the bottom of a PDF. It is the window in which the plant can still buy the bar stock, hold machine capacity and honour the rate on paper. When internal sign-off in the Gulf takes longer than that window, a quote that looked firm on the day it arrived can quietly expire before the purchase order (PO) is issued.",
      "## How long does an Indian plant's quote stay valid, and why does it carry an expiry date?",
      "A plant puts an expiry date on a quote because its own input prices carry expiry dates. Steel mills, alloy stockholders and heat-treatment or coating sub-vendors do not hold rates open indefinitely, and machine capacity fills as other orders land. The plant stays the exporter on record; Sourza takes no title, holds no funds and books no freight. Under the default [30/70 TT payment structure](https://sourza.com/resources/payment-terms-in-a-quote-to-a-gulf-buyer), a plant may wait until the PO and the 30% advance arrive before locking raw material, rather than on the day it sends a quote. Ask every plant to state an exact calendar expiry date on the quote, and check whether the quoted lead time starts from PO and advance receipt rather than from the quote date ([lead time in a quote to a Gulf buyer](https://sourza.com/resources/lead-time-in-a-quote-to-a-gulf-buyer)).",
      "## Which inputs move a machined-part price between quote and PO: raw material, currency or freight?",
      "Three inputs move a quote between submission and PO: raw material, currency and freight. First, bar stock, forgings and castings can reprice when alloy surcharges or stockholder lists change; if a plant includes a raw material price escalation clause in the quote, ask which input it tracks and what triggers a revision. Second, a quote priced in USD or AED reflects an exchange-rate assumption against the Indian rupee. Financial Benchmarks India Ltd (FBIL) publishes daily USD/INR and AED/INR reference rates at 1:00 PM IST on Mumbai business days ([FBIL Reference Rate methodology](https://www.fbil.org.in/uploads/FBIL_REFERENCE_RATE_FINAL_fa318d5727.pdf); [FBIL press release on AED/INR Reference Rate](https://www.fbil.org.in/uploads/Press_Release_14_Publication_of_AEDINR_and_IDRINR_Reference_Rate_December_19_2025_894858b1b4.pdf)), so if a quote links price adjustments to currency, ask which published benchmark and reference date it uses. Third, freight and cargo insurance move only when the plant is quoting CIF or DAP; under FOB, ocean freight sits outside the plant's price ([FOB vs CIF vs DAP for machined parts from India](https://sourza.com/resources/fob-vs-cif-vs-dap-for-machined-parts-from-india)). Confirm contract wording with your advisor.",
      "## What should you check when one plant's validity window is much shorter or longer than another's?",
      "When you are comparing quotes from Indian plants, a shorter validity window is not automatically a red flag, and a longer one is not automatically safer ([how to compare machined parts quotes from Indian plants](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)). A short window can simply reflect a tight stockholder quote on a specialty alloy, while a long window may carry a buffer already baked into the unit price or a raw material price escalation clause tucked into the fine print. Read the notes below the price table on both quotes before you line them up.",
      "Picture this: Plant A quotes a lower unit price with a short validity window and fixed raw material within that window, while Plant B quotes a longer validity window with a note that alloy prices are subject to revision at PO date. Until you ask both plants what is fixed and what floats, the two numbers are not on the same footing.",
      "## How do you ask for a requote or extension without restarting the whole RFQ?",
      "If your internal approval slips past the expiry date, do not resend the whole request for quotation (RFQ) package as if it were a new enquiry. Reply on the same quote reference, confirm that the drawing revision, material grade, quantity and delivery term have not changed, and ask the plant to either extend the validity date in writing or reprice only the line that moved—raw material, currency or freight. Keep the original quote checklist intact so the plant does not have to re-read the entire specification ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)). When the revised quote comes back, match the new validity date against your own PO approval calendar before you close the comparison. Confirm contract wording with your advisor.",
      "In short: Check the quote validity date and which inputs it covers—raw material, currency and freight—before you compare bids or raise a PO. Ask each plant to name an exact expiry date, state what is fixed versus subject to revision, and confirm any extension in writing on the same quote reference.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "gst-on-export-quotes-to-a-gulf-buyer-zero-rating-and-the-lut",
    title: "GST on export quotes to a Gulf buyer: zero-rating and the LUT",
    date: "2026-12-23",
    summary:
      "Export of machined parts outside India is a zero-rated supply under Section 16 of the IGST Act, 2017, so do not add Indian GST to a Gulf buyer's quote.",
    bucket: "policy",
    body: [
      "Export of machined parts outside India is a zero-rated supply under Section 16 of the IGST Act, 2017, so do not add Indian GST to a Gulf buyer's quote. Under Section 16 of the Integrated Goods and Services Tax (IGST) Act, 2017 ([India Code, IGST Act 2017](https://www.indiacode.nic.in/handle/123456789/2251)), if your plant plans to export without paying IGST upfront, file a Letter of Undertaking (LUT) in Form GST RFD-11 on the Goods and Services Tax (GST) portal before the goods leave the shop floor, and state clearly in the quote that the export price excludes Indian GST. Rules change; confirm with your advisor.",
      "## Why should an export quote state its GST treatment upfront?",
      "A Gulf buyer reading a quote from an Indian plant expects an export price, not a domestic tax line. When a plant that mainly supplies Indian buyers copies its domestic quote sheet, an extra tax line either makes the quote look high against other bids or triggers a round of emails over what is actually payable ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)). Your plant stays the exporter on record; Sourza takes no title, holds no funds, and books no freight. Saying plainly on the quote that the supply is an export outside India and carries no Indian GST removes that ambiguity before the purchase order is raised. Keep the tax line separate from any export incentive line as well ([RoDTEP in export quotes](https://sourza.com/resources/rodtep-in-export-quotes)).",
      "## What does the LUT do, and when do you need to file it?",
      "Under the GST portal rules for Form GST RFD-11, a registered Indian exporter supplying goods outside India without payment of IGST must furnish an LUT on the GST portal prior to export ([GST Portal FAQ on Form GST RFD-11](https://tutorial.gst.gov.in/userguide/refund/Furnishing_of_Letter_of_Undertaking_for_Export_of_Goods_or_Services.htm)). Filing is done online under Services > User Services > Furnish Letter of Undertaking (LUT) using the authorised signatory's Digital Signature Certificate (DSC) or Electronic Verification Code (EVC), and the portal issues an Application Reference Number (ARN) and PDF acknowledgement ([GST Portal manual for Form GST RFD-11](https://tutorial.gst.gov.in/userguide/refund/Furnishing_of_Letter_of_Undertaking.htm)). An LUT is filed per financial year and moves to Expired status at the end of that financial year. If your order ships in April and your previous year's LUT expired on 31 March, you need the new year's LUT filed before dispatch.",
      "## What belongs on the export invoice and dispatch file?",
      "Keep the LUT acknowledgement in the same export folder as the commercial invoice, packing list, and shipping bill ([export documents for UAE buyers of machined parts](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)). Your export invoice and shipping bill need to match the zero-rated route you are using, whether under LUT without payment of IGST or, where eligible, with payment of IGST. Check the exact invoice wording and any export-timeline conditions with your chartered accountant or GST advisor before the first shipment leaves, and keep the ARN handy for your customs house agent.",
      "Picture this: a shop quotes a UAE buyer in March, finishes machining in early April, and hands the crate to its customs broker with last year's LUT number on the invoice. The shipment stalls at customs clearance while the plant rushes to file the new financial year's Form GST RFD-11. Filing before the financial year turns avoids that hold.",
      "## Does Indian GST cover the buyer's import taxes in the Gulf?",
      "No. Zero-rating under Indian GST applies only to Indian tax on the export leg. Import duty, customs clearance charges, and local Value Added Tax (VAT) in the destination country sit under the [Incoterm](https://sourza.com/resources/fob-vs-cif-vs-dap-for-machined-parts-from-india) agreed in the quote and purchase order, not under Indian GST. State the Incoterm on the quote alongside the currency and payment terms ([payment terms in a quote to a Gulf buyer](https://sourza.com/resources/payment-terms-in-a-quote-to-a-gulf-buyer)), so neither side confuses Indian export tax with destination import charges. Whether to export under LUT or another permitted route, and how to handle input tax credit, are tax decisions for your own business. Rules change; confirm with your advisor.",
      "In short: Export of machined parts outside India is a zero-rated supply under Section 16 of the IGST Act, 2017, so do not add Indian GST to a Gulf buyer's quote. File Form GST RFD-11 (LUT) on the GST portal for the active financial year before dispatch, match the route on your export invoice, and confirm the current rules with your advisor.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "tooling-in-quotes-from-indian-plants",
    title: "Tooling in quotes from Indian plants: who pays, who owns it and where it stays",
    date: "2026-12-21",
    summary:
      "Ask each Indian plant to show tooling as a separate one-time line, so quotes compare on the same basis.",
    bucket: "sourcing",
    body: [
      "Ask each Indian plant to show tooling as a separate one-time line, so quotes compare on the same basis. Agree in the purchase order (PO) who owns it once it is paid for, where it is kept and how it is returned. Tooling is the line nobody reads until the repeat order, or the day you want to move the part. By then it's an argument, not a line item.",
      "## What counts as tooling on a machined part: fixtures, special cutters and gauges?",
      "On a machined part, tooling means the items made or bought for your part alone. Fixtures that hold it on the machine. Special cutters or form tools for a profile a standard tool can't cut. Gauges that check a feature on the shop floor. Standard cutters, inserts and general measuring instruments are the plant's running cost, not tooling. Programming and setup sit in between: one plant lists them, another doesn't. Ask whether programming and setup are charged once or folded into the unit price, and list them apart from the tooling items. Ask the plant to name each tooling item in the quote. \"Tooling: included\" doesn't tell you whether a fixture exists.",
      "## Should tooling be a separate line in the quote or spread across the part price?",
      "Ask for a separate line. One plant puts a fixture into a one-time charge; another spreads it across the unit price. Neither is wrong, but you can't compare them until both sit on the same basis ([how to compare machined parts quotes from Indian plants](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)). A separate line also tells you what you've already paid for when the order repeats: tooling charged once shouldn't come back in the repeat price. If a plant prefers to spread it, ask over what quantity, and what happens if you order less. Put the request in the request for quotation (RFQ) itself, next to quantity and drawing revision ([what to put in an RFQ](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). Ask the quote to say when the tooling charge falls due: with the 30% advance on the default 30/70 TT, or invoiced on its own ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)).",
      "Picture this: two Indian plants quote the same bracket. One shows a fixture as a one-time line and a lower unit price. The other shows a unit price only. Work out both totals at the quantity you'll actually order, with the first plant's fixture line included, before you compare. Then ask the second plant whether its price carries a fixture, and who would own it.",
      "## Who owns the tooling once it's paid for, and what should the PO say about it?",
      "Paying for tooling and owning it are the same thing only if the paper says so. Write it into the PO: who owns each listed item once the charge is paid, that it is used only for your parts, that the plant keeps it in working order, and who pays to repair or replace it when it wears out. Keep a tooling list both sides sign, and ask the plant to mark each item as yours where it can. If the plant designed the fixture, say whether its drawing comes with it. Confirm the contract wording with your advisor.",
      "## Where is the tooling kept, and what happens to it if you move the part to another plant?",
      "The tooling stays at the plant that uses it, so the PO should say where it is stored, how long it is kept after the last order, and how it comes back. Agree the return terms before the first part ships: notice period, who packs it, who pays the freight, and on which Incoterm. A fixture proven at one plant still has to prove itself at the next. Plan a fresh first article there and tell the new plant before it quotes ([first article inspection](https://sourza.com/resources/first-article-inspection-for-machined-parts-from-india)).",
      "In short: Ask each Indian plant to show tooling as a separate one-time line, so quotes compare on the same basis. Agree in the PO who owns it once it is paid for, where it is kept and how it comes back if you move the part.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "partial-shipments-to-a-gulf-buyer",
    title: "Partial shipments to a Gulf buyer: how to state split deliveries in your quote",
    date: "2026-12-18",
    summary:
      "If you may ship an order in lots, put each lot's quantity, date, Incoterm, documents and payment trigger in the quote.",
    bucket: "sourcing",
    body: [
      "If you may ship an order in lots, put each lot's quantity, date, Incoterm, documents and payment trigger in the quote. Keep the same Incoterm for every lot, and send each lot with its own invoice and packing list. A buyer who reads \"partial shipments allowed\" and nothing else can't plan stores, a customs broker or payments around it. Write the lots into the quote, then into the purchase order (PO), before anyone cuts metal.",
      "## When does a split delivery make sense, and who should propose it?",
      "It can make sense when the order is more than one batch on your machines, when material reaches you in stages, or when the buyer needs some parts on site before the full quantity is ready. Either side can propose it. If the request for quotation (RFQ) gives one date for the whole quantity and you can only meet it in two lots, say so in the quote, not after the PO. Give a date for each lot and say when the clock starts for each, as you would for a single [lead time](https://sourza.com/resources/lead-time-in-a-quote-to-a-gulf-buyer). If the RFQ says no partial shipments, quote one lot, or ask before you quote.",
      "Picture this: an RFQ asks for 400 flanges by one date, but your plant can finish 200 in four weeks and the other 200 four weeks later. You quote two lots, each with its own dispatch date and the same Incoterm. The buyer can then accept the plan or push back before the PO, not after.",
      "## What should the quote say: quantities, dates and Incoterm per lot?",
      "Give one line per lot in the quote: lot number, part number, quantity, dispatch date, and the Incoterm with its named place. Keep the Incoterm the same for every lot unless both sides agree otherwise in writing, so delivery ends at the same point each time ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)). Say whether the price per piece is the same across lots, and whether packing and freight are charged per lot. Say what happens if one lot slips: does the next lot move with it, or keep its date? The plant stays the exporter for every lot.",
      "## How do partial shipments change the export documents?",
      "Each lot leaves as its own shipment, so plan for each lot to carry its own commercial invoice, packing list and transport document, with lot quantities that add up to the PO ([export documents for UAE buyers](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)). If the buyer claims the India\u2013UAE CEPA preference, plan one certificate of origin per lot. The agreement says the certificate \"shall be valid for only one import and shall include one or more products\", and that the number and date of the commercial invoice go in the box reserved for them (Article 3.14, paragraphs 5 and 6). So the plant applies on eCoO 2.0 against each lot's own invoice ([CEPA certificate of origin, step by step](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step)). Rules change; confirm with your advisor.",
      "## How do payment terms and a letter of credit treat partial shipments?",
      "On the default 30/70 TT, tie each payment to a named event. One way to write it: 30% advance by TT on the PO for the whole order, then 70% of each lot's value by TT against a copy of that lot's bill of lading ([payment terms in a quote to a Gulf buyer](https://sourza.com/resources/payment-terms-in-a-quote-to-a-gulf-buyer)). If the buyer pays by letter of credit (LC) and the credit says it is subject to UCP 600, article 31(a) reads: \"Partial drawings or shipments are allowed.\" The credit can still modify or exclude that (article 1), so read its partial-shipment field. Under article 31(b), goods shipped on the same means of conveyance for the same journey and destination are not treated as a partial shipment, even if they travel on more than one transport document. If it sets instalments within given periods and one is not shipped in its period, article 32 says the credit \"ceases to be available for that and any subsequent instalment.\" Match the lot dates in your quote to the dates in the credit before you accept it. Confirm with your bank or advisor.",
      "In short: If you may ship an order in lots, put each lot's quantity, date, Incoterm, documents and payment trigger in the quote. Give each lot its own invoice, packing list and, where CEPA applies, certificate of origin, and tie each payment to a named event for that lot.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "tolerances-and-gdt-on-drawings-for-machined-parts-from-india",
    title: "Tolerances and GD&T on drawings for machined parts from India: what to state so every quote matches",
    date: "2026-12-17",
    summary:
      "Put every tolerance that matters on the drawing, and name the general tolerance and GD&T standard with their editions.",
    bucket: "sourcing",
    body: [
      "Put every tolerance that matters on the drawing, and name the general tolerance and GD&T standard with their editions. Mark the critical features, so every Indian plant quotes against the same part. A title block that says \"general tolerances apply\" and names no standard leaves each plant to fill the gap its own way. The gaps come back as prices that don't compare.",
      "## Which tolerances should be on the drawing, and which can a general tolerance note cover?",
      "Anything that decides fit or function gets its own tolerance: bores, shaft diameters, mating faces, hole positions. The general note covers the rest, and it should name the standard and the class. ISO 2768:2026, published in November 2026, replaced ISO 2768-1:1989 for general tolerances on linear and angular sizes. It covers sizes, not distances. General geometrical tolerances, once in ISO 2768-2:1989, now sit in ISO 22081:2021. If your drawings still cite the 1989 parts, say in the RFQ which edition applies, so nobody reads your class against a different table ([what to put in an RFQ for machined parts](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)).",
      "## Which GD&T standard is the drawing to, and why should the RFQ say so?",
      "There are two systems. ISO 1101:2017 sets the ISO symbol language for tolerances of form, orientation, location and run-out. ASME Y14.5-2018, reaffirmed in 2024, is the ASME standard for dimensioning and tolerancing, with its own rules and defaults. Many symbols look alike. The rules behind them are set separately. So put the standard and its edition on the drawing, or in the RFQ if the drawing doesn't say. Then check the datums. On the ISO side, datums and datum systems are covered by [ISO 5459:2024](https://www.iso.org/standard/87855.html). A feature control frame that points at a datum nobody can locate on the part gets measured from wherever the inspector decides.",
      "## Which features are critical, and how should the drawing or RFQ mark them?",
      "Mark them on the drawing and list them in the RFQ. A plant may price tolerance feature by feature. A tight tolerance on a face that doesn't need it costs you on every quote; a loose one on a face that does costs you at assembly. Ask each plant to say, before it quotes, which tolerances it can't hold with its current process. That conversation is cheaper now than after the first article. Then the quotes you compare hold the same drawing ([how to compare machined parts quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)).",
      "## How will the plant measure the tolerances, and what should the inspection report show?",
      "Ask in the RFQ, and have the answer in the quote. For each critical feature, the report shows the drawing callout, the measured value and the method or instrument type. Not ticks. On the first article, every dimension and callout on the drawing ([first article inspection](https://sourza.com/resources/first-article-inspection-for-machined-parts-from-india)); on batches, the critical features at the sampling you agreed. Where a face also has a finish callout, put it in the same report ([surface finish and coating](https://sourza.com/resources/surface-finish-and-coating-on-machined-parts-from-india)). The plant stays the exporter and answers for the part it ships against the drawing you sent.",
      "Picture this: two plants quote the same bracket, and one price is well below the other. The cheaper plant read the bolt-hole positions from the bottom edge. Your engineer meant a datum on the back face, but it was never marked on the drawing. Both readings fit the drawing. The drawing didn't say which reading you meant.",
      "In short: Put every tolerance that matters on the drawing, and name the general tolerance and GD&T standard with their editions. Mark the critical features, and ask for measured values against each in the inspection report.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "payment-terms-in-a-quote-to-a-gulf-buyer",
    title: "Payment terms in a quote to a Gulf buyer: how to state advance, balance and letter of credit",
    date: "2026-12-17",
    summary:
      "A quote to a Gulf buyer should state the payment terms in one line, such as 30/70 TT, and what triggers each payment.",
    bucket: "sourcing",
    body: [
      "A quote to a Gulf buyer should state the payment terms in one line, such as 30/70 TT, and what triggers each payment. Those terms belong with the Incoterm, the currency and the validity date you already state ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)). On the default 30/70 telegraphic transfer (TT), that means 30% advance by TT and 70% by TT against a copy of the bill of lading, or before dispatch, written so the buyer knows what starts each payment before the purchase order (PO). Write the line into the quote, then into the PO, while both sides are still reading the same document.",
      "## What should the quote say about payment terms, and where?",
      "Put them in one line, next to the currency and the Incoterm. Don't leave \"30/70 TT\" as a shorthand: write the percentages, the method, and the event for each payment. If the request for quotation (RFQ) already named terms, quote on those. If you also offer an alternative, such as a letter of credit, show it as a separate option, not as a replacement folded into the same price. The commercial invoice should later carry the same payment terms ([export documents for UAE buyers](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)). Repeat the line in the PO.",
      "## Advance and balance by TT: what triggers the balance, documents or arrival?",
      "On the default 30/70 TT, say when the 30% advance is due, for example on the PO or on drawing approval, and that you treat it as received when the amount is in your account, not when a payment advice arrives. The 70% needs a named trigger. \"Against a copy of the bill of lading\" means the buyer pays by TT after you send that copy; it is not the same as releasing original documents through banks. \"Before dispatch\" means the balance is in your account before the goods leave your works. \"On arrival\" is a later event, after the sea voyage, and under Free on Board (FOB) or Cost, Insurance and Freight (CIF) it falls after your delivery has already ended. Name one trigger. Don't leave the balance as \"70% TT\" with no event. If the buyer wants the original documents released through banks against payment, that is a documentary collection under the ICC Uniform Rules for Collections (URC 522) when those rules are written into the collection instruction, not a TT against a copy. Confirm that wording with your bank or advisor.",
      "## When might a buyer ask for a letter of credit, and what does it change in your paperwork?",
      "A first order, or a larger one, may come with a request for a letter of credit (LC) instead of 30/70 TT. If the RFQ asks for an LC, quote on that. If you offer it as an option, show it on a separate line. An LC is a bank undertaking, separate from the sale contract. If the credit says it is subject to the Uniform Customs and Practice for Documentary Credits, 2007 Revision, ICC Publication no. 600 (UCP 600), those rules apply (UCP 600, article 1). Under article 5, \"Banks deal with documents and not with goods, services or performance to which the documents may relate.\" Payment then depends on presenting the documents the credit names, in the form it requires, by the expiry date it states (article 6). Read the document list, the latest shipment date and the expiry date with your bank before you accept the credit, and use those same descriptions on the invoice and the bill of lading. Confirm the wording with your bank or advisor.",
      "## How do payment terms fit the Incoterm and the documents you send?",
      "The Incoterm does not settle payment. Incoterms 2020, still the current edition, \"don't cover when ownership (title) of the goods passes, the price or method of payment, the consequences of breaching the contract or which law governs it. These points need to be agreed separately in the sale contract\" ([ICC Incoterms rules](https://iccwbo.org/business-solutions/incoterms-rules/)). Under FOB and CIF, delivery ends once the goods are on board at the port of shipment in India; under Delivered at Place (DAP), it ends at the named place in the UAE ([FOB vs CIF vs DAP](https://sourza.com/resources/fob-vs-cif-vs-dap-for-machined-parts-from-india)). A balance \"against a copy of the bill of lading\" therefore falls after on-board shipment, not at arrival, unless you write a different trigger. List in the quote the documents you will send, and keep the payment line identical on the invoice.",
      "Whatever the terms, the full export value has to be realised within the RBI's time limit. That covers the advance and the balance. Under the Foreign Exchange Management (Export and Import of Goods and Services) Regulations, 2026, as amended up to 2 November 2026, that period is \"nine months from the date of shipment in case of goods (other than goods exported to a warehouse outside India)\" (regulation 5(1)(a)). Where the export is \"invoiced or/and settled in Indian Rupees\", the period is \"twelve months, from the date of shipment in case of goods\" (regulation 5(1), first proviso). An authorised dealer may allow more time if satisfied of the reasons (regulation 5(1), second proviso). Route the advance and the later realisation through the same authorised dealer, unless you have told both banks of a change (regulation 10(1)). Rules change; confirm with your advisor. Confirm the period and the routing with your bank. The plant stays the exporter. Sourza does not take title, hold funds or book freight.",
      "Picture this: the quote says \"30/70 TT\" and nothing else. You email a copy of the bill of lading after the vessel sails from Nhava Sheva and ask for the 70%. The buyer says they pay on arrival at Jebel Ali. You quoted FOB, so your delivery ended on board in India. Nobody agreed whether the balance was against the copy, before dispatch, or on arrival. The 70% sits while the emails go back and forth.",
      "In short: A quote to a Gulf buyer should state the payment terms in one line, such as 30/70 TT, and what triggers each payment. Write the percentages, the method and the trigger for each payment, and keep the same line on the PO and the invoice.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "surface-finish-and-coating-on-machined-parts-from-india",
    title: "Surface finish and coating on machined parts from India: what to put in the RFQ and check on arrival",
    date: "2026-12-16",
    summary:
      "State surface finish on the drawing as a value against a named standard, and name the coating type, thickness and standard in the RFQ.",
    bucket: "sourcing",
    body: [
      "State surface finish on the drawing as a value against a named standard, and name the coating type, thickness and standard in the RFQ. Then every Indian plant quotes the same finish, and the inspection report can show it. \"Good finish\" and \"zinc plated\" are not specifications. Each plant reads them its own way, and the quotes stop being comparable.",
      "## How should the drawing state surface finish, and against which standard?",
      "Put the parameter (for example Ra or Rz) and its limit on each surface that matters, not one general note for the whole part. The current ISO standard for indicating surface texture on drawings is ISO 21920-1:2021, which replaced ISO 1302:2002. If your drawings still cite the older standard, say in the RFQ which one applies, so the plant reads the symbols the way your engineer meant them. Mark the functional faces: a sealing face, a bearing seat, a sliding bore. A plant may price finish face by face. An unmarked face gets whatever the machining leaves.",
      "## What should the RFQ say about coating or plating: type, thickness and standard?",
      "Three things: the coating type, the thickness with its limits, and the standard it is applied and checked to. Then say where it goes: all over, or with threads, bores and mating faces masked. And say whether the drawing dimensions apply before or after coating, because that decides whether a plated thread still takes its gauge ([what to put in an RFQ for machined parts](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). If you want a corrosion test, name it and set its terms yourself. ISO 9227:2022 (amended 2024) describes the neutral, acetic acid and copper-accelerated salt spray tests, but it does not set the exposure period or how to judge the results; it leaves those to the product specification. In an RFQ, that means you.",
      "## Is the coating done in-house or sent out, and does it matter for lead time and certificates?",
      "Ask, and have the answer in the quote. A machining plant may coat in-house or send parts to an outside coater. Either can work. It changes three things: lead time, because parts leave the plant and come back ([lead time in a quote to a Gulf buyer](https://sourza.com/resources/lead-time-in-a-quote-to-a-gulf-buyer)); who issues the coating certificate; and how a coating problem gets traced. Where heat treatment is also involved, ask which comes first ([heat treatment in a quote to a Gulf buyer](https://sourza.com/resources/heat-treatment-in-a-quote-to-a-gulf-buyer)). The plant stays the exporter and answers for the finished part it ships, whoever did the coating.",
      "## What should the inspection report show for finish and coating?",
      "Measured values against the drawing callout, not ticks. For surface finish: the parameter, the value measured on each marked face, and the instrument. For coating: the thickness readings and the method used. ISO 2178:2016 covers the magnetic method for non-magnetic coatings on magnetic base metals such as carbon steel; ISO 2360:2017 covers the eddy-current method for non-conductive coatings on non-magnetic metals, including anodised coatings on aluminium. Ask for both on the first article ([first article inspection](https://sourza.com/resources/first-article-inspection-for-machined-parts-from-india)) and again with the batch. On arrival, look before you sign the receipt: bare patches, flaking at edges, coating in threads that should have been masked.",
      "Picture this: the parts arrive plated, the threads weren't masked, and the gauge won't go in. The report says \"coating OK\". It gives no thickness and says nothing about the threads. From the paperwork, nobody can show where it went wrong.",
      "In short: State surface finish on the drawing as a value against a named standard, and name the coating type, thickness and standard in the RFQ. Then ask for measured values for both in the inspection report.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "supplier-registration-with-a-gulf-buyer",
    title: "Supplier registration with a Gulf buyer: the documents to have ready before the form arrives",
    date: "2026-12-09",
    summary:
      "Have your IEC, GST certificate, company documents, signed bank details and quality evidence ready before a Gulf buyer's supplier registration form arrives.",
    bucket: "sourcing",
    body: [
      "Have your IEC, GST certificate, company documents, signed bank details and quality evidence ready before a Gulf buyer's supplier registration form arrives. Each buyer writes its own form, so there is no fixed list. Completing it is not an order. It puts your plant on the list of suppliers the buyer can raise a purchase order (PO) to, and nothing more.",
      "## What does a Gulf buyer's supplier registration form ask for?",
      "Each form is different, so read the whole form before you start. Expect sections on who you are, how you get paid, what you make, and how you check it: legal name and address as they appear on your registrations, contacts for sales, quality and accounts, bank details, a product range and machine list, and quality evidence. Some forms add a signed declaration or a code of conduct. A question near the end can need a document that takes days to find. Keep one master set of answers and documents, so the next supplier registration form is copying, not searching.",
      "## Which Indian registrations should you have to hand: IEC, GST and company documents?",
      "Start with the Importer-Exporter Code (IEC). Under the Foreign Trade Policy 2023, no goods may be exported without an IEC unless specifically exempted, and the IEC is the same as the entity's PAN. The holder has to update the IEC details online every year during April to June, even when nothing has changed, or the IEC is de-activated (FTP 2023, para 2.05). Check its status before you quote the number. Next, the GST registration certificate, Form GST REG-06, downloaded from the GST portal; no physical certificate is issued. The portal's public taxpayer search shows a GSTIN's legal name, status and return filing, so the legal name on the form should match it. Add the company's incorporation documents, and bank details on letterhead, signed, in that same legal name. Rules change; confirm with your advisor.",
      "## What quality and capability evidence should go with the form?",
      "Send what you can show, not what you plan to have. A machine list with working envelopes. The inspection equipment you use. Any quality certification, with its scope and expiry date. A sample inspection report with measured values, from a part you made for this purpose or shared with the other customer's permission. These are the same things a buyer looks at when choosing a plant ([how buyers choose a machined parts plant in India](https://sourza.com/resources/vetting-a-machined-parts-plant-in-india)). If you can supply mill test certificates to EN 10204 3.1, say so ([mill test certificates](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)), and list the documents that travel with each shipment ([export documents for UAE buyers](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)).",
      "## What should you do when a question doesn't apply to your plant?",
      "Say so in one line, and say why: \"Not applicable: plating goes to an outside plater; we can name it on request.\" A blank reads as a gap. A guessed yes is worse, because it sits in the buyer's file as a promise. If the form asks for a certification you don't hold, write that you don't hold it and what you do instead. If a question is unclear, ask the buyer before you answer. The plant stays the exporter, and the form is in its name. Supplier registration is between your plant and the buyer.",
      "Picture this: a quote is accepted, and the supplier registration form arrives the same week. The IEC wasn't updated in the April to June window, the bank letter still carries an old trading name, and the sample inspection report shows another customer's drawing. The PO waits while the plant fixes all three.",
      "In short: Have your IEC, GST certificate, company documents, signed bank details and quality evidence ready before a Gulf buyer's supplier registration form arrives. Keep them in one legal name, and answer every question, even if the answer is \"not applicable\".",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "india-uae-cepa-rules-of-origin-for-machined-parts",
    title: "Rules of origin under India–UAE CEPA: when machined parts count as Indian",
    date: "2026-12-07",
    summary:
      "Machined parts from India get the India–UAE CEPA rate only if they meet the product-specific rule for their HS code, and the certificate of origin says so.",
    bucket: "policy",
    body: [
      "Machined parts from India get the India–UAE CEPA rate only if they meet the product-specific rule for their HS code, and the certificate of origin says so. Under Article 3.2 of the [rules of origin chapter](https://www.commerce.gov.in/files/2025-04/Chapter-3.pdf), a product originates if it is wholly obtained in India, or if it has gone through \"sufficient working or production\" under the product-specific rule for its HS code. Rules change; confirm with your advisor.",
      "## What does \"originating\" mean under India–UAE CEPA?",
      "Wholly obtained covers things grown, mined, fished or caught in India, and products made only from those (Article 3.3). A shaft turned from imported bar is not on that list, so the product-specific rule decides. The final manufacture before export has to happen in India (Article 3.2). And some work never makes a part originating on its own. Article 3.5 lists, among others, \"sharpening, simple grinding or simple cutting\", \"simple painting and polishing\" and \"simple testing, calibration, inspection or certification\". \"Simple\" there means work that needs neither special skills nor machines especially produced or installed for it.",
      "## Where do you find the rule for your part's HS code?",
      "In Annex 3B, the [product-specific rules](https://www.commerce.gov.in/files/2025-04/Chapter-3-Annex-3B.pdf), listed by HS chapter, heading or subheading. Chapter 73, articles of iron or steel, reads \"CTSH + VA 40%\". Chapter 76, aluminium, reads \"CTSH + VA 45%\". Chapter 84, machinery and mechanical appliances and their parts, reads \"CTH + VA 40%\"; check the current annex entry for your heading. CTH means a change of heading, the first four digits, from the inputs to the part. CTSH means a change of subheading, the first six. VA is value addition, set on an FOB basis and five percentage points lower when worked on the Ex Works price (Annex 3B, Rule 1). The rule depends on the code, so agree it with the plant [before the PO](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send). Rule 2 of the annex provides for a review of these rules, so read the current text, not a summary.",
      "## What happens if the plant uses imported bar or castings?",
      "Imported bar and castings are non-originating materials, valued at their CIF value when imported (Article 3.1). The plant chooses how to work out value addition: the FOB value or Ex Works price minus the value of non-originating materials, over that price; or originating materials plus direct labour plus direct overhead, over that price (Article 3.2). An input that doesn't make the required tariff change can still count as originating if the total value of such inputs is no more than 10% of the FOB value or Ex Works price (Article 3.4). Materials originating in the UAE count as originating too (Article 3.7). These sums belong to the plant and its issuing authority. You don't need the cost sheet. You need a clear answer.",
      "## What should you ask the plant for before you claim the preferential rate?",
      "Four things, in the RFQ. The six-digit HS code the plant will declare. Whether it expects the part to qualify, and on which criterion: Box 5 of the certificate carries \"WO\" for wholly obtained or \"PSR\" for the product-specific rule (Annex 3E). Confirmation that the plant, as exporter, will apply for the [CEPA certificate of origin](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step). And a copy of the certificate with the invoice and packing list before the vessel sails, so your broker can check it early. The plant answers for the origin claim: it keeps the cost records behind it for at least five years (Article 3.19). On your side, check the [UAE rate for the code](https://sourza.com/resources/india-uae-cepa-duty-on-engineering-goods). Last checked 30 Nov 2026 against the agreement text on commerce.gov.in. Rules change; confirm with your advisor.",
      "In short: Machined parts from India get the India–UAE CEPA rate only if they meet the product-specific rule for their HS code, and the certificate of origin says so. Ask the plant for the code, the origin criterion and the certificate before the PO, and let the plant keep its cost sheet.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "rejections-in-a-quote-to-a-gulf-buyer",
    title: "Rejections from a Gulf buyer: what your quote should say before the first shipment",
    date: "2026-12-04",
    summary:
      "A quote to a Gulf buyer should say how a rejection is judged, how soon to report it, and whether you rework, replace or credit, before the first shipment.",
    bucket: "sourcing",
    body: [
      "A quote to a Gulf buyer should say how a rejection is judged, how soon to report it, and whether you rework, replace or credit, before the first shipment. Those rejection terms in an export quote belong with the drawing revision, the Incoterm and the validity date you already state ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)). This is quoting practice, not a standard clause. It is disclosure, not a guide to pricing a warranty or a rejection allowance. Write the lines into the quote, then into the purchase order (PO), while both sides are still reading the same document.",
      "## Against what should a rejection be judged: the drawing revision and the agreed inspection report?",
      "Against the drawing revision on the PO, and against the inspection report you agreed to send with the shipment ([first article inspection](https://sourza.com/resources/first-article-inspection-for-machined-parts-from-india)). The report should give measured values, not ticks, on the pieces and features the request for quotation (RFQ) asked for, and it should use that same revision ([export documents for UAE buyers](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts)). A report against an older revision is a question, not a pass. Name those two references in the quote, plus any other record you agreed, such as the mill test certificate. If the buyer measures with a different method, or against a different revision, that is a different claim. We don't inspect parts, sign off a rejection, or settle the claim for either side. The plant stays the exporter and keeps its own inspection records.",
      "## Within what period should the buyer report a rejection, and with what evidence?",
      "Name the period in the quote, and name the event it starts from: arrival, or delivery under the Incoterm, if that is what you agree. Don't leave the start event out; a number of days on its own can mean two different clocks. Ask for evidence with the report: photos and measured values against the drawing, the part number and the revision. Say who on the buyer's side reports, and in what form. An email is enough, if both sides agree it is. If the quote is silent, you find out after the parts have been in their stores, with no agreed clock and no agreed evidence.",
      "## Rework, replace or credit: what should the quote say up front?",
      "Say which remedy you offer, or in what order you will consider them: rework the rejected machined parts, replace them, or credit them. If reworked or replaced pieces need the buyer's approval before they ship again, say so. If the quote says a replacement restarts lead time, it runs again from the new approval or the new dispatch, whichever you write down ([lead time in a quote to a Gulf buyer](https://sourza.com/resources/lead-time-in-a-quote-to-a-gulf-buyer)). Don't treat a restart as automatic.",
      "## Who arranges the return or local rework, and under which Incoterm?",
      "The Incoterm in the quote says where your delivery ended on the way out. It does not, by itself, say who organises a return or who pays the freight back. Under FOB and CIF, risk on the outbound shipment passes once the goods are on board in India; under DAP, it passes at the named place in the UAE ([FOB vs CIF vs DAP](https://sourza.com/resources/fob-vs-cif-vs-dap-for-machined-parts-from-india)). A return to your plant, or local rework in the UAE, is a separate arrangement. Write who arranges it, who pays, and where the rejected parts go. Confirm the wording with your advisor or forwarder.",
      "Picture this: the quote is silent on rejections. The parts land, the buyer emails that a bore is oversize, and asks you to collect the lot from their warehouse and replace it. You quoted FOB, so your delivery ended on board in India. Nobody agreed who arranges the return, who pays the freight, or whether you rework, replace or credit. The parts sit while the emails go back and forth.",
      "In short: A quote to a Gulf buyer should say how a rejection is judged, how soon to report it, and whether you rework, replace or credit, before the first shipment. Write the reference documents, the reporting period and evidence, the remedy, and who arranges a return.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "first-article-inspection-for-machined-parts-from-india",
    title: "First article inspection for machined parts from India: what to approve before the batch runs",
    date: "2026-12-02",
    summary:
      "Before an Indian plant runs the batch, ask for one first-article part and a report with measured values against your drawing, and approve it in writing.",
    bucket: "sourcing",
    body: [
      "Before an Indian plant runs the batch, ask for one first-article part and a report with measured values against your drawing, and approve it in writing.",
      "## What is a first article, and why approve it before the batch?",
      "A first article is the first part off the production setup: the machine, program, fixtures and material the batch will use. It is not a sample made another way. Approving it means one part has been checked against every dimension and note on the drawing before the plant commits material and machine time to the rest. If something is wrong, it is wrong on one part, not on the order ([vetting a machined parts plant in India](https://sourza.com/resources/vetting-a-machined-parts-plant-in-india)).",
      "## What should the first article inspection report show?",
      "A first article inspection (FAI) report should give measured values, not ticks. Each dimension and note on the drawing gets a number, and the report uses the same numbers, so every line maps back to the drawing. Next to each: the tolerance, the measured value and the instrument used. The report names the part number, the drawing revision, the material grade and the heat number, which should match the mill test certificate to EN 10204 3.1 ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)), plus any heat treatment or surface finish record. If you want photos, or the part itself, say so. Put all of it in the request for quotation (RFQ), not only the purchase order (PO). A full report takes inspection time, and the plant should price it ([our RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). This is buying practice, not a standard. If your sector requires a specific first article standard, name that one instead.",
      "## How long does the plant wait for your approval, and what happens to lead time?",
      "As long as you take. While the first article is with you, the plant's clock waits, and a careful quote says so ([lead time in a quote to a Gulf buyer](https://sourza.com/resources/lead-time-in-a-quote-to-a-gulf-buyer)). So put your own turnaround in writing: how many working days you need once the report arrives, who on your side signs off, and in what form. An email naming the drawing revision and the report reference is enough, if both sides agree it is. If the part goes to a third-party inspector or your end customer first, add that time.",
      "Picture this: the report lands on a Thursday, the engineer who approves is travelling, and nobody replies for a week. The dispatch date moves by that week. Nobody on the plant floor did anything wrong.",
      "## What should you do if the first article is out of tolerance?",
      "Decide in writing, one of three ways. Reject it and ask for a new first article and a new report once the plant has corrected the setup. Accept a deviation for this order only, naming the feature and the measured value you accept, if your engineer says the part still works. Or change the drawing, which means a new revision. If the quote says a revision restarts lead time, it runs again from the revised approval. Don't approve \"with comments\" and let the batch run. The batch will follow the first article, not the comments. Ask the plant what caused the miss and what it changed. If a feature came in close to its limit, ask for it to be measured on more pieces from the batch. The plant stays the exporter and keeps its own inspection records. Your written approval is the record of what you accepted. We don't inspect parts or sign off a first article for you.",
      "In short: Before an Indian plant runs the batch, ask for one first-article part and a report with measured values against your drawing, and approve it in writing. Set your own turnaround, and put any deviation you accept on paper.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "heat-treatment-in-a-quote-to-a-gulf-buyer",
    title: "Heat treatment in a quote to a Gulf buyer: condition, hardness and when it is done",
    date: "2026-11-30",
    summary:
      "If a Gulf RFQ names heat treatment, the quote should repeat the condition, the hardness range, and whether it comes before or after finish machining.",
    bucket: "sourcing",
    body: [
      "If a Gulf RFQ names heat treatment, the quote should repeat the condition, the hardness range, and whether it comes before or after finish machining. Those three lines are what the buyer checks when the parts arrive. They are also what the buyer was asked to put in the request for quotation (RFQ) in the first place ([what to put in an RFQ for machined parts](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). A quote that writes them back answers the same question the RFQ asked. One that says \"heat treatment as required\" leaves the buyer to guess what you priced.",
      "## What should the quote repeat back about heat treatment?",
      "Copy the condition word for word from the drawing or the standard it cites. Don't swap \"hardened\" for a named condition, or a named condition for \"hardened\". Give the hardness range with its scale, exactly as the drawing gives it, and where it is measured if the drawing says: surface, core, or a named face. If the drawing gives a case depth for a surface-hardened part, repeat that too. If the heat treatment goes to an outside shop, say so, and keep it inside the weeks you quote ([lead time in a quote to a Gulf buyer](https://sourza.com/resources/lead-time-in-a-quote-to-a-gulf-buyer)). Otherwise the buyer will assume it happens under your roof. It is the same repeat-back habit as the rest of the quote ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)).",
      "## Why does \"before or after finish machining\" change the process route?",
      "Because heat treatment can change a part's shape and size. On carburised parts, correcting that means grinding afterwards ([study on heat-treatment distortion](https://pmc.ncbi.nlm.nih.gov/articles/PMC10744828/)). Treat after finish machining, and the tight features may need grinding or another finishing step afterwards, or stock left for one. Treat before, and you are machining harder material, with the tooling and cycle time that brings. Same drawing, different route. So say which route your quote is based on. If the drawing doesn't say and you picked one, write it down as your assumption. The route stays your call. The buyer just needs to know which one they are buying.",
      "Picture this: two plants quote the same shaft. One treats before finish machining. The other treats after and grinds the bearing seats. Neither says so, and the buyer compares two numbers that price different work.",
      "## What should the mill test certificate or inspection documents show?",
      "The mill's certificate covers the bar as the mill supplied it. If the RFQ asks for a mill test certificate to EN 10204 3.1, that certificate reports the material, not what your furnace or your heat treater did to it afterwards ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). So the hardness after heat treatment needs its own record, and the quote should say what you will send:",
      "- A heat-treatment record from your shop or the outside heat treater, tied to the heat number on your route card.",
      "- Hardness readings on the dimensional report, saying how many pieces and where on the part.",
      "If the buyer wants a third-party inspector to witness hardness testing, agree it before the batch runs, not at dispatch.",
      "## What should the quote say if the RFQ is silent?",
      "Don't stay silent too. If the drawing shows no heat treatment, write it: \"no heat treatment; material supplied in the condition stated on the mill certificate\". If the drawing only hints at it, say a hardness on one face or a note that isn't clear, ask one question before you quote, or state your assumption and say it is open to correction. A stated assumption can be accepted or corrected in one email. An unstated one turns up at inspection. The plant stays the exporter, and the record the buyer reads on arrival is yours.",
      "In short: If a Gulf RFQ names heat treatment, the quote should repeat the condition, the hardness range, and whether it comes before or after finish machining. Then say which record will show the hardness was met.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "material-grade-equivalents-in-quotes",
    title: "Material grade equivalents in quotes from Indian plants: what to accept in writing",
    date: "2026-11-27",
    summary:
      "If a quote for machined parts from India offers an equivalent grade, treat it as a different offer until you accept that grade in writing.",
    bucket: "sourcing",
    body: [
      "If a quote for machined parts from India offers an equivalent grade, treat it as a different offer until you accept that grade in writing. Your drawing names a grade under a stated standard. The quote names another grade, sometimes under another standard, with \"equivalent\" next to it. That one word carries the whole substitution. It is the plant's view, given in good faith, and it may well be right. But the part is yours, and so is the decision. When you line quotes up, an equivalent grade is a row to note, not a detail to skip ([how to compare machined parts quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)).",
      "## Why do quotes come back with a different grade?",
      "The reasons are plain. The plant buys bar from a mill or a stockist, and the grade on your drawing may not be on its rack or its supplier's list. Your drawing may name a grade under one standard while the plant's material is certified under another. Or the plant has machined a similar grade on a similar part and offers what it knows. None of that is a trick. It is still a change to your part, and the quote is the first place you see it.",
      "## What should the request for quotation (RFQ) say about equivalents?",
      "Say it before the quotes arrive. Name the grade and its standard, not \"SS\" or \"alloy steel\", and add one line: \"Equivalent grades only with written approval; name the offered grade and its standard in the quote.\" Our [RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send) covers the rest of that page. Each plant then quotes the grade on the drawing, or shows the substitute where you can see it. If you are open to an alternative, say what matters for this part: strength, hardness after heat treatment, corrosion resistance, weldability or finish. Then the plant can say why its offer fits, instead of just calling it equivalent.",
      "## How do you check an offered equivalent grade for your part?",
      "Check the offered grade against its own standard, not against a conversion chart. A chart tells you two names are related. It doesn't tell you the offered grade meets what your part needs; each grade's own standard sets its limits. Get the offered grade's standard, put it next to the one on your drawing, and have your engineer compare what matters for this part: chemical composition, mechanical properties, and the condition the material is supplied in. If the part is heat-treated, compare in the condition you will actually receive. This is not metallurgical advice; confirm the grade with your engineer or advisor. We don't publish an equivalence table, and we don't sign off a substitute for you.",
      "## What should the purchase order and the mill test certificate show?",
      "The accepted grade, word for word. If you accept an equivalent grade, write the offered grade and its standard into the purchase order (PO), with the drawing revision, and say it replaces the grade on the drawing for this order. Then ask for the mill test certificate to EN 10204 3.1 to show that grade, with the heat number traceable to each part ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). EN 10204 sets the types of inspection document. It doesn't map one grade to another. Picture this: the quote offers an equivalent grade, the buyer says \"fine\" on a call, the PO repeats the drawing grade, and the certificate shows the substitute. Every document is honest. None of them agree, and it surfaces with the parts packed. The plant stays the exporter and issues its own documents. One line in the PO keeps them consistent.",
      "In short: If a quote for machined parts from India offers an equivalent grade, treat it as a different offer until you accept that grade in writing. Then put the accepted grade in the PO and ask for it on the mill test certificate.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "lead-time-in-a-quote-to-a-gulf-buyer",
    title: "Lead time in a quote to a Gulf buyer: say when the clock starts",
    date: "2026-11-25",
    summary:
      "A quote to a Gulf buyer should state lead time in weeks and the event that starts the clock. Then say what pauses it and where the weeks end.",
    bucket: "sourcing",
    body: [
      "A quote to a Gulf buyer should state lead time in weeks and the event that starts the clock. Then say what pauses it and where the weeks end. The clock can start from the purchase order (PO), from drawing approval, or from receipt of the advance. A number of weeks on its own can mean three different promises. The buyer reads your quote next to others, and three plants can quote the same weeks and start three different clocks ([how buyers compare quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)). Pick one start event. Write it down.",
      "## What should the quote name as the start of lead time?",
      "Name the start event you actually wait for. If you won't cut material until the drawing is signed off, write \"from drawing approval\", and give the revision letter. If you won't order bar until the money lands, write \"from receipt of the advance\". On the default 30/70 telegraphic transfer (TT), that means the 30% in your account, not the buyer's payment advice. If you need both, write \"from the later of drawing approval and receipt of the advance\". Then say where the weeks end: ready at your works, or on board at the named port. Those are not the same day, and the quote should say which one it means ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)).",
      "## What events can pause or restart the clock?",
      "List them in the quote before they happen. A drawing revision after approval. A change in quantity or material grade. A first-article sample the buyer has to approve before the batch runs: say the clock waits while the sample is with them. Picture this: the quote says \"from PO\". The PO arrives, then a revised drawing. The plant restarts its count. The buyer doesn't, and still expects the original date. One line, \"a drawing revision after approval restarts lead time from the revised approval\", settles that before anyone is annoyed. Risks on your own side, such as power, are a different question. They move the dispatch date, not the start event ([what a power cut does to your dispatch date](https://sourza.com/resources/what-a-power-cut-in-india-does-to-your-dispatch-date)).",
      "## How should material, heat treatment and inspection sit inside the weeks?",
      "The buyer sees one number. You know it is a chain: material in, rough machining, heat treatment, finish machining, inspection, packing. Say which steps sit inside the quoted weeks. If heat treatment goes to an outside shop, the buyer will read it as inside your weeks unless the quote says otherwise. If the request for quotation (RFQ) asks for a mill test certificate to EN 10204 3.1, the material has to arrive with one, so bar from stock and bar on order are different starts ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). If the buyer books a third-party inspection, say the weeks assume the inspector comes when you give notice, and that waiting days are added. Packing is in the weeks too, including wood treated to ISPM 15 (International Standard for Phytosanitary Measures No. 15) if the crate is wooden ([our ISPM 15 packing guide](https://sourza.com/resources/ispm-15-packing-for-machined-parts-shipped-to-the-uae)).",
      "## What should the quote say if the buyer gives a required-at-site date?",
      "Answer with the date you control. Under Incoterms 2020 Free on Board (FOB) and Cost, Insurance and Freight (CIF), your delivery is done once the goods are on board the vessel at the port of shipment in India. Under Delivered at Place (DAP), it is done at the named place in the UAE, and import clearance stays with the buyer ([ICC Incoterms 2020](https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/); [FOB vs CIF vs DAP](https://sourza.com/resources/fob-vs-cif-vs-dap-for-machined-parts-from-india)). On an FOB or CIF quote, the sea voyage and UAE customs clearance are outside what you deliver, so don't fold them into a promise. Write the date the goods will be on board, and let the buyer or their forwarder plan back from site. If you quote DAP, you are carrying the goods to the named place, so say what that date depends on. The plant stays the exporter. Sourza books no freight.",
      "In short: A quote to a Gulf buyer should state lead time in weeks and the event that starts the clock. Then say what pauses it and where the weeks end.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "institute-cargo-clauses-a-vs-c-cif-india",
    title: "Institute Cargo Clauses (A) vs (C) on a CIF quote from India",
    date: "2026-11-23",
    summary:
      "On a CIF quote from India, the plant only has to buy Institute Cargo Clauses (C): cover for a short list of named events.",
    bucket: "sourcing",
    body: [
      "On a CIF quote from India, the plant only has to buy Institute Cargo Clauses (C): cover for a short list of named events. Institute Cargo Clauses (A) covers all risks, subject to stated exclusions. If you want (A), or war and strikes cover, write it into the request for quotation (RFQ). Either way, expect to pay for it.",
      "## What does Clauses (C) actually cover?",
      "Clause 1 of Clauses (C) is the list. Fire or explosion. The vessel stranded, grounded, sunk or capsized. A truck or rail wagon overturned or derailed. The vessel, craft or truck in collision or contact with any external object other than water. Cargo discharged at a port of distress. General average sacrifice (cargo deliberately given up to save the voyage). Jettison. That is the whole list. A crate of turned shafts that lands wet, dented or short is not covered unless one of those events caused it. Water getting into the container is not on the (C) list either. Clauses (B) add, at clause 1.2.3, \"entry of sea lake or river water into vessel craft hold conveyance container or place of storage\"; (C) has no such clause.",
      "## What does Clauses (A) add, and what does it still leave out?",
      "Clauses (A) covers \"all risks of loss of or damage to the subject-matter insured\", except what clauses 4 to 7 exclude. Read those before you relax. Clause 4.3 excludes loss caused by packing not fit for the ordinary incidents of the transit, where the insured or their employees packed it, or it was packed before cover started. Clause 4.4 excludes inherent vice. Clause 4.5 excludes delay. So a rusted bore from thin oil and no volatile corrosion inhibitor (VCI) wrap can end up a packing question, not an insurance one ([our ISPM 15 packing guide](https://sourza.com/resources/ispm-15-packing-for-machined-parts-shipped-to-the-uae)). Clauses 6 and 7 exclude war and strikes, even under (A). Those come from the Institute War Clauses (Cargo) and Institute Strikes Clauses (Cargo), added by name ([why war risk is yours to ask for](https://sourza.com/resources/under-cif-war-risk-is-yours-to-ask-for)).",
      "## What does CIF require the plant to buy?",
      "Incoterms 2020 CIF, article A5: unless otherwise agreed or customary in the trade, the seller buys cover complying with Clauses (C). It must cover at least the contract price plus 10%, in the contract currency, from the point of delivery to at least the named port of destination. You can claim directly from the insurer. If you ask, the seller must add cover such as the war and strikes clauses, if procurable, at your cost. Carriage and Insurance Paid To (CIP), the term for any mode of transport, defaults to Clauses (A) instead. Note the end point: \"at least the named port\". The leg from Jebel Ali to your site is a separate question ([FOB vs CIF vs DAP](https://sourza.com/resources/fob-vs-cif-vs-dap-for-machined-parts-from-india)).",
      "## What should the RFQ and the quote say?",
      "One line does it: \"Quote CIF Jebel Ali, Incoterms 2020, insured on Institute Cargo Clauses (A) with Institute War Clauses (Cargo) and Institute Strikes Clauses (Cargo), 110% of invoice value. State where each cover ends. Show insurance as its own line and send the insurance certificate with the shipping documents.\" Then compare like with like. A quote on Clauses (C) and a quote on Clauses (A) are not the same price for the same thing ([how to compare quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)). The plant stays the exporter and buys the cover you agreed. Sourza books no freight and buys no insurance. This is not legal advice; confirm the policy wording with your advisor or forwarder.",
      "In short: On a CIF quote from India, the plant only has to buy Institute Cargo Clauses (C): cover for a short list of named events. If you want all-risks, war or strikes cover, name it in the RFQ and expect to pay for it.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "fob-vs-cif-vs-dap-for-machined-parts-from-india",
    title: "FOB vs CIF vs DAP for machined parts from India: what each term leaves with you",
    date: "2026-11-20",
    summary:
      "For machined parts from India, FOB and CIF pass risk to you once goods are on board in India; DAP passes it at the named place in the UAE.",
    bucket: "sourcing",
    image: "/images/articles/fob-vs-cif-vs-dap-for-machined-parts-from-india.jpg",
    imageAlt: "Wooden crate of machined steel parts on a port quay, with a second crate being lifted toward a ship",
    body: [
      "For machined parts from India, FOB and CIF pass risk to you once goods are on board in India; DAP passes it at the named place in the UAE. The three letters are the short version. The quote should carry the long one: the term, the named place and the version, such as \"CIF Jebel Ali, Incoterms 2020\". This is not legal advice; confirm the contract wording with your advisor or forwarder.",
      "## What does FOB leave with you, and what stays with the plant?",
      "Under Free on Board (FOB), the plant delivers the goods on board the vessel you nominate at the named port of shipment. Risk passes to you once they are on board, and the costs from that moment are yours ([ICC, Incoterms 2020, FOB explanatory notes](https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_05_RulesSea.htm?l1=Books&l2=Incoterms%C2%AE+2020)). So you, or your forwarder, book the sea freight and insure the sea leg if you want cover. The plant clears the goods for export. Import clearance and UAE duty are yours. The friction point is the vessel. If the one you nominate arrives late or closes for cargo early, the rule moves that risk onto you (ICC, FOB article B3).",
      "## What does CIF cover, and what does it not?",
      "Under Cost Insurance and Freight (CIF), the plant pays freight to the named destination port and buys cargo insurance. Risk still passes on board in India, the same point as FOB ([ICC, CIF explanatory notes](https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_05_RulesSea.htm?l1=Books&l2=Incoterms%C2%AE+2020)). The plant has paid for the trip. The risk on it is yours. The insurance is minimum cover: Institute Cargo Clauses (C), for at least the contract price plus 10 per cent, in the contract currency (ICC, CIF article A5). War and strikes cover is extra, provided when you ask for it and at your cost. Ask for the insurance certificate with the shipping documents and read which clauses it lists. Our [CIF war risk note](https://sourza.com/resources/under-cif-war-risk-is-yours-to-ask-for) covers that gap in more detail.",
      "## What changes if you buy DAP instead?",
      "Under Delivered at Place (DAP), the plant delivers when the goods are at your disposal on the arriving transport, ready for unloading, at the named place of destination, and carries the risk until then ([ICC, DAP explanatory notes](https://library.iccwbo.org/content/tfb/BOOKS/BK_0049/BK_0049_04_RulesAny.htm?l1=Books&l2=Incoterms%C2%AE+2020); [GOV.UK customs valuation guidance](https://www.gov.uk/guidance/customs-valuation/incoterms)). The named place can be a UAE port or your own warehouse. Write it precisely, because that point is where risk and cost change hands. Unloading is yours. So are import clearance and duty; the plant has no obligation to clear the goods for import. If nobody organises clearance, ICC's notes say the goods will be held up at a port or inland terminal. The plant's price now carries freight and transit risk, so expect a different number from its FOB quote for the same parts.",
      "## What should every quote write next to the three-letter term?",
      "Three things beside the term. The named place: the port of shipment for FOB, the destination port for CIF, the destination place for DAP. Under CIF, name the shipment port too, since that is where risk passes (ICC, CIF explanatory notes). And the version, Incoterms 2020, because parties can still agree an older version if the contract says so ([trade.gov, Know Your Incoterms](https://www.trade.gov/know-your-incoterms)). Then settle what the term does not: payment terms, when title passes, and the documents your customs clearance needs (same source). Those go in the purchase order (PO) separately, such as 30 per cent advance and 70 per cent balance by telegraphic transfer (TT).",
      "## Can you compare an FOB quote with a DAP quote?",
      "Picture this: one quote says FOB Nhava Sheva, another says DAP Jebel Ali, for the same shaft. They are not comparable until you add freight, insurance and your sea-leg risk to the first one ([how to compare quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)).",
      "## Do FOB and CIF suit container shipments?",
      "FOB and CIF are written for goods placed on board a vessel, and where a container is handed to the carrier at a container terminal, ICC's notes point to Free Carrier (FCA) or Carriage and Insurance Paid To (CIP) instead. Raise that with your forwarder before you change a default.",
      "In short: For machined parts from India, FOB and CIF pass risk to you once goods are on board in India; DAP passes it at the named place in the UAE. Write the term, the named place and the version in every quote, and settle payment and documents separately.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "india-uae-cepa-duty-on-engineering-goods",
    title: "India–UAE CEPA duty on engineering goods: what a buyer should ask the plant",
    date: "2026-11-18",
    summary:
      "A CEPA duty preference on machined parts from India needs a part that meets its rule of origin and a CEPA certificate of origin from the plant.",
    bucket: "policy",
    image: "/images/articles/india-uae-cepa-duty-on-engineering-goods.jpg",
    imageAlt: "Machined steel shaft on an office desk beside shipping papers, with warehouse racking blurred behind glass",
    body: [
      "A CEPA duty preference on machined parts from India needs a part that meets its rule of origin and a CEPA certificate of origin from the plant. The claim is yours, at UAE customs. The paper that makes it possible starts at the plant. Rules change; confirm with your advisor.",
      "## What does India–UAE CEPA change about duty on engineering goods?",
      "Under the India–UAE Comprehensive Economic Partnership Agreement (CEPA), the UAE eliminates customs duty on goods from India according to its schedule of tariff commitments, Annex 2B (Article 2.4, [CEPA text](https://www.eicindia.gov.in/WebApp1/resources/PDF/India-UAE%20Comprehensive%20Economic%20Partnership%20Agreement.pdf)). That schedule works line by line. Some lines had access from day one, some on a five-, seven- or ten-year timetable, some get only a reduction, some are excluded. So \"engineering goods\" has no single CEPA rate. Your part's Harmonized System (HS) code does.",
      "For comparison, the UAE government portal gives the Dubai customs tariff as 5 per cent of cost, insurance and freight (CIF) value, outside alcohol and cigarettes ([u.ae](https://u.ae/en/information-and-services/finance-and-investment/taxation/clearing-the-customs-and-paying-customs-duty)). Check the preferential rate for your tariff line with your customs broker, and note the date you checked.",
      "## Who applies for the certificate of origin, and who claims the preference?",
      "Two sides, two jobs. The plant, as exporter, applies to the issuing authority in India, through the Directorate General of Foreign Trade (DGFT) electronic certificate of origin (eCoO) 2.0 system ([our plant guide](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step)). The certificate should be issued before, at or within five working days of export. A late one can be issued retrospectively, marked as such, up to twelve months after shipment. The exporter forwards it to you (Article 3.14).",
      "You, or your broker, present it with the import declaration to claim the preferential rate (Article 3.20). It is valid for twelve months from issue and for one import only (Articles 3.13 and 3.14). Clear without it and customs may deny the preference or ask for a guarantee. The agreement leaves room for a refund claim within a period set by UAE law (Article 3.20). That's a fallback, not a plan.",
      "## What should you settle with the plant before the goods ship?",
      "Three things, in writing, at the quote stage. First, the HS code at six digits, agreed between you, because the rule of origin and the duty line both hang on it ([our RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)).",
      "Second, whether the plant has checked the product-specific rule for that code and will apply for the CEPA certificate of origin for this shipment. A part machined from imported bar isn't wholly obtained in India, so the product-specific rule decides (Article 3.2).",
      "Third, the route. The preference applies to goods transported directly between the two countries, or, if they pass through a third country, kept under customs control there (Article 3.12).",
      "Ask these as questions. The plant knows its own costing; you only need its answer on record. Then say in the purchase order (PO) what happens to the price if the certificate isn't issued. That is disclosure only. How either side prices around the preference is for them and their advisor.",
      "## How do you compare the invoice, packing list and certificate?",
      "The certificate carries the HS code, description and quantity, the consignee, the exporter and the origin criterion, plus the commercial invoice number and date (Article 3.14). Read it next to the invoice and packing list before the vessel sails. Typing slips alone don't void it, but the agreement says differences in the issuing authority's signatures or seals are not minor. If someone other than the plant issues the invoice, the certificate has to say \"third-party invoicing\" and give that company's details (Article 3.15). Our [export documents guide](https://sourza.com/resources/export-documents-for-uae-buyers-of-machined-parts) covers the rest of the set.",
      "In short: A CEPA duty preference on machined parts from India needs a part that meets its rule of origin and a CEPA certificate of origin from the plant. Agree the HS code, the certificate and the route with the plant before the goods ship, and present the certificate at import.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "rodtep-in-export-quotes",
    title: "RoDTEP in an export quote: what to state before 31 December 2026",
    date: "2026-11-09",
    summary:
      "If your price assumes RoDTEP, say so in the quote and state what happens if the scheme ends or changes before shipment.",
    bucket: "policy",
    image: "/images/articles/rodtep-in-export-quotes.jpg",
    imageAlt: "Printed quotation on a clipboard with a pen, calculator and machined steel part on a plant office desk",
    body: [
      "If your price assumes RoDTEP, say so in the quote and state what happens if the scheme ends or changes before shipment. A buyer reads a number as a number. If it quietly rests on an incentive, the first they hear of it may be a revised price after they've chosen you. Rules change; confirm with your advisor.",
      "## What is RoDTEP and what is its current end date?",
      "RoDTEP is the Remission of Duties and Taxes on Exported Products scheme. The Press Information Bureau describes it as refunding embedded central, state and local duties and taxes on exported products that aren't otherwise rebated ([PIB release](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2318052&lang=2&reg=48)).",
      "Directorate General of Foreign Trade (DGFT) Notification No. 41/2026-27, dated 30 September 2026, says the scheme continues up to 31 December 2026 for exports from domestic tariff area units, advance authorisation holders, special economic zone units and export-oriented units. It also says the rates and value caps in force on 30 September 2026 stay unchanged for that period ([DGFT notification, via APEDA](https://apeda.gov.in/sites/default/files/dgft_notifications/41_Notification_2026_27.pdf)). Nothing in that notification says what happens after 31 December. Treat the end date as an end date, not as a renewal waiting to be announced.",
      "## Should a quote say whether it assumes RoDTEP?",
      "Yes. It takes one line. \"Price includes expected RoDTEP remission\" or \"Price does not assume any export incentive.\" Either is fine. What costs the buyer time is finding the assumption after the price is agreed. This is disclosure only. How you price around an incentive is for you and your advisor, and we don't advise on it.",
      "## What should a quote valid past 31 December say?",
      "Check your validity date against the end date. If the quote runs past 31 December, or the shipment could, the buyer needs to know which side of that date the price sits on. Say what the price assumes. Say what happens to the price if the scheme ends or its rates change before shipment: it holds, it is revised, or the buyer may cancel before the advance is paid. Agree one with the buyer and write it down.",
      "Put the same wording in the quote, the pro forma invoice (PI) and the purchase order (PO), so nobody is reading three versions. Say where the lead time starts counting too, so a revision doesn't also become a date dispute. Rules change; confirm with your advisor.",
      "## Where do you check the latest notification?",
      "Go to the source: the [DGFT notifications page](https://www.dgft.gov.in/CP/?opt=notification). A forwarded message or a summary isn't a notification. Check it on the day you send the quote, and again before you ship against it, and write the date you last checked into your own file. Our earlier note on [RoDTEP and January quotes](https://sourza.com/resources/rodtep-ends-31-december-check-your-january-quotes) has the background, and [how to quote against a Gulf request for quotation (RFQ)](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq) covers validity dates and what a price assumes.",
      "In short: If your price assumes RoDTEP, say so in the quote and state what happens if the scheme ends or changes before shipment. Check the [DGFT notifications page](https://www.dgft.gov.in/CP/?opt=notification) on the day you send it.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "vetting-a-machined-parts-plant-in-india",
    title: "Vetting a machined parts plant in India: what to ask for before the first PO",
    date: "2026-11-06",
    summary:
      "Before a first PO, ask the plant for a dimensional inspection report on a similar part, its mill-to-part traceability and how it handles rejections.",
    bucket: "sourcing",
    image: "/images/articles/vetting-a-machined-parts-plant-in-india.jpg",
    imageAlt: "Machined steel part on a granite surface plate next to a height gauge and caliper in a machine shop inspection area",
    body: [
      "Before a first PO, ask the plant for a dimensional inspection report on a similar part, its mill-to-part traceability and how it handles rejections. A machine list tells you what a plant owns. Records tell you how it works on an ordinary day. Ask for them before the purchase order (PO) goes out, while changing your mind still costs nothing.",
      "## Which records show the plant can hold your tolerances?",
      "Ask for a dimensional inspection report on a part close to yours in size, material and tolerance, with the customer's name removed. Look for measured values against each drawing dimension, not ticks. Ask what measured each feature and when that instrument was last calibrated. If the plant holds ISO 9001 certification, ask for the certificate and read its scope: it should cover machining, at the site that will make your part.",
      "## What should a first article inspection report include?",
      "A first article inspection (FAI) measures the first parts off production against the drawing before the rest of the batch runs. Agree in the PO what the FAI report covers: every dimension and note on the drawing, each with its measured value and numbered so it maps back to the drawing; the drawing revision; the material grade and heat number; and any heat treatment or surface finish record. Say how many pieces are measured, and whether the batch waits for your approval. If it does, put your own turnaround time in writing, because the plant's clock stops while it waits for you. FAI is work, so it belongs in the quote ([how to compare machined parts quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants); [how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)).",
      "## How do you check material traceability from mill to part?",
      "Ask the plant to walk you through one finished part back to its mill test certificate (MTC). The heat number should be on the certificate, on the bar and on the route card after cutting. The plant usually buys bar from a mill or a stockist, and EN 10204 expects whoever passes material on to hand over the original certificate or an unaltered copy, with a way to trace product to paper (EN 10204:2004, clause 6; [our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). If your RFQ (request for quotation) named EN 10204 3.1, check that the certificate you're shown is a 3.1, not a 2.2 ([our RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). A plant with a working system can do this walk-through quickly. If it can't, ask why before you order.",
      "## What should you agree on rejections and rework before ordering?",
      "Ask how the plant records a rejection: who decides, where the part goes, and whether the record names a cause. Then write your own terms into the PO before the first part is cut. How long you have after arrival to inspect and report a nonconformance. What evidence you'll send, such as photos and measured values against the drawing. Whether the plant reworks, replaces or credits. Who pays return freight. Whether reworked parts need your approval before they ship. Settle it before the advance is paid on the usual 30/70 TT (telegraphic transfer) terms, while both sides are still reading the same document.",
      "In short: Before a first PO, ask the plant for a dimensional inspection report on a similar part, its mill-to-part traceability and how it handles rejections. Then write the FAI scope and the rejection terms into the PO.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "export-documents-for-uae-buyers-of-machined-parts",
    title: "Export documents for UAE buyers of machined parts: MTC, inspection report, packing list",
    date: "2026-11-04",
    summary:
      "Send UAE buyers the commercial invoice, packing list and bill of lading, plus the MTC, inspection report and any certificate of origin they ask for.",
    bucket: "sourcing",
    image: "/images/articles/export-documents-for-uae-buyers-of-machined-parts.jpg",
    imageAlt: "Open wooden crate of wrapped machined steel parts with a document pouch on its side in a machine shop dispatch bay",
    body: [
      "Send UAE buyers the commercial invoice, packing list and bill of lading, plus the mill test certificate (MTC), dimensional inspection report and any certificate of origin they ask for. The invoice, packing list and bill of lading are customs papers. The MTC and the dimensional inspection report are for the buyer's goods-in. Agree the full set at the quote stage, so a missing page doesn't leave parts sitting at the port.",
      "## Which documents should ship with every consignment?",
      "On the Indian side, the Foreign Trade Policy names three mandatory export documents: the bill of lading or airway bill, the commercial invoice cum packing list, and the shipping bill ([FTP 2023, para 2.06](https://content.dgft.gov.in/Website/dgftprod/4f665d2f-20cc-4887-ae6a-5ec912bc0d44/FTP2023_Chapter02.pdf)). On the UAE side, Dubai Customs lists the bill of lading, commercial invoice, certificate of origin, packing list and delivery order for goods imported from outside the GCC (Gulf Cooperation Council) ([Dubai Customs Customer Guide, 15.10.1](https://www.dubaicustoms.gov.ae/en/OpenData/Publications/Customer_Guide_Booklet_EN.pdf)). Abu Dhabi Customs asks for a detailed invoice and the bill of lading, and a certificate of origin if requested ([Abu Dhabi Customs unified guide](https://www.adcustoms.gov.ae/-/media/Project/ADCustom/ADCustom/PDF/Unified-guide-for-customs-procedures-at-first-point-of-entry-EN-2025.pdf)). The plant stays the exporter, so these are your papers. Ask the buyer which port the goods clear at, and what their broker wants to see. Rules change; confirm with your advisor.",
      "## What do UAE buyers check on the MTC and inspection report?",
      "Neither is a customs document. Both are what the buyer's quality team checks before the parts are booked in. The MTC should be the type the RFQ named. If it said EN 10204 3.1, that means test results on the material actually supplied, validated by an inspection representative independent of production (EN 10204:2004, clause 3). Keep the heat number on the certificate, on the bar and on your route card, so each part traces back to paper ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). The dimensional inspection report should cover the pieces and features the RFQ asked for, with measured values, against the drawing revision on the purchase order (PO). A report against an older revision is a question, not a pass.",
      "## What goes on the commercial invoice and packing list?",
      "Write the same description, quantity and HS code (Harmonized System code) on the invoice, the packing list, the shipping bill and any certificate of origin. \"Machined components\" on one page and \"shafts\" on another reads as a query. The invoice should carry the PO number, the Incoterm with its named place, the currency and the payment terms you quoted, for example 30/70 TT ([how to quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)). The packing list should say what is in each crate: part number, quantity, net and gross weight, crate dimensions. One copy inside the crate, one outside ([our ISPM 15 packing guide](https://sourza.com/resources/ispm-15-packing-for-machined-parts-shipped-to-the-uae)). Send scans to the buyer before the vessel sails, so their broker can check the UAE side early.",
      "## When is a certificate of origin needed, and who issues it?",
      "Two kinds come up. If the buyer wants the preferential duty rate under the India–UAE CEPA (Comprehensive Economic Partnership Agreement), they need a CEPA certificate of origin. The plant, as exporter, applies for it on the Directorate General of Foreign Trade (DGFT)'s eCoO 2.0 system, and an issuing agency issues it ([CEPA text, Article 3.17](https://www.eicindia.gov.in/WebApp1/resources/PDF/India-UAE%20Comprehensive%20Economic%20Partnership%20Agreement.pdf); [our step-by-step guide](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step)). It only holds if the part meets the rule of origin for its HS code. If no preference is claimed, the broker may still ask for a non-preferential certificate of origin, since Dubai Customs lists one among its import documents. Ask the buyer which one they need before you quote. Each takes time, and time is in the price. Rules change; confirm with your advisor.",
      "In short: Send UAE buyers the commercial invoice, packing list and bill of lading, plus the MTC, inspection report and any certificate of origin they ask for. Keep the description, quantity and HS code identical on every page.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "ispm-15-packing-for-machined-parts-shipped-to-the-uae",
    title: "ISPM 15 packing for machined parts to the UAE: what to put in the RFQ",
    date: "2026-11-02",
    summary:
      "Ask for ISPM 15 treated and marked wood on every crate, pallet and piece of dunnage, or packing made wholly of plywood or other processed wood.",
    bucket: "sourcing",
    image: "/images/articles/ispm-15-packing-for-machined-parts-shipped-to-the-uae.jpg",
    imageAlt: "Open wooden export crate packed with film-wrapped machined steel parts, next to a closed crate on a warehouse floor",
    body: [
      "Ask for ISPM 15 treated and marked wood on every crate, pallet and piece of dunnage, or packing made wholly of plywood or other processed wood. The RFQ should also say how parts are protected inside. Packing usually gets one line in an RFQ, or none. Then it's the plant's call, made at dispatch, and you see the result when the container is opened.",
      "## What is ISPM 15 and when does it apply?",
      "ISPM 15 is the international standard for wood packaging in trade, issued under the International Plant Protection Convention ([IPPC, ISPM 15](https://www.ippc.int/en/publications/640/)). It covers wood packaging made from raw wood: crates, cases, pallets, cable drums and dunnage, the loose timber that braces a load. It doesn't cover packaging made wholly of processed wood such as plywood, particle board or oriented strand board, or wood 6 mm thick or less. One approved treatment is heat: at least 56°C for 30 continuous minutes through the whole piece, core included. In the UAE, the Ministry of Climate Change and Environment accredits heat-treatment facilities for wood packaging ([MOCCAE service page](https://www.moccae.gov.ae/en/services/issuance-of-approval-certificate-for-thermo-treated-wood-unit)). We haven't found a UAE federal text that sets ISPM 15 out as an import condition, so treat it as the default and check before you rely on anything less. Rules change; confirm with your advisor or forwarder.",
      "## What mark should the crate or pallet carry?",
      "The mark has four parts: the IPPC symbol, the two-letter ISO country code (IN for India), a producer or treatment provider code assigned by that country's plant protection authority, and a treatment code. The codes are HT for heat treatment, DH for dielectric heating, MB for methyl bromide and SF for sulphuryl fluoride (ISPM 15, Annex 2). The mark has to be legible, durable and not hand drawn, and the standard prefers it on at least two opposite sides. Dunnage needs the mark too. Ask the plant for a photo of the mark on the actual crates before they're closed and loaded.",
      "## What should the RFQ say about rust protection and packing?",
      "Write packing the way you write tolerances. Rust protection first: VCI (volatile corrosion inhibitor) wrap, oil, or both, and whether each part is wrapped on its own. Carbon steel can rust on a humid sea leg. Then the wood packaging: ISPM 15 treated and marked, dunnage included, or made wholly of plywood or other processed wood. Then the practical lines: maximum weight per crate, part number and quantity on each crate, and a packing list inside and outside. If it's in the RFQ, it's in the price ([our RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send)). A plant quoting properly will repeat it back ([how plants quote against a Gulf RFQ](https://sourza.com/resources/how-to-quote-against-a-gulf-rfq)).",
      "## What happens if packing isn't compliant on arrival?",
      "ISPM 15 lets the importing country's plant protection authority act when wood packaging has no mark, or when live pests suggest the treatment didn't work. That can mean detention while it's dealt with, then removal of the packaging, treatment, destruction or reshipment (ISPM 15, section 4.6). The standard doesn't say who pays or how long it takes, and we don't have UAE figures for either. Your parts wait while it's sorted. Settle it in the RFQ, not at the port.",
      "In short: Ask for ISPM 15 treated and marked wood on every crate, pallet and piece of dunnage, or packing made wholly of plywood or other processed wood. Then write down how the parts are protected inside.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "how-to-quote-against-a-gulf-rfq",
    title: "How to quote against a Gulf RFQ: state your assumptions, validity and Incoterm",
    date: "2026-10-30",
    summary:
      "A quote to a Gulf buyer should state drawing revision, material grade, Incoterm and named place, currency and validity, so it compares like for like.",
    bucket: "sourcing",
    image: "/images/articles/how-to-quote-against-a-gulf-rfq.jpg",
    imageAlt: "Machined steel bush, caliper and engineering drawing on an estimator's desk with a machine shop blurred behind",
    body: [
      "A quote to a Gulf buyer should state drawing revision, material grade, Incoterm and named place, currency and validity, so it compares like for like. The buyer may have other quotes on the desk ([how buyers compare quotes](https://sourza.com/resources/how-to-compare-machined-parts-quotes-from-indian-plants)). If yours leaves a point open, they fill it with a guess, or they send a question and wait. Either way, your price gets read later than it could have been.",
      "## What should the quote repeat back from the RFQ?",
      "Repeat the RFQ's own terms back, line by line. Drawing number and revision letter. Material grade and the standard it's under. If you're quoting an equivalent grade, name it and say it needs the buyer's written approval. Heat treatment and hardness range, surface finish, quantity and any price breaks the RFQ asked for. Where the RFQ was silent, don't stay silent too. Write the assumption: \"general tolerance taken as ISO 2768-m\", \"finish on non-functional faces: our standard\". A stated assumption can be accepted or corrected in one email. ([Our RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send) shows what the buyer is asked to fill in on their side.)",
      "## How should the Incoterm and named place be written?",
      "Write the rule, the named place and the version together: \"FOB Nhava Sheva, Incoterms 2020\" or \"CIF Jebel Ali, Incoterms 2020\". The rule alone isn't enough. It's the named place that fixes where your costs stop. Under Incoterms 2020, every cost a rule puts on seller or buyer is listed at articles A9 and B9 ([ICC Incoterms 2020](https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/)), so check your price covers your side of that list and nothing past it. If you quote CIF, say what insurance cover is included. The default under CIF is Institute Cargo Clauses (C), and the buyer may ask for more (same ICC page; [our note on CIF and war risk](https://sourza.com/resources/under-cif-war-risk-is-yours-to-ask-for)). Then the currency, and the payment terms you're quoting on, for example 30/70 TT. If the RFQ named different terms, quote on those, and price any alternative as a separate line.",
      "## What validity date and price conditions should the quote state?",
      "Give a validity date, not \"subject to confirmation\". Then say plainly what can move the price inside that window: raw material, freight, exchange rate. That's a fair position. What costs the buyer time is finding the condition after they've picked you. Say where lead time starts counting: from PO, from drawing approval, or from receipt of the advance. If your price assumes an export incentive, say that it does, so the buyer knows what the number rests on. Rules change; confirm with your advisor. ([Our note on RoDTEP and January quotes](https://sourza.com/resources/rodtep-ends-31-december-check-your-january-quotes) has the background.) One more line belongs here: any one-time charge for fixtures, tooling, programming or first-article samples, shown separately from the unit price.",
      "## Which documents should the quote say will ship with the goods?",
      "List them in the quote, because each one is work you're pricing. A mill test certificate to EN 10204 3.1 if the RFQ asked for it ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). The dimensional report: how many pieces, which features. Commercial invoice and packing list. If the buyer wants to claim the preferential rate under the India–UAE CEPA, say whether you'll supply a CEPA certificate of origin; the plant applies for it as exporter ([our step-by-step guide](https://sourza.com/resources/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step)). And packing: how parts are protected, crate type, ISPM 15 treated wood if the packing is wooden ([IPPC standard](https://www.ippc.int/en/core-activities/standards-setting/ispms/)). A quote that names its documents and one that says nothing aren't pricing the same job. The buyer can only see that if you write it down.",
      "In short: A quote to a Gulf buyer should state drawing revision, material grade, Incoterm and named place, currency and validity, so it compares like for like. Where the RFQ was silent, write your assumption instead of leaving a gap.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "how-to-compare-machined-parts-quotes-from-indian-plants",
    title: "How to compare machined parts quotes from Indian plants",
    date: "2026-10-28",
    summary:
      "Two quotes for the same machined part only compare once they name the same drawing revision, material grade, Incoterm, currency and validity date.",
    bucket: "sourcing",
    image: "/images/articles/how-to-compare-machined-parts-quotes-from-indian-plants.jpg",
    imageAlt: "Two printed quotes side by side on a desk next to a machined steel flange",
    body: [
      "Two quotes for the same machined part only compare once they name the same drawing revision, material grade, Incoterm, currency and validity date. Until they do, the lower total may be pricing a different job. So line the quotes up row by row before you look at the bottom line.",
      "## Are the quotes pricing the same part?",
      "Start with the drawing revision each quote names. A price on Rev B and a price on Rev C are two parts. Then the material: one plant quotes the grade you named, another quotes an equivalent. Note it, and decide in writing whether you accept it. Then heat treatment, surface finish and documents. A quote that includes a mill test certificate to EN 10204 3.1 and a dimensional report is pricing more work than one that says nothing ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq)). Silence isn't a no. Ask. If your RFQ left a point open, each plant filled it with its own assumption; [our RFQ guide](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send) covers closing those gaps before the quotes come back.",
      "## Which Incoterm and currency is each quote in?",
      "An ex-works price and a CIF Jebel Ali price are not the same number written two ways. The Incoterm decides who pays which costs up to which point, and under Incoterms 2020 each rule lists its costs in one place, articles A9 and B9 ([ICC Incoterms 2020](https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/)). Put every quote on the same rule and the same named place, or ask the plant to requote. Under CIF, the default insurance is Institute Cargo Clauses (C) unless you agree higher cover (same ICC page; [our note on CIF and war risk](https://sourza.com/resources/under-cif-war-risk-is-yours-to-ask-for)). Then currency. A rupee quote and a dirham quote drift apart as the rate moves, so write down which currency each is in and the date you converted at. Payment terms go in the same row: compare on the same terms, for example 30/70 TT.",
      "## How long is each quote valid, and what moves the price?",
      "Every quote should carry a validity date. If one doesn't, ask for it before you count that quote. Then read what the plant says can move the price inside that window: material, freight, exchange rate. A price that holds for a short window with no conditions and a price that holds longer but resets with material cost are different offers. Lead time belongs here too. Check whether the weeks count from the PO, from drawing approval or from receipt of the advance. Three plants can quote the same number of weeks and start three different clocks.",
      "## Who owns tooling and fixtures, and is it priced in?",
      "One plant puts fixtures, special tooling or programming into a one-time charge. Another spreads it across the unit price. Neither is wrong. But a lower unit price plus a tooling charge can cost more at your quantity than a higher unit price without one, so add them up at the quantity you'll actually order. Do the same for first-article or sample charges. Then ask who owns the fixture once it's paid for, where it's kept, and whether it comes to you if the part moves. Put the answer in the PO.",
      "In short: Two quotes for the same machined part only compare once they name the same drawing revision, material grade, Incoterm, currency and validity date. Add tooling and one-time charges at your real quantity before you compare totals.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step",
    title: "CEPA certificate of origin for UAE exports: a step-by-step guide for Indian plants",
    date: "2026-10-26",
    summary:
      "Under the India–UAE CEPA, the plant applies for the CEPA certificate of origin on DGFT's eCoO 2.0 system, with a current IEC and a Class III DSC.",
    bucket: "policy",
    image: "/images/articles/cepa-certificate-of-origin-for-exports-to-the-uae-step-by-step.jpg",
    imageAlt: "Machined steel flange resting on a stack of export documents beside a stamp and a laptop on an office desk",
    body: [
      "Under the India–UAE CEPA, the plant, as exporter, applies for the CEPA certificate of origin online, through DGFT's eCoO 2.0 system on the [government trade portal](https://www.trade.gov.in/). The UAE importer then presents it at clearance to claim the preferential rate. The certificate only holds if the part meets the rule of origin for its HS code, and the plant's own records show it. Rules change; confirm with your advisor.",
      "## What does a plant need before the first application?",
      "Three things. An Importer Exporter Code (IEC) with a current email and mobile number in the DGFT system, because the registration password goes to the IEC holder and branch details fill in from the IEC record. A Class III digital signature certificate (DSC), the same one used for other DGFT applications ([DGFT Trade Notice 05/2022-23](https://content.dgft.gov.in/Website/dgftprod/b603f8eb-91c3-4bba-b37e-ad33d6e7f855/Trade%20Notice%2005%20-%20India%20UAE%20CEPA%20go-live.pdf)). And a registration on eCoO 2.0. Since 17 January 2025, CEPA certificates of origin are filed there, and the old platform at coo.dgft.gov.in takes no new applications under the preferential scheme ([DGFT notice](https://coo.dgft.gov.in/), [Trade Notice 24/2024-25](https://content.dgft.gov.in/Website/dgftprod/6078e80d-9233-4092-a92b-838e0870ef8e/Rescheduling%20of%20Launch%20Date%20for%20Preferential%20eCoO%202.0%20System-reg..pdf)).",
      "## How does a plant check that the part qualifies?",
      "Start with the HS code at six digits, [agreed with the buyer before the PO](https://sourza.com/resources/rfq-for-machined-parts-what-to-put-in-it-before-you-send). The agreement gives two routes: wholly obtained in India, or meeting the product-specific rule for that HS code (Article 3.2, [CEPA text](https://www.eicindia.gov.in/WebApp1/resources/PDF/India-UAE%20Comprehensive%20Economic%20Partnership%20Agreement.pdf)). A part machined from imported bar is not wholly obtained. So the product-specific rule decides, and depending on the code it may ask for a change in tariff classification, a minimum value content, or both. Work it out per part, not per plant. Two parts off the same line can sit under different rules.",
      "## What goes into the application?",
      "On the platform, the plant chooses the preferential scheme, the India–UAE CEPA, a normal certificate and the issuing agency. Then it enters exporter details, the product with its HS code, the raw materials with their country of origin, and the description of goods. The commercial invoice is a mandatory upload ([Noida SEZ procedure](https://www.nsez.gov.in/Resources/Trade/Documents%20for%20COO%20issuance%20UAE.pdf)). It signs with the DSC and submits. Screens on eCoO 2.0 may differ from older guides, so follow the help manual on the portal. Behind the form sits the cost breakup per consignment: inputs, their origin, their value. The agreement asks for supporting records to be kept for five years (Article 3.19).",
      "## What should match across the shipping documents?",
      "The description, quantity and HS code should read the same on the invoice, the packing list, the shipping bill and the certificate. \"Machined components\" on one and \"shafts\" on another is defensible each time and a query when read together. Send the buyer a copy of the certificate with the invoice and packing list before the vessel sails, so their broker can check the UAE side early. The plant knows its own costing best. The point is only that the buyer sees the same story on every page.",
      "In short: Under the India–UAE CEPA, the plant applies for the CEPA certificate of origin on DGFT's eCoO 2.0 system, with a current IEC and a Class III DSC. Check the product-specific rule for the HS code first, and keep the cost records for five years.",
      "Make machined parts for export to the Gulf? Tell us about your plant and how you work. [Tell us about your plant](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "rfq-for-machined-parts-what-to-put-in-it-before-you-send",
    title: "RFQ for machined parts: what to include before you send",
    date: "2026-10-23",
    summary:
      "An RFQ for machined parts should name what's checked on arrival: tolerances, finish, grade, heat treatment, documents, packing and the Incoterm.",
    bucket: "sourcing",
    image: "/images/articles/rfq-for-machined-parts-what-to-put-in-it-before-you-send.jpg",
    imageAlt: "Machined steel shaft and caliper resting on an engineering drawing on a workshop bench",
    body: [
      "An RFQ for machined parts should name what's checked on arrival: tolerances, finish, grade, heat treatment, documents, packing and the Incoterm. Leave one out and each plant fills the gap with its own assumption. The quotes come back. They just don't answer the same question.",
      "## What goes on the technical side of the RFQ?",
      "Start with the drawing and its revision letter. Then tolerances. \"As per standard\" means different things in different shops, so name the general tolerance you mean, for example ISO 2768-m, and mark the two or three features that actually matter, with a datum where position or runout counts. Give surface finish as an Ra value on the faces that seal, slide or mate. Give material as a grade under a named standard, not \"SS\" or \"alloy steel\", and say whether an equivalent grade needs your written approval. Give heat treatment as condition and hardness range, and say whether it comes before or after finish machining. That changes the process route, not just the price.",
      "## Which documents and packing should the RFQ name?",
      "Documents cost the plant time and money, so they belong in the RFQ, not the PO. Name the certificate: a mill test certificate to EN 10204 3.1, heat number traceable to each part ([our mill test certificate guide](https://sourza.com/resources/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq) covers why). Say what dimensional report you want: how many pieces, measured values on which features. Say if there's third-party inspection. Then packing: VCI wrap or oil, crate type, ISPM 15 treated wood ([IPPC standard](https://www.ippc.int/en/core-activities/standards-setting/ispms/)) for any wooden packaging, maximum weight per crate, part number on each crate. Carbon steel can rust on a humid sea leg. If you want protection, write it down.",
      "## What commercial terms should the RFQ state?",
      "State the quantity and any price break you want quoted, say 200 pieces with a price at 500. State the Incoterm with its place and version, for example CIF Jebel Ali, Incoterms 2020, because it decides who books the freight and the insurance. State payment terms, for example 30/70 TT. Give a required-at-site date, not \"ASAP\", and name one person for technical questions. If you can't decide something yet, say so. \"Finish on non-functional faces: plant's standard, please state\" turns a guess into a stated assumption you can compare.",
      "## Why does a longer RFQ get a firm price sooner?",
      "A careful plant quotes what it can prove at inspection. Faced with a gap, its estimator either prices in a contingency or sends a question and waits. Each question is a round of email across a time difference. If six points are open and each takes a working day to answer, that's more than a week before a firm price exists. A complete RFQ can be priced in one sitting. And it still doesn't tell the plant how to machine the part. That stays the plant's call.",
      "In short: An RFQ for machined parts should name what's checked on arrival: tolerances, finish, grade, heat treatment, documents, packing and the Incoterm. Where you can't decide yet, ask the plant to state its assumption.",
      "Got a part you're trying to source? Send us the drawing or a plain description and we'll turn it into a brief. [Tell us about your part](https://sourza.com/#introduction)",
    ],
  },
  {
    slug: "mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq",
    title: "Mill test certificates: ask for EN 10204 3.1 in the RFQ",
    date: "2026-10-21",
    summary:
      "An RFQ that says \"MTC required\" doesn't say which certificate, so name EN 10204 3.1 and ask for the heat number to trace to each part.",
    bucket: "sourcing",
    image: "/images/articles/mill-test-certificates-ask-for-en-10204-3-1-in-the-rfq.jpg",
    imageAlt: "Machined steel shaft and flange beside a blank inspection certificate on a workshop bench",
    body: [
      "Name the certificate in the RFQ: EN 10204 3.1, with the heat number traceable to each part. \"MTC required\" alone can be met four different ways. EN 10204 is the European standard for inspection documents on metal products, and a mill test certificate (MTC) is usually issued to one of its four types.",
      "## EN 10204 2.1 vs 2.2 vs 3.1 vs 3.2: what's the difference?",
      "A 2.1 declares the material meets the order, with no test results. A 2.2 adds results, but from the mill's routine testing, not necessarily on the material you're getting. A 3.1 gives results from tests on the material actually supplied, validated by an inspection representative independent of production. A 3.2 is that, plus your inspector or one named by regulation (EN 10204:2004, clauses 3 and 4).",
      "## Why does \"MTC required\" cause problems at dispatch?",
      "So a plant can meet \"MTC required\" with a 2.2, honestly, and it still isn't what your end customer's QA expected. That usually comes out at dispatch, or when the parts reach site. Then it's a document chase across two time zones, or a re-order. A 3.2 is a bigger ask again. It needs an outside inspector involved, so it has to be agreed before the material is bought, and quoted for.",
      "## How does traceability work when the plant isn't the mill?",
      "The plant usually isn't the mill. It buys bar from a mill or a stockist and machines it. The standard covers that: whoever passes the material on hands over the original certificate or a copy, unaltered, with a way to trace product to paper (clause 6). In practice that's the heat number. It should be on the certificate, on the bar, and on the plant's route card after cutting. Ask how the plant keeps that link once the bar is in pieces. A plant with a working system can walk you through it quickly. If it heat-treats, ask for that record too.",
      "## What should the RFQ line say?",
      "One line in the RFQ settles most of it: \"Mill test certificate to EN 10204 3.1 from the mill, heat number traceable to each part, copy with the dispatch documents.\" Then every plant quotes the same paper. The plant stays the exporter and issues its own documents. Your job is to say which ones you need before the PO, not after.",
      "In short: an RFQ that says \"MTC required\" doesn't say which certificate, so name EN 10204 3.1 and ask for the heat number to trace to each part. A 3.2 needs an outside inspector, so agree it before the material is bought.",
    ],
  },
  {
    slug: "under-cif-war-risk-is-yours-to-ask-for",
    title: "Under CIF, war risk is yours to ask for",
    date: "2026-10-16",
    summary:
      "A CIF quote from an Indian plant only has to carry Institute Cargo Clauses (C) cover, so Gulf buyers need to ask for war risk by name.",
    bucket: "sourcing",
    image: "/images/articles/under-cif-war-risk-is-yours-to-ask-for.jpg",
    imageAlt: "Container ship at anchor off a Gulf port at dusk",
    body: [
      "Many Gulf POs for machined parts say CIF Jebel Ali. It feels safe. The plant books the freight and buys the insurance. But under Incoterms 2020, risk passes to you once the goods are on board in India.",
      "Under CIF, the plant only has to buy minimum cover: Institute Cargo Clauses (C). That's the narrowest standard cover. War and strikes are not in it. They generally have to be requested. If nobody asks, nobody adds them.",
      "That used to be a footnote. It isn't now. Shipping near Hormuz has been disrupted this month.",
      "None of this needs a new contract. It needs one line in the RFQ: \"Quote CIF Jebel Ali with Institute War Clauses and Strikes Clauses (Cargo) added, and name the cover and insurer on the quote.\"",
      "The plant stays the exporter and books what you agreed. Getting the right cover is a matter of being specific. Insurance terms change from deal to deal, so confirm yours with your advisor or forwarder.",
    ],
  },
  {
    slug: "what-a-power-cut-in-india-does-to-your-dispatch-date",
    title: "India power shortage 2026: what it means for dispatch dates",
    date: "2026-10-16",
    summary:
      "India's power-station coal shortage can turn into a slipped dispatch date, so ask the plant how it's powered before you rely on the schedule.",
    bucket: "macro",
    image: "/images/articles/what-a-power-cut-in-india-does-to-your-dispatch-date.jpg",
    imageAlt: "CNC machines on a dimly lit machining shop floor",
    body: [
      "On 8 October, 87 of the 191 coal-fired power stations tracked by the Central Electricity Authority held less than 25% of the coal stock they're meant to hold. That's nearly half (CEA daily coal stock report, 8 Oct 2026).",
      "None of that is in a quote you got last month. It can show up later, as a dispatch date that quietly moves or a revised price on heat-intensive steps.",
      "So before you rely on a schedule, ask the plant two things. First: is it on grid power or captive power? Second: what runs the furnace and the CNC line when the grid cuts?",
      "A plant that answers plainly and builds a buffer into the date is giving you more than a tight promise. That's worth more than a few days on paper.",
    ],
  },
  {
    slug: "rodtep-ends-31-december-check-your-january-quotes",
    title: "RoDTEP ends on 31 December. Check your January quotes.",
    date: "2026-10-16",
    summary:
      "RoDTEP is only notified to 31 December 2026, so ask any Indian plant quoting for January dispatch whether its price assumes the remission.",
    bucket: "policy",
    image: "/images/articles/rodtep-ends-31-december-check-your-january-quotes.jpg",
    imageAlt: "Export documents, a desk calendar and machined parts on a desk",
    body: [
      "India's RoDTEP scheme refunds some of the embedded taxes and duties on exported goods. DGFT Notification 41/2026-27, dated 30 September 2026, extends it to 31 December 2026 at unchanged rates and value caps. PIB announced it on 2 October (https://www.pib.gov.in/PressReleasePage.aspx?PRID=2318052). Nothing has been notified beyond that date yet. Last checked: 16 Oct 2026.",
      "That matters if your parts ship in January. Some plants may build the expected remission into their price. Others may not. Either is fine. Not knowing which one you're looking at is the problem.",
      "If a plant quoted in September for a February dispatch, ask one plain question. Does this price assume RoDTEP? If it does, ask what happens to the price if the scheme isn't extended. Get the answer in writing before the PO, not in an email after dispatch.",
      "Same goes for quote validity. A quote with no validity date is an opinion. Put a date on it, and put the assumptions next to it: material, energy, incentives.",
      "The plant is the exporter, so it claims the remission, and its pricing reflects its own view. Your job is to make sure that view is stated, so two quotes answer the same question. Rules change; confirm with your advisor before you rely on the current position.",
    ],
  },
];

export const BUCKETS: ArticleBucket[] = ["sourcing", "policy", "macro"];

export function getArticle(slug: string) {
  return ARTICLES.find((article) => article.slug === slug);
}

export function listArticles() {
  return [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function readingTime(article: Article) {
  const words = [article.title, article.summary, ...article.body]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function getRelatedArticles(slug: string, limit = 5) {
  const current = getArticle(slug);
  if (!current) return [];

  const others = listArticles().filter((article) => article.slug !== slug);
  const sameBucket = others.filter((article) => article.bucket === current.bucket);
  const otherBuckets = others.filter((article) => article.bucket !== current.bucket);

  return [...sameBucket, ...otherBuckets].slice(0, limit);
}

export function getAdjacentArticles(slug: string) {
  const ordered = listArticles();
  const index = ordered.findIndex((article) => article.slug === slug);
  if (index < 0) return { prev: null, next: null };

  return {
    prev: ordered[index + 1] ?? null,
    next: ordered[index - 1] ?? null,
  };
}
