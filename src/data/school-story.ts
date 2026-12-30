import type { Locale } from './site';

type Section = { title: string; paragraphs: string[] };
type SchoolStory = { heading: string; founded: string; intro: string[]; objectives: string[]; mottoHeading: string; motto: string[]; peaceHeading: string; peace: string[]; dimensions: Section[]; closing: string[] };

export const schoolStory: Record<Locale, SchoolStory> = {
  th: {
    heading: 'โรงเรียนสอนปลูกป่ามิยาวากิ',
    founded: 'ก่อตั้งเมื่อ 29 กรกฎาคม 2569 วันอาสาฬหบูชา',
    intro: [
      'โรงเรียนสอนปลูกป่ามิยาวากิ หรือ Miyawaki Forest School ก่อตั้งโดยพระเมธีวชิโรดม (ว.วชิรเมธี) พระนักคิด นักเขียน นักพัฒนาสังคม ที่มีชื่อเสียงรูปหนึ่งของประเทศไทยในยุคปัจจุบัน เมื่อวันที่ 29 กรกฎาคม 2569 ณ สวนป่ามิยาวากิ วัดไร่เชิญตะวัน ต.ห้วยสัก อ.เมือง จ.เชียงราย ประเทศไทย',
      'วันก่อตั้งโรงเรียนตรงกับวันอาสาฬหบูชา อันเป็นวันที่พระพุทธองค์ทรงแสดงปฐมเทศนาหลังจากตรัสรู้ ณ ป่าอิสิปตนมฤคทายวัน หรือสวนกวาง เมืองพาราณสี แคว้นกาสี ประเทศอินเดีย โดยมีวัตถุประสงค์ คือ',
    ],
    objectives: [
      'เพื่อเป็นอนุสรณ์ถึงการแสดงธรรมครั้งแรกของพระบรมศาสดาสัมมาสัมพุทธเจ้า ซึ่งเกิดขึ้นท่ามกลางอุทยานแห่งชาติป่าอิสิปตนมฤคทายวันที่สดชื่นรื่นรมย์และอุดมสมบูรณ์',
      'เพื่อเป็นแปลงสาธิตในการสอนการปลูกป่าแบบมิยาวากิแก่ผู้สนใจในเมืองไทยและในประชาคมโลก',
      'เพื่อสร้างสภาพแวดล้อมที่เป็นรมณียสถานอันเกื้อกูลต่อการสร้างสันติภาพในใจคนที่จะส่งผลต่อสันติภาพโลกอย่างยั่งยืน เหมือนคำกล่าวที่ว่า “สันติในเรือนใจ แผ่ออกไปเป็นสันติภาพโลก”',
    ],
    mottoHeading: 'คำขวัญของโรงเรียน',
    motto: [
      'โรงเรียนสอนปลูกป่ามิยาวากิ ซึ่งได้รับแรงบันดาลใจในการปลูกป่ามาจาก “ศาสตราจารย์อากิระ มิยาวากิ” นักพฤกษศาสตร์และนักนิเวศวิทยาพืชชาวญี่ปุ่น ผู้เป็นต้นกำเนิดการปลูกป่าแบบมิยาวากิ (Miyawaki Method) อันเป็นการปลูกป่าเลียนแบบธรรมชาติ ทำให้เกิดป่าที่มีความหนาแน่น อุดมสมบูรณ์ มีความหลากหลายทางระบบนิเวศ มีคำขวัญว่า “ปลูกป่า = ปลูกสันติภาพ” เพราะเรามีความเชื่อมั่นว่า เมื่อโลกมีป่าที่อุดมสมบูรณ์ ก็จะก่อให้เกิดสันติภาพใน ๕ มิติ เป็นอย่างน้อย',
    ],
    peaceHeading: 'ปลูกป่า = ปลูกสันติภาพ',
    peace: [
      'อนึ่ง เมื่อกล่าวถึงคำว่า “สันติภาพ” คนทั่วไปมักจะนึกถึงแต่สันติภาพในเชิงลบ คือหมายถึงภาวะสงบสุขที่เกิดขึ้นหลังจากสิ้นสุดสงครามใดสงครามหนึ่ง หรือภาวะปลอดสงครามปราศจากความขัดแย้งที่เกิดจากการเซ็นสนธิสัญญาสันติภาพระหว่างคู่ขัดแย้งทั้งระดับบุคคล หน่วยงาน เผ่าพันธุ์ หรือประเทศ แต่เรามักจะหลงลืมสันติภาพในเชิงบวก คือหมายถึงความเป็นปกติสุข ความสนิทสนมกลมเกลียวของคนในชุมชน สังคม ประเทศ และโลก รวมถึงความอุดมสมบูรณ์ของธรรมชาติ สิ่งแวดล้อม ดิน น้ำ ฟ้า ป่า เขา อากาศ ซึ่งเป็นสภาพเอื้อให้มนุษยชาติมีชีวิตที่ร่มเย็นและเป็นสุข หรือมีทั้งสันติภาพและสันติสุข',
      'คือในความสงบนั้นมีความสุขเป็นแก่นสารอยู่ข้างใน เป็นความสงบที่ไม่มีภัยเคลือบแฝง ซึ่งต่างจากความสงบของโลกในบางภูมิภาคที่แต่ละประเทศดูเหมือนจะสงบ แต่อาจจะไม่สุขเสมอไป เพราะต่างก็คุกคามกันด้วยสงครามเศรษฐกิจ หรือจำต้องอยู่ร่วมกันอย่างสงบ เพราะกลัวเสียผลประโยชน์ หรือแย่ยิ่งไปกว่านั้นก็คืออยู่กันอย่างสงบเพราะกลัวภัยคุกคามจากอาวุธนิวเคลียร์ หรือพูดอีกอย่างหนึ่งว่า ข้างนอกสงบ แต่ข้างในคุกรุ่น ภาวะอย่างนี้คือสันติภาพเชิงลบ ซึ่งไม่ยั่งยืน และไม่ใช่สันติภาพแท้',
      'สันติภาพเชิงบวก หรือสันติภาพที่ยั่งยืนเช่นนี้ เป็นสิ่งที่จำเป็นมากต่อชีวิต ต่อสังคม ต่อสิ่งแวดล้อม และต่อโลก ทว่ากลับถูกมองข้ามหรือถูกละเลยเสียเป็นส่วนมาก จนแทบจะไม่มีใครนึกถึงสันติภาพในแง่นี้เลย',
      'การปลูกป่า = การปลูกสันติภาพ จึงหมายถึงสันติภาพที่ยั่งยืนในแบบที่สองนี่เอง',
      'การปลูกป่าจะเท่ากับเป็นการปลูกสันติภาพได้อย่างไร? ก็ตอบได้ว่า การปลูกป่าจนเกิดป่าที่อุดมสมบูรณ์ในพื้นที่ใดแห่งหนึ่งก็ตาม จะก่อให้เกิดภาวะอุดมสมบูรณ์ ประโยชน์โสตถิผล หรือก่อให้เกิดสันติภาพใน ๕ มิติ ดังต่อไปนี้',
    ],
    dimensions: [
      { title: '๑. สันติภาพทางสิ่งแวดล้อม', paragraphs: ['การปลูกป่าจะช่วยแก้ปัญหาโลกร้อน โลกรวน เพราะป่าที่อุดมสมบูรณ์ก็คือแหล่งผลิตออกซิเจนชั้นดีเข้าสู่ชั้นบรรยากาศของโลก ทำให้โลกมีอากาศที่บริสุทธิ์ เย็นลง คน สัตว์ สิ่งมีชีวิตทุกชนิด ได้มีอากาศบริสุทธิ์หายใจ ได้อยู่ในระบบนิเวศที่ปลอดภัย ไร้มลพิษ ช่วยในการดำรงชีวิตอย่างปกติสุข'] },
      { title: '๒. สันติภาพทางเศรษฐกิจ', paragraphs: ['การปลูกป่าจะทำให้มีทรัพยากรป่าไม้ สายฝน แม่น้ำลำธาร อากาศบริสุทธิ์ แหล่งอาหาร แหล่งน้ำ อุดมสมบูรณ์สำหรับคน สัตว์ สิ่งมีชีวิต เมื่อโลกมีแหล่งทรัพยากรอุดมสมบูรณ์ ข้าวปลาอาหารหาง่าย การทำมาหากินไม่ฝืดเคือง ทรัพยากรมีมากพอที่จะแบ่งปันแก่ประชาชนทั้งโลก สงครามแย่งชิงทรัพยากรก็จะผ่อนเพลาเบาบางหรือหมดไป ปัญหาพื้นฐานทางเศรษฐกิจ คือการแย่งอาหารกันกิน แย่งถิ่นกันอยู่ ก็จะลดน้อยถอยลง โลกก็จะมีแต่ความร่มเย็นเป็นสุข'] },
      { title: '๓. สันติภาพทางสังคม', paragraphs: ['การปลูกป่า คือการสร้างพื้นที่สีเขียวที่มีประโยชน์มหาศาล เพราะมีป่าที่ไหน ก็มีชีวิตอยู่ที่นั่น คนในสังคมที่ได้ใช้ชีวิตอยู่ท่ามกลางแมกไม้ไพรพงที่สดชื่นรื่นรมย์ มีแม่น้ำที่สะอาดปราศจากสารพิษปล่อยไอเย็นสดชื่น อากาศสะอาดบริสุทธิ์ ท้องฟ้าแจ่มใส มองไปทางไหนก็เห็นแต่ความเขียวขจีของพฤกษาลดาชาติ ชวนผ่อนคลายหายเครียด หายใจได้เต็มปอด ก็จะทำให้เกิดภาวะอารมณ์ดี มีสุขภาพจิตสมบูรณ์ สุขภาพจิตของคนที่อยู่ร่วมกันในสังคมนี่แหละ คือรากฐานของสันติภาพโลกที่สำคัญที่สุด'] },
      { title: '๔. สันติภาพทางครอบครัว', paragraphs: ['การปลูกป่าก็เหมือนกับการสร้างแหล่งอาหารการกินที่อุดมสมบูรณ์ให้แก่คน สัตว์ สิ่งมีชีวิตทุกชนิดที่อยู่ในระบบนิเวศเดียวกัน เมื่ออาหารการกินเป็นสิ่งหาง่าย ข้าวปลาอาหาร น้ำดื่ม ผลไม้ พืชพันธุ์ธัญญาหารอุดมสมบูรณ์ ความยากลำบากในการหาเลี้ยงชีวิตก็ลดน้อยถอยลง เมื่อท้องอิ่ม ความสุข ความสำราญบานใจ ก็เป็นเรื่องง่าย ความสุขพื้นฐานในครอบครัวก็เกิดขึ้นโดยไม่ยากลำบาก',
        'ครอบครัวใดมีอาหารการกินสมบูรณ์ ยังชีพยืนชนม์อยู่ท่ามกลางธรรมชาติที่สดชื่นรื่นรมย์ ครอบครัวนั้นก็มีสุขภาพกายสุขภาพจิตดี มีความสุขง่ายและทุกข์ยาก สมาชิกของครอบครัวที่อยู่กันด้วยความรัก ความอบอุ่น เพราะมีปัจจัยพื้นฐานคือข้าวปลาอาหารอุดมสมบูรณ์ เศรษฐกิจมั่นคง ก็จะไม่ออกไปสร้างความเดือดร้อนแก่ใคร ๆ ในสังคมหรือในโลก กล่าวอีกนัยหนึ่งว่า “สันติภาพของสังคม เริ่มต้นจากสันติสุขในครอบครัว”'] },
      { title: '๕. สันติภาพทางจิตใจ', paragraphs: ['ที่ใดมีป่า ที่นั่นย่อมมีความสดชื่นรื่นรมย์ เมื่อเราเดินเข้าไปอยู่ท่ามกลางความสดชื่นรื่นรมย์ของผืนป่า ก็จะรู้สึกผ่อนคลาย มีความสดชื่นรื่นเย็นในหัวใจ ร่างกาย จิตใจได้รับการเยียวยาให้ผ่อนคลายหายเครียด นี่แหละคือสภาวะพื้นฐานของสันติภาพในใจคน ซึ่งเป็นสิ่งจำเป็นที่สุดต่อการใช้ชีวิตอย่างมีความสุข',
        'เพราะป่ามีคุณค่าต่อการฟื้นฟูดูแลสุขภาพจิตเช่นนี้เอง ในประเทศญี่ปุ่น แพทย์บางคนจึงแนะนำให้คนป่วยทางจิตใจบางคน ให้หมั่นไปเดินป่า หมั่นนำพาตัวเองไปอยู่ท่ามกลางสิ่งแวดล้อมที่สดชื่นรื่นรมย์ เพื่อสร้างภาวะปลอดโปร่งโล่งเบาในจิตใจ ทำให้เกิดความผ่อนคลาย หายเครียด จิตใจจะได้รับการชุบชูโดยอากาศที่บริสุทธิ์ สายลมเย็น เสียงนกขับขาน ทำให้สารเอ็นโดรฟินหลั่ง ก่อให้เกิดความสุข ความทุกข์ทางจิตทางกายผ่อนเพลาเบาบางลงไป',
        'ในความหมายที่ลึกซึ้งกว่านั้น ป่าคือระบบนิเวศที่ก่อให้เกิดความสงบของจิตใจได้อย่างยอดเยี่ยม การฝึกจิตภาวนาในป่า ได้ประโยชน์ดีกว่าการฝึกจิตอยู่ท่ามกลางสังคมที่มีแต่ความวุ่นวายและมากมายด้วยภาระให้แบกหาม ในพระไตรปิฎก พระพุทธองค์จะทรงแนะนำให้พระสงฆ์สาวกหมั่นฝึกจิตภาวนาอยู่เสมอ โดยทรงชี้ว่าป่าคือสภาพแวดล้อมที่เกื้อกูลต่อการฝึกจิตได้อย่างมีประสิทธิภาพ ดังเราจะพบข้อความที่ทรงชี้ชวนให้ฝึกสมาธิภาวนาในป่าเช่นที่ปรากฏอยู่ในมหาสติปัฏฐานสูตรว่า',
        '“ภิกษุในธรรมวินัยนี้ ไปสู่ป่าก็ดี ไปสู่โคนไม้ก็ดี ไปสู่เรือนว่างก็ดี นั่งคู้บัลลังก์ ตั้งกายตรง ดำรงสติไว้เฉพาะหน้า...”'] },
    ],
    closing: [
      'การฝึกจิต หรือการฝึกวิปัสสนากรรมฐาน คือรากฐานของสันติภาพในใจคน และเมื่อคนมีสันติภาพประจำอยู่ในเรือนใจ เมื่อถึงคราวคิดก็จะคิดเพื่อสันติภาพ เมื่อถึงคราวพูดก็จะพูดเพื่อสันติภาพ เมื่อถึงคราวทำก็จะทำเพื่อสันติภาพ การฝึกวิปัสสนากรรมฐานจึงเป็นการสร้างรากฐานแห่งสันติภาพในใจคนที่จะส่งผลไปถึงสันติภาพที่ยั่งยืนทั่วสากลโลก เนื่องเพราะสงคราม เมื่อจะเกิดก็เกิดในใจคนก่อน เมื่อจะยุติก็ยุติที่ในใจคนก่อนเสมอ',
      'สันติภาพในใจคนจึงเป็นหลักประกันของการสร้างสันติภาพอย่างยั่งยืนที่เป็นสากลในวงกว้างระดับโลก กล่าวอีกนัยหนึ่งว่า “สันติในเรือนใจ แผ่ออกไปเป็นสันติภาพโลก” หรือ “สันติภาพในใจคน คือ หลักประกันสันติภาพสากลของคนทั้งโลก”',
      'ในมุมมองของพระพุทธศาสนา ป่าจึงเป็นมากกว่าบริเวณที่มีต้นไม้ไพรพงจำนวนมาก หากแต่ป่าคือระบบนิเวศที่เป็นผลดีต่อการฝึกจิตให้สะอาด สว่าง สงบ สดใส บริสุทธิ์ และตื่นรู้ เป็นสภาพแวดล้อมในการฝึกคนธรรมดาสามัญให้เป็นปัญญาชนคนที่มีจิตใจเป็นอิสระจากการครอบงำของกิเลส คือความโลภ ความโกรธ ความหลง กล่าวให้ไพเราะในเชิงกวีว่า “ในมุมมองของพระพุทธศาสนา ป่าคือมหาวิทยาลัยแห่งอารยชนคนตื่นรู้” หรือจะกล่าวอีกนัยหนึ่งว่า “ป่าคือมหาวิทยาลัยผลิตพระอรหันต์” ก็คงไม่ผิด',
    ],
  },
  en: {
    heading: 'Miyawaki Forest School', founded: 'Founded on 29 July 2026, Asalha Puja Day',
    intro: ['Miyawaki Forest School was founded by Venerable Phra Medhivajirodom (V. Vajiramedhi), a prominent contemporary Thai monk, thinker, writer and social developer, on 29 July 2026 at the Miyawaki forest of Wat Rai Cherntawan, Huai Sak, Mueang Chiang Rai District, Chiang Rai, Thailand.', 'The founding coincided with Asalha Puja, which commemorates the Buddha’s first sermon after enlightenment in the Deer Park at Isipatana, Varanasi, in the ancient kingdom of Kasi, India. The school has three objectives:'],
    objectives: ['Commemorate the Buddha’s first teaching in the flourishing natural setting of Isipatana Deer Park.', 'Provide a demonstration site for teaching Miyawaki forest planting to people in Thailand and the international community.', 'Create a delightful natural setting that nurtures inner peace and contributes to lasting world peace: “Peace within the heart radiates outward as world peace.”'],
    mottoHeading: 'The school’s motto',
    motto: ['Inspired by Professor Akira Miyawaki, the Japanese botanist and plant ecologist who pioneered the Miyawaki Method, the school follows a way of planting forests that emulates nature to develop dense, abundant and ecologically diverse forests. Its motto is “Planting forests = cultivating peace.” We believe that flourishing forests can foster peace in at least five dimensions.'],
    peaceHeading: 'Planting forests = cultivating peace',
    peace: ['People often think of negative peace: the absence of conflict following a war or a peace agreement between people, organisations, groups or countries. Yet positive peace encompasses everyday well-being, harmony among communities, societies and nations, and abundant natural surroundings—soil, water, forests, mountains and air.', 'Positive peace is calm with genuine happiness at its core, free from hidden threats. It differs from apparent peace maintained through fear of economic conflict, loss of interests or nuclear threats. Outward calm with continuing tension is neither lasting nor genuine peace.', 'Positive, sustainable peace is vital to life, society, the environment and the world, but is often overlooked. The school’s motto refers to this second kind of peace. In its philosophy, growing flourishing forests supports the following five dimensions:'],
    dimensions: [
      { title: '1. Environmental peace', paragraphs: ['Forests support climate regulation, healthier air and habitats. Restoring abundant forests can help humans, animals and other living things thrive in a healthier environment.'] },
      { title: '2. Economic peace', paragraphs: ['Forests sustain resources, water, food and livelihoods. When resources are available and shared fairly, competition for necessities can diminish, supporting economic security and peaceful coexistence.'] },
      { title: '3. Social peace', paragraphs: ['Green spaces, clean water, fresh air and thriving trees offer environments in which people can relax and flourish. The well-being of people living together is an important foundation of world peace.'] },
      { title: '4. Family peace', paragraphs: ['Abundant food and water can ease the burden of meeting basic needs. Families living in nurturing natural surroundings with secure livelihoods have a foundation for love, warmth, physical and mental well-being. Peace in society begins with peace and happiness in the family.'] },
      { title: '5. Inner peace', paragraphs: ['Time in a flourishing forest can be refreshing and calming. The school’s philosophy recognises the restorative value of nature and the Japanese practice of spending time among trees to relax and ease stress.', 'In Buddhism, the forest is also an especially supportive place for meditation, away from the bustle and burdens of everyday life. The Mahāsatipaṭṭhāna Sutta invites a practitioner to go to a forest, the foot of a tree or an empty dwelling, sit upright and establish mindfulness.'] },
    ],
    closing: ['Meditation and insight practice cultivate inner peace. When peace dwells in the heart, our thoughts, words and actions can support peace. Conflict begins in the human mind, and the work of ending it begins there too. “Peace within the heart radiates outward as world peace.”', 'In the Buddhist view, a forest is more than a collection of trees: it is an environment for cultivating clarity, calm, purity and awakening, freeing the mind from greed, hatred and delusion. Poetically, the forest is a university for awakened people, a place to cultivate the path of liberation.'],
  },
  zh: {
    heading: '宫胁森林学校', founded: '成立于2026年7月29日，三宝佛节（阿萨拉布查日）',
    intro: ['宫胁森林学校由泰国当代著名僧侣、思想家、作家和社会发展实践者พระเมธีวชิโรดม（V. Vajiramedhi）于2026年7月29日在泰国清莱府孟清莱县怀萨克镇 Rai Cherntawan 寺的宫胁森林创立。', '创校日恰逢阿萨拉布查日，纪念佛陀觉悟后在古印度迦尸国波罗奈城鹿野苑首次说法。学校有三个宗旨：'],
    objectives: ['纪念佛陀在生机盎然的鹿野苑首次说法。', '为泰国及国际社会有志于宫胁造林的人提供示范与学习场所。', '营造有助于内心和平的宜人自然环境，并推动持久的世界和平：“内心的和平，扩展为世界的和平。”'],
    mottoHeading: '学校的格言', motto: ['学校受到日本植物学家、植物生态学家宫胁昭教授的启发。他创立的宫胁造林法模仿自然，培育茂密、丰富且具有生态多样性的森林。学校的格言是“植树造林＝培育和平”。我们相信，繁茂的森林可以促进至少五个维度的和平。'],
    peaceHeading: '植树造林＝培育和平', peace: ['人们提到和平时，往往想到消极和平，即战争结束或各方签订和平协议后的无冲突状态。而积极和平还包括日常生活的安宁、社区、社会、国家与世界的和谐，以及土地、水、森林、山川与空气等自然环境的丰饶。', '积极和平是在安宁中包含真实幸福、不隐藏威胁的状态。因害怕经济冲突、利益损失或核威胁而维持的表面平静，并非持久的真正和平。', '积极、持久的和平对生命、社会、环境和世界至关重要，却常被忽视。学校的格言指的正是这种和平。'],
    dimensions: [
      { title: '一、环境和平', paragraphs: ['丰茂森林有助于调节气候、改善空气和保护生境，为人类、动物与其他生物提供更健康的生存环境。'] },
      { title: '二、经济和平', paragraphs: ['森林支持水源、食物、自然资源及生计。充足且公平共享的资源有助于缓解对基本生活资料的竞争，促进经济安全与和平共处。'] },
      { title: '三、社会和平', paragraphs: ['绿地、清洁水源、清新空气和茂盛树木令人放松，滋养身心。共同生活的人们的福祉是世界和平的重要基础。'] },
      { title: '四、家庭和平', paragraphs: ['充足的食物与水可以减轻家庭谋生的负担，稳定的生活与宜人的自然环境为健康、爱与温暖奠定基础。社会和平始于家庭的安宁与幸福。'] },
      { title: '五、内心和平', paragraphs: ['置身森林可令人清新、放松。学校重视自然对身心安宁的意义，也提到日本通过亲近森林舒缓压力的实践。', '佛教视森林为远离纷扰、修习禅定的有利环境。《大念处经》引导修行者前往森林、树下或空屋，端身正坐，安住正念。'] },
    ],
    closing: ['禅修和内观培育内心和平。心中有和平，思想、言语和行动才能促进和平。冲突始于人的内心，终止冲突的努力也从内心开始。', '在佛教看来，森林不仅是树木聚集的地方，也是培养清净、光明、安宁和觉醒的环境，使心摆脱贪、嗔、痴。用诗意的语言说，森林是觉醒者的大学，是走向解脱的修行之地。'],
  },
  ja: {
    heading: 'ミヤワキ森林学校', founded: '2026年7月29日、アーサーラハ・プーチャー（三宝節）に創立',
    intro: ['ミヤワキ森林学校は、タイの著名な僧侶で思想家、作家、社会開発の実践者であるプラ・メーティワチロードム（V. Vajiramedhi）師によって、2026年7月29日、タイ王国チェンライ県ムアンチェンライ郡フアイサックのワット・ライ・チャーンタワンのミヤワキの森に創立されました。', '創立日は、釈迦が悟りを開いた後、古代インドのカーシー国ヴァーラーナシーの鹿野苑で初めて説法したことを記念する三宝節に当たります。学校には三つの目的があります。'],
    objectives: ['豊かな自然に囲まれた鹿野苑で行われた釈迦の初転法輪を記念すること。', 'タイ国内外の人々にミヤワキ方式の造林を教える実践・実証の場所を提供すること。', '心の平和を育む心地よい自然環境をつくり、持続可能な世界平和につなげること。「心の内なる平和は、世界平和へと広がる。」'],
    mottoHeading: '学校の標語', motto: ['日本の植物学者・植物生態学者、宮脇昭教授の提唱したミヤワキ方式は、自然に倣い、密度が高く豊かで生物多様性のある森を育てる方法です。学校の標語は「森を育てること＝平和を育てること」です。豊かな森は少なくとも五つの次元の平和を支えると考えています。'],
    peaceHeading: '森を育てること＝平和を育てること', peace: ['平和という言葉から、人々はしばしば戦争の終結や和平協定による紛争のない状態、すなわち消極的平和を思い浮かべます。積極的平和は、日常の幸福、地域・社会・国家・世界の調和、そして土、水、森、山、空気など豊かな自然環境をも含みます。', '積極的平和は、真の幸福を伴い、隠れた脅威のない安らぎです。経済的対立、利益の喪失、核の脅威への恐れによって保たれる表面的な静けさは、持続する真の平和ではありません。', '積極的で持続可能な平和は生命、社会、環境、世界に不可欠ですが、しばしば見過ごされます。学校の標語はこの平和を意味します。'],
    dimensions: [
      { title: '1. 環境の平和', paragraphs: ['豊かな森林は気候の調整、健全な空気、生息地の保全を支え、人間や動物などの生き物がより健康な環境で暮らすことに役立ちます。'] },
      { title: '2. 経済の平和', paragraphs: ['森林は水、食料、自然資源、生計を支えます。必要な資源が豊かで公平に分かち合われれば、争いを和らげ、安定した暮らしと共生を支えることができます。'] },
      { title: '3. 社会の平和', paragraphs: ['緑地、清らかな水、新鮮な空気、茂る樹木は人々に憩いをもたらします。共に暮らす人々の心身の幸福は、世界平和の重要な基盤です。'] },
      { title: '4. 家庭の平和', paragraphs: ['十分な食料と水は生計を立てる負担を軽減します。安定した暮らしと心地よい自然は、健康、愛情、温かさの基盤となります。社会の平和は家庭の安らぎと幸福から始まります。'] },
      { title: '5. 心の平和', paragraphs: ['森の中で時を過ごすことは、心を爽やかにし、落ち着きをもたらします。学校は自然が心身の安らぎを支える価値を重視し、日本で森に親しみストレスを和らげる実践にも言及しています。', '仏教では、森は日常の喧騒や重荷を離れて瞑想するのに適した場所です。大念処経は修行者に、森や木の根元、空いた住まいに赴き、姿勢を正して座り、念を確立するよう促します。'] },
    ],
    closing: ['瞑想とヴィパッサナーの実践は心の平和を育てます。心に平和があれば、考え、言葉、行動も平和を支えるものになります。争いは人の心に始まり、それを終わらせる努力も心から始まります。', '仏教の見方では、森は単なる木々の集まりではなく、清らかさ、明るさ、安らぎ、目覚めを育み、貪り、怒り、迷いから心を解放する環境です。詩的にいえば、森は目覚めた人の大学であり、解脱への道を育む場所です。'],
  },
};
