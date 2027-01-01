import type { Locale } from './site';

type RecruitmentCopy = {
  heading: string;
  description: string;
  announcement: string;
  position: string;
  vacancies: string;
  qualificationsTitle: string;
  qualifications: string[];
  salaryTitle: string;
  salary: string;
  applyTitle: string;
  office: string;
  contact: string;
  call: string;
  viewPoster: string;
  posterAlt: string;
};

// The Thai poster is the published source. Other locales are accessible
// translations of its stated recruitment details, not extra requirements.
export const recruitmentCopy: Record<Locale, RecruitmentCopy> = {
  th: {
    heading: 'สมัครเข้าร่วม',
    description: 'ประกาศรับสมัครบุคลากรโรงเรียนสอนปลูกป่ามิยาวากิ',
    announcement: 'รับสมัครบุคลากร',
    position: 'เจ้าหน้าที่นักวิชาการสิ่งแวดล้อมประจำโรงเรียน',
    vacancies: '2 อัตรา',
    qualificationsTitle: 'คุณสมบัติ',
    qualifications: [
      'ปริญญาตรีด้านสิ่งแวดล้อม หรือสาขาที่เกี่ยวข้องกับสิ่งแวดล้อม',
      'รักงานด้านสิ่งแวดล้อมและการพัฒนาอย่างยั่งยืน',
      'มีความสุขที่ได้ทำงานกับชุมชน',
      'มีความรู้ภาษาอังกฤษระดับดี–ดีมาก (จะพิจารณาเป็นพิเศษ)',
      'สามารถเดินทางไปทำงานร่วมกับองค์กรระหว่างประเทศได้',
      'อายุ 24 ปี – ไม่เกิน 35 ปี',
    ],
    salaryTitle: 'เงินเดือน',
    salary: 'ตามมาตรฐานของทางราชการ',
    applyTitle: 'สมัครได้ที่',
    office: 'สำนักพัฒนาทรัพยากรบุคคล',
    contact: 'คุณแอ้ม',
    call: 'โทรติดต่อ',
    viewPoster: 'ดูประกาศฉบับเต็ม',
    posterAlt: 'โปสเตอร์รับสมัครเจ้าหน้าที่นักวิชาการสิ่งแวดล้อมประจำโรงเรียนสอนปลูกป่ามิยาวากิ จำนวน 2 อัตรา',
  },
  en: {
    heading: 'Join Us',
    description: 'Recruitment announcement from Miyawaki Forest School',
    announcement: 'Recruitment',
    position: 'School Environmental Academic Officer',
    vacancies: '2 vacancies',
    qualificationsTitle: 'Qualifications',
    qualifications: [
      'Bachelor’s degree in environmental studies or an environment-related field',
      'Passion for environmental work and sustainable development',
      'Enjoys working with communities',
      'Good to very good English proficiency (given special consideration)',
      'Able to travel to work with international organisations',
      'Age 24–35 years',
    ],
    salaryTitle: 'Salary',
    salary: 'In accordance with government salary standards',
    applyTitle: 'How to apply',
    office: 'Human Resources Development Office',
    contact: 'Khun Aem',
    call: 'Call',
    viewPoster: 'View the full announcement',
    posterAlt: 'Miyawaki Forest School recruitment poster for two environmental academic officers',
  },
  zh: {
    heading: '加入我们',
    description: '宫胁森林学校招聘公告',
    announcement: '人员招聘',
    position: '学校环境专业工作人员',
    vacancies: '2个岗位',
    qualificationsTitle: '任职资格',
    qualifications: [
      '环境学或相关专业本科学历',
      '热爱环境工作与可持续发展',
      '乐于与社区合作',
      '英语水平良好至优秀者优先考虑',
      '能够出差并与国际组织合作',
      '年龄24至35岁',
    ],
    salaryTitle: '薪资',
    salary: '按照政府薪资标准',
    applyTitle: '申请方式',
    office: '人力资源发展办公室',
    contact: 'Aem',
    call: '电话联系',
    viewPoster: '查看完整招聘公告',
    posterAlt: '宫胁森林学校招聘海报：招募两名环境专业工作人员',
  },
  ja: {
    heading: '参加・募集',
    description: 'ミヤワキ森林学校の職員募集のお知らせ',
    announcement: '職員募集',
    position: '学校の環境専門職員',
    vacancies: '募集人数：2名',
    qualificationsTitle: '応募資格',
    qualifications: [
      '環境分野または関連分野の学士号',
      '環境活動と持続可能な開発に熱意があること',
      '地域社会との協働を楽しめること',
      '良好から非常に良好な英語力（優遇）',
      '国際機関との協働のために出張できること',
      '24歳以上35歳以下',
    ],
    salaryTitle: '給与',
    salary: '政府の給与基準に準ずる',
    applyTitle: '応募方法',
    office: '人材開発事務局',
    contact: 'Aemさん',
    call: '電話する',
    viewPoster: '募集ポスターを全体表示',
    posterAlt: 'ミヤワキ森林学校の環境専門職員2名の募集ポスター',
  },
};
