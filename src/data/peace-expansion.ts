import type { Locale } from './site';

type Pair = readonly [string, string];
interface PeaceExpansion {
  title: string;
  dharmaTitle: string;
  dharmaIntro: string;
  truths: readonly Pair[];
  principlesTitle: string;
  principles: readonly string[];
  climateTitle: string;
  climateIntro: string;
  climateTopics: readonly string[];
  openImage: string;
  videoTitle: string;
  forestTitle: string;
  forestIntro: string;
  forestQualities: readonly Pair[];
  meritTitle: string;
  meritBody: string;
  miyawakiTitle: string;
  miyawakiBody: string;
  buddhistQuote: readonly string[];
  buddha: string;
  peaceTitle: string;
  peaceBody: string;
  reflectionsTitle: string;
  reflections: readonly string[];
  author: string;
  closing: string;
}

export const climateImages = [
  { file: 'heat.webp', width: 648, height: 810, credit: 'TNN Earth' },
  { file: 'ocean.webp', width: 648, height: 810, credit: 'TNN Earth' },
  { file: 'glaciers.webp', width: 648, height: 810, credit: 'TNN Earth' },
  { file: 'europe.webp', width: 619, height: 774, credit: 'BT' },
  { file: 'biodiversity.webp', width: 648, height: 810, credit: 'TNN Earth' },
] as const;

export const reflectionImages = [
  { file: 'forest-path.webp', width: 836, height: 1254 },
  { file: 'forest-monk.webp', width: 836, height: 1254 },
  { file: 'forest-shade.webp', width: 1400, height: 934 },
  { file: 'forest-interdependence.webp', width: 1400, height: 934 },
] as const;

