import type { Locale } from './site';

type CourseDetail = { title: string; description: string; roles: string[]; outcomes: string[] };
type HomeRevision = {
  coursesHeading: string; scheduleHeading: string; rolesHeading: string; outcomesHeading: string;
  apply: string; registrationNote: string; scheduleNote: string; peaceHeading: string; peaceIntro: string;
  peaceSummary: string; peaceQuote: string[]; seedImageAlt: string; seedCaption: string;
  onsite: CourseDetail; online: CourseDetail;
};

export const homeRevision: Record<Locale, HomeRevision> = {
  th: {
    coursesHeading: '2 หลักสูตรการเรียนรู้ โรงเรียนสอนปลูกป่ามิยาวากิ',
    scheduleHeading: 'กำหนดการ ปี 2570', rolesHeading: 'บทบาทที่คุณจะได้พัฒนา', outcomesHeading: 'สิ่งที่คุณจะได้จากการเรียนรู้',
    apply: 'สมัครเรียน', registrationNote: 'สอบถามรายละเอียดการสมัครเรียนกับโรงเรียน', scheduleNote: 'โปรดติดตามประกาศยืนยันกำหนดการจากโรงเรียน',
    peaceHeading: 'ปลูกป่า = ปลูกสันติภาพ ๖ มิติ',
    peaceIntro: 'การปลูกป่าจะมีคุณค่าเท่ากับการ “ปลูกสันติภาพ” ได้อย่างไร? หากมองอย่างผิวเผินอาจดูเหมือนไม่เกี่ยวข้องกัน แต่เมื่อพิจารณาอย่างลึกซึ้ง ป่าที่อุดมสมบูรณ์สามารถเกื้อกูลต่อการสร้างสันติภาพอย่างยั่งยืน',
    peaceSummary: 'ป่าที่อุดมสมบูรณ์เกื้อหนุนสิ่งแวดล้อม แหล่งอาหารและน้ำ การดำรงชีวิตและการแบ่งปันทรัพยากร เมื่อชุมชนและครอบครัวมีความเป็นอยู่ที่ดี ย่อมมีพื้นฐานในการอยู่ร่วมกันอย่างเกื้อกูล ธรรมชาติยังเป็นพื้นที่ให้เราฝึกสติและบ่มเพาะความสงบในจิตใจ สันติภาพทั้งห้ามิตินี้จึงเชื่อมโยงไปสู่สันติภาพโลกตามปรัชญาของโรงเรียน',
    peaceQuote: ['ชนเหล่าใดปลูกสวนอันน่ารื่นรมย์', 'ปลูกป่า สร้างสะพาน ขุดสระน้ำ บ่อน้ำและให้ที่พักอาศัย', 'บุญย่อมเจริญแก่ชนเหล่านั้น', 'ทั้งกลางวันและกลางคืนตลอดกาลทุกเมื่อ', 'ชนเหล่านั้นดำรงอยู่ในธรรม สมบูรณ์ด้วยศีลแล้ว', 'ย่อมไปสู่สวรรค์อย่างแน่นอน'],
    seedImageAlt: 'ธนาคารเมล็ดพันธุ์และกล้าไม้ป่า: เมล็ดพันธุ์พื้นถิ่น แปลงเพาะกล้า และการส่งมอบกล้าไม้แก่ชุมชน',
    seedCaption: 'แหล่งรวบรวมเมล็ดพันธุ์ไม้ป่าในท้องถิ่น เพาะกล้า และส่งต่อให้ชุมชนนำไปฟื้นฟูป่า',
    onsite: {
      title: 'เรียนรู้ผ่านการลงมือปฏิบัติ',
      description: 'เรียนรู้การออกแบบพื้นที่ คัดเลือกพันธุ์ไม้ เตรียมดิน และลงมือปลูกป่าจริง',
      roles: ['นักปลูกป่าที่สามารถนำความรู้ไปปฏิบัติได้จริง', 'ผู้นำการฟื้นฟูธรรมชาติและสร้างพื้นที่สีเขียวในชุมชน', 'ผู้ขับเคลื่อนโครงการปลูกป่ามิยาวากิเพื่อความยั่งยืน'],
      outcomes: ['ฝึกสำรวจพื้นที่ วิเคราะห์สภาพดิน และวางแผนการปลูกป่า', 'เรียนรู้การคัดเลือกพันธุ์ไม้ท้องถิ่นที่เหมาะสมกับระบบนิเวศ', 'ฝึกเตรียมดิน ออกแบบแปลง และลงมือปลูกป่ามิยาวากิจริง', 'เรียนรู้การดูแล ติดตาม และประเมินผลการเจริญเติบโตของป่า', 'สร้างเครือข่ายความร่วมมือเพื่อขยายผลการปลูกป่าอย่างยั่งยืน'],
    },
    online: {
      title: 'เรียนรู้การปลูกป่าผ่านระบบออนไลน์',
      description: 'เรียนรู้แนวคิดและหลักการปลูกป่ามิยาวากิ แลกเปลี่ยนความรู้และประสบการณ์',
      roles: ['ผู้มีความรู้และความเข้าใจในการฟื้นฟูระบบนิเวศตามแนวทางมิยาวากิ', 'นักสื่อสารและผู้ถ่ายทอดความรู้ด้านการปลูกป่าและสิ่งแวดล้อม', 'ผู้ริเริ่มสร้างการเปลี่ยนแปลงด้านสิ่งแวดล้อมในชุมชนและองค์กร'],
      outcomes: ['เข้าใจแนวคิดและหลักการปลูกป่าตามแนวทางของศาสตราจารย์อากิระ มิยาวากิ', 'เรียนรู้ความหลากหลายทางชีวภาพ พันธุ์ไม้ท้องถิ่น และการฟื้นฟูระบบนิเวศ', 'เรียนรู้กระบวนการวางแผนและการจัดการพื้นที่ปลูกป่า', 'แลกเปลี่ยนความรู้กับผู้เชี่ยวชาญและเครือข่ายนักปลูกป่า', 'สามารถนำองค์ความรู้ไปประยุกต์ใช้ในพื้นที่ของตนเอง'],
    },
  },
  en: {
    coursesHeading: 'Two learning programmes at Miyawaki Forest School', scheduleHeading: '2027 schedule', rolesHeading: 'Roles you will develop', outcomesHeading: 'What you will learn',
    apply: 'Apply to study', registrationNote: 'Contact the school for enrollment information', scheduleNote: 'Follow the school’s announcements for confirmed dates.',
    peaceHeading: 'Planting forests = cultivating peace in six dimensions',
    peaceIntro: 'How can planting forests also mean cultivating peace? Forests and peace may seem unrelated at first, yet thriving forests can help build the conditions for lasting peace.',
    peaceSummary: 'Thriving forests support a healthy environment, food and water, livelihoods, and the sharing of resources. Well-being in communities and families lays the foundation for mutual care. Nature also provides space for mindfulness and inner calm. These five dimensions connect to world peace in the school’s philosophy.',
    peaceQuote: ['Those who plant delightful gardens,', 'plant forests, build bridges, dig ponds and wells, and provide shelter,', 'their merit grows', 'by day and by night, continually.', 'Established in Dhamma and endowed with virtue,', 'they surely go to heaven.'],
    seedImageAlt: 'Seed and Seedling Bank: native seeds, a nursery and seedlings being shared with the local community.',
    seedCaption: 'We collect seeds of native forest trees, grow seedlings, and share them with local communities for forest restoration.',
    onsite: { title: 'Learn through hands-on practice', description: 'Design a site, choose tree species, prepare soil and plant a real forest.', roles: ['A forest planter who can put learning into practice', 'A leader in nature restoration and community green spaces', 'A champion of sustainable Miyawaki forest projects'], outcomes: ['Survey sites, assess soil and plan planting', 'Select native trees suited to the ecosystem', 'Prepare soil, design plots and plant a Miyawaki forest', 'Care for, monitor and evaluate forest growth', 'Build a network for sustainable forest restoration'] },
    online: { title: 'Learn forest planting online', description: 'Explore Miyawaki principles and exchange knowledge and experience.', roles: ['A learner with a sound understanding of Miyawaki ecosystem restoration', 'A communicator of forest and environmental knowledge', 'An initiator of environmental change in communities and organisations'], outcomes: ['Understand Professor Akira Miyawaki’s principles', 'Explore biodiversity, native species and ecosystem restoration', 'Learn site planning and management', 'Exchange knowledge with experts and forest planting networks', 'Apply the knowledge to your own site'] },
  },
  zh: {
    coursesHeading: '宫胁森林学校的两种学习课程', scheduleHeading: '2027年课程安排', rolesHeading: '您将发展的角色', outcomesHeading: '您将学到的内容',
    apply: '报名学习', registrationNote: '请联系学校了解报名详情', scheduleNote: '确切日程请关注学校公告。',
    peaceHeading: '植树造林＝培育六个维度的和平',
    peaceIntro: '植树造林为何也是培育和平？森林与和平乍看似乎无关，但健康繁茂的森林能够为持久和平创造有利条件。',
    peaceSummary: '繁茂的森林支持健康环境、食物、水源、生计与资源共享。社区和家庭的福祉是互助共处的基础。自然也为正念与内心安宁提供空间。学校认为，这五个维度最终通向世界和平。',
    peaceQuote: ['种植悦人的园林与森林，', '建桥、挖池、掘井、提供住处的人，', '其福德日夜不断增长。', '安住正法、具足德行者，', '必将生于善处。'],
    seedImageAlt: '种子与苗木库：本土种子、育苗区与向社区分享苗木。',
    seedCaption: '收集本土森林树种的种子、培育苗木，并与社区分享以恢复森林。',
    onsite: { title: '通过实地实践学习', description: '学习场地设计、树种选择、土壤准备与实际造林。', roles: ['能够实践所学的造林者', '社区自然恢复与绿色空间建设的带头人', '推动可持续宫胁森林项目的人'], outcomes: ['调查场地、分析土壤并制定造林计划', '选择适合生态系统的本土树种', '准备土壤、设计地块并实际种植', '学习养护、监测和评估森林生长', '建立可持续森林恢复合作网络'] },
    online: { title: '通过线上课程学习造林', description: '学习宫胁造林理念与原则，交流知识和经验。', roles: ['了解宫胁生态恢复的人', '传播造林与环境知识的人', '推动社区与组织环境变革的人'], outcomes: ['理解宫胁昭教授的造林原则', '了解生物多样性、本土树种和生态恢复', '学习造林场地规划及管理', '与专家和造林网络交流知识', '将知识应用于自己的场地'] },
  },
  ja: {
    coursesHeading: 'ミヤワキ森林学校の2つの学習コース', scheduleHeading: '2027年の予定', rolesHeading: '育成する役割', outcomesHeading: '学習で得られること',
    apply: '受講申し込み', registrationNote: '申し込みの詳細は学校にお問い合わせください', scheduleNote: '確定日程は学校のお知らせをご確認ください。',
    peaceHeading: '森を育てること＝六つの次元の平和を育てること',
    peaceIntro: '森を育てることは、なぜ平和を育てることなのでしょうか。一見無関係に思える森と平和ですが、豊かな森は持続する平和の条件を支えることができます。',
    peaceSummary: '豊かな森は健全な環境、食料、水、生計、資源の分かち合いを支えます。地域と家庭の幸福は、互いに支え合う社会の基盤となります。自然は心を整え、内なる安らぎを育む場でもあります。学校の理念では、この五つの次元が世界平和へとつながります。',
    peaceQuote: ['心地よい庭園や森を育て、', '橋を架け、池や井戸を掘り、宿を提供する人々の功徳は、', '昼も夜も絶えず増していく。', '法に従い徳を備えた人々は、', '必ず天界へと至る。'],
    seedImageAlt: '種子・苗木バンク：在来種の種子、育苗場、地域への苗木の提供。',
    seedCaption: '在来の森林樹種の種子を集め、苗木を育て、森林再生のため地域の人々と分かち合います。',
    onsite: { title: '実践を通じて学ぶ', description: '敷地設計、樹種選定、土壌準備を学び、実際に植樹します。', roles: ['学びを実践できる造林者', '自然再生と地域の緑地づくりの担い手', '持続可能なミヤワキの森づくりを推進する人'], outcomes: ['現地調査、土壌分析、植栽計画', '生態系に適した在来樹種の選定', '土壌準備、区画設計、ミヤワキの森の植栽', '森の管理、成長の観察と評価', '持続可能な造林の協力ネットワークづくり'] },
    online: { title: 'オンラインで森づくりを学ぶ', description: 'ミヤワキ方式の理念と原則を学び、知識と経験を共有します。', roles: ['ミヤワキ方式の生態系再生を理解する人', '造林と環境の知識を伝える人', '地域や組織の環境変革を始める人'], outcomes: ['宮脇昭教授の造林理念と原則を理解する', '生物多様性、在来樹種、生態系再生を学ぶ', '植栽場所の計画と管理を学ぶ', '専門家や造林ネットワークと交流する', '自分の敷地に知識を応用する'] },
  },
};
