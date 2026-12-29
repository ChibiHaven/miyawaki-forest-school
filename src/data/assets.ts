import { assetSrcset, assetUrl } from './site';

export type AssetApproval = 'pending' | 'approved' | 'internal-only';

export type MediaAsset = {
  id: string;
  src: string;
  srcWebp?: string;
  srcsetWebp?: string;
  width: number;
  height: number;
  source: string;
  kind: 'photograph' | 'illustration' | 'logo' | 'icon' | 'placeholder';
  approval: AssetApproval;
  containsIdentifiablePeople: boolean;
  intendedUse: string[];
};

export const assets: MediaAsset[] = [
  {
    id: 'mfs-logo-tree',
    src: '/media/brand/mfs-logo-tree.png',
    width: 1024,
    height: 1024,
    source:
      'MFS_Web_Assets/brand/mfs-logo-tree.png, extracted from MFS 60 x 160 cm.pdf. Official tree symbol only. Original colours, proportions, and transparent background preserved. Publication approval pending.',
    kind: 'logo',
    approval: 'pending',
    containsIdentifiablePeople: false,
    intendedUse: ['header', 'footer', 'favicon'],
  },
  {
    id: 'icon-planting-dhamma',
    src: '/media/icons/planting-dhamma.png',
    width: 627,
    height: 627,
    source: 'MFS_Web_Assets/icons/planting-dhamma.png, extracted from the MFS poster. Publication approval pending.',
    kind: 'icon',
    approval: 'pending',
    containsIdentifiablePeople: false,
    intendedUse: ['homepage-pillars'],
  },
  {
    id: 'icon-planting-forests',
    src: '/media/icons/planting-forests.png',
    width: 627,
    height: 627,
    source: 'MFS_Web_Assets/icons/planting-forests.png, extracted from the MFS poster. Publication approval pending.',
    kind: 'icon',
    approval: 'pending',
    containsIdentifiablePeople: false,
    intendedUse: ['homepage-pillars'],
  },
  {
    id: 'icon-cultivating-peace',
    src: '/media/icons/cultivating-peace.png',
    width: 627,
    height: 627,
    source: 'MFS_Web_Assets/icons/cultivating-peace.png, extracted from the MFS poster. Publication approval pending.',
    kind: 'icon',
    approval: 'pending',
    containsIdentifiablePeople: false,
    intendedUse: ['homepage-pillars'],
  },
  {
    id: 'mfs-forest-group-hero',
    src: '/media/photos/mfs-forest-group-hero.webp',
    srcWebp: '/media/photos/mfs-forest-group-hero.webp',
    srcsetWebp:
      '/media/photos/mfs-forest-group-hero-640.webp 640w, /media/photos/mfs-forest-group-hero-960.webp 960w, /media/photos/mfs-forest-group-hero-1280.webp 1280w, /media/photos/mfs-forest-group-hero.webp 1920w',
    width: 1920,
    height: 1077,
    source: 'MFS poster photograph. Package hero image. Identifiable people. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['homepage-hero', 'gallery'],
  },
  {
    id: 'mfs-group-awards',
    src: '/media/photos/mfs-group-awards.webp',
    srcWebp: '/media/photos/mfs-group-awards.webp',
    srcsetWebp:
      '/media/photos/mfs-group-awards-640.webp 640w, /media/photos/mfs-group-awards-960.webp 960w, /media/photos/mfs-group-awards-1280.webp 1280w, /media/photos/mfs-group-awards.webp 1920w',
    width: 1920,
    height: 1280,
    source: 'MFS poster photograph. Identifiable adults and children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'mfs-students-in-forest',
    src: '/media/photos/mfs-students-in-forest.webp',
    srcWebp: '/media/photos/mfs-students-in-forest.webp',
    srcsetWebp:
      '/media/photos/mfs-students-in-forest-640.webp 640w, /media/photos/mfs-students-in-forest-960.webp 960w, /media/photos/mfs-students-in-forest-1280.webp 1280w, /media/photos/mfs-students-in-forest.webp 1618w',
    width: 1618,
    height: 1012,
    source: 'MFS poster photograph. Identifiable people, including children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'mfs-seedling-group',
    src: '/media/photos/mfs-seedling-group.webp',
    srcWebp: '/media/photos/mfs-seedling-group.webp',
    srcsetWebp:
      '/media/photos/mfs-seedling-group-640.webp 640w, /media/photos/mfs-seedling-group-960.webp 960w, /media/photos/mfs-seedling-group-1280.webp 1280w, /media/photos/mfs-seedling-group.webp 1920w',
    width: 1920,
    height: 1201,
    source: 'MFS poster photograph. Identifiable adults and children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'mfs-planting-participant',
    src: '/media/photos/mfs-planting-participant.webp',
    srcWebp: '/media/photos/mfs-planting-participant.webp',
    srcsetWebp:
      '/media/photos/mfs-planting-participant-640.webp 640w, /media/photos/mfs-planting-participant-960.webp 960w, /media/photos/mfs-planting-participant.webp 1200w',
    width: 1200,
    height: 674,
    source: 'MFS poster photograph. Identifiable young person. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'mfs-young-learners-planting',
    src: '/media/photos/mfs-young-learners-planting.webp',
    srcWebp: '/media/photos/mfs-young-learners-planting.webp',
    srcsetWebp:
      '/media/photos/mfs-young-learners-planting-640.webp 640w, /media/photos/mfs-young-learners-planting-960.webp 960w, /media/photos/mfs-young-learners-planting.webp 1200w',
    width: 1200,
    height: 674,
    source: 'MFS poster photograph. Identifiable children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'mfs-forest-guided-learning',
    src: '/media/photos/mfs-forest-guided-learning.webp',
    srcWebp: '/media/photos/mfs-forest-guided-learning.webp',
    srcsetWebp:
      '/media/photos/mfs-forest-guided-learning-640.webp 640w, /media/photos/mfs-forest-guided-learning.webp 887w',
    width: 887,
    height: 1182,
    source: 'MFS poster photograph. Identifiable adults and children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['about', 'gallery'],
  },
  {
    id: 'mfs-classroom-session',
    src: '/media/photos/mfs-classroom-session.webp',
    srcWebp: '/media/photos/mfs-classroom-session.webp',
    srcsetWebp:
      '/media/photos/mfs-classroom-session-640.webp 640w, /media/photos/mfs-classroom-session-960.webp 960w, /media/photos/mfs-classroom-session-1280.webp 1280w, /media/photos/mfs-classroom-session.webp 1419w',
    width: 1419,
    height: 1065,
    source: 'MFS poster photograph. Identifiable adults and children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'mfs-forest-planting-group',
    src: '/media/photos/mfs-forest-planting-group.webp',
    srcWebp: '/media/photos/mfs-forest-planting-group.webp',
    srcsetWebp:
      '/media/photos/mfs-forest-planting-group-640.webp 640w, /media/photos/mfs-forest-planting-group.webp 768w',
    width: 768,
    height: 1367,
    source: 'MFS poster photograph. Identifiable adults. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['gallery'],
  },
  {
    id: 'rai-cherntawan-aerial',
    src: '/media/photos/rai-cherntawan-aerial.jpg',
    srcWebp: '/media/photos/rai-cherntawan-aerial.webp',
    srcsetWebp:
      '/media/photos/rai-cherntawan-aerial-640.webp 640w, /media/photos/rai-cherntawan-aerial-960.webp 960w, /media/photos/rai-cherntawan-aerial.webp 1024w',
    width: 1024,
    height: 958,
    source:
      'E-Book Rai Cherntawan cover photograph, cropped to remove overlay titles. Pending MFS publication approval.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: false,
    intendedUse: ['gallery'],
  },
  {
    id: 'rai-cherntawan-campus-map',
    src: '/media/photos/rai-cherntawan-campus-map.jpg',
    srcWebp: '/media/photos/rai-cherntawan-campus-map.webp',
    width: 1045,
    height: 1485,
    source: 'E-Book Rai Cherntawan printed page 13, illustrated campus map. Not a GPS pin.',
    kind: 'illustration',
    approval: 'pending',
    containsIdentifiablePeople: false,
    intendedUse: ['gallery', 'about-campus'],
  },
  {
    id: 'course-online',
    src: '/media/photos/Online.webp',
    srcWebp: '/media/photos/Online.webp',
    width: 1600,
    height: 1066,
    source:
      'User-supplied homepage photograph Online.jpg, converted to WebP. Identifiable people, including children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['homepage-courses'],
  },
  {
    id: 'course-onsite',
    src: '/media/photos/Onsite.webp',
    srcWebp: '/media/photos/Onsite.webp',
    width: 1600,
    height: 1000,
    source:
      'User-supplied homepage photograph Onsite.jpg, converted to WebP. Identifiable people, including children. Publication approval pending.',
    kind: 'photograph',
    approval: 'pending',
    containsIdentifiablePeople: true,
    intendedUse: ['homepage-courses'],
  },
  {
    id: 'placeholder-channel',
    src: '/media/placeholders/placeholder-channel.svg',
    width: 1200,
    height: 800,
    source: 'Generated reserved panel. No approved MFS Channel video or link, and the poster contained no video.',
    kind: 'placeholder',
    approval: 'internal-only',
    containsIdentifiablePeople: false,
    intendedUse: ['homepage-channel'],
  },
];

export const homepageGalleryIds = [
  'mfs-forest-group-hero',
  'mfs-students-in-forest',
  'mfs-seedling-group',
  'mfs-forest-guided-learning',
  'mfs-planting-participant',
  'mfs-young-learners-planting',
  'mfs-classroom-session',
  'mfs-group-awards',
  'mfs-forest-planting-group',
] as const;

export const galleryPageIds = [
  ...homepageGalleryIds,
  'rai-cherntawan-aerial',
  'rai-cherntawan-campus-map',
] as const;

export function getAsset(id: string): MediaAsset {
  const asset = assets.find((item) => item.id === id);
  if (!asset) throw new Error(`Unknown asset: ${id}`);
  return {
    ...asset,
    src: assetUrl(asset.src),
    srcWebp: asset.srcWebp ? assetUrl(asset.srcWebp) : undefined,
    srcsetWebp: assetSrcset(asset.srcsetWebp),
  };
}