export const peaceExpansion: Record<Locale, PeaceExpansion> = {
  th: {
    title: 'ปลูกธรรม ปลูกป่า ปลูกสันติภาพ',
    dharmaTitle: 'ปลูกธรรม',
    dharmaIntro: 'พุทธวิธีเยียวยาวิกฤติสิ่งแวดล้อม มองผ่านกรอบคิดแบบอริยสัจ 4',
    truths: [
      ['ทุกข์', 'วิกฤติสิ่งแวดล้อม โลกร้อนและโลกรวน'],
      ['สมุทัย', 'การพัฒนาที่ไม่ยั่งยืน ซึ่งนำไปสู่การทำลายธรรมชาติ'],
      ['นิโรธ', 'สิ่งแวดล้อมที่รื่นรมย์และประชาชนมีความสุข'],
      ['มรรค', 'การพัฒนาบนทางสายกลาง'],
    ],
    principlesTitle: 'แนวทางการพัฒนาอย่างยั่งยืน',
    principles: [
      'มองสรรพสิ่งอย่างเป็นองค์รวม (อิทัปปัจจยตา)',
      'พัฒนาวิธีหาความสุขของมนุษยชาติ จากตัณหาสู่ฉันทะ',
      'วิกฤติเกิดจากมนุษย์ มนุษย์นั่นเองที่จะแก้วิกฤติ',
    ],
    climateTitle: 'วิกฤติสิ่งแวดล้อมที่เรากำลังเผชิญ',
    climateIntro: 'ภาพข่าวเกี่ยวกับภาวะโลกร้อน มหาสมุทร ธารน้ำแข็ง และความหลากหลายทางชีวภาพ',
    climateTopics: ['ภาวะโลกร้อน', 'มหาสมุทรที่ร้อนขึ้น', 'ธารน้ำแข็งละลาย', 'คลื่นความร้อนในยุโรป', 'วิกฤติความหลากหลายทางชีวภาพ'],
    openImage: 'ดูภาพขนาดเต็ม',
    videoTitle: 'เปิดภาพนาทีดินถล่ม-น้ำทะลักท่วมเนปาล-ทิเบต | วันใหม่ ไทยพีบีเอส | 27 ส.ค. 69',
    forestTitle: 'ปลูกป่า',
    forestIntro: 'สร้างป่าให้เป็นรมณียสถาน เป็นพื้นที่ที่เกื้อกูลทั้งธรรมชาติและผู้คน',
    forestQualities: [
      ['สมบูรณ์ด้วยแมกไม้และสายน้ำ', 'ฉายูทกสมบัติ มีร่มเงาและแหล่งน้ำ'],
      ['ภูมิภาคสมบัติ', 'สะอาด ปลอดภัย ไร้มลพิษ'],
      ['สมบูรณ์ด้วยการคมนาคม', 'เดินทางสะดวก มีชุมชนให้พึ่งพาอาศัย'],
      ['สมบูรณ์ด้วยกัลยาณมิตร', 'มีคนดีเป็นกัลยาณมิตร'],
    ],
    meritTitle: 'ทำบุญที่ยั่งยืน',
    meritBody: 'ปลูกสวน ปลูกป่า ให้สดชื่นรื่นรมย์ เพื่อประโยชน์แก่ผู้คนและสิ่งมีชีวิตทั้งหลาย',
    miyawakiTitle: 'ปลูกป่ามิยาวากิ',
    miyawakiBody: 'การปลูกป่าเลียนแบบธรรมชาติ มุ่งฟื้นฟูป่าที่สมบูรณ์ในระยะเวลาที่สั้นลง และให้ความสำคัญกับความยั่งยืนในระยะยาว',
    buddhistQuote: [
      'ชนเหล่าใดปลูกสวนอันน่ารื่นรมย์',
      'ปลูกป่า สร้างสะพาน ขุดสระน้ำ บ่อน้ำและให้ที่พักอาศัย',
      'บุญย่อมเจริญแก่ชนเหล่านั้น',
      'ทั้งกลางวันและกลางคืนตลอดกาลทุกเมื่อ',
      'ชนเหล่านั้นดำรงอยู่ในธรรม สมบูรณ์ด้วยศีลแล้ว',
      'ย่อมไปสู่สวรรค์อย่างแน่นอน',
    ],
    buddha: 'พุทธพจน์',
    peaceTitle: 'ปลูกสันติภาพ',
    peaceBody: 'ป่าที่อุดมสมบูรณ์เป็นรากฐานของสิ่งแวดล้อมที่ปลอดภัย แหล่งอาหารและน้ำ ตลอดจนคุณภาพชีวิตที่ดีของครอบครัวและชุมชน เมื่อผู้คนมีความมั่นคงและมีโอกาสพัฒนาจิตใจ ย่อมเอื้อต่อการอยู่ร่วมกันโดยไม่เบียดเบียน ตามแนวคิดสันติภาพทั้ง 6 มิติของโรงเรียน',
    reflectionsTitle: 'ธรรมชาติและการอยู่ร่วมกัน',
    reflections: [
      'เราทุกคน\nคือบุตรธิดาของสิ่งแวดล้อม',
      'เราต่างมีกันและกันในสรรพ์สิ่ง\nเราต่างอิงองค์อื่นอีกหมื่นหมาย\nเราต่างถ้อยธำรงจึงทรงกาย\nเราต่างคล้ายเป็นส่วนหนึ่งที่ถึงกัน',
      'บุคคลนั่งหรือนอนใต้ร่มเงาของต้นไม้ใด\nไม่ควรหักรานกิ่งหรือใบของต้นไม้นั้น\nผู้ประทุษร้ายมิตร (ธรรมชาติ) เป็นคนเลว',
      'สรรพสิ่งล้วนอิงอาศัยกัน เราคือส่วนหนึ่งของธรรมชาติ ธรรมชาติคือส่วนหนึ่งของเรา การทำลายธรรมชาติจึงเท่ากับทำลายตัวเราเอง',
    ],
    author: 'ว.วชิรเมธี',
    closing: 'เบา ๆ กับโลกหน่อย',
  },
  en: {
    title: 'Cultivating Dhamma, Forests and Peace',
    dharmaTitle: 'Cultivating Dhamma',
    dharmaIntro: 'A Buddhist approach to healing environmental crises through the framework of the Four Noble Truths.',
    truths: [
      ['Suffering (Dukkha)', 'Environmental crisis, global warming and climate disruption.'],
      ['Origin (Samudaya)', 'Unsustainable development that damages nature.'],
      ['Cessation (Nirodha)', 'A pleasant environment and a happy society.'],
      ['Path (Magga)', 'Development guided by the Middle Way.'],
    ],
    principlesTitle: 'Principles for sustainable development',
    principles: ['See all things as an interconnected whole (Idappaccayatā).', 'Cultivate ways of seeking happiness, moving from craving to wholesome aspiration.', 'Humans have caused the crisis, and humans must help resolve it.'],
    climateTitle: 'Environmental challenges we face',
    climateIntro: 'News graphics about global warming, oceans, glaciers and biodiversity.',
    climateTopics: ['Global warming', 'Warming oceans', 'Melting glaciers', 'Heatwaves in Europe', 'Biodiversity crisis'],
    openImage: 'View full-size image',
    videoTitle: 'Footage of the landslide and flooding in Nepal and Tibet | Wan Mai, Thai PBS',
    forestTitle: 'Cultivating Forests',
    forestIntro: 'Create beautiful, welcoming forest spaces that support nature and people alike.',
    forestQualities: [
      ['Trees and water', 'Abundant shade and sources of water.'], ['A healthy setting', 'Clean, safe and free from pollution.'],
      ['Accessibility', 'Easy to reach, with a supportive community nearby.'], ['Good companionship', 'A place nurtured by kind and supportive people.'],
    ],
    meritTitle: 'Cultivating lasting merit',
    meritBody: 'Plant gardens and forests that refresh the spirit and benefit people and other living beings.',
    miyawakiTitle: 'Planting Miyawaki forests',
    miyawakiBody: 'Forest planting that imitates natural processes, aiming to restore thriving forests in a shorter time while prioritising long-term sustainability.',
    buddhistQuote: ['Those who plant delightful gardens and forests,', 'build bridges, dig ponds and wells, and provide shelter,', 'their merit grows', 'by day and night, at all times.', 'Living in Dhamma and endowed with virtue,', 'they surely go to heaven.'],
    buddha: 'Words of the Buddha',
    peaceTitle: 'Cultivating Peace',
    peaceBody: 'Healthy forests form a foundation for a safe environment, food and water, and the well-being of families and communities. Security and opportunities for inner cultivation can foster non-harm and peaceful coexistence, as envisioned in the school’s six dimensions of peace.',
    reflectionsTitle: 'Nature and our shared existence',
    reflections: [
      'We are all\nchildren of the environment.',
      'We belong to one another in all things.\nWe rely on countless others.\nWe sustain one another in our being.\nWe are each a part of the whole.',
      'One who sits or sleeps in the shade of a tree should not break its branches or leaves.\nOne who harms a friend (nature) is a person of poor conduct.',
      'All things depend on one another. We are part of nature, and nature is part of us. To destroy nature is therefore to destroy ourselves.',
    ],
    author: 'V. Vajiramedhi',
    closing: 'Be gentle with the Earth',
  },
  zh: {
    title: '培育佛法、森林与和平',
    dharmaTitle: '培育佛法',
    dharmaIntro: '从佛教四圣谛的思想框架出发，探索应对环境危机的方法。',
    truths: [
      ['苦谛', '环境危机、全球变暖与气候失衡。'], ['集谛', '破坏自然的不可持续发展。'],
      ['灭谛', '宜人的环境与幸福的社会。'], ['道谛', '遵循中道的发展方式。'],
    ],
    principlesTitle: '可持续发展理念',
    principles: ['以整体视角看待万物相互依存的关系（缘起）。', '培养人类寻求幸福的方式，从贪欲转向善愿。', '危机源于人类，人类也应承担化解危机的责任。'],
    climateTitle: '我们面对的环境挑战',
    climateIntro: '关于全球变暖、海洋、冰川与生物多样性的新闻图片。',
    climateTopics: ['全球变暖', '海洋升温', '冰川融化', '欧洲热浪', '生物多样性危机'],
    openImage: '查看原尺寸图片',
    videoTitle: '尼泊尔与西藏山体滑坡及洪水现场画面 | Thai PBS《Wan Mai》',
    forestTitle: '培育森林',
    forestIntro: '营造宜人而充满生机的森林空间，使自然与人类共同受益。',
    forestQualities: [['树木与水源', '拥有丰富的绿荫与水源。'], ['健康的环境', '清洁、安全、无污染。'], ['交通便利', '易于抵达，附近有互助的社区。'], ['善友相伴', '与善良、互相支持的人共同守护森林。']],
    meritTitle: '培育持久的福德',
    meritBody: '种植花园与森林，为人们及其他生命带来清新与福祉。',
    miyawakiTitle: '种植宫胁森林',
    miyawakiBody: '模仿自然生态过程，力求在较短时间内恢复繁茂森林，并重视长期的可持续性。',
    buddhistQuote: ['种植悦人的花园与森林，', '修筑桥梁、开挖池塘与水井，并提供住所的人，', '他们的福德增长，', '无论昼夜，时时如此。', '他们安住正法、具足戒德，', '必往生天界。'],
    buddha: '佛陀教诲',
    peaceTitle: '培育和平',
    peaceBody: '健康的森林为安全的环境、食物与水源，以及家庭与社区的福祉奠定基础。生活的稳定与内心修养的机会，有助于促进互不伤害与和平共处，这正是学校六维和平理念所追求的目标。',
    reflectionsTitle: '自然与共同生存',
    reflections: ['我们每个人\n都是环境的儿女。', '万物彼此相依。\n我们依靠无数其他生命。\n我们相互扶持而存在。\n我们都是整体的一部分。', '坐卧于树荫下的人，不应折损那棵树的枝叶。伤害朋友（自然）的人，行为不善。', '万物相互依存。我们是自然的一部分，自然也是我们的一部分。破坏自然，就等于破坏自己。'],
    author: 'V. Vajiramedhi 法师',
    closing: '请温柔地对待地球',
  },
  ja: {
    title: '仏法を育み、森を育て、平和を育む',
    dharmaTitle: '仏法を育む',
    dharmaIntro: '仏教の四聖諦の枠組みから、環境危機を癒やす方法を考えます。',
    truths: [['苦諦', '環境危機、地球温暖化、気候の乱れ。'], ['集諦', '自然を破壊する持続不可能な開発。'], ['滅諦', '心地よい環境と人々の幸福。'], ['道諦', '中道に基づく開発。']],
    principlesTitle: '持続可能な発展の考え方',
    principles: ['すべてのものを相互依存する全体として捉える（縁起）。', '渇愛から健全な願いへと、幸福を求めるあり方を育む。', '人間が引き起こした危機は、人間自身が解決に取り組む。'],
    climateTitle: '私たちが直面する環境課題',
    climateIntro: '地球温暖化、海洋、氷河、生物多様性に関する報道画像。',
    climateTopics: ['地球温暖化', '海洋の温暖化', '氷河の融解', 'ヨーロッパの熱波', '生物多様性の危機'],
    openImage: '原寸の画像を見る',
    videoTitle: 'ネパールとチベットの土砂崩れ・洪水の映像 | Thai PBS「Wan Mai」',
    forestTitle: '森を育てる',
    forestIntro: '自然と人々の双方を支える、心地よい森林空間をつくります。',
    forestQualities: [['樹木と水', '豊かな木陰と水源。'], ['健やかな環境', '清潔で安全、汚染のない環境。'], ['交通の利便性', '訪れやすく、支え合う地域社会があること。'], ['善き友', '思いやりのある人々が互いに支え合うこと。']],
    meritTitle: '持続する善行',
    meritBody: '庭園や森を育て、人々やあらゆる生き物に安らぎと恩恵をもたらします。',
    miyawakiTitle: '宮脇方式の森づくり',
    miyawakiBody: '自然の営みを模倣し、より短い期間で豊かな森の回復を目指しながら、長期的な持続可能性を大切にする植樹方法です。',
    buddhistQuote: ['心地よい庭園や森を育み、', '橋を架け、池や井戸を掘り、宿を提供する人々の功徳は、', '昼も夜も、', 'いつも増していく。', '法に生き、戒を備えた人々は、', '必ず天界へと至る。'],
    buddha: '仏陀の教え',
    peaceTitle: '平和を育む',
    peaceBody: '健やかな森は、安全な環境、食料と水、家族や地域社会の豊かな暮らしの基盤となります。生活の安定と心を育む機会は、互いに傷つけず平和に共生することを支えます。これが学校の六つの次元の平和という理念です。',
    reflectionsTitle: '自然と共に生きること',
    reflections: ['私たちはみな\n環境の子どもです。', '万物は互いにつながっています。\n数え切れない存在に支えられ、\n互いを支えながら生きています。\n私たちは全体の一部なのです。', '木陰に座り、または眠る人は、その木の枝や葉を折ってはなりません。友（自然）を害する者の行いは善くありません。', '万物は互いに依存しています。私たちは自然の一部であり、自然もまた私たちの一部です。自然を壊すことは、自分自身を壊すことなのです。'],
    author: 'V. Vajiramedhi 師',
    closing: '地球にやさしく',
  },
};
