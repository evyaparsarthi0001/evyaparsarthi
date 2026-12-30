/* One page per registration service: /business-registration-services/<slug>.
   The key is serviceId(name) from payments.ts; name, price and time come from site.ts.
   Government rules and fees checked on 30 December 2026. Recheck them once a year. */

export type ServiceDetail = {
  title: string; // for search results, 42 letters or fewer
  description: string;
  intro: string[];
  who: string[];
  documents: string[];
  steps: string[];
  govtFee: string;
  goodToKnow: string[];
  faqs: { q: string; a: string }[];
  related: string[]; // slugs of other services
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "gst-registration": {
    title: "GST Registration for Online Sellers",
    description: "GST registration for Amazon, Flipkart, Myntra and Meesho sellers at ₹1,000. See the documents, steps and who needs a GSTIN. Done online, all over India.",
    intro: [
      "A GST number (GSTIN) is the first thing most marketplaces ask for. Without it, you can't sell taxable goods to buyers in other states through Amazon, Flipkart or Myntra.",
      "We check your documents before filing, choose the right business details and HSN codes for your products, and follow up until your certificate arrives.",
    ],
    who: [
      "Anyone selling goods to other states through a marketplace, whatever the turnover",
      "Businesses above the turnover limit: ₹40 lakh for goods or ₹20 lakh for services in most states, and lower in some states",
      "Sellers who want to claim input tax credit on stock, packaging and marketplace fees",
    ],
    documents: ["PAN card of the owner or business", "Aadhaar card linked to a mobile number", "Passport-size photo", "Address proof of the business: electricity bill, with rent agreement or owner's consent if it isn't yours", "Bank details: cancelled cheque or statement", "For firms and companies: deed or incorporation certificate, and authorisation letter"],
    steps: ["Send your documents on WhatsApp", "We check that name and address match everywhere", "We file the application on the GST portal", "You complete the Aadhaar OTP yourself", "We answer any query from the GST officer", "You receive the GSTIN and certificate"],
    govtFee: "The government charges no fee for GST registration. Our ₹1,000 is for preparing, filing and following up.",
    goodToKnow: [
      "The approval date is decided by the GST department. An application with clear, matching documents moves faster.",
      "After registration you must file returns even in a month with no sales.",
      "If you sell only within your own state and stay under the turnover limit, you may be able to start with an Enrolment ID instead of a GSTIN.",
    ],
    faqs: [
      { q: "Can I use my home address for GST registration?", a: "Yes. Many online sellers register from home. You need address proof, such as an electricity bill, and a consent letter if the property is in someone else's name." },
      { q: "Do I need GST to sell on Meesho?", a: "Not always. Sellers who supply only within their own state and are below the turnover limit can use an Enrolment ID. To sell all over India, you need a GSTIN." },
      { q: "Can one GST number be used on Amazon, Flipkart, Myntra and Meesho?", a: "Yes. One GSTIN works on every marketplace for the state it is registered in. You may need another state's GSTIN if you store stock in a warehouse there." },
      { q: "Why do GST applications get rejected?", a: "The common reasons are blurry documents, an address that doesn't match the proof, a missing owner's consent letter, or not replying to the officer's query in time." },
    ],
    related: ["gst-return-filing", "msme-udyam-registration", "trademark-registration"],
  },
  "gst-return-filing": {
    title: "GST Return Filing for Online Sellers",
    description: "GSTR-1 and GSTR-3B filing for Amazon, Flipkart, Myntra and Meesho sellers from ₹500. Marketplace TCS matched, due dates tracked, done online.",
    intro: [
      "Marketplace sellers have more to match than a normal shop: sales by state, returns, marketplace invoices and the tax collected at source (TCS) by each platform.",
      "We take your marketplace reports, prepare GSTR-1 and GSTR-3B, and check that the TCS shown by each marketplace reaches your GST cash ledger.",
    ],
    who: ["Every business with an active GSTIN, including months with no sales", "Sellers on more than one marketplace", "Sellers who have missed past returns and want to catch up"],
    documents: ["Sales and tax reports from each marketplace", "Purchase invoices for the month", "Marketplace fee and advertising invoices", "Details of offline sales, if any", "GST portal access, given by you"],
    steps: ["You share the month's reports", "We match sales, returns and TCS", "We send you the tax summary to approve", "You pay any tax due yourself on the portal", "We file and send you the acknowledgement"],
    govtFee: "There is no fee for filing on time. Late filing brings a late fee, and interest is charged on unpaid tax.",
    goodToKnow: [
      "Monthly filers generally file GSTR-1 by the 11th and GSTR-3B by the 20th of the next month.",
      "If your turnover is up to ₹5 crore, you may be able to file quarterly under the QRMP scheme.",
      "GSTR-3B late fees are generally ₹50 a day, or ₹20 a day for a nil return, up to a limit that depends on turnover.",
    ],
    faqs: [
      { q: "Do I have to file GST returns if I had no sales?", a: "Yes. A nil return is still needed for as long as the GSTIN is active. It is quick to file, but skipping it adds late fees." },
      { q: "What is TCS on marketplace sales?", a: "Marketplaces collect a small percentage of your net taxable sales as GST TCS and deposit it in your name. You can see it on the GST portal and use it to pay your tax." },
      { q: "Can you file returns I missed earlier?", a: "Yes. Share the reports for the missed months and we'll tell you the late fee and interest before we file." },
    ],
    related: ["gst-registration", "income-tax-return-itr", "balance-sheet-preparation"],
  },
  "income-tax-return-itr": {
    title: "ITR Filing for Online Sellers at ₹500",
    description: "Income tax return filing for Amazon, Flipkart, Myntra and Meesho sellers, freelancers and salaried people at ₹500. Marketplace TDS checked. 100% online.",
    intro: [
      "Income from selling online is business income, so it needs a business return, even when you also have a salary.",
      "We match your marketplace sales with your bank account, check the tax already deducted by marketplaces, and choose the return form that suits your case.",
    ],
    who: ["Online sellers and traders", "Freelancers and professionals", "Salaried people who also sell online", "Anyone who needs income proof for a loan or visa"],
    documents: ["PAN and Aadhaar", "Bank statements for the full year", "Marketplace sales and payment reports", "Expense and purchase records", "Form 16, if you also have a salary", "Investment and insurance proofs"],
    steps: ["Share your documents", "We work out your profit and tax", "We match tax deducted with the department's records", "You approve the final figures", "We file, and you complete the e-verification"],
    govtFee: "There is no fee for filing on time. A late fee can apply after the due date.",
    goodToKnow: [
      "Marketplaces deduct a small income tax (TDS) on your sales. If your total tax is lower, you get the extra back only by filing a return.",
      "Small businesses may be able to use a simpler presumptive scheme, where profit is taken as a percentage of sales.",
      "Due dates differ by type of return and can be extended, so don't wait for the last week.",
    ],
    faqs: [
      { q: "Do I need to file an ITR if my online business made a loss?", a: "It is usually wise to. Filing on time can let you carry the loss forward and set it against future business profit." },
      { q: "Which ITR form do online sellers use?", a: "Usually ITR-3 for regular business income, or ITR-4 for the presumptive scheme. The right one depends on your turnover and other income." },
      { q: "Is the ₹500 fee for every kind of return?", a: "It is our starting service fee as shown on the price list. If your case needs an audit or extra work, we tell you the price before we begin." },
    ],
    related: ["balance-sheet-preparation", "gst-return-filing", "msme-udyam-registration"],
  },
  "balance-sheet-preparation": {
    title: "Balance Sheet Preparation at ₹500 a Year",
    description: "Yearly balance sheet and profit and loss statement for online sellers and small businesses at ₹500 a year. For ITR, bank loans and credit limits.",
    intro: [
      "A balance sheet shows what your business owns and owes. The profit and loss statement shows what it earned. Banks ask for both, and so do several tax returns.",
      "We prepare them from your bank statements, marketplace reports and expense records, in a format banks are used to reading.",
    ],
    who: ["Online sellers filing a regular business return", "Businesses applying for a loan or overdraft", "Partnership firms and LLPs closing their yearly accounts"],
    documents: ["Bank statements for the year", "Marketplace sales and payment reports", "Purchase and expense bills", "Closing stock value", "Loan statements", "Last year's balance sheet, if there is one"],
    steps: ["Share your records", "We sort income, purchases, expenses and stock", "We send you a draft to check", "You confirm stock, cash and dues", "You receive the final statements as PDF"],
    govtFee: "There is no government fee for preparing a balance sheet.",
    goodToKnow: [
      "Count your closing stock on 31 March. A wrong stock figure changes your profit.",
      "Some banks and larger businesses need statements certified or audited by a chartered accountant. That is separate work with its own fee.",
    ],
    faqs: [
      { q: "Can you make a balance sheet from bank statements?", a: "Bank statements are the starting point. We also need marketplace reports, purchase bills, closing stock and loan details to make it correct." },
      { q: "Will a bank accept it for a loan?", a: "Banks have their own rules. Some accept statements filed with your ITR, while others ask for a chartered accountant's certificate. Ask your bank first and tell us what they need." },
    ],
    related: ["income-tax-return-itr", "project-report", "cma-data-report"],
  },
  "msme-udyam-registration": {
    title: "MSME / Udyam Registration at ₹500",
    description: "Udyam (MSME) registration for online sellers and small businesses. See the documents, micro, small and medium limits, benefits and steps. Done online.",
    intro: [
      "Udyam is the government's registration for micro, small and medium businesses. It gives you a permanent Udyam number and certificate.",
      "It is useful for loans under priority-sector lending, some subsidies, protection against delayed payments and a lower trademark filing fee.",
    ],
    who: ["Proprietors, partnerships, LLPs and companies", "Online sellers and traders", "Manufacturers and service providers"],
    documents: ["Aadhaar of the owner, partner or director", "PAN of the owner or business", "GSTIN, if you have one", "Bank account details", "Business address and start date", "Main activity and number of employees"],
    steps: ["Send your details", "We pick the right activity codes", "We fill in the application on the Udyam portal", "You enter the Aadhaar OTP yourself", "You receive the Udyam certificate"],
    govtFee: "The government portal (udyamregistration.gov.in) charges nothing, and you can apply there yourself. Our ₹500 is for filling it in correctly for you.",
    goodToKnow: [
      "Micro: investment up to ₹2.5 crore and turnover up to ₹10 crore.",
      "Small: investment up to ₹25 crore and turnover up to ₹100 crore.",
      "Medium: investment up to ₹125 crore and turnover up to ₹500 crore.",
      "You must stay within both limits for your group.",
    ],
    faqs: [
      { q: "Can an online seller get MSME registration?", a: "Yes. A proprietor selling on Amazon, Flipkart, Myntra or Meesho can register as an MSME." },
      { q: "Does the Udyam certificate expire?", a: "No, it doesn't need renewal. You should keep your details up to date on the portal." },
      { q: "Does Udyam reduce the trademark fee?", a: "Micro and small businesses with Udyam can file a trademark at the lower government fee of ₹4,500 a class instead of ₹9,000." },
    ],
    related: ["trademark-registration", "gst-registration", "project-report"],
  },
  "partnership-firm-registration": {
    title: "Partnership Firm Registration, ₹5,000",
    description: "Start a business with a partner: partnership deed drafting, firm PAN and registration at ₹5,000. See documents, steps and what the deed should cover.",
    intro: [
      "A partnership is a simple way for two or more people to run a business together. The most important paper is the partnership deed, because it decides what happens when partners disagree.",
      "We draft the deed around your real arrangement, apply for the firm's PAN and handle registration with the Registrar of Firms.",
    ],
    who: ["Friends or family starting a shop or online store together", "Two sellers joining their businesses", "Businesses that want something simpler than a company"],
    documents: ["PAN and Aadhaar of all partners", "Photos of all partners", "Address proof of the business", "Rent agreement or owner's consent", "Capital and profit share of each partner"],
    steps: ["Agree on capital, roles and profit share", "We draft the deed", "Partners check and sign on stamp paper", "We apply for the firm's PAN", "We file with the Registrar of Firms", "The firm opens its bank account and gets GST"],
    govtFee: "Stamp duty and the Registrar's fee differ by state. We tell you the exact amount first.",
    goodToKnow: [
      "In a partnership, partners are personally responsible for the firm's debts. An LLP limits that risk.",
      "Registration is optional in law, but an unregistered firm can't easily take a partner or customer to court over a contract.",
      "Write down how a partner can leave and how the money is settled. Most disputes start there.",
    ],
    faqs: [
      { q: "Can a partnership firm sell on Amazon and Flipkart?", a: "Yes. The firm needs its own PAN, GSTIN and bank account, and the names must match across all three." },
      { q: "Partnership or LLP: which is better?", a: "A partnership costs less and has fewer yearly filings. An LLP protects partners' personal property. If you'll take on large stock or credit, look at an LLP first." },
    ],
    related: ["llp-registration", "private-limited-company", "gst-registration"],
  },
  "private-limited-company": {
    title: "Private Limited Company Registration",
    description: "Private limited company registration at ₹9,500 + govt. fees: name approval, DIN, MOA, AOA, certificate, PAN and TAN. See documents, steps and yearly duties.",
    intro: [
      "A private limited company is separate from its owners. That protects your personal property, makes it easier to raise money and gives brands and marketplaces more confidence.",
      "We handle the name, digital forms, MOA and AOA, and the incorporation filing, and then explain what you must do each year.",
    ],
    who: ["Brands planning to grow or raise investment", "Two or more founders who want clear shareholding", "Businesses that need limited liability"],
    documents: ["PAN and Aadhaar of all directors and shareholders", "Photos, mobile numbers and emails", "Bank statement or utility bill as address proof", "Address proof of the registered office", "No-objection letter from the property owner", "Two or three name choices"],
    steps: ["Choose a name and we check if it's free", "Digital signatures are made for the directors", "We draft the MOA and AOA", "We file the incorporation form with the MCA", "You receive the certificate, PAN and TAN", "You open the company's bank account"],
    govtFee: "Government fees and stamp duty depend on your state and share capital, and are extra to our ₹9,500. We tell you the exact amount before filing.",
    goodToKnow: [
      "You need at least two directors and two shareholders. They can be the same two people, and one director must live in India.",
      "There is no minimum capital.",
      "A company must appoint an auditor, hold meetings and file yearly returns, even with no sales. Plan for that cost.",
    ],
    faqs: [
      { q: "Can I convert my proprietorship into a private limited company?", a: "Yes. You form the company, then move the business to it. The company needs its own GSTIN and bank account, and you must update your marketplace accounts." },
      { q: "Can I register a company from my home address?", a: "Yes. You need address proof and a no-objection letter from the owner of the property." },
      { q: "How long does it take?", a: "We usually need about 10 days once all documents are ready. The final approval is with the Ministry of Corporate Affairs." },
    ],
    related: ["startup-india-registration", "llp-registration", "trademark-registration"],
  },
  "llp-registration": {
    title: "LLP Registration Online at ₹9,000",
    description: "LLP registration at ₹9,000: name reservation, LLP agreement, LLPIN, PAN and TAN. See the documents, steps, yearly filings and LLP vs company.",
    intro: [
      "A limited liability partnership gives partners the protection of a company with fewer rules. It suits partners who run the business themselves and don't plan to bring in investors soon.",
      "We reserve the name, file the incorporation and prepare the LLP agreement, which must be filed after the LLP is formed.",
    ],
    who: ["Partners who want to protect personal property", "Service businesses and agencies", "Family businesses moving on from a partnership"],
    documents: ["PAN and Aadhaar of all partners", "Photos, mobile numbers and emails", "Address proof of partners", "Office address proof and owner's consent", "Capital and profit share"],
    steps: ["We check and reserve the name", "Digital signatures are made", "We file the incorporation form", "You receive the LLPIN, PAN and TAN", "We draft and file the LLP agreement"],
    govtFee: "Government fees and stamp duty depend on capital and state. We tell you the exact amount before filing.",
    goodToKnow: [
      "You need at least two partners, and one designated partner must live in India.",
      "The LLP agreement must be filed within 30 days of formation. Late filing adds a daily fee.",
      "An LLP files two yearly forms with the MCA plus its income tax return, even with no business.",
    ],
    faqs: [
      { q: "LLP or private limited: which should an online seller choose?", a: "Choose an LLP if the partners run the business and want fewer rules. Choose a private limited company if you plan to raise investment or give shares to staff." },
      { q: "Does an LLP need an audit?", a: "Only above certain limits of turnover or capital. Below them, yearly accounts are still needed." },
    ],
    related: ["private-limited-company", "partnership-firm-registration", "startup-india-registration"],
  },
  "startup-india-registration": {
    title: "Startup India (DPIIT) Registration",
    description: "Startup India DPIIT recognition support at ₹6,000. See who is eligible, documents, steps, benefits and the turnover limit of ₹200 crore.",
    intro: [
      "Recognition by DPIIT under Startup India opens the door to lower trademark and patent fees, easier government tenders and, for some, a tax holiday.",
      "The key part is explaining what is new or scalable about your business. We help you write that clearly and file the application.",
    ],
    who: ["Private limited companies, LLPs, registered partnership firms and cooperative societies", "Businesses within 10 years of being formed", "Turnover not above ₹200 crore in any year", "Businesses working on something new, improved or scalable"],
    documents: ["Incorporation or registration certificate", "PAN of the business", "Details of directors or partners", "A short write-up on what is innovative", "Website, pitch deck, product photos or video", "Trademark or patent details, if any"],
    steps: ["We check if you're eligible", "We help you write the innovation note", "We file on the government portal", "We answer any query", "DPIIT gives its decision"],
    govtFee: "The government charges no fee for DPIIT recognition. Our ₹6,000 is for preparing and filing your application.",
    goodToKnow: [
      "A proprietorship can't apply. You need a company, LLP, registered partnership or cooperative society first.",
      "A business formed by splitting up an existing one isn't eligible.",
      "Recognition doesn't bring the income tax holiday by itself. That needs a separate application.",
    ],
    faqs: [
      { q: "Is approval guaranteed?", a: "No. DPIIT decides. A shop that only resells other people's products may find it hard to show innovation, and we'll tell you that before you pay." },
      { q: "Does a startup get a lower trademark fee?", a: "Yes. A recognised startup pays the lower government fee of ₹4,500 a class instead of ₹9,000." },
    ],
    related: ["private-limited-company", "trademark-registration", "llp-registration"],
  },
  "food-licence-fssai": {
    title: "FSSAI Registration for Food Sellers",
    description: "FSSAI registration for home kitchens, food brands and online sellers at ₹550. New turnover limits from April 2026, documents and steps explained.",
    intro: [
      "Everyone who makes, packs, stores or sells food needs an FSSAI registration or licence, whatever the size. Marketplaces ask for the 14-digit number before you can list food.",
      "We check which type you need, prepare the papers and file the application.",
    ],
    who: ["Home kitchens, bakers and snack makers", "Tea, spice, dry fruit and packaged food brands", "Traders reselling packaged food on Amazon, Flipkart or Meesho", "Cloud kitchens and cafes"],
    documents: ["Photo and ID proof of the owner", "Address proof of the place where food is made or stored", "List of food products", "Business registration, if there is one", "For a licence: extra papers such as a layout plan and food safety plan"],
    steps: ["Tell us your products and yearly sales", "We confirm which type you need", "We file on the FoSCoS portal", "You answer any inspection or query with our help", "You receive the 14-digit number"],
    govtFee: "The government fee depends on the type of registration or licence. We tell you the current amount before filing.",
    goodToKnow: [
      "From 1 April 2026, basic registration covers turnover up to ₹1.5 crore. It used to be ₹12 lakh.",
      "Above ₹1.5 crore and up to ₹50 crore you need a state licence, and above ₹50 crore a central licence.",
      "Some kinds of food business need a licence whatever their turnover.",
      "Registrations and licences issued from 1 April 2026 stay valid without renewal.",
    ],
    faqs: [
      { q: "Do I need FSSAI to sell homemade food online?", a: "Yes. Home kitchens need at least a basic registration, and the number must be shown on the pack." },
      { q: "I only resell packaged food. Do I still need it?", a: "Yes. Traders and storage units also need their own registration, separate from the maker's." },
      { q: "Does the ₹550 cover a state or central licence?", a: "No. ₹550 is our fee for basic registration. A state or central licence needs more papers, and we'll quote for it separately." },
    ],
    related: ["gst-registration", "trademark-registration", "msme-udyam-registration"],
  },
  "trademark-registration": {
    title: "Trademark Registration for Brands",
    description: "Trademark registration for online sellers at ₹7,500 + govt. fee. Search, class selection and filing, so you can use ™ and apply for Amazon Brand Registry.",
    intro: [
      "A trademark protects your brand name or logo, so nobody else can sell similar goods under it. It is also the starting point for Amazon Brand Registry.",
      "We search for similar marks first, choose the right class for your products and file the application.",
    ],
    who: ["Sellers with their own brand name on Amazon, Flipkart, Myntra or Meesho", "Fashion labels applying to Myntra", "Businesses whose listings are being copied"],
    documents: ["Brand name, and logo if you want it protected", "PAN and Aadhaar of the owner", "Signed authorisation form", "Udyam or Startup India certificate, for the lower fee", "Date you first used the brand, with a bill or photo as proof"],
    steps: ["We search for similar marks", "You choose the name and class", "You sign the authorisation", "We file, and you get an application number", "You can start using ™", "The office examines the mark, and we tell you about any objection"],
    govtFee: "₹4,500 for each class filed online for individuals, recognised startups and micro or small businesses with Udyam, and ₹9,000 for others. This is extra to our ₹7,500.",
    goodToKnow: [
      "Filing takes about 2 days. Full registration takes many months, because the mark is examined and then published for objections.",
      "Use ™ after filing. Use ® only after the mark is registered.",
      "A registered trademark lasts 10 years and can be renewed.",
      "Descriptive names such as \"Best Cotton Kurti\" are often refused. A made-up name is easier to protect.",
    ],
    faqs: [
      { q: "Can I join Amazon Brand Registry with only a trademark application?", a: "Amazon says a pending application can qualify, and Indian applications are generally accepted. Amazon makes the final decision, and your brand name must be fixed permanently on the product or pack." },
      { q: "How many classes do I need?", a: "One class covers one group of goods. Clothing and footwear are in class 25, and cosmetics in class 3. If you sell in two groups, you need two classes and two government fees." },
      { q: "What if the trademark office objects?", a: "You get a chance to reply in writing. Replying to an objection is separate work, and we'll tell you the cost first." },
    ],
    related: ["msme-udyam-registration", "startup-india-registration", "private-limited-company"],
  },
  "import-export-code-iec": {
    title: "Import Export Code (IEC) Registration",
    description: "IEC registration for importers, exporters and Amazon Global Selling at ₹2,000. See documents, the government fee, steps and the yearly update rule.",
    intro: [
      "You need an Import Export Code to import stock or sell to other countries, including through programmes such as Amazon Global Selling.",
      "We file the application with DGFT and remind you about the yearly update, which many sellers miss.",
    ],
    who: ["Sellers importing goods for resale", "Handicraft, textile and food businesses exporting abroad", "Amazon Global Selling sellers"],
    documents: ["PAN of the owner or business", "Aadhaar or digital signature for signing", "Address proof of the business", "Cancelled cheque or bank certificate", "Mobile number and email"],
    steps: ["Send your documents", "We create the application on the DGFT portal", "You complete the OTP or signature", "The government fee is paid", "You download the IEC certificate"],
    govtFee: "The DGFT application fee is ₹500. We confirm with you how it's paid before filing.",
    goodToKnow: [
      "An IEC has lifetime validity, so there is no renewal fee.",
      "You must confirm or update your details on the DGFT portal every year between April and June, or the code can be switched off.",
      "The IEC is linked to your PAN, so one business has one code.",
    ],
    faqs: [
      { q: "Can an individual get an IEC?", a: "Yes. A proprietor can apply with their own PAN." },
      { q: "Do I need an IEC to buy a few items from abroad for myself?", a: "No. Goods for personal use generally don't need one. You need it when you import or export for business." },
    ],
    related: ["gst-registration", "digital-signature-dsc", "trademark-registration"],
  },
  "iso-certification": {
    title: "ISO Certification Support, ₹2,500",
    description: "ISO 9001 and other ISO certification support for small businesses at ₹2,500. Learn which standard fits, the documents, steps and what buyers check.",
    intro: [
      "An ISO certificate shows that your business follows a recognised system for quality, safety or security. B2B buyers and tenders often ask for one.",
      "We help you choose the standard, prepare the papers and work with the certification body.",
    ],
    who: ["Manufacturers and exporters", "Businesses applying for tenders", "Food businesses and service companies", "Sellers supplying to larger brands"],
    documents: ["Business registration or GST certificate", "PAN and address proof", "Details of products or services", "Number of employees and locations", "A sample invoice or letterhead"],
    steps: ["Tell us who is asking for the certificate", "We suggest the right standard", "We prepare the documents", "The certification body reviews your business", "You receive the certificate"],
    govtFee: "ISO certificates come from private certification bodies, so there is no government fee.",
    goodToKnow: [
      "ISO 9001 is for quality, ISO 22000 for food safety, ISO 14001 for environment and ISO 27001 for information security.",
      "ISO itself doesn't issue certificates. Independent bodies do.",
      "Some tenders and buyers accept only certificates from an accredited body, which can cost more. Check with them first and tell us.",
    ],
    faqs: [
      { q: "Do I need ISO to sell on Amazon or Flipkart?", a: "No. Marketplaces don't generally ask for it. It is more useful for B2B sales and tenders." },
      { q: "Will this certificate be accepted for my tender?", a: "It depends on the tender's wording. Send us the document before you order, so we can check whether it asks for an accredited body." },
    ],
    related: ["msme-udyam-registration", "food-licence-fssai", "trademark-registration"],
  },
  "digital-signature-dsc": {
    title: "Class 3 Digital Signature (DSC), ₹1,500",
    description: "Class 3 digital signature certificate at ₹1,500 for GST, MCA, income tax, e-tenders and DGFT. See documents, online verification and validity.",
    intro: [
      "A digital signature certificate lets you sign government forms online. Companies and LLPs need one for almost every filing.",
      "We arrange a Class 3 signature through a licensed certifying authority and guide you through the video verification.",
    ],
    who: ["Directors and designated partners", "Businesses bidding in e-tenders", "Companies filing GST or income tax returns", "Importers and exporters"],
    documents: ["PAN card", "Aadhaar card or other address proof", "Photo", "Mobile number and email in your name", "For an organisation: GST or registration papers and an authorisation letter"],
    steps: ["Send your documents", "We submit the application", "You record a short video and enter the OTP", "The certifying authority approves it", "The signature is set up on a USB token"],
    govtFee: "There is no separate government fee. Ask us whether the USB token is included for your order.",
    goodToKnow: [
      "Certificates are issued for a fixed period, usually one to three years, and then a new one is needed.",
      "Keep the token and its password yourself. Anyone holding both can sign in your name.",
      "Never let someone else do the video verification for you.",
    ],
    faqs: [
      { q: "Which class of digital signature do I need?", a: "Class 3. It is the type used for company filings, GST, income tax and e-tenders." },
      { q: "Does a proprietor need a DSC for GST?", a: "Usually not. Proprietors can sign GST forms with an Aadhaar OTP. Companies and LLPs need a DSC." },
    ],
    related: ["private-limited-company", "llp-registration", "import-export-code-iec"],
  },
  "project-report": {
    title: "Project Report for Bank Loan, ₹1,100",
    description: "Bank-ready project report for business, Mudra and PMEGP loans at ₹1,100, with cost, sales and profit projections. See the details we need and steps.",
    intro: [
      "A project report tells the bank what you'll do with the loan and how you'll repay it. A clear report answers the manager's questions before they're asked.",
      "We build it from your real plan: cost of the project, how it's funded, expected sales and yearly profit.",
    ],
    who: ["New businesses applying for a first loan", "Sellers who need money for stock or equipment", "Applicants under schemes such as Mudra or PMEGP"],
    documents: ["PAN, Aadhaar and address proof", "Business idea and location", "Quotations for machines or equipment", "Expected sales and prices", "Your own contribution and loan amount", "Udyam and GST details, if you have them"],
    steps: ["We discuss your plan on a call", "You share quotations and costs", "We prepare projections", "You check that the numbers are realistic", "You get the final report as PDF"],
    govtFee: "There is no government fee for a project report. The bank or scheme may have its own charges.",
    goodToKnow: [
      "The bank decides the loan. A report helps, but it can't guarantee approval.",
      "Use numbers you can explain. Managers often ask how you reached your sales figure.",
    ],
    faqs: [
      { q: "Do you arrange the loan too?", a: "No. We prepare the report. You apply at your bank, and the decision is theirs." },
      { q: "Project report or CMA data: which do I need?", a: "New projects usually need a project report. Existing businesses asking for working capital are often asked for CMA data. Ask your bank which one it wants." },
    ],
    related: ["cma-data-report", "msme-udyam-registration", "balance-sheet-preparation"],
  },
  "cma-data-report": {
    title: "CMA Data Report for Bank Loan, ₹1,000",
    description: "CMA data report for working capital, overdraft and business loans at ₹1,000. See what it contains, the documents needed and how it helps the bank.",
    intro: [
      "CMA stands for Credit Monitoring Arrangement. It puts your past results and future projections into the format banks use to decide a working-capital limit.",
      "We prepare it from your balance sheets and expected sales, and explain the key ratios so you can answer the bank's questions.",
    ],
    who: ["Businesses applying for cash credit or overdraft", "Businesses renewing or raising a bank limit", "Sellers who need money for festival stock"],
    documents: ["Balance sheets for the last two or three years", "Income tax returns", "GST returns", "Existing loan details and sanction letters", "Expected sales for the coming years", "Limit you want"],
    steps: ["Share your financial papers", "We study past results", "We prepare projections with you", "We build the CMA statements and ratios", "You get the report to submit to the bank"],
    govtFee: "There is no government fee for a CMA report. Your bank may charge its own processing fee.",
    goodToKnow: [
      "A CMA report usually covers existing and proposed limits, an operating statement, a balance sheet analysis, working capital, fund flow and ratios.",
      "Projections should follow from your past growth. A sudden jump needs a good reason, such as a new order.",
      "Some banks ask for a chartered accountant's signature. That is separate, so check first.",
    ],
    faqs: [
      { q: "Can a new business get a CMA report?", a: "A new business has no past results, so banks usually ask for a project report instead." },
      { q: "Does a CMA report guarantee the loan?", a: "No. It gives the bank the numbers it needs. The bank also looks at your credit history, security and account behaviour." },
    ],
    related: ["project-report", "balance-sheet-preparation", "income-tax-return-itr"],
  },
};
