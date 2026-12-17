export interface HeroContent {
  title: string;
  kicker: string;
  body: string;
  scrollLabel: string;
  video: string;
  /** Portrait cut below 1024px. Falls back to `video` until a mobile file or API value is set. */
  videoMobile?: string;
  poster: string;
  homeTitle: string;
  homeItalic: string;
  homeImage: string;
  homeImageAlt: string;
}

export interface Discovery {
  label: string;
  value: string;
  className: string;
}

export interface EcosystemContent {
  chapter: string;
  title: string;
  titleLine: string;
  body: string;
  image: string;
  imageAlt: string;
  video: string;
  poster: string;
  discoveries: Discovery[];
}

export interface Hotspot {
  x: number;
  y: number;
  label: string;
  detail: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface VillaContent {
  chapter: string;
  title: string;
  italic: string;
  body: string;
  image: string;
  imageAlt: string;
  hotspots: Hotspot[];
  specs: Spec[];
}

export interface ResidenceSlide {
  src: string;
  caption: string;
  fit?: "contain" | "cover";
}

export interface Residence {
  id: "v2" | "v3";
  label: string;
  numeral: string;
  eyebrow: string;
  title: string;
  italic: string;
  copy: string;
  slides: ResidenceSlide[];
  specs: Spec[];
}

export interface ResidencesContent {
  chapter: string;
  title: string;
  italic: string;
  body: string;
  residences: Residence[];
}

export interface AmenityBlock {
  image: string;
  imageAlt: string;
  chapter: string;
  title: string;
  italic: string;
  copy: string;
  items: string[];
  aspect: string;
}

export interface AmenitiesContent {
  chapter: string;
  blocks: AmenityBlock[];
}

export interface VillaPlan {
  id: string;
  villa: string;
  floor: string;
  src: string;
}

export interface PlanRegistration {
  label: string;
  number: string;
  villa: string;
}

export interface PlansContent {
  chapter: string;
  title: string;
  italic: string;
  registrations: PlanRegistration[];
  masterCaption: string;
  masterPlan: string;
  villaPlans: VillaPlan[];
}

export type PlaceCategory = "connectivity" | "schools" | "colleges" | "hospitals" | "malls";

export interface Place {
  category: PlaceCategory;
  name: string;
  distance: string;
  x: number;
  y: number;
}

export interface ConnectivityContent {
  chapter: string;
  title: string;
  italic: string;
  originName: string;
  originLabel: string;
  origin: { x: number; y: number };
  places: Place[];
}

export interface LegacyStat {
  value: number;
  suffix: string;
  label: string;
}

export interface LegacyContent {
  chapter: string;
  title: string;
  italic: string;
  paragraphs: string[];
  hospitalityTitle: string;
  hospitalityBody: string;
  hospitalityUrl: string;
  hospitalityLabel: string;
  signoff: string;
  image: string;
  imageAlt: string;
  logo: string;
  logoAlt: string;
  stats: LegacyStat[];
}

export interface ClosingContent {
  chapter: string;
  title: string;
  italic: string;
  body: string;
  showcaseLabel: string;
  visitLabel: string;
  invitation: string;
  image: string;
  logo: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterContent {
  tagline: string;
  summary: string;
  phone: string;
  phoneHref: string;
  email: string;
  address: string[];
  socials: FooterLink[];
  registrations: { label: string; number: string }[];
  reraUrl: string;
  reraNote: string;
  legal: FooterLink[];
  logo: string;
  qrs: string[];
}

export interface HomeContent {
  hero: HeroContent;
  ecosystem: EcosystemContent;
  villa: VillaContent;
  residences: ResidencesContent;
  amenities: AmenitiesContent;
  plans: PlansContent;
  connectivity: ConnectivityContent;
  legacy: LegacyContent;
  closing: ClosingContent;
  footer: FooterContent;
}
