export interface LegalPage {
  slug: "privacy" | "disclaimer" | "terms";
  title: string;
  eyebrow: string;
  paragraphs: string[];
}

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    eyebrow: "YOO Villas",
    paragraphs: [
      "YOO Villas collects only the details you choose to share through the private showcase and site visit forms: your name, email, phone number, and preferred appointment.",
      "Those details are used solely to respond to your request. This static site does not send the form to a server; the confirmation you see stays in your browser.",
      "We do not sell personal information. When a live enquiry service is connected, this page will describe how that information is stored and for how long.",
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    eyebrow: "YOO Villas",
    paragraphs: [
      "Visuals, plans and specifications on this website are indicative and may be revised during design development. Furniture, landscaping and finishes shown in photography are for representation.",
      "MahaRERA registration numbers published here are V2 Villas P52100034062, V3 Villas Phase I P52100010632 and V3 Villas Phase II P52100052083. Verify the latest status on the MahaRERA portal.",
      "Distances and drive times are approximate and vary with traffic.",
    ],
  },
  {
    slug: "terms",
    title: "Terms",
    eyebrow: "YOO Villas",
    paragraphs: [
      "This website presents YOO Villas, a private residential estate by Panchshil and YOO in Hinjewadi, Pune. Content is for information and invitation only and does not constitute an offer.",
      "All photographs, plans, names and marks remain the property of their respective owners and may not be reused without permission.",
      "Appointments are confirmed only after a member of the residences team acknowledges your request.",
    ],
  },
];
