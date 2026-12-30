/* Starter articles. All original and general. Edit freely, and add your own real
   experience and examples: that is what makes a blog rank and convert.
   Policies and fees on marketplaces change, so each article tells readers to check the latest rules. */

export type Block = { h: string; p?: string[]; ol?: string[]; ul?: string[]; links?: { label: string; href: string }[] };
export type Post = {
  slug: string;
  title: string;
  seoTitle?: string; // shorter title for search results, when the heading is long
  excerpt: string;
  category: "Amazon" | "Flipkart" | "Myntra" | "Meesho" | "GST and registration" | "Ads and growth";
  date: string; // YYYY-MM-DD
  updated?: string; // date of the last real change
  lang?: "hi"; // for articles written in Hindi
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "how-to-sell-on-amazon-india-step-by-step",
    seoTitle: "How to Sell on Amazon India for Beginners",
    title: "How to sell on Amazon India: a step-by-step guide for new sellers",
    excerpt: "Start selling on Amazon India as a beginner: documents, registration, fees, first listing, shipping and first order, explained step by step.",
    category: "Amazon",
    date: "2026-12-18",
    updated: "2026-12-30",
    blocks: [
      { h: "The short answer", p: ["To sell on Amazon India you need a GSTIN, PAN, bank account, mobile number and email. Register at sell.amazon.in, add your products, choose how to ship, set your price and go live. If your documents match, the account side can be done in a few days. Getting regular orders takes longer."] },
      { h: "Step 1: Choose what to sell", p: ["Before you register, pick one or two products and work out the real cost of each: purchase price, packaging, shipping, fees, GST and expected returns. Many sellers skip this and find out later that they lose money on every order."], ul: ["Pick something small, light and hard to break for your first product", "Check that you can restock it quickly", "Search for it on Amazon and look at the price, photos and reviews of the top ten", "Check if the category or brand needs approval"], links: [{ label: "Work out your profit with our free calculator", href: "/calculators" }] },
      { h: "Step 2: Keep your documents ready", ul: ["GSTIN, unless you sell only GST-exempt goods such as books", "PAN card", "Active bank account in the business or owner's name", "ID and address proof of the owner", "Mobile number and email you can open for OTPs", "Extra papers for some products, such as FSSAI for food"], p: ["Your name and address should match on PAN, GST and bank records. A mismatch is one of the most common reasons for delay."], links: [{ label: "GST registration: documents and steps", href: "/business-registration-services/gst-registration" }, { label: "FSSAI registration for food sellers", href: "/business-registration-services/food-licence-fssai" }] },
      { h: "Step 3: Create your seller account", ol: ["Go to sell.amazon.in and choose Start Selling", "Sign in with an email you'll use only for the business", "Enter your GSTIN, business name and pickup address", "Add your bank account and complete the checks Amazon asks for", "Set your shipping method and return address"], p: ["Always type the address yourself and never share an OTP or password with anyone who offers to do this for you. An agency can help through Amazon's user permissions, without your password."] },
      { h: "Step 4: Understand the fees", p: ["You pay Amazon only when you sell. The main charges are the referral fee, closing fee, shipping or fulfilment fee, and 18% GST on those fees.", "In March 2026 Amazon announced zero referral fees on products priced under ₹1,000 across more than 1,800 categories, from 16 March 2026. Other fees still apply, so check the current rate card for your category."], links: [{ label: "Amazon's announcement on zero referral fees", href: "https://www.aboutamazon.in/news/small-business/amazon-seller-fee-reduction-zero-referral-march-2026" }] },
      { h: "Step 5: List your products", p: ["If the exact product is already on Amazon, you add your offer to that page. If it's new, you create the page yourself with a title, bullet points, description, photos and price."], links: [{ label: "How to list products on Amazon, with a checklist", href: "/blog/how-to-list-products-on-amazon-india" }] },
      { h: "Step 6: Choose how to ship", ul: ["Fulfilment by Amazon (FBA): you send stock to Amazon's warehouse, and Amazon packs, ships and handles returns. Good for small, fast-moving products.", "Easy Ship: you store and pack, and Amazon's courier collects and delivers. Good for most beginners.", "Self-ship: you handle everything. Useful for local delivery or special products."] },
      { h: "Step 7: Get your first orders", ul: ["Price close to similar products, but never below your cost", "Dispatch the same or next day", "Start one small ad campaign after your photos and title are ready", "Reply quickly to buyer questions", "Never buy fake reviews. It can get your account suspended."], links: [{ label: "Amazon PPC basics for new sellers", href: "/blog/amazon-ppc-basics-for-new-sellers" }] },
      { h: "Mistakes beginners make", ul: ["Buying too much stock before testing", "Copying another seller's photos or title", "Forgetting returns when setting the price", "Ignoring emails about account health", "Starting ads before the listing is ready"] },
      { h: "Common questions", p: ["Can I sell on Amazon without GST? In most cases, no. You need a GSTIN for taxable goods. Sellers of only exempt goods such as books are the main exception.", "How much money do I need to start? There's no joining fee. Your main costs are first stock, packaging, photos and a small ad budget. Start with what you can afford to lose while you learn.", "Can I start from home or a small town? Yes. You need a pickup address that a courier serves. An office or shop isn't needed."] },
    ],
  },
  {
    slug: "how-to-sell-on-meesho-without-gst",
    seoTitle: "How to Sell on Meesho Without GST Number",
    title: "How to sell on Meesho without a GST number",
    excerpt: "Yes, small sellers can sell on Meesho without GST using an Enrolment ID. See who qualifies, how to get the ID, and the limits you should know.",
    category: "Meesho",
    date: "2026-12-30",
    blocks: [
      { h: "The short answer", p: ["Yes, you can. Since October 2023, small sellers can sell goods through a marketplace without a GSTIN if they sell only inside their own state and stay below the GST turnover limit. Instead of a GSTIN you use an Enrolment ID (also called a UIN), which comes from the GST portal."] },
      { h: "Who can do this", ul: ["You sell goods only to buyers in your own state", "Your yearly turnover is below the GST limit: ₹40 lakh for goods in most states, and lower in some", "You don't already have a GSTIN on the same PAN", "You sell from one state only"] },
      { h: "How to get your Enrolment ID", ol: ["Open the GST portal at gst.gov.in", "Look for the option for unregistered people who supply through e-commerce operators", "Enter your PAN, state, address, mobile number and email", "Complete the OTP", "Save the Enrolment ID you receive"], p: ["Do this yourself on the official portal, and never share the OTP."] },
      { h: "How to register on Meesho", ol: ["Go to supplier.meesho.com and sign up with your mobile number", "Choose the option for sellers without GST and enter your Enrolment ID", "Add your pickup address in the same state", "Add your bank account", "Upload your first products with real photos"] },
      { h: "The limits you should know", ul: ["Buyers in other states won't be able to order from you, so you reach far fewer people", "You can't claim back the GST you pay on stock, packaging or fees", "When you cross the turnover limit or want to sell in other states, you must take a GSTIN first"] },
      { h: "Should you just get GST?", p: ["If you're testing one or two products, starting without GST is fine. If you're serious about growing, a GSTIN is worth it, because it opens all of India to you and lets you sell on Amazon and Flipkart too. Remember that a GSTIN means filing returns even in months with no sales."], links: [{ label: "GST registration for ₹1,000: documents and steps", href: "/business-registration-services/gst-registration" }, { label: "Meesho account management", href: "/marketplaces/meesho" }, { label: "How to price for profit on Meesho", href: "/blog/meesho-pricing-and-rto-reduction-guide" }] },
      { h: "Check the latest rules", p: ["Rules for sellers without GST can change. Confirm them on the GST portal and in Meesho's supplier panel before you start."], links: [{ label: "Meesho's note on sellers without GST", href: "https://www.meesho.io/blog/meesho-makes-platform-non-gst-inclusive-enabling-millions-of-new-sellers-to-come-online" }] },
    ],
  },
  {
    slug: "amazon-flipkart-meesho-myntra-which-is-best-for-new-sellers",
    seoTitle: "Amazon vs Flipkart vs Meesho for Sellers",
    title: "Amazon, Flipkart, Meesho or Myntra: where should a new seller start?",
    excerpt: "Compare Amazon, Flipkart, Meesho and Myntra on fees, documents, buyers and products, and choose the right marketplace to start selling.",
    category: "Ads and growth",
    date: "2026-12-30",
    blocks: [
      { h: "The short answer", ul: ["Low-price fashion, home and daily-use items: start with Meesho", "Branded, higher-priced or searched-for products: start with Amazon", "Fashion, electronics accessories and home goods in volume: start with Flipkart", "You own a fashion or beauty brand: prepare for Myntra", "Best second step: add another marketplace once the first one runs smoothly"] },
      { h: "Amazon", p: ["Buyers come to Amazon to search, so good keywords and reviews matter a lot. It suits brands, because Brand Registry gives you A+ content and a Brand Store. There are more rules to follow, and ads cost more in crowded categories."], ul: ["Documents: GSTIN, PAN and bank account", "Fees: from 16 March 2026, zero referral fee on products under ₹1,000 in more than 1,800 categories. Shipping and closing fees still apply."], links: [{ label: "How to sell on Amazon India", href: "/blog/how-to-sell-on-amazon-india-step-by-step" }] },
      { h: "Flipkart", p: ["Flipkart brings strong volume during sale events such as Big Billion Days. Listing quality and fast dispatch decide how visible you are."], ul: ["Documents: GSTIN, PAN and bank account", "Fees: zero commission on products under ₹1,000 since November 2025. Other charges still apply."], links: [{ label: "Flipkart seller registration", href: "/blog/flipkart-seller-registration-documents-and-steps" }] },
      { h: "Meesho", p: ["Meesho is simple to join and has very price-aware buyers. Orders can come quickly for low-price products, but returns and failed deliveries can wipe out a thin margin."], ul: ["Documents: GSTIN, or an Enrolment ID if you sell only within your state", "Fees: Meesho has worked on a zero-commission model since 2021. You still pay for shipping, returns and ads."], links: [{ label: "How to sell on Meesho without GST", href: "/blog/how-to-sell-on-meesho-without-gst" }] },
      { h: "Myntra", p: ["Myntra is for fashion, beauty and lifestyle brands. It chooses which brands to accept, so you need good photos, correct size charts and a brand name, usually with a trademark. It isn't the easiest first marketplace, but its buyers accept higher prices."], links: [{ label: "Myntra account management", href: "/marketplaces/myntra" }] },
      { h: "Zero commission doesn't mean zero cost", p: ["Whichever you choose, work out profit after shipping, packaging, returns, ads and GST. A product that earns ₹60 on one marketplace can lose money on another."], links: [{ label: "Compare profit with our free calculator", href: "/calculators" }] },
      { h: "Should you sell on all four at once?", p: ["Not in the first month. Each one has its own panel, rules and stock to update. Learn one well, then add the next. If you don't have time to run several, that is where an account manager helps."], links: [{ label: "See our plans and prices", href: "/services" }] },
      { h: "Sources", links: [{ label: "Amazon: zero referral fees, March 2026", href: "https://www.aboutamazon.in/news/small-business/amazon-seller-fee-reduction-zero-referral-march-2026" }, { label: "Business Standard: Flipkart zero commission, November 2025", href: "https://www.business-standard.com/companies/news/flipkart-zero-commission-value-commerce-125111401468_1.html" }] },
    ],
  },
  {
    slug: "how-to-list-products-on-amazon-india",
    seoTitle: "How to List Products on Amazon India",
    title: "How to list products on Amazon India: steps, photos and keywords",
    excerpt: "Add your products on Amazon Seller Central step by step: matching or new listing, title, bullet points, photos, keywords and common errors.",
    category: "Amazon",
    date: "2026-12-30",
    blocks: [
      { h: "Two ways to list", ul: ["Match an existing page: the exact same product is already on Amazon, so you add your price and stock. This takes a few minutes.", "Create a new page: your product or brand isn't there yet, so you add all the details yourself."], p: ["Match only when the brand, model, size and pack are identical. Selling something different on another product's page leads to returns and policy trouble."] },
      { h: "What you need first", ul: ["An active seller account", "A barcode number (EAN or UPC), or an approved exemption if your product has none", "HSN code and GST rate", "Clear photos", "Size, weight and packed dimensions", "Maximum retail price, country of origin and maker's details"] },
      { h: "Steps to create a new listing", ol: ["In Seller Central, open Catalogue and choose Add Products", "Search for your product to be sure it isn't already there", "Choose the most exact category", "Enter the product name, brand and barcode, or apply for an exemption", "Fill in price, stock, HSN code and shipping method", "Upload the photos", "Add bullet points, description and search terms", "Save, wait for the checks, and open the live page to review it"] },
      { h: "Write a title buyers search for", p: ["Put the important words first: brand, product, main feature, size or quantity, and colour. For example: \"Asha Cotton Bedsheet for Double Bed with 2 Pillow Covers, Blue\". Amazon limits title length and changes the limit from time to time, so check the current rule for your category."] },
      { h: "Bullet points that sell", ul: ["Start each point with the benefit, then the detail", "Cover size, material, use, care and what's in the box", "Answer the question buyers ask most", "Don't write claims you can't prove, such as \"No. 1 in India\""] },
      { h: "Photo checklist", ul: ["Main photo on a pure white background, with only the product", "Product fills about 85% of the picture", "At least 1,000 pixels on the longest side, so zoom works", "No text, logo or watermark on the main photo", "Add photos showing size, use, close-ups and the pack"], links: [{ label: "Check your photo for free", href: "/tools/marketplace-image-checker" }, { label: "Resize photos for free", href: "/tools/image-tool" }] },
      { h: "Why a listing doesn't show", ul: ["Stock is zero or the price is missing", "The main photo breaks a rule, so the listing is suppressed", "The category or brand needs approval", "The barcode belongs to another brand", "The page is new, and search needs a little time"] },
      { h: "Short of time?", p: ["We write and upload listings for you: 100 listings for ₹3,000, or ₹5,000 with a video for each product."], links: [{ label: "See the listing package", href: "/#pricing" }, { label: "Amazon account management", href: "/marketplaces/amazon" }] },
    ],
  },
  {
    slug: "amazon-account-management-cost-in-india",
    seoTitle: "Amazon Account Management Cost in India",
    title: "How much does Amazon account management cost in India?",
    excerpt: "What sellers in India pay for Amazon, Flipkart and Meesho account management, what the fee should include, and what to check before you pay.",
    category: "Amazon",
    date: "2026-12-30",
    blocks: [
      { h: "The short answer", p: ["On public business listings we checked in December 2026, monthly prices in India ran from about ₹999 for a very basic plan to about ₹29,999 for several marketplaces. Many single-marketplace plans were between ₹2,000 and ₹5,000 a month. These are advertised prices, so what's included varies a lot."] },
      { h: "Our prices", ul: ["Amazon, Flipkart or Myntra: ₹4,999 for 1 month, ₹9,499 for 2 months, ₹13,499 for 3 months", "Meesho: ₹3,499 for 1 month, ₹6,499 for 2 months, ₹9,499 for 3 months", "Listing only: ₹3,000 for 100 listings, or ₹5,000 with one video per product", "Free to start: account audit, set-up, up to 30 listings and basic support for up to 1 month"], links: [{ label: "See everything included", href: "/#pricing" }] },
      { h: "What the fee should cover", ul: ["Listing fixes and keyword work", "Ad set-up and weekly checks", "Account health and policy notices", "Returns and claims", "A clear monthly report"], p: ["Your ad budget is separate. It goes to the marketplace, not to the agency."] },
      { h: "Fixed fee or percentage of sales?", p: ["With a fixed fee you know the cost in advance. A percentage can look cheap at first and become expensive as you grow. If you agree to a percentage, ask whether it's counted before or after returns."] },
      { h: "Questions to ask before you pay", ul: ["Who will work on my account, and how do I reach them?", "Will you use Amazon's user permissions instead of my password?", "What will be done in the first 30 days?", "Which reports will I get?", "How do I stop, and what happens to my listings?"] },
      { h: "Warning signs", ul: ["Guaranteed sales or a guaranteed first rank", "Asking for your password, OTP or bank login", "Offering to buy reviews", "Opening the seller account in their name, not yours"] },
      { h: "Do you need an agency at all?", p: ["If you have a few products and some free time, learn to do it yourself first. An agency makes sense when daily work takes you away from products and stock, or when ads and returns are eating your profit."], links: [{ label: "Learn for free", href: "/learn" }, { label: "Ask for a free audit", href: "/contact-us" }] },
    ],
  },
  {
    slug: "amazon-par-product-kaise-beche",
    seoTitle: "Amazon Par Product Kaise Beche (हिंदी में)",
    title: "Amazon पर प्रोडक्ट कैसे बेचें: नए सेलर के लिए आसान गाइड",
    excerpt: "Amazon par product kaise beche? जानिए कौन से डॉक्यूमेंट चाहिए, सेलर अकाउंट कैसे बनाएं, फीस कितनी है और पहला ऑर्डर कैसे लाएं।",
    category: "Amazon",
    lang: "hi",
    date: "2026-12-30",
    blocks: [
      { h: "सबसे पहले छोटा जवाब", p: ["Amazon पर बेचने के लिए आपको GST नंबर, PAN कार्ड, बैंक खाता, मोबाइल नंबर और ईमेल चाहिए। sell.amazon.in पर रजिस्टर करें, प्रोडक्ट जोड़ें, डिलीवरी का तरीका चुनें और कीमत तय करके बेचना शुरू करें। रजिस्टर करने की कोई फीस नहीं है।"] },
      { h: "कौन से डॉक्यूमेंट चाहिए", ul: ["GST नंबर (सिर्फ किताब जैसे GST-मुक्त सामान पर छूट है)", "PAN कार्ड", "चालू बैंक खाता", "पहचान और पते का प्रमाण", "मोबाइल नंबर और ईमेल, जिन पर OTP आ सके", "खाने के सामान के लिए FSSAI नंबर"], p: ["ध्यान रखें कि PAN, GST और बैंक में नाम एक जैसा हो। नाम अलग होने पर अकाउंट में देरी होती है।"], links: [{ label: "GST रजिस्ट्रेशन ₹1,000 में", href: "/business-registration-services/gst-registration" }] },
      { h: "सेलर अकाउंट कैसे बनाएं", ol: ["sell.amazon.in खोलें और Start Selling चुनें", "बिजनेस के लिए अलग ईमेल से साइन इन करें", "GST नंबर, दुकान का नाम और पिकअप पता भरें", "बैंक खाता जोड़ें", "डिलीवरी का तरीका चुनें"], p: ["अपना पासवर्ड या OTP किसी को न दें, चाहे वह खुद को Amazon का कर्मचारी ही क्यों न बताए।"] },
      { h: "Amazon कितनी फीस लेता है", p: ["फीस सामान बिकने पर लगती है: रेफरल फीस, क्लोजिंग फीस, शिपिंग और इन पर 18% GST। Amazon ने 16 मार्च 2026 से 1,800 से ज्यादा कैटेगरी में ₹1,000 से कम कीमत वाले सामान पर रेफरल फीस शून्य कर दी है। बाकी फीस लगती है, इसलिए अपनी कैटेगरी का रेट कार्ड जरूर देखें।"], links: [{ label: "मुफ्त कैलकुलेटर से मुनाफा निकालें", href: "/calculators" }] },
      { h: "प्रोडक्ट लिस्ट कैसे करें", ul: ["फोटो साफ और सफेद बैकग्राउंड पर लें", "टाइटल में ब्रांड, प्रोडक्ट, साइज और रंग लिखें", "पांच पॉइंट में खूबियां बताएं", "सही वजन और साइज भरें", "कीमत में शिपिंग, फीस और रिटर्न का खर्च जोड़ें"] },
      { h: "पहला ऑर्डर कैसे लाएं", ul: ["मिलते-जुलते सामान की कीमत देखकर अपनी कीमत रखें", "ऑर्डर उसी दिन या अगले दिन भेजें", "लिस्टिंग ठीक होने के बाद छोटे बजट से विज्ञापन चलाएं", "नकली रिव्यू कभी न खरीदें, इससे अकाउंट बंद हो सकता है"] },
      { h: "नए सेलर की आम गलतियां", ul: ["बिना टेस्ट किए बहुत सारा माल खरीद लेना", "रिटर्न का खर्च न जोड़ना", "दूसरे सेलर की फोटो इस्तेमाल करना", "Amazon के नोटिस को नजरअंदाज करना"] },
      { h: "मदद चाहिए?", p: ["हमारी टीम हिंदी और अंग्रेजी दोनों में बात करती है। अकाउंट की पहली जांच मुफ्त है।"], links: [{ label: "मुफ्त अकाउंट जांच के लिए संपर्क करें", href: "/contact-us" }, { label: "यही गाइड अंग्रेजी में पढ़ें", href: "/blog/how-to-sell-on-amazon-india-step-by-step" }] },
    ],
  },
  {
    slug: "meesho-par-product-kaise-beche",
    seoTitle: "Meesho Par Product Kaise Beche (हिंदी में)",
    title: "Meesho पर प्रोडक्ट कैसे बेचें: GST के साथ और बिना GST",
    excerpt: "Meesho par product kaise beche? सप्लायर अकाउंट, डॉक्यूमेंट, बिना GST बेचने का तरीका, कीमत और रिटर्न कम करने के आसान उपाय।",
    category: "Meesho",
    lang: "hi",
    date: "2026-12-30",
    blocks: [
      { h: "सबसे पहले छोटा जवाब", p: ["supplier.meesho.com पर मोबाइल नंबर से साइन अप करें, GST नंबर या Enrolment ID डालें, पिकअप पता और बैंक खाता जोड़ें, फिर प्रोडक्ट की फोटो और कीमत डालकर बेचना शुरू करें।"] },
      { h: "क्या बिना GST के बेच सकते हैं?", p: ["हां, लेकिन कुछ शर्तों के साथ। आप सिर्फ अपने राज्य के ग्राहकों को बेच सकते हैं और आपकी सालाना बिक्री GST की सीमा से कम होनी चाहिए (सामान के लिए ज्यादातर राज्यों में ₹40 लाख)। इसके लिए GST पोर्टल से Enrolment ID लेनी होती है। पूरे भारत में बेचने के लिए GST नंबर जरूरी है।"], links: [{ label: "बिना GST बेचने की पूरी जानकारी (अंग्रेजी)", href: "/blog/how-to-sell-on-meesho-without-gst" }, { label: "GST रजिस्ट्रेशन के डॉक्यूमेंट और तरीका", href: "/business-registration-services/gst-registration" }] },
      { h: "क्या-क्या चाहिए", ul: ["GST नंबर या Enrolment ID", "PAN कार्ड", "बैंक खाता", "पिकअप का पता", "प्रोडक्ट की असली और साफ फोटो"] },
      { h: "कीमत कैसे तय करें", p: ["Meesho पर कमीशन शून्य है, लेकिन खर्च शून्य नहीं है। माल, पैकिंग, शिपिंग, रिटर्न और विज्ञापन का खर्च जोड़ें, फिर मुनाफा रखें। सिर्फ सबसे सस्ता दिखने के लिए घाटे में न बेचें।"], links: [{ label: "मुफ्त कैलकुलेटर से मुनाफा निकालें", href: "/calculators" }] },
      { h: "रिटर्न और RTO कैसे कम करें", ul: ["फोटो में वही दिखाएं जो आप भेजेंगे", "कपड़ों का साइज नाप कर लिखें", "मजबूत पैकिंग करें", "ऑर्डर समय पर भेजें", "जो प्रोडक्ट बार-बार वापस आता है, उसे हटा दें"] },
      { h: "लेबल प्रिंट करने में दिक्कत?", p: ["Meesho का लेबल 4×6 इंच के थर्मल प्रिंटर के लिए काटना हो, तो हमारा मुफ्त टूल इस्तेमाल करें। आपकी फाइल आपके फोन या कंप्यूटर से बाहर नहीं जाती।"], links: [{ label: "मुफ्त लेबल क्रॉप टूल", href: "/tools/label-crop" }] },
      { h: "मदद चाहिए?", p: ["हम Meesho अकाउंट, लिस्टिंग, विज्ञापन और रिटर्न संभालते हैं। प्लान ₹3,499 महीने से शुरू हैं और अकाउंट की पहली जांच मुफ्त है।"], links: [{ label: "मुफ्त जांच के लिए संपर्क करें", href: "/contact-us" }] },
    ],
  },
  {
    slug: "how-to-crop-meesho-flipkart-labels-4x6",
    seoTitle: "Crop Meesho & Flipkart Labels to 4×6 Free",
    title: "How to crop Meesho and Flipkart shipping labels to 4×6 inches",
    excerpt: "Print Meesho, Flipkart and Amazon shipping labels on a 4×6 thermal printer. Crop the PDF for free in your browser, with print settings and tips.",
    category: "Ads and growth",
    date: "2026-12-30",
    blocks: [
      { h: "Why labels need cropping", p: ["Marketplaces often give the shipping label and invoice together on one A4 page. A thermal printer uses 4×6 inch stickers, so printing the A4 page makes the label tiny. Cropping keeps only the label and fits it to the sticker."] },
      { h: "Crop your labels in five steps", ol: ["Download the label PDF from your seller panel", "Open our free label crop tool", "Choose the PDF and pick a preset, such as Keep top half", "Move the sliders until the whole label shows in the preview", "Create the 4×6 PDF and download it"], p: ["Your file stays on your device. Nothing is uploaded, which matters because labels carry your customers' names and addresses."], links: [{ label: "Open the free label crop tool", href: "/tools/label-crop" }] },
      { h: "Printer settings", ul: ["Paper size: 4×6 inch (about 100×150 mm)", "Scale: 100% or Actual size, not Fit to page", "Margins: none", "Darkness: high enough for sharp barcode lines"] },
      { h: "Test before a big batch", ul: ["Print one label first", "Scan the barcode with a phone app to be sure it reads", "Check that the pin code, order number and courier name are complete", "The same crop is used on every page, so keep different couriers or marketplaces in separate files"] },
      { h: "Don't throw away the invoice", p: ["Cropping removes the invoice part of the page. Many orders need the invoice inside or on the parcel, so print it separately if your marketplace asks for it."], links: [{ label: "Pull out single PDF pages", href: "/tools/pdf-split" }, { label: "Join several label files", href: "/tools/pdf-merge" }] },
      { h: "No thermal printer?", p: ["You can print the A4 page on a normal printer, cut the label and tape it flat. Don't put tape over the barcode if it makes it shiny and hard to scan. A thermal printer starts to make sense once you ship many orders a day."] },
    ],
  },
  {
    slug: "trademark-for-amazon-brand-registry-india",
    seoTitle: "Trademark for Amazon Brand Registry India",
    title: "Trademark for Amazon Brand Registry in India: cost, steps and time",
    excerpt: "Do you need a registered trademark for Amazon Brand Registry? See the government fee, class, time taken and how to apply with a pending mark.",
    category: "GST and registration",
    date: "2026-12-30",
    blocks: [
      { h: "The short answer", p: ["You need a trademark for your brand, but it doesn't always have to be fully registered. Amazon says a brand can qualify with a pending application, and Indian applications are generally accepted. Amazon makes the final decision."] },
      { h: "What Brand Registry gives you", ul: ["A+ content on product pages", "A Brand Store and Sponsored Brands ads", "More control over your product details", "Tools to report copied listings"] },
      { h: "What you need to apply", ul: ["A trademark application or registration number", "The brand name or logo exactly as it appears on the application", "Photos showing the name fixed permanently on the product or pack. A loose sticker may be refused.", "A seller account in good standing"] },
      { h: "What it costs", ul: ["Government fee: ₹4,500 a class filed online for individuals, recognised startups and micro or small businesses with Udyam", "Government fee: ₹9,000 a class for others", "Our service fee: ₹7,500, for the search, class selection and filing", "Amazon doesn't charge for Brand Registry"], links: [{ label: "Trademark registration: documents and steps", href: "/business-registration-services/trademark-registration" }, { label: "Get Udyam for the lower fee", href: "/business-registration-services/msme-udyam-registration" }] },
      { h: "Steps", ol: ["Search for similar names before you print any packaging", "Choose the class that matches your products", "File the application and get the number", "Add your brand name to the product and pack", "Apply on Amazon Brand Registry with the number", "Enter the code that Amazon sends to the contact on the trademark"], p: ["If an agent files your trademark, the code may go to the agent's email. Ask them to pass it on quickly."] },
      { h: "Common mistakes", ul: ["Filing a logo but entering only the name on Amazon", "Spelling the brand differently on the product and the application", "Choosing a descriptive name that the office is likely to refuse", "Using ® before the mark is registered. Use ™ until then."] },
      { h: "Next step", p: ["Once you're approved, build your A+ content and Brand Store. We do both, one time, for ₹10,000 for up to 200 products."], links: [{ label: "See brand store pricing", href: "/#pricing" }, { label: "Amazon's Brand Registry requirements", href: "https://sell.amazon.com/blog/brand-registry-requirements" }] },
    ],
  },
  {
    slug: "fssai-licence-for-selling-food-online",
    seoTitle: "FSSAI Licence to Sell Food Online in India",
    title: "FSSAI licence for selling food online: new limits and how to apply",
    excerpt: "Selling homemade or packaged food on Amazon, Flipkart or Meesho? See which FSSAI registration you need after the April 2026 change, and how to apply.",
    category: "GST and registration",
    date: "2026-12-30",
    blocks: [
      { h: "The short answer", p: ["Every food seller in India needs an FSSAI registration or licence, including home kitchens and people who only resell packaged food. For most small sellers, the basic registration is enough."] },
      { h: "What changed in April 2026", p: ["FSSAI raised the turnover limits from 1 April 2026. Many sellers who needed a state licence earlier can now use the simpler basic registration."], ul: ["Basic registration: yearly turnover up to ₹1.5 crore (earlier ₹12 lakh)", "State licence: above ₹1.5 crore and up to ₹50 crore", "Central licence: above ₹50 crore", "Some types of food business need a licence whatever the turnover"], links: [{ label: "FSSAI's press release on the reforms", href: "https://fssai.gov.in/upload/uploadfiles/files/Press%20Release_FSSAI%20Reforms_130326.pdf" }] },
      { h: "Documents for basic registration", ul: ["Photo and ID proof of the owner", "Address proof of the place where food is made or stored", "List of products", "Mobile number and email"] },
      { h: "How to apply", ol: ["Open FSSAI's FoSCoS portal", "Choose your state and type of food business", "Fill in the form and upload the documents", "Pay the government fee", "Answer any query or inspection", "Download the certificate with your 14-digit number"], links: [{ label: "Let us file it for ₹550", href: "/business-registration-services/food-licence-fssai" }] },
      { h: "What to print on the pack", ul: ["FSSAI number and logo", "Name of the food and ingredients in order of weight", "Net quantity, MRP and batch number", "Date of making and best-before or use-by date", "Vegetarian or non-vegetarian mark", "Nutrition and allergy information, where it applies", "Name and address of the maker"] },
      { h: "Tips for selling food online", ul: ["Start with products that last for months, such as spices, tea, namkeen, pickles and dry fruits", "Marketplaces can refuse food that is too close to its best-before date", "Use tamper-proof, leak-proof packs", "Check whether the food category needs approval before you buy stock"], links: [{ label: "How to sell on Amazon India", href: "/blog/how-to-sell-on-amazon-india-step-by-step" }] },
    ],
  },
  {
    slug: "flipkart-seller-registration-documents-and-steps",
    seoTitle: "Flipkart Seller Registration: How to Start",
    title: "Flipkart seller registration: documents and steps",
    excerpt: "How to sell on Flipkart: documents for seller registration, steps in Seller Hub, fees, and the mistakes that delay approval for new sellers.",
    category: "Flipkart",
    date: "2026-12-15",
    updated: "2026-12-30",
    blocks: [
      { h: "How registration works", p: ["Flipkart sellers register and manage their business in Seller Hub. You enter business details, upload documents, add bank information and then list your products. Some categories and brands need extra approval."] },
      { h: "Documents checklist", ul: ["PAN card and GSTIN", "Bank account details and a cancelled cheque", "ID and address proof of the owner", "Signature and business information", "Brand authorisation or trademark papers, if your category needs them"] },
      { h: "Steps to register", ol: ["Go to seller.flipkart.com and choose Start Selling", "Enter your mobile number, email and GSTIN", "Add your pickup address and check that couriers serve it", "Add your bank account and signature", "List your first products and set your stock", "Go live once the checks are complete"], links: [{ label: "GST registration: documents and steps", href: "/business-registration-services/gst-registration" }] },
      { h: "What it costs", p: ["Flipkart charges you when you sell. In November 2025 it moved to zero commission on products priced under ₹1,000. Shipping, collection and other charges still apply, so check the current rate card before you set a price."], links: [{ label: "Business Standard on Flipkart's zero commission", href: "https://www.business-standard.com/companies/news/flipkart-zero-commission-value-commerce-125111401468_1.html" }, { label: "Work out your profit per order", href: "/calculators" }] },
      { h: "Why applications get delayed", ul: ["Names that don't match across PAN, GST and bank records", "Blurry or incomplete document uploads", "Selecting the wrong category", "Missing brand approval for branded products"] },
      { h: "After you're approved", p: ["Focus on listing quality first: clean titles, accurate attributes and good images. Then plan for sale events, because the right stock and pricing before an event often decides how well you do."], links: [{ label: "Flipkart account management", href: "/marketplaces/flipkart" }, { label: "Free Flipkart lessons", href: "/learn/flipkart-basics" }] },
    ],
  },
  {
    slug: "how-to-reduce-returns-on-myntra",
    seoTitle: "How to reduce returns on Myntra",
    title: "How to reduce returns on Myntra: a practical guide for fashion sellers",
    excerpt: "Returns are the biggest margin leak in fashion. Cut Myntra returns with better size charts, honest photos, packaging and your own return data.",
    category: "Myntra",
    date: "2026-12-12",
    blocks: [
      { h: "Why fashion returns are high", p: ["Shoppers can't try on clothes online, so size and fit worries lead to returns. Colour differences between photos and the real product add to it."] },
      { h: "Fixes that work", ul: ["Give accurate size charts, including body and garment measurements", "Show the product on models of different sizes where you can", "Take photos in good light so the colour looks true", "Describe the fabric, stretch and fit clearly", "Check packaging so items arrive clean and undamaged"] },
      { h: "Study your own data", p: ["Look at return reasons by style and size. A few styles often cause most of the returns. Fix their size information or quality, or stop selling them."] },
      { h: "Protect your margin", p: ["Include expected returns in your pricing from the start. A style that looks profitable before returns can lose money after them."], links: [{ label: "Try your numbers in our free calculator", href: "/calculators" }, { label: "Myntra account management", href: "/marketplaces/myntra" }] },
    ],
  },
  {
    slug: "meesho-pricing-and-rto-reduction-guide",
    seoTitle: "Meesho RTO and Pricing: Protect Profit",
    title: "Meesho pricing and RTO: how to protect your profit",
    excerpt: "Meesho shoppers are price-aware. Learn what RTO means, how to price for profit and how to cut return-to-origin losses on your orders.",
    category: "Meesho",
    date: "2026-12-09",
    blocks: [
      { h: "Know your true cost", p: ["Add up the product cost, packaging, shipping, returns and any marketplace charges. Your price must cover all of these and still leave a profit. Rules and charges change, so recheck them regularly."] },
      { h: "What is RTO?", p: ["RTO means return to origin: an order that never reaches the customer and comes back to you. You pay the shipping both ways and may lose the product. It is one of the fastest ways to lose profit."] },
      { h: "Ways to cut RTO and returns", ul: ["Describe the product honestly, with real photos", "Pack well so the item arrives in good condition", "Find the pin codes or products with the most losses", "Keep ratings healthy by solving problems fast", "Remove products that keep returning"] },
      { h: "Start small", p: ["Begin with your best-margin products, learn what works, and then widen the catalogue."], links: [{ label: "Try your numbers in our free calculator", href: "/calculators" }, { label: "Meesho account management", href: "/marketplaces/meesho" }] },
    ],
  },
  {
    slug: "do-online-sellers-need-gst",
    seoTitle: "Is GST Compulsory for Online Sellers?",
    title: "Do online sellers need GST? What to know before you start",
    excerpt: "Is GST needed to sell on Amazon, Flipkart, Myntra or Meesho? See the turnover limits, the Enrolment ID exception, TCS, TDS and returns.",
    category: "GST and registration",
    date: "2026-12-06",
    updated: "2026-12-30",
    blocks: [
      { h: "The short answer", p: ["If you sell taxable goods to buyers in other states through a marketplace, you need GST from your first sale, whatever your turnover. If you sell only within your own state and stay below the limit, you may be able to start with an Enrolment ID instead."] },
      { h: "What each marketplace asks for", ul: ["Amazon and Flipkart: a GSTIN, unless you sell only exempt goods such as books", "Myntra: a GSTIN, plus brand papers", "Meesho: a GSTIN, or an Enrolment ID to sell within your own state"], links: [{ label: "How to sell on Meesho without GST", href: "/blog/how-to-sell-on-meesho-without-gst" }] },
      { h: "The Enrolment ID exception", p: ["Since October 2023, small sellers can sell goods through marketplaces without a GSTIN if all of these are true:"], ul: ["All sales are inside one state", "Turnover is below the GST limit: ₹40 lakh for goods in most states, and lower in some", "They have an Enrolment ID from the GST portal"] },
      { h: "Tax the marketplace takes from your sales", p: ["Marketplaces collect GST TCS of 0.5% on your net taxable sales, and generally deduct income tax TDS of 0.1%. This isn't an extra cost. You use the TCS to pay your GST, and claim the TDS in your income tax return."] },
      { h: "Returns you must file", p: ["Once registered, you file GST returns even in a month with no sales. Monthly filers generally file GSTR-1 by the 11th and GSTR-3B by the 20th of the next month. Small businesses may be able to file quarterly."], links: [{ label: "GST return filing for online sellers", href: "/business-registration-services/gst-return-filing" }] },
      { h: "Why GST can help you", ul: ["You can sell to all of India", "You can claim back GST paid on stock, packaging, marketplace fees and ads", "Business buyers prefer sellers who give a GST invoice"] },
      { h: "Other things you may need", ul: ["MSME / Udyam registration for loans and schemes", "FSSAI registration for food products", "Trademark, if you want brand protection and Brand Registry"], links: [{ label: "All registrations and prices", href: "/business-registration-services" }] },
      { h: "Get advice for your case", p: ["Tax rules depend on your situation and change often. This is general information, not tax advice, so confirm your case with a qualified professional."], links: [{ label: "GST registration: documents and steps", href: "/business-registration-services/gst-registration" }] },
    ],
  },
  {
    slug: "amazon-ppc-basics-for-new-sellers",
    seoTitle: "Amazon PPC basics for new sellers",
    title: "Amazon PPC basics: how to start ads without wasting money",
    excerpt: "Amazon PPC for beginners: ACoS, keywords and budgets explained simply, so your first Sponsored Products campaigns don't burn cash.",
    category: "Ads and growth",
    date: "2026-12-03",
    blocks: [
      { h: "What PPC is", p: ["Pay-per-click ads put your product in front of shoppers searching for related words. You pay only when someone clicks. The goal is to earn more profit from sales than you spend on clicks."] },
      { h: "Understand ACoS", p: ["ACoS is your ad spend divided by the sales those ads bring. Work out your break-even ACoS from your margin first. If your margin is 30%, an ACoS above 30% means the ad loses money on that sale."] },
      { h: "A safe way to start", ul: ["Fix your listing first: images, title and price", "Start with a few of your best products", "Use a mix of automatic and manual campaigns", "Set a small daily budget and watch it for a week", "Review search terms weekly: add winners, block the wasters"] },
      { h: "When to get help", p: ["If ads are eating your profit or you don't have time to review them each week, a managed ad service can pay for itself. We'll audit your account for free first."], links: [{ label: "Free ACoS and ROAS calculator", href: "/calculators" }, { label: "Amazon account management", href: "/marketplaces/amazon" }] },
    ],
  },
  {
    slug: "amazon-seller-account-suspended-what-to-do-first",
    seoTitle: "Amazon account suspended? What to do first",
    title: "Amazon seller account suspended? What to do first",
    excerpt: "Amazon seller account suspended or blocked? Read the notice, find the root cause and prepare a clear plan of action for your appeal.",
    category: "Amazon",
    date: "2026-11-30",
    blocks: [
      { h: "Read the notice carefully", p: ["The suspension message usually says why. Note the policy named, the ASINs affected and any deadline. Don't rush to reply."] },
      { h: "Common reasons", ul: ["Poor performance metrics, such as high order defects or late shipping", "Policy violations", "Authenticity or intellectual property complaints", "Links to another account that was suspended"] },
      { h: "Build a plan of action", p: ["A good appeal explains the root cause, the steps you've taken to fix it, and what you'll do to stop it happening again. Keep it factual and specific, with supporting documents such as invoices where needed."] },
      { h: "What not to do", ul: ["Don't open new accounts to get around the suspension", "Don't send the same appeal over and over", "Don't blame customers or Amazon"] },
      { h: "Honest expectations", p: ["Reinstatement is Amazon's decision. A strong, well-prepared appeal gives you the best chance, but no one can guarantee the result."], links: [{ label: "How we help with Amazon accounts", href: "/marketplaces/amazon" }, { label: "Ask for help on WhatsApp or phone", href: "/contact-us" }] },
    ],
  },
];

export const categories = ["All", "Amazon", "Flipkart", "Myntra", "Meesho", "GST and registration", "Ads and growth"] as const;

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export function readMinutes(p: Post) {
  const words = p.blocks.reduce((n, b) => n + [b.h, ...(b.p ?? []), ...(b.ol ?? []), ...(b.ul ?? [])].join(" ").split(" ").length, 0);
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
