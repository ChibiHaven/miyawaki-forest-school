import { assetUrl, site, type Locale } from './site';

type LocalizedTitle = Record<Locale, string>;
type ChannelVideo = {
  id: string;
  provider: 'Facebook' | 'YouTube';
  title: LocalizedTitle;
  url: string;
  embedUrl: string;
  thumbnail: string;
  poster: string;
};

function youtube(id: string, title: LocalizedTitle): ChannelVideo {
  return {
    id,
    provider: 'YouTube',
    title,
    url: `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    poster: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  };
}

const facebookPoster = assetUrl('/media/video/mfs-hero-poster-0407.jpg');

// Editorial order: the first entry becomes the initial featured video.
// Only the player for the currently selected and explicitly played item loads.
export const channelVideos: ChannelVideo[] = [
  {
    id: '1618033533447084',
    provider: 'Facebook',
    title: {
      th: site.channelVideo.publicTitle,
      en: 'Ying Katanyu — A Song of Gratitude',
      zh: '感恩之歌',
      ja: '感謝の歌',
    },
    url: site.channelVideo.reelUrl,
    // The equivalent canonical /videos/ permalink (same video ID) is suitable
    // for Meta's video plugin. Keep the original Reel URL as the direct link.
    embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(site.channelVideo.canonicalUrl)}&show_text=false&autoplay=true&width=960`,
    thumbnail: facebookPoster,
    poster: facebookPoster,
  },
  youtube('k1X3rB-u5cc', {
    th: 'Sipping Tea in the Universe “พุทธนิเวศเพื่อการพัฒนาอย่างยั่งยืน”',
    en: 'Sipping Tea in the Universe — Buddhist Ecology for Sustainable Development',
    zh: '宇宙茶叙：佛教生态与可持续发展',
    ja: '宇宙でお茶を — 持続可能な開発のための仏教生態学',
  }),
  youtube('kuVIeVVNyeE', {
    th: 'Breath of pleasure',
    en: 'Breath of pleasure',
    zh: '喜悦的呼吸',
    ja: '喜びの呼吸',
  }),
  youtube('xkI_zToWNGg', {
    th: 'ปลูกป่า = ทำบุญใหญ่',
    en: 'Planting Forests = A Great Act of Merit',
    zh: '植林 = 大功德',
    ja: '森を育てることは大きな功徳',
  }),
  youtube('Fe4NHgYf5so', {
    th: 'กู้โลกด้วยต้นไม้',
    en: 'Saving the World with Trees',
    zh: '用树木拯救地球',
    ja: '木々で地球を救う',
  }),
];

export const channelGalleryCopy = {
  th: {
    play: 'เล่นวิดีโอ',
    list: 'เลือกวิดีโอ MFS Channel',
    previous: 'วิดีโอก่อนหน้า',
    next: 'วิดีโอถัดไป',
    open: 'เปิดบน',
  },
  en: {
    play: 'Play video',
    list: 'Choose an MFS Channel video',
    previous: 'Previous videos',
    next: 'Next videos',
    open: 'Open on',
  },
  zh: {
    play: '播放视频',
    list: '选择 MFS Channel 视频',
    previous: '上一个视频',
    next: '下一个视频',
    open: '在此平台观看：',
  },
  ja: {
    play: '動画を再生',
    list: 'MFS Channel の動画を選ぶ',
    previous: '前の動画',
    next: '次の動画',
    open: '視聴する：',
  },
} satisfies Record<Locale, { play: string; list: string; previous: string; next: string; open: string }>;
