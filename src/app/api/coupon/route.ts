import { scryptSync } from "node:crypto";

/* Discount codes. The repository is public, so only a scrambled form of each code
   is kept here. To switch a code off, delete its line. */
const codes: Record<string, number> = {
  "baa20b684696035df26b628601d93fa8ba7a3ebfbf6ae5b82f69373cbae3fc27": 10,
  "668588901af673e2eac8364f227927ce935820c37bc5472f6edf7db365b0f9c9": 15,
  "a579f5a5de70d4dd25657bd8c0181722a76bf7158b0b36b3876339daef77cdcb": 20,
  "5d693e2f09445ec829de14747feab8c44bb817334e2af1abf1f0641396502283": 25,
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const code = String(body?.code ?? "").trim().toUpperCase();
  if (!code || code.length > 32) return Response.json({ error: "Enter a code" }, { status: 400 });
  const percent = codes[scryptSync(code, "evs-coupon-v1", 32).toString("hex")];
  if (!percent) return Response.json({ error: "That code is not valid" }, { status: 404 });
  return Response.json({ percent });
}
