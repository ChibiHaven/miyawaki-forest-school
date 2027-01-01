export const locales = ['th', 'en', 'zh', 'ja'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'th';

export const localeMeta: Record<
  Locale,
  { htmlLang: string; hreflang: string; nativeName: string; ogLocale: string }
> = {
  th: { htmlLang: 'th', hreflang: 'th', nativeName: 'ไทย', ogLocale: 'th_TH' },
  en: { htmlLang: 'en', hreflang: 'en', nativeName: 'EN', ogLocale: 'en_US' },
  zh: { htmlLang: 'zh-Hans', hreflang: 'zh-Hans', nativeName: '中文', ogLocale: 'zh_CN' },
  ja: { htmlLang: 'ja', hreflang: 'ja', nativeName: '日本語', ogLocale: 'ja_JP' },
};

export const site = {
  name: {
    en: 'Miyawaki Forest School',
    th: 'โรงเรียนสอนปลูกป่ามิยาวากิ',
    short: 'MFS',
  },
  motto: {
    th: 'ปลูกป่า = ปลูกสันติภาพ',
    en: 'PLANTING FORESTS = CULTIVATING PEACE',
  },
  foundedOn: '2026-07-29',
  raiCherntawanFoundedOn: '2009-01-29',
  founder: {
    en: 'Venerable Phra Medhivajirodom (V. Vajiramedhi)',
    th: 'พระเมธีวชิโรดม (ว.วชิรเมธี)',
  },
  location: {
    cityDistrict: {
      en: 'Mueang Chiang Rai District, Chiang Rai, Thailand',
      th: 'อำเภอเมืองเชียงราย จังหวัดเชียงราย ประเทศไทย',
      zh: '泰国清莱府孟清莱县',
      ja: 'タイ王国チェンライ県ムアンチェンライ郡',
    },
  },
  contact: {
    phoneDisplay: '082-804-8954',
    phoneHref: 'tel:+66828048954',
    email: 'raicherntawan.official@gmail.com',
    phones: [
      { display: '082-804-8954', href: 'tel:+66828048954' },
      { display: '081-727-3961', href: 'tel:+66817273961' },
      { display: '082-787-1445', href: 'tel:+66827871445' },
    ],
    address: {
      th: '217 หมู่25 บ้านใหม่สันป่าเหียง ต.ห้วยสัก อ.เมือง จ.เชียงราย 57000',
      en: '217 Moo 25, Ban Mai San Pa Hiang, Huai Sak Subdistrict, Mueang Chiang Rai District, Chiang Rai 57000, Thailand',
      zh: '泰国清莱府孟清莱县 Huai Sak 区 Ban Mai San Pa Hiang 村第25组217号，57000',
      ja: 'タイ王国チェンライ県ムアンチェンライ郡フアイサック地区 Ban Mai San Pa Hiang、25区217番地、57000',
    },
    facebookUrl: 'https://www.facebook.com/MiyawakiForestSchool',
    facebookLabel: 'facebook.com/MiyawakiForestSchool',
  },
  channelVideo: {
    reelUrl: 'https://www.facebook.com/reel/1618033533447084',
    canonicalUrl:
      'https://www.facebook.com/MiyawakiForestSchool/videos/เพลง-ยิ่งกตัญญู-โรงเรียนสอนปลูกป่ามิยาวากิ/1618033533447084/',
    publicTitle: 'เพลง ยิ่งกตัญญู',
    publicCaption:
      'Miyawaki Forest School (โรงเรียนสอนปลูกป่ามิยาวากิ) ณ สวนอัมพวัน (ป่ามะม่วง) เปิดการเรียนการสอน เพื่อพลิกฟื้นผืนป่าให้กลับมาอุดมสมบูรณ์ สร้างแหล่งเรียนรู้ทางธรรมชาติ และส่งต่อสิ่งแวดล้อมที่ยั่งยืนสู่คนรุ่นต่อไป',
    embedSrc:
      'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1618033533447084&show_text=false&autoplay=false',
  },
  registration: 'closed' as const,
  seedRequests: 'closed' as const,
  previewNoIndex: true,
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Deployment prefix. `/` locally and on the custom-domain GitHub Pages build. */
export function deployBase(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/** Prefix a root-absolute site path with the deployment base. */
export function withDeployBase(path: string): string {
  const base = deployBase();
  if (!path.startsWith('/')) return `${base}${path}`;
  if (base === '/') return path;
  return `${base.slice(0, -1)}${path}`;
}

/** Public file from `public/`, including the deployment base. */
export function assetUrl(path: string): string {
  return withDeployBase(path.startsWith('/') ? path : `/${path}`);
}

/** Prefix every URL in a srcset, keeping width descriptors. */
export function assetSrcset(srcset: string | undefined): string | undefined {
  if (!srcset) return undefined;
  return srcset
    .split(',')
    .map((part) => {
      const trimmed = part.trim();
      const space = trimmed.search(/\s/);
      if (space === -1) return assetUrl(trimmed);
      return `${assetUrl(trimmed.slice(0, space))}${trimmed.slice(space)}`;
    })
    .join(', ');
}

export function withBase(path: string, locale: Locale): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex);
  const withoutHash = hashIndex === -1 ? path : path.slice(0, hashIndex) || '/';
  const clean = withoutHash.startsWith('/') ? withoutHash : `/${withoutHash}`;
  const local = clean === '/' ? `/${locale}/` : `/${locale}${clean.endsWith('/') ? clean : `${clean}/`}`;
  return `${withDeployBase(local)}${hash}`;
}

export function switchLocalePath(pathname: string, next: Locale): string {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${next}/`;
  if (isLocale(parts[0])) {
    parts[0] = next;
    return `/${parts.join('/')}/`;
  }
  return `/${next}/`;
}
