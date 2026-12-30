export type ToolInfo = {
  slug: string;
  title: string;
  short: string;
  group: "Image tools" | "PDF tools" | "Label tools";
  intro: string;
  tips: string[];
  seoTitle: string;
  description: string;
  steps: string[];
  faqs: { q: string; a: string }[];
};

export const tools: ToolInfo[] = [
  {
    slug: "image-tool",
    title: "Image resizer, compressor and converter",
    short: "Resize, shrink and convert product photos in bulk.",
    group: "Image tools",
    intro: "Resize product photos, put them on a white square canvas, reduce file size and switch between JPG, PNG and WEBP. Everything happens in your browser.",
    tips: ["Check each marketplace's current image rules before you upload.", "Use the white square canvas for main product images.", "Lower the quality slider to cut file size, and check the result still looks sharp."],
    seoTitle: "Free Image Resizer for Amazon & Flipkart",
    description: "Resize, compress and convert product photos for Amazon, Flipkart, Myntra and Meesho. White square background, JPG, PNG or WEBP. Free, no sign-up.",
    steps: ["Choose one or more product photos", "Pick the size, and the white square canvas if you need it", "Choose JPG, PNG or WEBP and set the quality", "Download the finished photos"],
    faqs: [
      { q: "What image size is best for Amazon and Flipkart?", a: "A square photo of at least 1,000 × 1,000 pixels is a safe start, because it lets buyers zoom in. Check the latest rule for your category." },
      { q: "Does this tool remove the background?", a: "No. It places your photo on a white square canvas. If your photo has a coloured background, remove that first in another app." },
      { q: "Are my photos uploaded anywhere?", a: "No. The work happens inside your browser, and your photos stay on your device." },
    ],
  },
  {
    slug: "marketplace-image-checker",
    title: "Marketplace image checker",
    short: "Check size, shape and background of product images.",
    group: "Image tools",
    intro: "Drop in a product image to check its size, shape, file weight and whether the corners look white. It's a quick check against common marketplace guidelines.",
    tips: ["Most marketplaces want large, sharp images. Around 1000 pixels on the longest side is a common minimum for zoom.", "Main images usually need a clean white background.", "Rules differ by marketplace and category, so confirm the latest guidelines."],
    seoTitle: "Product Image Checker for Marketplaces",
    description: "Check product photo size, shape, file weight and white background before you upload to Amazon, Flipkart, Myntra or Meesho. Free, no sign-up.",
    steps: ["Choose a product photo", "See its size, shape and file weight", "Check if the corners look white", "Fix any problem with the image resizer, then upload"],
    faqs: [
      { q: "Why was my product image rejected?", a: "Common reasons are a small photo, a background that is not white, text or a logo on the main photo, or a product that is cut off at the edge." },
      { q: "Does passing this check mean my photo will be approved?", a: "Not always. It checks the common basics. Each marketplace and category has extra rules, so read those too." },
    ],
  },
  {
    slug: "pdf-merge",
    title: "Merge PDF",
    short: "Combine several PDFs into one file.",
    group: "PDF tools",
    intro: "Join invoices, labels or documents into a single PDF. Reorder the files before you merge.",
    tips: ["Drag files in the order you want, then use the arrows to reorder.", "Password-protected PDFs can't be merged."],
    seoTitle: "Merge PDF Files Free, No Sign-Up",
    description: "Join invoices, shipping labels and documents into one PDF for free. Reorder files, merge in your browser and download. No upload, no sign-up.",
    steps: ["Choose two or more PDF files", "Put them in the order you want", "Press merge", "Download the single PDF"],
    faqs: [
      { q: "Is there a file limit?", a: "There is no fixed limit, but very large files depend on the memory of your phone or computer." },
      { q: "Can I merge Meesho and Flipkart labels into one file?", a: "Yes. If the labels need different crops, crop each file first and then merge them." },
    ],
  },
  {
    slug: "pdf-split",
    title: "Split or extract PDF pages",
    short: "Pull out pages or split a PDF into single pages.",
    group: "PDF tools",
    intro: "Extract the pages you need (for example 1-3, 5) or split every page into its own PDF.",
    tips: ["Use commas for separate pages and dashes for ranges, like 1-3,7,9-10.", "Splitting a large file into single pages creates one download per page."],
    seoTitle: "Split PDF or Extract Pages Free",
    description: "Pull out the PDF pages you need, or split a file into single pages, for free. Works in your browser with no upload and no sign-up.",
    steps: ["Choose a PDF", "Type the pages you need, such as 1-3, 5", "Press extract, or split into single pages", "Download the new file"],
    faqs: [
      { q: "How do I pull one invoice out of a big PDF?", a: "Type only that page number, for example 7, and press extract." },
      { q: "Will the quality drop?", a: "No. Pages are copied as they are, so text and barcodes stay sharp." },
    ],
  },
  {
    slug: "label-crop",
    title: "Shipping label cropper",
    short: "Crop marketplace shipping labels to a 4×6 inch print.",
    group: "Label tools",
    intro: "Crop the shipping label out of the marketplace PDF and fit it to a 4×6 inch page for thermal printers. Adjust the crop and check the preview.",
    tips: ["Label layouts differ by marketplace and courier. Start with a preset, then adjust the crop until the whole label is visible.", "The same crop is applied to every page in the PDF.", "Always print one test label before running a big batch."],
    seoTitle: "Meesho & Flipkart Label Crop 4×6 Free",
    description: "Free label crop tool for Meesho, Flipkart and Amazon. Turn A4 shipping label PDFs into 4×6 inch pages for a thermal printer. No upload, no sign-up.",
    steps: ["Download the label PDF from your Meesho, Flipkart or Amazon seller panel", "Choose the PDF here and pick a preset, such as Keep top half", "Move the sliders until the full label shows in the preview", "Create the 4×6 PDF and print it at 100% size"],
    faqs: [
      { q: "Does it work for Meesho, Flipkart and Amazon labels?", a: "Yes. It crops any PDF by position, so it works for any marketplace or courier. Adjust the sliders to fit your label." },
      { q: "Can I crop many labels at once?", a: "Yes. The same crop is used on every page of the PDF, so keep labels with the same layout in one file." },
      { q: "Are my customer details safe?", a: "Yes. The file is not uploaded. The crop happens inside your browser." },
      { q: "What if the invoice gets cut off?", a: "The tool keeps only the area you choose. If the parcel needs an invoice, print that page separately." },
    ],
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);
