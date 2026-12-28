/* One Razorpay payment page per price, so the buyer sees only that item.
   The amount is set on the Razorpay page: if a price changes in site.ts,
   change it on that page too. */
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const serviceId = (name: string) => slug(name);
export const growthId = (market: string, months: number) => `${slug(market)}-growth-${months}`;
export const storeId = (market: string) => `${slug(market)}-store`;

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

const pages: Record<string, string> = {
  "amazon-growth-1": "vcaB50S", "amazon-growth-2": "BpTfezcb", "amazon-growth-3": "fKpDLLIY", "amazon-store": "zWbZ8WZ1",
  "flipkart-growth-1": "crK80D8", "flipkart-growth-2": "4gmNmihN", "flipkart-growth-3": "fOYTFLWC", "flipkart-store": "d8BqSbJM",
  "myntra-growth-1": "gRsLIYYS", "myntra-growth-2": "qSxw9A8C", "myntra-growth-3": "LVVoKtz", "myntra-store": "CkmWnutv",
  "meesho-growth-1": "XmeKKUzI",
  "meesho-growth-2": "qQ6OT98M",
  "meesho-growth-3": "cSiX3x6",
  "meesho-store": "ZKQ0i8j",
  "gst-registration": "t6W4mzgB",
  "gst-return-filing": "9GrzaE4",
  "income-tax-return-itr": "1Gp8naJ",
  "balance-sheet-preparation": "h6NcGL9",
  "msme-udyam-registration": "n63fm3M",
  "partnership-firm-registration": "L1VvgAY",
  "private-limited-company": "rpAXalU",
  "llp-registration": "FuHZORr",
  "startup-india-registration": "l9DB1jS",
  "food-licence-fssai": "4DaFF1H",
  "trademark-registration": "ICYPfg4M",
  "import-export-code-iec": "OG4bZHW",
  "iso-certification": "QWkCyxL",
  "digital-signature-dsc": "2HdqQEh",
  "project-report": "wqPjQcuK",
  "cma-data-report": "y42QU9S",
};

export const payLink = (id: string) => (pages[id] ? `https://rzp.io/rzp/${pages[id]}` : undefined);
