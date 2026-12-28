import { scryptSync } from "node:crypto";

/* Discount codes. The repository is public, so only a scrambled form of each code
   is kept here. To switch a code off, delete its line. */
const codes: Record<string, number> = {
  "e5972f105eb0031ddfd6aebe04b002330ed1077053b34eb5956175514ddce567": 10,
  "e79790d96d58e76c493b738b030873b16eafa54460fbbec0fa7dc88d6ac0823b": 15,
  "0859c3a7f6e3b10c62e6842575da4ac7e98ddcec9df8b909148019b2ae248a42": 20,
  "13d4908de5b2d654028e912f61070b17e3b0509a4eefc29f45cd395e3484a648": 25,
  "64dbc387e755b3b5c4529cd966c946ce4818f0eb6a70ac5c672c02143f43ed9d": 30,
  "6a24e3f0a06619555e4f20228f3753b147ce350ade6dae18fb65e6a4e3744378": 35,
  "db9138259dc60679c2beae904b5daa52befc0fe07e80fc3626b06b56b60c5460": 40,
  "d7efb718dec471a8bddb0f557c092f6b4b8503a0ee47deefd91142fd6d72e809": 45,
  "4ac542d2620100f3e8e028c61d63e7dc4818525a3334a64f0439d46cb8fcf6c5": 50,
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const code = String(body?.code ?? "").trim().toUpperCase();
  if (!code || code.length > 32) return Response.json({ error: "Enter a code" }, { status: 400 });
  const percent = codes[scryptSync(code, "evs-coupon-v1", 32).toString("hex")];
  if (!percent) return Response.json({ error: "That code is not valid" }, { status: 404 });
  return Response.json({ percent });
}
