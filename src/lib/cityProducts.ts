/* Selling advice for the products each city is known for, shown on the city pages.
   It makes every city page useful by itself. General guidance, no client claims. */

type Advice = { name: string; where: string; papers: string; listing: string; returns: string };

const advice = {
  fashion: {
    name: "Garments and ethnic wear",
    where: "Meesho and Flipkart suit everyday price ranges. Amazon works well for searched-for styles, and Myntra for labels with their own brand.",
    papers: "GST to sell across India, and a trademark if you want to join Myntra or Amazon Brand Registry.",
    listing: "Give the fabric, length, fit and a size chart in inches, measured from the garment itself.",
    returns: "Wrong size and a colour that looks different in the photo. Shoot in daylight and show the size on a model.",
  },
  sarees: {
    name: "Sarees and handlooms",
    where: "Meesho and Flipkart bring volume in daily-wear sarees. Amazon suits silk, handloom and gift pieces with a higher price.",
    papers: "GST to sell across India. If you sell under a protected regional name, keep proof that your product is genuine.",
    listing: "Say if it is pure silk, art silk or cotton blend, whether a blouse piece is included, and the full length in metres.",
    returns: "Fabric that feels different from the description. Show a close-up of the weave, border and pallu.",
  },
  handicrafts: {
    name: "Handicrafts and decor",
    where: "Amazon suits gifts and decor that buyers search for by name. Flipkart and Meesho suit lower-priced home decor.",
    papers: "GST to sell across India, and an import export code if you want to sell abroad.",
    listing: "Give exact size with a hand or a chair in the photo for scale, and say that handmade pieces vary slightly.",
    returns: "Breakage in transit. Use corner guards and a double box, and test a pack with a short drop.",
  },
  leather: {
    name: "Leather goods and footwear",
    where: "Flipkart and Amazon are strong for footwear, belts, bags and wallets. Myntra suits brands with a full range.",
    papers: "GST to sell across India. Many kinds of footwear now fall under quality-control rules, so check if yours needs BIS certification.",
    listing: "State clearly whether it is genuine leather or synthetic. For footwear, give foot length in centimetres next to the size.",
    returns: "Size problems and smell from packing. Add a size guide and let the product air before you pack it.",
  },
  food: {
    name: "Food, snacks and farm produce",
    where: "Amazon and Flipkart suit packaged food with a long shelf life. Check category approval on each marketplace before you buy stock.",
    papers: "FSSAI registration is a must, even for home kitchens, along with GST to sell across India.",
    listing: "Show the back of the pack, net weight, ingredients, best-before period and vegetarian mark.",
    returns: "Leaks, crushed packs and short shelf life. Seal well, and send the freshest batch first to far-off states.",
  },
  electronics: {
    name: "Electronics and electricals",
    where: "Flipkart and Amazon are the main choices, as buyers compare features and reviews there.",
    papers: "GST, and BIS certification for the many electronic and electrical products that require it. Check before you list.",
    listing: "Give model number, compatibility, wattage, warranty and exactly what is in the box.",
    returns: "\"Doesn't work with my device\". Put compatibility in the title and the first bullet point.",
  },
  engineering: {
    name: "Auto parts, tools and hardware",
    where: "Amazon and Flipkart suit parts, tools and hardware that buyers search for by size or model.",
    papers: "GST to sell across India. Some parts and tools need BIS certification, so check your product first.",
    listing: "List vehicle model, year, part number and measurements. A simple drawing with sizes helps a lot.",
    returns: "Wrong fit. Add a compatibility list and ask buyers to match the part number.",
  },
  jewellery: {
    name: "Jewellery, pearls and bangles",
    where: "Meesho and Flipkart suit fashion jewellery. Amazon suits gift sets, and Myntra suits jewellery brands.",
    papers: "GST for all jewellery. Gold jewellery also needs BIS hallmarking, so fashion jewellery is simpler to start with.",
    listing: "Say the base metal, plating and stone type honestly, and give size and weight.",
    returns: "Looking smaller than expected. Show the piece worn, and next to a coin or ruler.",
  },
  beauty: {
    name: "Beauty and D2C brands",
    where: "Amazon and Flipkart bring reach, and Myntra suits beauty and lifestyle brands with good branding.",
    papers: "GST, a trademark for your brand name, and the maker's licence details for cosmetics.",
    listing: "Show full ingredients, how to use, who it suits and the expiry period. Avoid medical claims.",
    returns: "Leaks and buyer expectations. Seal caps, and describe results honestly.",
  },
  home: {
    name: "Home and lifestyle products",
    where: "Meesho and Flipkart suit value home products. Amazon suits branded kitchen, storage and decor items.",
    papers: "GST to sell across India. Some kitchen and household items need BIS certification.",
    listing: "Give size, capacity, material and number of pieces in the title. Show it in use in a real room.",
    returns: "Size surprises and damage. Put measurements on a photo and strengthen the packing.",
  },
  sports: {
    name: "Sports goods and fitness",
    where: "Amazon and Flipkart suit sports goods, as buyers search by sport, size and level.",
    papers: "GST to sell across India, and a trademark if you sell under your own brand.",
    listing: "Say who it is for: beginner, practice or match play. Give size, weight and material.",
    returns: "Wrong size or level. Add a simple size guide by age or height.",
  },
  toys: {
    name: "Wooden toys",
    where: "Amazon suits gift and educational toys. Flipkart suits everyday price ranges.",
    papers: "GST, and BIS certification for toys. Some registered artisans and GI-tagged toys are exempt, so check which rule covers you.",
    listing: "Give the age group, size, type of wood and colour used, and mention small parts.",
    returns: "Small damage in transit. Wrap each piece separately.",
  },
} satisfies Record<string, Advice>;

type Key = keyof typeof advice;

const byCity: Record<string, Key[]> = {
  agra: ["leather", "handicrafts"], ahmedabad: ["fashion", "home"], ajmer: ["food", "handicrafts"], bengaluru: ["beauty", "electronics"],
  bhopal: ["handicrafts", "fashion"], bhubaneswar: ["sarees", "handicrafts"], bikaner: ["food", "handicrafts"], chandigarh: ["home", "fashion"],
  chennai: ["leather", "sarees"], coimbatore: ["fashion", "engineering"], delhi: ["fashion", "electronics"], faridabad: ["engineering", "home"],
  ghaziabad: ["engineering", "electronics"], gurgaon: ["fashion", "beauty"], guwahati: ["food", "sarees"], hyderabad: ["jewellery", "fashion"],
  indore: ["food", "fashion"], jaipur: ["fashion", "jewellery"], jodhpur: ["handicrafts", "home"], kanpur: ["leather", "fashion"],
  kochi: ["food", "home"], kolkata: ["leather", "sarees"], kota: ["sarees", "home"], lucknow: ["fashion", "handicrafts"],
  meerut: ["sports", "home"], mumbai: ["beauty", "fashion"], mysuru: ["sarees", "home"], nagpur: ["food", "home"],
  nashik: ["food", "engineering"], noida: ["electronics", "fashion"], patna: ["handicrafts", "food"], pune: ["engineering", "home"],
  rajkot: ["engineering", "jewellery"], ranchi: ["handicrafts", "jewellery"], srinagar: ["fashion", "food"], surat: ["sarees", "fashion"],
  udaipur: ["handicrafts", "home"], vadodara: ["engineering", "handicrafts"], varanasi: ["sarees", "handicrafts"], visakhapatnam: ["food", "toys"],
};

export const cityAdvice = (slug: string): Advice[] => (byCity[slug] ?? []).map((k) => advice[k]);
