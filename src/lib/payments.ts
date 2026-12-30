/* One Razorpay payment page per price, so the buyer sees only that item.
   The amount is set on the Razorpay page: if a price changes in site.ts,
   change it on that page too. */
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const serviceId = (name: string) => slug(name);
export const servicePath = (name: string) => `/business-registration-services/${slug(name)}`;
export const growthId = (market: string, months: number) => `${slug(market)}-growth-${months}`;
export const storeId = (market: string) => `${slug(market)}-store`;

export const listingId = (market: string, tier: string) => `${slug(market)}-listing-${tier}`;

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

const pages: Record<string, string> = {
  "amazon-growth-1": "nz6Pe9z",
  "amazon-growth-2": "rCby94t",
  "amazon-growth-3": "7OvsNu3",
  "amazon-store": "PrfOyaCK",
  "amazon-listing-images": "Kg5I0ZQ",
  "amazon-listing-video": "0MLW6noX",
  "flipkart-growth-1": "BZiYg0v",
  "flipkart-growth-2": "aOcMFoNi",
  "flipkart-growth-3": "NGXguKY3",
  "flipkart-store": "eJhK5QpI",
  "flipkart-listing-images": "kFc47PX",
  "flipkart-listing-video": "bdAOGsh",
  "myntra-growth-1": "usz4Uwqo",
  "myntra-growth-2": "XvUMBJrT",
  "myntra-growth-3": "94ZtOj3",
  "myntra-store": "w023FsG",
  "myntra-listing-images": "4lq9TRS",
  "myntra-listing-video": "bb4SnCr",
  "meesho-growth-1": "CQc0Goi",
  "meesho-growth-2": "pIopSoob",
  "meesho-growth-3": "R8bD6Ur",
  "meesho-store": "ePsaQhl",
  "meesho-listing-images": "E2GhilCe",
  "meesho-listing-video": "x9go6R8",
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
