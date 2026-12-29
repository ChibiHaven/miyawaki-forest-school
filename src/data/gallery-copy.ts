import type { Messages } from '../i18n';

export function galleryCopy(copy: Messages, id: string): { alt: string; caption: string } {
  switch (id) {
    case 'mfs-forest-group-hero':
      return { alt: copy.photoHeroAlt, caption: copy.photoHeroCaption };
    case 'mfs-students-in-forest':
      return { alt: copy.photoStudentsAlt, caption: copy.photoStudentsCaption };
    case 'mfs-seedling-group':
      return { alt: copy.photoSeedlingAlt, caption: copy.photoSeedlingCaption };
    case 'mfs-forest-guided-learning':
      return { alt: copy.photoGuidedAlt, caption: copy.photoGuidedCaption };
    case 'mfs-planting-participant':
      return { alt: copy.photoPlantingAlt, caption: copy.photoPlantingCaption };
    case 'mfs-young-learners-planting':
      return { alt: copy.photoYoungAlt, caption: copy.photoYoungCaption };
    case 'mfs-classroom-session':
      return { alt: copy.photoClassroomAlt, caption: copy.photoClassroomCaption };
    case 'mfs-group-awards':
      return { alt: copy.photoAwardsAlt, caption: copy.photoAwardsCaption };
    case 'mfs-forest-planting-group':
      return { alt: copy.photoPlantingGroupAlt, caption: copy.photoPlantingGroupCaption };
    case 'rai-cherntawan-aerial':
      return { alt: copy.aerialAlt, caption: copy.aerialCaption };
    case 'rai-cherntawan-campus-map':
      return { alt: copy.mapAlt, caption: copy.mapCaption };
    default:
      throw new Error(`No gallery copy for ${id}`);
  }
}
