import { pricing, registrationServices } from "./site";

/* Everything that can be paid for online. Amounts are in rupees and are read on the server,
   so a visitor can't change the price. */
export type PayItem = { label: string; amount: number };

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const serviceId = (name: string) => `reg-${slug(name)}`;
export const growthId = (market: string, months: number) => `growth-${market.toLowerCase()}-${months}`;
export const storeId = (market: string) => `store-${market.toLowerCase()}`;

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

const items = new Map<string, PayItem>();
for (const market of ["Amazon", "Flipkart", "Myntra", "Meesho"]) {
  const meesho = market === "Meesho";
  for (const o of meesho ? pricing.meesho.options : pricing.package.options) {
    items.set(growthId(market, o.months), { label: `${market} Growth package, ${o.months} ${o.months === 1 ? "month" : "months"}`, amount: o.total });
  }
  items.set(storeId(market), { label: `${market} Brand Store`, amount: meesho ? pricing.meesho.brandStorePrice : pricing.brandStore.price });
}
for (const s of registrationServices) {
  items.set(serviceId(s.name), { label: s.name, amount: Number(s.price.split(" ")[0].replace(/[^0-9]/g, "")) });
}

export const payItem = (id: string) => items.get(id);
