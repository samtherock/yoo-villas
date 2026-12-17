/**
 * Public image and video paths — files live under `public/`.
 */
function getPublicAssetBasePath(): string {
  const configured = process.env.NEXT_PUBLIC_PATH?.trim() ?? "";
  return configured.replace(/\/$/, "");
}

const basePath = getPublicAssetBasePath();

export const images = {
  logo: `${basePath}/images/yoovillas-logo.png`,
  parkAerial: `${basePath}/images/park-aerial.jpg`,
  villaArchitecture: `${basePath}/images/villa-architecture.jpg`,
  villaExterior: `${basePath}/images/v2-exterior.jpg`,
  closing: `${basePath}/images/closing-bg.jpg`,
  panchshil: `${basePath}/images/panchshil-trump-towers.png`,
  panchshilLogo: `${basePath}/images/panchshil-logo.png`,
  reraQr: `${basePath}/images/maharera-qr.png`,
  masterPlan: `${basePath}/images/plan-master.webp`,
  planV2Ground: `${basePath}/images/plan-v2-ground.webp`,
  planV2First: `${basePath}/images/plan-v2-first.webp`,
  planV3Ground: `${basePath}/images/plan-v3-ground.webp`,
  planV3First: `${basePath}/images/plan-v3-first.webp`,
  v2Exterior: `${basePath}/images/v2-exterior.jpg`,
  v2Pool: `${basePath}/images/v2-pool.jpg`,
  v2Living: `${basePath}/images/v2-living.jpg`,
  v2Bedroom: `${basePath}/images/v2-bedroom.jpg`,
  v2Lounge: `${basePath}/images/v2-lounge.jpg`,
  v2Study: `${basePath}/images/v2-study.jpg`,
  v2MasterBedroom: `${basePath}/images/v2-master-bedroom.jpg`,
  v2MasterBath: `${basePath}/images/v2-master-bath.jpg`,
  v3Terrace: `${basePath}/images/v3-terrace.jpg`,
  villaEmerge: `${basePath}/images/villa-emerge.jpg`,
  interior: `${basePath}/images/interior.jpg`,
  clubhouse: `${basePath}/images/club-clubhouse.jpg`,
  clubPool: `${basePath}/images/club-pool.jpg`,
  clubCourts: `${basePath}/images/club-courts.png`,
  amenityLounge: `${basePath}/images/amenity-lounge.jpg`,
  amenityTrail: `${basePath}/images/amenity-trail.jpg`,
  feelAtHome: `${basePath}/images/feel-at-home.jpg`,
  introVideo: `${basePath}/video/yoo-intro.mp4`,
  introVideoMobile: `${basePath}/video/yoo-intro.mp4`,
  introPoster: `${basePath}/video/yoo-intro-poster.jpg`,
  parkVideo: `${basePath}/video/yoo-park.mp4`,
  parkPoster: `${basePath}/video/yoo-park-poster.jpg`,
  waterVideo: `${basePath}/video/yoo-water.mp4`,
  waterPoster: `${basePath}/video/yoo-water-poster.jpg`,
};
