import { StationData } from '../../types/dateGuide';

export const BL26_SILOM_DATA: StationData = {
  code: 'BL26',
  nameTh: 'สีลม',
  shortTitle: 'MRT สีลม',
  headerSubtitle: 'เริ่มเดินจาก MRT สีลม (BL26)',
  heroDescription:
    'รวม 14 คาเฟ่น่านั่ง และ 9 พิกัดเดินเล่นรับบรรยากาศส่งท้ายปีเก่าต้อนรับปีใหม่ 2027 (รวมพาร์ค สีลม สวนลอยฟ้าดุสิตอรุณ สะพานเขียว และอีกเพียบ) กดสลับโหมด ปักหมุดแผนที่ และกดหัวใจจัดแพลนเดทส่งให้แฟนได้เลย',
  origin: {
    name: 'MRT สีลม (BL26)',
    shortName: 'MRT สีลม',
    subtitle: 'จุดเริ่มต้น · ทางออก 2 เชื่อมสกายวอล์กศาลาแดง',
    lat: 13.7292,
    lng: 100.5375,
    mapUrl:
      'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f2940cb3013:0x8b66d8fea0193de6?entry=gemini&utm_source=gemini&utm_campaign=gem-default'
  },
  cafes: [
    {
      id: 'sol-coffee',
      kind: 'cafe',
      pinNumber: 1,
      name: 'SOL Coffee - Silom Edge',
      thaiSubtitle: 'ชั้น 2 Silom Edge · ติดทางเชื่อม MRT/BTS',
      badge: 'ในห้าง · ใกล้สุด',
      badgeType: 'mall',
      tags: ['mall', 'budget', 'weekend'],
      lat: 13.72946,
      lng: 100.53584,
      walkMins: 2,
      walkMeters: 140,
      walkNote: 'เดินออก MRT สีลม ทางออก 2 ขึ้นสกายวอล์กเข้าชั้น 2 สีลมเอจเจอเลย',
      rating: 4.1,
      reviewCount: '134',
      hours: 'เปิดทุกวัน 07:30 - 22:00 น.',
      priceRange: '60 - 100 บาท',
      minPrice: 60,
      address: 'ชั้น 2 อาคารสีลมเอจ (Silom Edge), 2 ถ.สีลม แขวงสุริยวงศ์ เขตบางรัก',
      phone: '083-174-2982',
      photo: 'https://ak-d.tripcdn.com/images/1mi2j224x94rh09xv6024.jpg?proc=source/trip',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f72aa7c1ed7:0x3f690e48de47857b?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'แวะง่ายที่สุดในลิสต์ กาแฟและมัทฉะแยกชั้นสวย นมนัวคุ้มราคา เหมาะเริ่มต้นทริปเดินเล่นสีลม',
      fullReview:
        'ทำเลดีมากเพราะเดินเชื่อมจากรถไฟฟ้าเข้าตึก Silom Edge ชั้น 2 ก็เจอร้านทันที รีวิวชื่นชมว่ารสชาตินัวคุ้มราคาทั้งเมนูกาแฟและมัทฉะ ตัว Dalgona Latte ใช้เมล็ดบราซิลเข้ากับรังผึ้งหอมหวาน แอร์เย็นและพนักงานเป็นกันเอง',
      cozyTip:
        'เหมาะแวะเติมพลังก่อนเดินเที่ยวต่อ หรือมานั่งพักแอร์เย็นๆ ช่วงบ่าย (ที่นั่งเป็นแบบกะทัดรัด เหมาะแวะพักสั้นๆ)',
      signatureMenus: [
        { name: 'Dalgona Latte (เมล็ดบราซิล)', price: '85฿' },
        { name: 'Matcha Latte แยกชั้น', price: '85฿' },
        { name: 'Premium Cocoa / Thai Tea', price: '65฿' },
        { name: 'Red Velvet Soft Cookie', price: '60฿' }
      ],
      amenities: ['แอร์เย็น', 'ติดทางเชื่อมรถไฟฟ้า', 'รับบัตร/สแกนจ่าย', 'เปิดถึง 4 ทุ่ม']
    },
    {
      id: 'dusit-gourmet',
      kind: 'cafe',
      pinNumber: 2,
      name: 'Dusit Gourmet - Baan Dusit Thani',
      thaiSubtitle: 'บ้านดุสิตธานี · ถ.ศาลาแดง',
      badge: 'บ้านสีขาวกลางสวน · เดทสุดโรแมนติก',
      badgeType: 'date',
      tags: ['cozy-date', 'weekend'],
      lat: 13.727,
      lng: 100.5378,
      walkMins: 4,
      walkMeters: 300,
      walkNote: 'เดินจาก MRT สีลม เลี้ยวเข้าถนนศาลาแดงตรงมาประมาณ 300 เมตร',
      rating: 4.4,
      reviewCount: '547',
      hours: 'เปิดทุกวัน 07:00 - 22:00 น.',
      priceRange: '100 - 300 บาท',
      minPrice: 100,
      address: 'บ้านดุสิตธานี, 116-1 ถ.ศาลาแดง แขวงสีลม เขตบางรัก',
      phone: '02-200-9009',
      photo:
        'https://www.dusit.com/dusitthani-bangkok/wp-content/uploads/sites/26/2024/06/DTBK-Website-Featured-800x600px-31.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f0d36fb87c1:0xf4b1511ca19036d0?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'บ้านสีขาวสไตล์โคโลเนียลกลางสวนร่มรื่น โคซี่และโรแมนติกมาก เหมาะพามานั่งจิบชาบ่ายและกินครัวซองต์',
      fullReview:
        'บรรยากาศอบอุ่นเหมือนหลุดมาอยู่บ้านสวนสไตล์อังกฤษใจกลางสีลม โซฟานุ่มนั่งสบาย แสงธรรมชาติสวยมาก รีวิวชมเรื่องครัวซองต์กรอบหอมเนย มัทฉะคาปูชิโน่ และเซต Afternoon Tea ที่จัดเสิร์ฟสวย พนักงานบริการน่ารักมาก',
      cozyTip:
        'แนะนำสั่งเซต Afternoon Tea แชร์กันสองคน นั่งมุมริมกระจกมองเห็นสวน หรือจะพาสัตว์เลี้ยงมาก็ได้เพราะร้าน Pet-friendly',
      signatureMenus: [
        { name: 'Afternoon Tea Set (แชร์ 2 คน)', price: 'ตามเซต' },
        { name: 'Butter Croissant กรอบหอม', price: '100฿+' },
        { name: 'Matcha Cappuccino', price: '140฿+' },
        { name: 'เบเกอรี่โฮมเมด & เมนู Brunch', price: '120 - 300฿' }
      ],
      amenities: ['วิวสวนร่มรื่น', 'Free Wi-Fi', 'Pet-Friendly', 'มีเมนูวีแกน/มังสวิรัติ']
    },
    {
      id: 'wide-awake',
      kind: 'cafe',
      pinNumber: 3,
      name: 'WIDE AWAKE COFFEE',
      thaiSubtitle: 'ซ.ยมราช ถ.ศาลาแดง · คาเฟ่ Local ลับๆ',
      badge: 'Local 5.0★ · ราคาน่ารักมาก',
      badgeType: 'local',
      tags: ['local', 'budget'],
      lat: 13.7272,
      lng: 100.5384,
      walkMins: 4,
      walkMeters: 320,
      walkNote: 'เดินเข้าถนนศาลาแดง เลี้ยวเข้าซอยยมราช (ใกล้บ้านดุสิตธานี)',
      rating: 5.0,
      reviewCount: '163',
      hours: 'จันทร์ - ศุกร์ 07:00 - 16:00 น. (ปิดเสาร์-อาทิตย์)',
      priceRange: '45 - 90 บาท',
      minPrice: 45,
      address: '23 ซ.ยมราช ถ.ศาลาแดง แขวงสีลม เขตบางรัก',
      phone: '081-149-9348',
      photo: 'https://ak-d.tripcdn.com/images/1mi04224x9b1l8pbu8435_Q90.jpg?proc=source/trip',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29ff0b059f36f:0x4db0848fc3827915?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ร้าน Local ลับๆ ได้คะแนนเต็ม 5.0 ดาว เจ้าของสุภาพใจดี เมล็ดกาแฟเลือกได้เยอะ ราคาแค่ 45 - 90 บาท',
      fullReview:
        'สแตนด์กาแฟโลคอลขวัญใจชาวออฟฟิศย่านศาลาแดงที่รีวิวชมเป็นเสียงเดียวกันว่าคุณภาพเกินราคา มีเมล็ดกาแฟจากหลายโรงคั่วให้เลือก เจ้าของร้านอัธยาศัยดีและใส่ใจทุกรายละเอียด เมนูสร้างสรรค์เยอะทั้งกาแฟและมัทฉะ',
      cozyTip:
        'ร้านเปิดเฉพาะวันจันทร์ - ศุกร์ และเป็นแบบเคาน์เตอร์ Open-air ไม่มีแอร์ เหมาะชวนกันแวะซื้อแก้วโปรดแล้วเดินเล่นต่อ',
      signatureMenus: [
        { name: 'Honey Lime Americano', price: '55 - 75฿' },
        { name: 'Iced Matcha Latte', price: '60฿' },
        { name: 'Esyen / Double Ristretto', price: '50 - 70฿' },
        { name: 'Toffeenut Latte', price: '65 - 85฿' }
      ],
      amenities: ['ร้าน Local แท้', 'เลือกเมล็ดกาแฟได้', 'ราคาประหยัด', 'รับบัตร/สแกนจ่าย']
    },
    {
      id: 'hop-coffee',
      kind: 'cafe',
      pinNumber: 4,
      name: 'H.O.P. coffee bar',
      thaiSubtitle: 'ซ.ศาลาแดง 2 · คาเฟ่ Local มินิมอลโทนขาว',
      badge: 'Local มินิมอล · 4.8★',
      badgeType: 'local',
      tags: ['local', 'cozy-date', 'budget', 'weekend'],
      lat: 13.7276,
      lng: 100.5354,
      walkMins: 4,
      walkMeters: 320,
      walkNote: 'เดินผ่าน Silom Complex เลี้ยวเข้าซอยศาลาแดง 2 อยู่ที่ชั้น G สีลมแกรนด์เทอเรส',
      rating: 4.8,
      reviewCount: '120',
      hours: 'จันทร์, พุธ - อาทิตย์ 08:00 - 17:00 น. (ปิดวันอังคาร)',
      priceRange: '65 - 150 บาท',
      minPrice: 65,
      address: '1/235 ชั้น G คอนโดสีลม แกรนด์เทอเรส ซ.ศาลาแดง 2 ถ.ศาลาแดง',
      phone: '095-056-1444',
      photo:
        'https://www.lemon8-app.com/seo/image?item_id=7507077340938600978&index=0&sign=5958d67c24da59fff61b01a9d3276fc0',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f42d627f88f:0x7a0ec95da67d8e63?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คาเฟ่มินิมอลโทนขาวครีมสะอาดตา บรรยากาศสงบ มีชั้น 2 ให้นั่งคุยกันเพลินๆ ลาเต้ร้อนแค่ 85 บาท',
      fullReview:
        'ร้านโลคอลที่ตกแต่งคลีนและอบอุ่นมาก แสงธรรมชาติส่องสวย รีวิวประทับใจทั้งความใส่ใจของพนักงาน (เสิร์ฟน้ำเย็นคู่กาแฟ) เมนูซิกเนเจอร์ที่หากินยาก มีนมโอ๊ตให้เปลี่ยน และมีครอฟเฟิลทั้งแบบหวานและคาวให้สั่งกินคู่กัน',
      cozyTip:
        'อย่าลืมเช็กวันก่อนไปเพราะร้านปิดทุกวันอังคาร มุมชั้น 2 เงียบสงบเหมาะมานั่งพักคุยกันสองคนมาก',
      signatureMenus: [
        { name: 'Hot Latte (เสิร์ฟพร้อมน้ำเย็น)', price: '85฿' },
        { name: 'Houjicha Latte / Oat Milk Latte', price: '95 - 120฿' },
        { name: 'Orange Juice Americano', price: '100 - 120฿' },
        { name: 'Sweet & Savoury Croffle', price: '65 - 125฿' }
      ],
      amenities: ['มินิมอลโทนขาว', 'มีชั้น 2 เงียบสงบ', 'มีนมโอ๊ต', 'มี Wi-Fi']
    },
    {
      id: 'gatta-cafe',
      kind: 'cafe',
      pinNumber: 5,
      name: 'GATTA CAfe (Park Silom)',
      thaiSubtitle: 'ชั้น L อาคาร Park Silom · Specialty Coffee',
      badge: 'ในห้าง · 4.8★ (898 รีวิว)',
      badgeType: 'mall',
      tags: ['mall', 'weekend'],
      lat: 13.7273,
      lng: 100.5344,
      walkMins: 4,
      walkMeters: 350,
      walkNote: 'เดินบนสกายวอล์กศาลาแดงเชื่อมเข้าอาคาร Park Silom ลงมาที่ชั้น L',
      rating: 4.8,
      reviewCount: '898',
      hours: 'เปิดทุกวัน 08:30 - 16:30 น.',
      priceRange: '90 - 180 บาท',
      minPrice: 90,
      address: 'ชั้น L อาคารพาร์ค สีลม (Park Silom), ถ.สีลม / ถ.คอนแวนต์ แขวงสีลม',
      phone: '096-079-8822',
      photo:
        'https://classpass-res.cloudinary.com/image/upload/f_auto/q_auto/h6rgvnmuomsljzwfwezm.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f1de18a8ce7:0xa6d7d37b2287e7a9?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'Specialty Coffee เรตติ้งโหด 4.8 ใน Park Silom เด่นทั้งเอสเปรสโซ่เครื่อง Slayer และมัทฉะหลายเกรด',
      fullReview:
        'ร้านดังใน Park Silom ที่ได้รีวิวชื่นชมเกือบ 900 รีวิว คอกาแฟเลิฟเมล็ดคั่วอ่อนที่สกัดจากเครื่อง Slayer ส่วนสายชาเขียวก็เลือกเกรดมัทฉะได้หลายระดับในราคาที่จับต้องได้ เสิร์ฟบนถาดไม้น่ารัก ถ่ายรูปขึ้นมาก',
      cozyTip:
        'ร้านปิดค่อนข้างไว (16:30 น.) แนะนำมาช่วงสายถึงบ่ายต้นๆ และเดินเชื่อมจากสกายวอล์กเข้าตึกได้แบบไม่โดนแดด',
      signatureMenus: [
        { name: 'Specialty Light Roast Espresso', price: '90 - 135฿' },
        { name: 'Iced Latte / ลาเต้อาร์ต', price: '95 - 130฿' },
        { name: 'Ceremonial Matcha (เลือกเกรดได้)', price: '110 - 180฿' },
        { name: 'Biscuits & ขนมอบประจำวัน', price: '80 - 140฿' }
      ],
      amenities: ['ในห้างแอร์เย็น', 'Free Wi-Fi', 'เครื่อง Slayer', 'เดินเชื่อมสกายวอล์ก']
    },
    {
      id: 'roots-saladaeng',
      kind: 'cafe',
      pinNumber: 6,
      name: 'Roots at Saladaeng',
      thaiSubtitle: 'theCOMMONS Saladaeng · ถ.ศาลาแดง',
      badge: 'คอมมูนิตี้มอลล์ · โรสเตอร์ไทย',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.726,
      lng: 100.5387,
      walkMins: 5,
      walkMeters: 420,
      walkNote: 'เดินเข้าถนนศาลาแดง ผ่านบ้านดุสิตธานีมานิดเดียวก็จะเจอ theCOMMONS',
      rating: 4.4,
      reviewCount: '132',
      hours: 'เปิดทุกวัน 07:30 - 17:30 น.',
      priceRange: '100 - 160 บาท',
      minPrice: 100,
      address: 'theCOMMONS Saladaeng, 126 ถ.ศาลาแดง แขวงสีลม เขตบางรัก',
      phone: '080-958-0255',
      photo:
        'https://nxtryrkjjufbunvzqwsy.supabase.co/storage/v1/object/public/cafe-photos/aca6371a-201d-42aa-804e-1152edb96979/aca6371a-201d-42aa-804e-1152edb96979_0_1787775164.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f2edb3f1e75:0x9fc98d5ea9d5a716?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'โรสเตอร์กาแฟไทยชื่อดังใน theCOMMONS บรรยากาศโปร่งสบาย มี Cold Brew นุ่มๆ และเดินหาของกินต่อได้เลย',
      fullReview:
        'สาขาศาลาแดงบรรยากาศชิลล์และอบอุ่น มีโซนเบาะนั่งรับแสงธรรมชาติสวยๆ โดดเด่นเรื่อง Cold Brew ที่รสสมูทไม่ขมบาด และมีเมนู Non-coffee สดชื่นอย่าง Sugar Cane Lemonade พนักงานเป็นมิตร แนะนำเมล็ดเก่ง',
      cozyTip:
        'เหมาะมากสำหรับวันเสาร์-อาทิตย์ เพราะกินกาแฟเสร็จแล้วสามารถนั่งเล่นหรือกินมื้อกลางวันต่อใน theCOMMONS ได้เลย',
      signatureMenus: [
        { name: 'Cold Brew Black Coffee', price: '110 - 130฿' },
        { name: 'Orange Tonic Cold Brew', price: '130฿' },
        { name: 'Sugar Cane Lemonade', price: '110฿' },
        { name: "Barista's Choice ประจำเดือน", price: '140 - 160฿' }
      ],
      amenities: ['ที่นั่งโปร่งแสงสวย', 'มีโซน Outdoor', 'ใกล้ร้านอาหารเยอะ', 'รับบัตร/สแกนจ่าย']
    },
    {
      id: 'pobnar',
      kind: 'cafe',
      pinNumber: 7,
      name: 'พบหน้า specialty coffee & roastery',
      thaiSubtitle: 'ถ.คอนแวนต์ · โรงคั่ว Local + น้องแมวส้ม',
      badge: 'Local ฮิตมาก · 4.7★ มีน้องแมวส้ม',
      badgeType: 'local',
      tags: ['local', 'cozy-date', 'budget', 'weekend'],
      lat: 13.7256,
      lng: 100.5345,
      walkMins: 6,
      walkMeters: 500,
      walkNote: 'เดินทะลุหลัง Park Silom เข้าถนนคอนแวนต์ สังเกตซอยเล็กข้างร้านพาสต้า La Dotta',
      rating: 4.7,
      reviewCount: '515',
      hours: 'จ. - ศ. 07:30 - 17:00 น. · ส. - อา. 08:00 - 17:00 น.',
      priceRange: '65 - 120 บาท',
      minPrice: 65,
      address: '12/13 ถ.คอนแวนต์ แขวงสีลม เขตบางรัก (สุดซอยเล็กข้างร้าน La Dotta)',
      phone: '094-414-2656',
      photo:
        'https://nxtryrkjjufbunvzqwsy.supabase.co/storage/v1/object/public/cafe-photos/430bc554-a235-48b7-a2b9-d5d552f11ae4/430bc554-a235-48b7-a2b9-d5d552f11ae4_2_1787774979.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f13c1e63731:0xf411b63ab35d483?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'บ้านไม้โฮมมี่และโรงคั่วลับในซอยคอนแวนต์ กาแฟดีมากราคาน่ารัก แถมมีน้องแมวส้มอ้วนตัวกลมรอต้อนรับ!',
      fullReview:
        'Hidden Gem ตัวจริงของย่านสีลมที่รีโนเวทบ้านหลังเล็กในตรอกเป็นโรงคั่วกาแฟ ฟีลอบอุ่นเหมือนมาบ้านเพื่อน เปิดเพลงแจ๊สเบาๆ กาแฟคั่วเองคุณภาพดีแต่ราคาไม่แรง (Flat White ต่ำกว่า 100฿, 2 แก้วบางทีแค่ 130฿) ตอนนี้ขยายโซนบ้านข้างๆ เพิ่มที่นั่งแล้วด้วย',
      cozyTip:
        'ไฮไลต์ที่แฟนต้องหลงรักคือมีน้องแมวส้มอ้วนเฟรนด์ลี่และน้องหมาในร้าน แวะมาถ่ายรูปเล่นกับน้องๆ ได้ (ต้องถอดรองเท้าก่อนเข้าบ้าน)',
      signatureMenus: [
        { name: 'Dirty Coffee / Flat White', price: '75 - 95฿' },
        { name: 'Coconut Coffee / Matcha Fresh Coconut', price: '65 - 85฿' },
        { name: 'Orangina (กาแฟส้มโซดา เมล็ดขุนช่างเคี่ยน)', price: '95 - 110฿' },
        { name: 'Ume Coffee (กาแฟบ๊วย)', price: '90฿' }
      ],
      amenities: ['โรงคั่ว Local', 'มีน้องแมวส้ม & น้องหมา', 'ฟีลบ้านอบอุ่น', 'ราคาน่ารัก']
    },
    {
      id: 'casa-lapin',
      kind: 'cafe',
      pinNumber: 8,
      name: 'CASA LAPIN x Siri Sathorn',
      thaiSubtitle: 'ซ.ศาลาแดง 1 · โทนขาวอบอุ่น นั่งสบาย',
      badge: 'เดทชิลล์ · ที่นั่งกว้าง',
      badgeType: 'date',
      tags: ['cozy-date', 'weekend'],
      lat: 13.72539,
      lng: 100.5387,
      walkMins: 6,
      walkMeters: 470,
      walkNote: 'เดินเข้าถนนศาลาแดง เลี้ยวเข้าซอยศาลาแดง 1 อยู่ใต้โรงแรมศิริสาทร',
      rating: 4.5,
      reviewCount: '168',
      hours: 'เปิดทุกวัน 07:00 - 17:00 น.',
      priceRange: '100 - 200 บาท',
      minPrice: 100,
      address: '27 ซ.ศาลาแดง 1 (โรงแรมศิริสาทร) แขวงสีลม เขตบางรัก',
      phone: '091-773-1727',
      photo:
        'https://nomadable.fra1.cdn.digitaloceanspaces.com/places/casa-lapin-specialty-coffee-x-siri-sathorn-saladaeng/1793520944816-2.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29907f25a3f33:0x8423f7a9fd115fb6?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คาเฟ่โทนขาวสะอาดตาน่านั่งมาก เงียบสงบ มีทั้งมุมอินดอร์และเอาท์ดอร์ เหมาะนั่งจิบกาแฟกินชีสเค้กยาวๆ',
      fullReview:
        'สาขาศาลาแดงซ่อนตัวอยู่ในซอยเงียบๆ บรรยากาศผ่อนคลายและที่นั่งค่อนข้างกว้างกว่าคาเฟ่ทั่วไปในสีลม รีวิวชมเรื่อง Dirty Latte, Thai Style Coffee และขนมอย่าง Caramel Cheesecake กับวาฟเฟิลไอศกรีมชาไทย',
      cozyTip:
        'หมายเหตุเล็กน้อย: ตั้งแต่ พ.ค. 2025 ร้านรับชำระแบบ Cashless (สแกนจ่าย/บัตร) เท่านั้น ไม่รับเงินสดนะ',
      signatureMenus: [
        { name: 'Dirty Latte / Latte Spanner', price: '120 - 150฿' },
        { name: 'Thai Style Coffee', price: '110 - 130฿' },
        { name: 'Caramel Cheesecake', price: '140 - 180฿' },
        { name: 'Waffle with Thai Tea Ice Cream', price: '180 - 200฿' }
      ],
      amenities: ['ที่นั่งกว้างสบาย', 'บรรยากาศเงียบ', 'มีโซน Outdoor', 'Cashless Only']
    },
    {
      id: 'la-cabra',
      kind: 'cafe',
      pinNumber: 9,
      name: 'La Cabra Bakery (Silom)',
      thaiSubtitle: 'ซ.สีลม 3 · เบเกอรี่สไตล์เดนมาร์กสุดฮิต',
      badge: 'เบเกอรี่เดนมาร์ก · 1,000+ รีวิว',
      badgeType: 'local',
      tags: ['local', 'weekend'],
      lat: 13.7257,
      lng: 100.5319,
      walkMins: 8,
      walkMeters: 650,
      walkNote: 'เดินบนสกายวอล์กไปทาง BTS ศาลาแดง ลงฝั่งถนนสีลมแล้วเลี้ยวเข้าซอยสีลม 3',
      rating: 4.3,
      reviewCount: '1,000+',
      hours: 'จ. - ศ. 07:30 - 17:30 น. · ส. - อา. 07:30 - 17:00 น.',
      priceRange: '120 - 250 บาท',
      minPrice: 120,
      address: '5 ซ.สีลม 3 แขวงสีลม เขตบางรัก',
      phone: '084-246-2295',
      photo: 'https://www.bkkmenu.com/files/2024/04/LaCabraBakery-7.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29fa1ea5c4c37:0x63a9831fb0dc165a?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'เบเกอรี่อบสดใหม่จากเดนมาร์ก กลิ่นหอมทั่วร้าน เด่นมากเรื่อง Cardamom Bun, Sourdough และทาร์ตไข่แป้งฟู',
      fullReview:
        'ร้านเบเกอรี่และกาแฟสไตล์นอร์ดิกโทนเอิร์ธโทนคลีนๆ ที่มีครัวเปิดอบขนมสดใหม่ด้านหลัง ขนมขึ้นชื่อคือ Cardamom Bun หอมเครื่องเทศ ขนมปังซาวโดว์กินคู่เนยบราวน์บัตเตอร์กับแยมโฮมเมด และทาร์ตไข่กรอบนอกนุ่มใน',
      cozyTip:
        'ที่นั่งในร้านมีค่อนข้างน้อยและต้องสั่งที่เคาน์เตอร์ก่อนนั่ง ราคาค่อนข้างพรีเมียม (Flat White 160฿) แนะนำมาเช้าๆ หรือซื้อขนมกลับไปทานด้วยกัน',
      signatureMenus: [
        { name: 'Cardamom Bun อบอุ่นๆ', price: '100 - 140฿' },
        { name: 'Sourdough + Brown Butter & Jam', price: '150 - 190฿' },
        { name: 'Flaky Egg Tart ทาร์ตไข่แป้งฟู', price: '110 - 140฿' },
        { name: 'Flat White / Iced Latte', price: '150 - 160฿' }
      ],
      amenities: ['อบสดใหม่ทุกวัน', 'สไตล์นอร์ดิกคลีน', 'รับบัตร/สแกนจ่าย', 'เหมาะซื้อ Takeaway']
    },
    {
      id: 'beans-central-park',
      kind: 'cafe',
      pinNumber: 10,
      name: 'BEANS Coffee Roaster Central Park',
      thaiSubtitle: 'ชั้น G ดุสิต เซ็นทรัล พาร์ค · เปิดถึง 4 ทุ่ม',
      badge: 'ในห้าง · เปิดดึก 4.6★',
      badgeType: 'mall',
      tags: ['mall', 'weekend'],
      lat: 13.7287,
      lng: 100.5378,
      walkMins: 2,
      walkMeters: 160,
      walkNote: 'เดินจาก MRT สีลม ทางออก 2 เข้าชั้น G ศูนย์การค้า Central Park Bangkok',
      rating: 4.6,
      reviewCount: '214',
      hours: 'เปิดทุกวัน 08:30 - 22:00 น.',
      priceRange: '90 - 180 บาท',
      minPrice: 90,
      address: 'ชั้น G Central Park Bangkok ถ.พระรามที่ 4 แขวงสีลม เขตบางรัก',
      phone: '094-666-1799',
      photo:
        'https://dineout.grab.com/_next/image?url=%2Fapi%2Fimage-proxy%3Furl%3Dhttps%253A%252F%252Fhuawei-food-cms.grab.com%252Fcompressed_webp%252Fmerchants%252F3-C7VGRYW1R3NZUA%252Fphotoexhibitiondetail%252F707f82f3d0534637bf95602343cf92a6_1789110087808705068.webp&w=3840&q=75',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f007b20948b:0xe04d022620345d35?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'โรงคั่วกาแฟดังสาขาห้างใหม่ มีเมล็ดให้เลือกเยอะมาก ครัวซองต์อร่อย และเปิดยาวถึง 22:00 น.',
      fullReview:
        'สาขาในดุสิต เซ็นทรัล พาร์ค ที่ตกแต่งเท่แต่อบอุ่น รีวิวชมเรื่องเมล็ดกาแฟที่มีให้เลือกหลากหลายมาก ราคายุติธรรมเมื่อเทียบกับคุณภาพ พนักงานแนะนำเมล็ดอย่างเป็นกันเอง มีทั้งครัวซองต์หอมๆ และเมล็ดแบ่งขายแบบ Single-dose ให้ซื้อกลับไปชงเองด้วย',
      cozyTip:
        'เป็นร้านที่เปิดดึกถึง 4 ทุ่ม หาได้ยากในย่านสีลม เหมาะมากถ้าชวนกันมาเดินดูไฟปีใหม่ตอนเย็นแล้วอยากหาร้านกาแฟดีๆ นั่งพัก',
      signatureMenus: [
        { name: 'Iced Latte / Americano (เลือกเมล็ดได้)', price: '90 - 130฿' },
        { name: 'Filter / Pour Over Single Origin', price: '130 - 180฿' },
        { name: 'Freshly Baked Croissant', price: '95 - 140฿' },
        { name: 'เมล็ดกาแฟ Single-dose กลับบ้าน', price: 'เริ่ม 30 - 60฿' }
      ],
      amenities: ['ในห้างแอร์เย็น', 'เปิดถึง 22:00 น.', 'เลือกเมล็ดได้เยอะ', 'ติด MRT สีลม']
    },
    {
      id: 'coffee-club-park-silom',
      kind: 'cafe',
      pinNumber: 11,
      name: 'THE COFFEE CLUB - Park Silom',
      thaiSubtitle: 'ชั้น L อาคาร Park Silom · นั่งสบาย 4.8★',
      badge: 'ในห้าง · 4.8★ (700 รีวิว)',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.7271,
      lng: 100.5341,
      walkMins: 4,
      walkMeters: 350,
      walkNote: 'เดินบนสกายวอล์กศาลาแดงเชื่อมเข้า Park Silom ลงมาชั้น L ยูนิต L01',
      rating: 4.8,
      reviewCount: '700',
      hours: 'จ.-ศ. 07:00 - 20:00 น. / ส.-อา. 08:00 - 17:00 น.',
      priceRange: '59 - 200 บาท',
      minPrice: 59,
      address: 'ชั้น L อาคารพาร์ค สีลม ยูนิต L01, 1 ถ.คอนแวนต์ แขวงสีลม',
      phone: '065-291-9483',
      photo: 'https://img.wongnai.com/p/400x0/2023/08/23/f9cd17377a3e4db3a3c3f6ba3a50e1c3.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f813ff5d6b7:0x85516919907ef6ae?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'บรรยากาศเงียบสงบน่านั่งคุยยาวๆ มีทั้งกาแฟ ขนม และอาหารจานร้อนราคาน่ารัก พร้อม Free Wi-Fi',
      fullReview:
        'สาขา Park Silom ได้รีวิวสูงถึง 4.8 ดาวจากกว่า 700 รีวิว จุดเด่นคือที่นั่งกว้างสบาย ไม่พลุกพล่าน พนักงานสุภาพบริการดี มีครบทั้งกาแฟ เบเกอรี อาหารบรันช์ เมนูมังสวิรัติ/วีแกน และโปรอาหารจานเดียวอย่างข้าวผัดเนื้อแดดเดียวไข่ดาวคู่ 159 บาท หรือชาเอิร์ลเกรย์เลมอน 59 บาท',
      cozyTip:
        'ถ้านัดเจอกันมื้อเที่ยงหรืออยากนั่งคุยกันนานๆ พร้อมทานอาหารจริงจังก่อนออกไปเดินเล่นลานไฟหน้า Park Silom ร้านนี้ลงตัวมาก',
      signatureMenus: [
        { name: 'Iced Earl Grey Lemon Tea', price: '59฿' },
        { name: 'Flat White / Iced Latte', price: '115 - 145฿' },
        { name: 'ข้าวผัดเนื้อแดดเดียวไข่ดาวคู่', price: '159฿' },
        { name: 'All-Day Brunch / Bakery', price: '140 - 280฿' }
      ],
      amenities: ['ที่นั่งกว้างสบาย', 'มีอาหารจานหลัก', 'Free Wi-Fi', 'มีเมนูวีแกน/มังสวิรัติ']
    },
    {
      id: 'entree-coffee-brunch',
      kind: 'cafe',
      pinNumber: 12,
      name: 'Entree coffee & brunch',
      thaiSubtitle: 'ซ.สีลม 8 · คาเฟ่สไตล์เกาหลี & น้องแมวสุดน่ารัก',
      badge: 'Local เกาหลี · มีน้องแมว 4.5★',
      badgeType: 'local',
      tags: ['local', 'cozy-date', 'weekend'],
      lat: 13.72783,
      lng: 100.53036,
      walkMins: 8,
      walkMeters: 680,
      walkNote: 'เดินจาก MRT สีลม เลียบถนนสีลมไปทางบางรัก แล้วเลี้ยวเข้าซอยสีลม 8',
      rating: 4.5,
      reviewCount: '315',
      hours: 'เปิดทุกวัน 09:00 - 17:00 น.',
      priceRange: '80 - 180 บาท',
      minPrice: 80,
      address: '130/7 ซอยสีลม 8 แขวงสุริยวงศ์ เขตบางรัก กรุงเทพมหานคร 10500',
      phone: '092-299-1424',
      photo:
        'https://www.lemon8-app.com/seo/image?item_id=7143986957012451842&index=2&sign=8da72c5da6370fe76794419b9b2cfa01',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f7e7bb29519:0x5d39317b8c671152?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คาเฟ่โทนขาวสไตล์เกาหลีในซอยสีลม 8 เด่นเรื่องคานาเล่กรอบนอกนุ่มใน บัตเตอร์ต็อก และน้องแมวเจ้าถิ่นสุดเชื่อง',
      fullReview:
        'ร้านโลคอลน่ารักสไตล์เกาหลีคลีนๆ ที่สายขนมต้องเลิฟ รีวิวชมเรื่องคานาเล่ (Original & Green Tea) ที่อบมากรอบกำลังดี รวมถึง Butter Tteok และเฟรนช์โทสต์ในราคาที่จับต้องได้ แถมมีน้องแมวประจำร้านที่ขี้อ้อนเป็นกันเองคอยต้อนรับด้วย',
      cozyTip:
        'พื้นที่ร้านค่อนข้างกะทัดรัด ที่นั่งมีจำนวนจำกัด เหมาะแวะมาชิมคานาเล่ เล่นกับน้องแมว ถ่ายรูปน่ารักๆ แล้วเดินเล่นซอยสีลมต่อ',
      signatureMenus: [
        { name: 'Original & Green Tea Canelé', price: '75 - 95฿' },
        { name: 'Butter Tteok / French Toast', price: '110 - 165฿' },
        { name: 'Signature Coffee / Latte', price: '110 - 150฿' }
      ],
      amenities: ['สไตล์เกาหลีคลีน', 'มีน้องแมวประจำร้าน', 'ขนมอบโฮมเมด', 'เปิดทุกวัน']
    },
    {
      id: 'cubic3-coffee-silom',
      kind: 'cafe',
      pinNumber: 13,
      name: 'Cubic3 Coffee - United Center Silom',
      thaiSubtitle: 'ชั้น B1 ตึก United Center สีลม · ร้าน Local 4.9★',
      badge: 'Local คุ้มมาก · 4.9★',
      badgeType: 'local',
      tags: ['local', 'budget'],
      lat: 13.7274,
      lng: 100.53134,
      walkMins: 7,
      walkMeters: 600,
      walkNote: 'เดินจาก MRT สีลม เลียบถนนสีลมไปที่อาคารยูไนเต็ดเซ็นเตอร์ ลงชั้น B1 (ตรงข้าม KFC)',
      rating: 4.9,
      reviewCount: '43',
      hours: 'จันทร์ - ศุกร์ 07:00 - 17:00 น. (ปิดเสาร์-อาทิตย์)',
      priceRange: '55 - 120 บาท',
      minPrice: 55,
      address: '323 อาคารยูไนเต็ดเซ็นเตอร์ ชั้น B1 ถ.สีลม แขวงสีลม เขตบางรัก',
      phone: '097-763-5999',
      photo: 'https://ucbuilding.com/media/bcfhufbs/cover2.jpg?width=1065&height=810',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f0058cd7a87:0xcb068f9220912e68?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ร้านกาแฟไม้โทนอบอุ่นใต้ตึกยูไนเต็ดฯ เรตติ้ง 4.9 ดาว กาแฟคั่วกลางละมุน ราคาดี มีไซส์ XXXL 4 ช็อตสุดคุ้ม',
      fullReview:
        'ร้านโลคอลขวัญใจสายกาแฟย่านสีลมที่โดดเด่นด้วยดีไซน์งานไม้โทนอบอุ่น บริการรวดเร็วและน่ารักมาก รสชาติกาแฟคั่วกลางนุ่มนวลในราคาเป็นมิตร มีไซส์ตั้งแต่แก้วเล็กไปจนถึงไซส์ยักษ์ XXXL (4 ช็อต) แถมพกแก้วส่วนตัวมามีส่วนลดเพิ่มด้วย',
      cozyTip:
        'ร้านเปิดเฉพาะวันจันทร์ - ศุกร์ เหมาะมากถ้ามานัดเจอกันวันธรรมดาตอนกลางวัน แวะซื้อไซส์ XXXL แบ่งกันกินหรือพกแก้วส่วนตัวมาลดราคาได้',
      signatureMenus: [
        { name: 'Iced Americano / Latte (Size S)', price: '55 - 75฿' },
        { name: 'XXXL Coffee (4 Espresso Shots)', price: '100 - 120฿' },
        { name: 'Fruit Coffee / Matcha Latte', price: '70 - 95฿' }
      ],
      amenities: ['ร้าน Local เรตติ้งสูง', 'ราคาประหยัด', 'นำแก้วมามีส่วนลด', 'ในอาคารแอร์เย็น']
    },
    {
      id: 'beans-lalaisap',
      kind: 'cafe',
      pinNumber: 14,
      name: 'BEANS Coffee Roaster Lalaisap',
      thaiSubtitle: 'ซ.สีลม 5 (ตลาดละลายทรัพย์) · โรงคั่ว 4.9★',
      badge: 'Local โรงคั่ว · 4.9★ (562 รีวิว)',
      badgeType: 'local',
      tags: ['local', 'budget', 'weekend'],
      lat: 13.72642,
      lng: 100.52974,
      walkMins: 9,
      walkMeters: 780,
      walkNote: 'เดินจาก MRT สีลม เลียบถนนสีลมแล้วเลี้ยวเข้าซอยสีลม 5 (ตลาดละลายทรัพย์)',
      rating: 4.9,
      reviewCount: '562',
      hours: 'จ.-ศ. 07:00 - 16:30 น. / ส.-อา. 08:30 - 16:30 น.',
      priceRange: '80 - 150 บาท',
      minPrice: 80,
      address: 'ซอยสีลม 5 แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500',
      phone: '082-750-0878',
      photo:
        'https://www.lemon8-app.com/seo/image?item_id=7685246981916148232&index=0&sign=a0a5e9ae97b4080e15c38b9b7fb39691',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e299284a4f60c5:0x96b3b16e9446f507?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คาเฟ่โรงคั่วบรรยากาศโปร่งสบายในซอยละลายทรัพย์ ได้ 4.9 ดาวจากกว่า 560 รีวิว เมล็ดให้เลือกกว่า 10 ตัวในราคาดีมาก',
      fullReview:
        'ร้านกว้างและน่านั่งกว่าที่คิด ด้านหลังเป็นห้องคั่วกาแฟจริงหอมฟุ้ง มีเมล็ดให้เลือกกว่า 10 ตัว โดยเฉพาะเฮาส์เบลนด์ซิกเนเจอร์ชื่อ "Lalaisap" ที่หอมถั่วกลมกล่อม Espresso on Rock เริ่มต้นแค่ 90 บาท มีถุงเมล็ด 20g ราคาเริ่ม 30 บาท แถมใจดีอนุญาตให้ซื้อขนมจากตลาดละลายทรัพย์มานั่งทานคู่กาแฟได้ด้วย',
      cozyTip:
        'ชวนแฟนเดินชิมของอร่อยในซอยละลายทรัพย์ก่อน แล้วถือขนมที่ชอบมานั่งตากแอร์เย็นๆ จิบเบลนด์ Lalaisap ในร้านนี้ได้เลย ฟินและประหยัดมาก',
      signatureMenus: [
        { name: 'House Blend "Lalaisap" (หอมถั่วกลมกล่อม)', price: '85 - 105฿' },
        { name: 'Espresso on Rock', price: '90฿' },
        { name: 'Single Origin Filter / Latte', price: '100 - 150฿' },
        { name: 'ซองเมล็ดกาแฟทดลอง (20g)', price: 'เริ่ม 30฿' }
      ],
      amenities: ['โรงคั่วในร้าน', 'เมล็ดให้เลือก 10+ ตัว', 'นำขนมตลาดมาทานได้', 'เปิดทุกวัน']
    }
  ],
  strolls: [
    {
      id: 'park-silom-stroll',
      kind: 'stroll',
      pinNumber: '★1',
      name: 'พาร์ค สีลม (Park Silom)',
      thaiSubtitle: 'ลานหน้าตึก Park Silom · ถ.สีลม - คอนแวนต์',
      badge: 'ปีใหม่ 2027 · ลานไฟ & ตลาดวินเทอร์',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.7273,
      lng: 100.5344,
      walkMins: 4,
      walkMeters: 350,
      walkNote: 'เดินจาก MRT สีลม บนสกายวอล์กศาลาแดงเชื่อมเข้าลานหน้าตึก Park Silom ได้เลย',
      rating: 4.2,
      reviewCount: '787',
      hours: 'เปิดทุกวัน 09:00 - 21:00 น. (ลานไฟสวยช่วงค่ำ)',
      priceRange: 'เข้าฟรี (อาหาร/ขนม 100 - 300฿)',
      minPrice: 0,
      address: '1 ถ.คอนแวนต์ แขวงสีลม เขตบางรัก กรุงเทพมหานคร',
      phone: '02-481-7348',
      photo:
        'https://office.gdm-asia.com/bkk-office-navi/wp-content/uploads/2024/09/the-park-silom_14.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f4b5943d0d9:0x6d170013c38d30c3?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ลานโปร่งสไตล์โมเดิร์นใจกลางสีลม ช่วงส่งท้ายปีมีไฟประดับและบรรยากาศ Winter Market เดินรับลมเย็นสบาย',
      fullReview:
        'อาคารมิกซ์ยูสที่มีลานกิจกรรมและสวนสีเขียวด้านหน้าโล่งโปร่งสบาย ช่วงเทศกาลคริสต์มาสถึงปีใหม่ลานหน้าตึกจะคึกคักเป็นพิเศษด้วยไฟประดับ ต้นคริสต์มาส และโซนงานเทศกาลฤดูหนาว (Winter Market / คอนเสิร์ตชิลล์ๆ) แถมด้านในมีร้านอาหาร คาเฟ่ และพื้นที่นั่งพักแอร์เย็นครบ',
      cozyTip:
        'แนะนำแวะมาเดินเล่นลานหน้าตึกช่วง 17:30 น. เป็นต้นไป แดดร่มลมตกไฟเริ่มเปิด ถ่ายรูปสวย แล้วค่อยเดินทะลุไปซอยคอนแวนต์หรือแวะกินมื้อเย็นด้านในต่อได้เลย',
      signatureMenus: [
        { name: 'ค่าเข้าชมลานไฟ & เดินเล่น', price: 'ฟรี' },
        { name: 'บูธของกิน / เครื่องดื่ม Winter Market', price: '80 - 250฿' },
        { name: 'ร้านอาหารและคาเฟ่ในตึก Park Silom', price: '100 - 350฿' },
        { name: 'ที่จอดรถ (ถ้าขับรถมา)', price: 'มีค่าจอด' }
      ],
      amenities: ['เข้าฟรี', 'เชื่อมสกายวอล์ก', 'ลานกิจกรรมหน้าตึก', 'ห้องน้ำสะอาด']
    },
    {
      id: 'dusit-arun-park',
      kind: 'stroll',
      pinNumber: '★2',
      name: 'สวนดุสิตอรุณ (Dusit Arun Sky Park)',
      thaiSubtitle: 'ชั้น 4 - 7 ดุสิต เซ็นทรัล พาร์ค · ติด MRT สีลม',
      badge: 'แลนด์มาร์กใหม่ 4.8★ · สวนลอยฟ้าใหญ่สุดในไทย',
      badgeType: 'festive',
      tags: ['free', 'lights', 'nature'],
      lat: 13.7285,
      lng: 100.5381,
      walkMins: 2,
      walkMeters: 160,
      walkNote: 'ออก MRT สีลม ทางออก 2 เดินเข้าอาคาร Dusit Central Park แล้วขึ้นลิฟต์มาชั้น 5 - 6',
      rating: 4.8,
      reviewCount: '449',
      hours: 'เปิดทุกวัน 06:00 - 22:00 น.',
      priceRange: 'เข้าฟรี!',
      minPrice: 0,
      address: '946 ถ.พระรามที่ 4 (ชั้น 4-7 ดุสิต เซ็นทรัล พาร์ค) แขวงสีลม',
      phone: 'ติดต่อผ่าน Dusit Central Park',
      photo:
        'https://dusitcentralpark.com/wp-content/uploads/2025/08/Copy-of-PR_Images-for-Roof_Park_Inspection-02.2-1024x576.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f0024018f59:0x82f64df6db9943d6?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'สวนลอยฟ้า 7 ไร่เปิดใหม่ล่าสุด วิวพาโนรามาสวนลุมพินีและไฟเมืองยามค่ำคืนสุดโรแมนติก ช่วงปีใหม่มีไฟประดับสวยมาก',
      fullReview:
        'แลนด์มาร์กสีเขียวเปิดใหม่ใจกลางสีลมที่รีวิวปี 2026 ชมกันล้นหลามว่าสวยเหมือนอยู่ต่างประเทศ ทางเดินไม้ไล่ระดับท่ามกลางต้นไม้ร่มรื่น มีมุมน้ำตก แอมฟิเธียเตอร์ และจุดชมวิวเส้นขอบฟ้ากรุงเทพฯ ช่วงส่งท้ายปียามค่ำคืนเปิดไฟประดับอบอุ่นโรแมนติกมาก',
      cozyTip:
        'ห้ามพลาดช่วง 17:30 - 19:00 น. จะได้เดินจับมือชมวิวทั้งตอนพระอาทิตย์ตกและตอนตึกสูงเปิดไฟระยิบระยับ เดินจาก MRT สีลมแค่ 2 นาทีและเข้าฟรีด้วย!',
      signatureMenus: [
        { name: 'ค่าเข้าชมสวนลอยฟ้า 7 ไร่', price: 'ฟรี' },
        { name: 'ทางเดินไม้ชมวิวพาโนรามาสวนลุมฯ', price: 'ฟรี' },
        { name: 'มุมน้ำตก & แอมฟิเธียเตอร์ฟังเพลง', price: 'ฟรี' },
        { name: 'แวะกินขนม/ซอฟต์เสิร์ฟในห้างด้านล่าง', price: '90 - 200฿' }
      ],
      amenities: ['เข้าฟรี', 'วิวพาโนรามาสวยมาก', 'ติด MRT สีลม ทางออก 2', 'เปิดถึง 4 ทุ่ม']
    },
    {
      id: 'lumphini-park',
      kind: 'stroll',
      pinNumber: '★3',
      name: 'สวนลุมพินี (Lumphini Park)',
      thaiSubtitle: 'ตรงข้าม MRT สีลม ทางออก 1 · สวนใหญ่ริมน้ำ',
      badge: 'คลาสสิก · ชมพระอาทิตย์ตก & ปั่นเรือเป็ด',
      badgeType: 'nature',
      tags: ['free', 'nature'],
      lat: 13.73048,
      lng: 100.54165,
      walkMins: 2,
      walkMeters: 150,
      walkNote: 'ออก MRT สีลม ทางออก 1 เดินถึงประตูสวนลุมพินีฝั่งพระบรมราชานุสาวรีย์ ร.6 ทันที',
      rating: 4.5,
      reviewCount: '41.9K',
      hours: 'เปิดทุกวัน 04:30 - 22:00 น.',
      priceRange: 'เข้าฟรี (มีเรือปั่นให้เช่าราคาย่อมเยา)',
      minPrice: 0,
      address: 'ถ.พระรามที่ 4 แขวงลุมพินี เขตปทุมวัน กรุงเทพมหานคร',
      phone: '02-252-7006',
      photo: 'https://www.royalivory.com/img/articles/lumpini-park-bangkok.webp',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f26ed4bb01b:0xac01b20801f96936?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'เดินข้ามถนนจาก MRT สีลมก็ถึง สวนสีเขียวร่มรื่นริมทะเลสาบ เหมาะเดินคุยกันเบาๆ รับลมหนาวปลายปี',
      fullReview:
        'ปอดกลางกรุงที่บรรยากาศดีเสมอในช่วงปลายเดือนธันวาคม รีวิวล่าสุดชื่นชอบเส้นทางเดินรอบสวน 2.5 กม. วิวสระน้ำสะท้อนแสงอาทิตย์ตกและตึกสูงย่านสีลม มีโซนปิกนิก ลานกิจกรรม และเรือถีบให้เช่าปั่นเล่นชิลล์ๆ',
      cozyTip:
        'มาช่วง 16:30 - 18:00 น. แสงสีทองสะท้อนผิวน้ำสวยและอากาศเย็นสบายมาก แนะนำพกน้ำดื่มหรือซื้อกาแฟจากย่านสีลมมาเดินจิบ (งดแอลกอฮอล์และบุหรี่ในสวนนะ)',
      signatureMenus: [
        { name: 'ค่าเข้าสวนสาธารณะ', price: 'ฟรี' },
        { name: 'เดินเล่น / นั่งชมวิวริมสระน้ำ', price: 'ฟรี' },
        { name: 'กิจกรรมเช่าเรือเป็ด/เรือถีบในสระ', price: 'ราคาย่อมเยา' },
        { name: 'จุดถ่ายรูปวิวตึกสีลมสะท้อนน้ำ', price: 'ฟรี' }
      ],
      amenities: ['เข้าฟรี', 'ติด MRT สีลม ทางออก 1', 'บรรยากาศร่มรื่น', 'เปิดถึง 4 ทุ่ม']
    },
    {
      id: 'thecommons-saladaeng',
      kind: 'stroll',
      pinNumber: '★4',
      name: 'เดอะคอมมอนส์ ศาลาแดง (theCOMMONS)',
      thaiSubtitle: '126 ซ.ศาลาแดง 1 · แฮงเอาท์ & โฟโต้บูธ',
      badge: 'แฮงเอาท์ยามค่ำ · 4.5★ เปิดถึงตี 1',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.726,
      lng: 100.5387,
      walkMins: 5,
      walkMeters: 420,
      walkNote: 'เดินเข้าถนนศาลาแดง ตรงมาประมาณ 420 เมตร (ที่เดียวกับร้าน Roots)',
      rating: 4.5,
      reviewCount: '1.5K',
      hours: 'เปิดทุกวัน 08:00 - 01:00 น.',
      priceRange: 'เข้าฟรี (โฟโต้บูธ 140฿ · อาหาร 150 - 400฿)',
      minPrice: 0,
      address: '126 ซ.ศาลาแดง 1 แขวงสีลม เขตบางรัก กรุงเทพมหานคร',
      phone: '084-091-5421',
      photo: 'https://media.timeout.com/images/105617926/750/422/image.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29fa9d4ae06db:0x1e7a574a6c661fc3?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คอมมูนิตี้สเปซดีไซน์จั่วสีแดงที่ตอนกลางคืนสวยอบอุ่นมาก มีไฟประดับ ดนตรีสด ตู้โฟโต้บูธ และของกินเด็ดๆ เพียบ',
      fullReview:
        'รีวิวล่าสุดยกให้เป็นจุดแฮงเอาท์ยามเย็นที่ดีที่สุดแห่งหนึ่งในสีลม มีที่นั่งทั้งโซนแอร์และลานเอาท์ดอร์ใต้ต้นไม้ใหญ่ ตอนค่ำเปิดไฟส้มอบอุ่น รวมร้านอร่อยดังๆ อย่าง Soho Pizza, FowlMouth, บาร์ไวน์, ไฮบอล และคราฟต์เบียร์ พร้อมตู้ถ่ายรูป Photobooth ภาพคมชัด',
      cozyTip:
        'ชวนแฟนไปถ่ายตู้โฟโต้บูธ (140฿) เก็บไว้เป็นที่ระลึกส่งท้ายปี 2026 แล้วสั่งพิซซ่าหรือของหวานมานั่งแชร์กันตรงลานด้านนอกตอนค่ำ ฟีลดีและอยู่ยาวได้ถึงตีหนึ่งเลย',
      signatureMenus: [
        { name: 'ค่าเข้า & พื้นที่นั่งเล่น/ปลั๊กไฟ', price: 'ฟรี' },
        { name: 'ตู้ถ่ายรูป Photobooth เก็บความทรงจำ', price: 'เริ่ม 140฿' },
        { name: 'อาหารจานหลัก (Soho Pizza / FowlMouth)', price: '180 - 380฿' },
        { name: 'ไวน์ / คราฟต์เบียร์ / ไฮบอลบาร์', price: '180 - 350฿' }
      ],
      amenities: ['เข้าฟรี', 'เปิดถึงตี 1', 'ตู้ Photobooth', 'Pet-Friendly & ดนตรีสด']
    },
    {
      id: 'one-bangkok-festive',
      kind: 'stroll',
      pinNumber: '★5',
      name: 'วันแบงค็อก (One Bangkok · Countdown 2027)',
      thaiSubtitle: 'ถ.วิทยุ - พระราม 4 · นั่ง MRT 1 สถานี (ลุมพินี)',
      badge: 'งานไฟปีใหม่ 2027 · ขบวนพาเหรด & เคานต์ดาวน์',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.72689,
      lng: 100.54818,
      walkMins: 12,
      walkMeters: 1100,
      walkNote:
        'นั่ง MRT จากสีลมไปลงสถานีลุมพินีแค่ 1 สถานี (ทางออก 1 เชื่อมเข้าโครงการ) หรือเดินเลียบสวนลุมฯ ~12 นาที',
      rating: 4.4,
      reviewCount: '6.4K',
      hours: 'ทุกวัน 10:00 - 22:00 น. (คืน 31 ธ.ค. มีงาน Countdown 2027)',
      priceRange: 'เข้าฟรี! (ตลาด/ร้านอาหารตามสั่ง)',
      minPrice: 0,
      address: 'One Bangkok ถ.วิทยุ แขวงลุมพินี เขตปทุมวัน กรุงเทพมหานคร',
      phone: '02-483-5555',
      photo:
        'https://www.onebangkok.com/content/dam/onebangkok_v2/images/News/christmas-2025/Banner.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f2476aee2a3:0x6e91389d33667ab8?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'แลนด์มาร์กไฟปีใหม่สุดอลังการใกล้สีลม จัดงาน Onederous Christmas (ถึง 4 ม.ค. 2027) มีเส้นทางไฟ 8 จุด ตลาด และ Countdown 2027',
      fullReview:
        'อัปเดตล่าสุดธันวาคม 2026: One Bangkok จัดเต็มเทศกาลส่งท้ายปีด้วยเส้นทางชมไฟ 8 จุด ต้นคริสต์มาสยักษ์คู่ลานน้ำพุ ตลาด The Storeys Square (ถึง 3 ม.ค. 2027) ขบวนพาเหรดเทศกาล (รอบ 31 ธ.ค. และ 1 ม.ค. เวลา 11:40 / 13:00 / 17:00 / 18:40 น.) และคอนเสิร์ต ONE BANGKOK COUNTDOWN CELEBRATION 2027 คืนส่งท้ายปี',
      cozyTip:
        'แนะนำนั่ง MRT จากสีลมไปลงลุมพินีแค่ 1 สถานีจะได้ไม่เมื่อย เริ่มเดินเส้นทางไฟตอน 17:45 น. ช่วงฟ้าสีน้ำเงิน (Blue Hour) จะถ่ายรูปคู่กับต้นคริสต์มาสและน้ำพุได้สวยที่สุด!',
      signatureMenus: [
        { name: 'เข้าชมเส้นทางไฟ 8 จุด & ต้นคริสต์มาสยักษ์', price: 'ฟรี' },
        { name: 'ชมขบวนพาเหรด Onederous Troupe (31 ธ.ค. / 1 ม.ค.)', price: 'ฟรี' },
        { name: 'งาน ONE BANGKOK COUNTDOWN 2027', price: 'ฟรี' },
        { name: 'ตลาด The Storeys Square & ของกินเทศกาล', price: '100 - 350฿' }
      ],
      amenities: ['เข้าฟรี', 'ไฟปีใหม่ 8 จุด', 'งาน Countdown 2027', 'ติด MRT ลุมพินี (1 สถานี)']
    },
    {
      id: 'central-park-bangkok',
      kind: 'stroll',
      pinNumber: '★6',
      name: 'ดุสิต เซ็นทรัล พาร์ค (Central Park Bangkok)',
      thaiSubtitle: 'หัวมุมถนนสีลม - พระราม 4 · ทางเชื่อม MRT สีลม ทางออก 2',
      badge: 'แลนด์มาร์กใหม่ · 4.6★ (2.7K รีวิว)',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.7282,
      lng: 100.5384,
      walkMins: 2,
      walkMeters: 160,
      walkNote: 'เดินจาก MRT สีลม ทางออก 2 เข้าสู่ศูนย์การค้าดุสิต เซ็นทรัล พาร์ค ได้โดยตรง',
      rating: 4.6,
      reviewCount: '2,700+',
      hours: 'เปิดทุกวัน 10:00 - 22:00 น.',
      priceRange: 'เข้าฟรี (อาหาร/ช้อปปิ้งตามชอบ)',
      minPrice: 0,
      address: '946 ถ.พระรามที่ 4 แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500',
      phone: '02-407-0111',
      photo:
        'https://static-2026.dezeen.com/uploads/2026/06/linehouse-central-park-bangkok-shopping-centre-interiors-_dezeen_2364_col_10-411x617.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f1409f7417b:0x2c7eae4e7f8633ff?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ห้างแลนด์มาร์กใหม่ล่าสุดหัวมุมสีลม ดีไซน์โถงเอเทรียมสวยอลังการ เดินแอร์เย็นทะลุขึ้นสวนลอยฟ้าดุสิตอรุณได้เลย',
      fullReview:
        'ศูนย์การค้าระดับไฮไลต์แห่งใหม่ของย่านสีลมที่โดดเด่นด้วยงานสถาปัตยกรรมโถงโค้งสุดประณีต ร้านอาหารดัง คาเฟ่ และจุดตกแต่งเทศกาลปีใหม่ทั่วทั้งอาคาร แถมเชื่อมตรงขึ้นไปยังสวนลอยฟ้าดุสิตอรุณ (ชั้น 4 - 7) ได้อย่างสะดวกสบาย เดินชิลล์ได้ทั้งวันแบบไม่กลัวแดด',
      cozyTip:
        'ชวนแฟนเดินชมไฟและหามื้อเย็นอร่อยๆ ด้านในห้างก่อน แล้วค่อยกดลิฟต์ขึ้นไปรับลมชมวิวกลางคืนบนสวนลอยฟ้าดุสิตอรุณต่อในตึกเดียวกันเลย',
      signatureMenus: [
        { name: 'เดินชมห้าง & จุดถ่ายรูปไฟปีใหม่', price: 'ฟรี' },
        { name: 'โซนร้านอาหาร & คาเฟ่ชั้น G - 5', price: '150 - 500฿' },
        { name: 'ทางเชื่อมขึ้นสวนลอยฟ้าดุสิตอรุณ (ชั้น 4-7)', price: 'ฟรี' }
      ],
      amenities: ['เข้าฟรี', 'แอร์เย็นฉ่ำ', 'เชื่อม MRT สีลม', 'ติดสวนลอยฟ้า']
    },
    {
      id: 'silom-edge-stroll',
      kind: 'stroll',
      pinNumber: '★7',
      name: 'สีลมเอจ (Silom Edge)',
      thaiSubtitle: 'หัวมุมถนนสีลม - พระราม 4 · เปิด 24 ชั่วโมง',
      badge: 'เปิด 24 ชม. · นั่งชิลล์ข้ามคืน',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.7297,
      lng: 100.536,
      walkMins: 2,
      walkMeters: 140,
      walkNote: 'เดินจาก MRT สีลม ทางออก 2 ขึ้นสกายวอล์กเชื่อมเข้าชั้น 2 สีลมเอจได้เลย',
      rating: 4.2,
      reviewCount: '1,500+',
      hours: 'เปิดบริการ 24 ชั่วโมง (บางร้านค้าเปิดตามเวลา)',
      priceRange: 'เข้าฟรี (ฟู้ดคอร์ท/ของกิน 60 - 250฿)',
      minPrice: 0,
      address: '2 ถ.สีลม แขวงสุริยวงศ์ เขตบางรัก กรุงเทพมหานคร 10500',
      phone: '02-764-6999',
      photo:
        'https://www.silomedge.com/content/dam/frasersproperty/feature/project/frasers-thailand/silom-edge/home-banner/silom%20Edge.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29ff95a0d3c29:0x944a37ddcdc8fb82?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'แฮงเอาท์สีลมที่เปิดตลอด 24 ชม. มีทั้งฟู้ดคอร์ทราคาดี ตู้เกม ร้านนั่งชิลล์ เหมาะต่อเดทคืนข้ามปี',
      fullReview:
        'อาคารมิกซ์ยูสสไตล์โมเดิร์นสีแดงสดหัวมุมสีลมที่คึกคักตั้งแต่เช้าจรดดึก ด้านในมีศูนย์อาหารราคาน่ารัก คาเฟ่ ร้านอาหารญี่ปุ่น ตู้เกมอาร์เคด และร้านนั่งชิลล์บนชั้นบนๆ เป็นจุดพักขาหรือต่อเดทหลังเคาท์ดาวน์ที่เดินทางกลับ MRT สีลมได้สะดวกสุดๆ',
      cozyTip:
        'ถ้าเดินดูไฟปีใหม่จนดึกแล้วหิว ที่นี่มีโซนอาหารและคาเฟ่ที่เปิดดึกถึง 24 ชม. แวะเติมพลังกันก่อนกลับบ้านสบายมาก',
      signatureMenus: [
        { name: 'เดินเล่น & ถ่ายรูปมุมสกายวอล์ก', price: 'ฟรี' },
        { name: 'โซนฟู้ดคอร์ทชั้น B1 (เปิดดึก)', price: '60 - 150฿' },
        { name: 'ตู้เกม / ร้านนั่งชิลล์ชั้นบน', price: '100 - 350฿' }
      ],
      amenities: ['เข้าฟรี', 'เปิด 24 ชั่วโมง', 'เชื่อมสกายวอล์ก', 'ของกินราคาน่ารัก']
    },
    {
      id: 'green-bridge-bkk',
      kind: 'stroll',
      pinNumber: '★8',
      name: 'สะพานเขียว สวนลุมพินี - เบญจกิติ (Green Bridge)',
      thaiSubtitle: 'ทางเดินลอยฟ้าสีเขียวเชื่อม 2 สวนใหญ่ · ปรับโฉมใหม่ 2026',
      badge: 'ทางเดินลอยฟ้า · 4.5★ (ฟีลญี่ปุ่น)',
      badgeType: 'nature',
      tags: ['free', 'nature'],
      lat: 13.73397,
      lng: 100.54777,
      walkMins: 12,
      walkMeters: 950,
      walkNote:
        'เดินผ่านสวนลุมพินีไปทางมุมตะวันออกเฉียงเหนือ (ถนนวิทยุ - ซอยสารสิน) เพื่อขึ้นทางเชื่อมสะพานเขียว',
      rating: 4.5,
      reviewCount: '287',
      hours: 'เปิดทุกวัน 05:00 - 19:00 น.',
      priceRange: 'เข้าฟรี',
      minPrice: 0,
      address: 'แขวงลุมพินี เขตปทุมวัน กรุงเทพมหานคร 10330',
      phone: '-',
      photo:
        'https://www.frasershospitality.com/content/dam/frasers-hospitality/english/fraser-cachet/moments/2022/new-green-spaces-to-explore-in-bangkok/Article_Cover_1200x650.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29ed8a9bf5cf1:0x4bb2bdce459dc01c?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ทางเดินลอยฟ้าสีเขียวระยะทาง 1.3 กม. ปรับโฉมใหม่ปี 2026 พื้นหินแกรนิตเดินสบาย แสงเย็นฟีลญี่ปุ่นสุดโรแมนติก',
      fullReview:
        'เส้นทางเดิน-วิ่งลอยฟ้าสีเขียวอันเป็นเอกลักษณ์ที่เชื่อมสวนลุมพินีกับสวนเบญจกิติเข้าด้วยกัน เพิ่งปรับปรุงภูมิทัศน์และเปิดโฉมใหม่ในปี 2026 เพิ่มความร่มรื่นและสิ่งอำนวยความสะดวกครบครัน แสงช่วง 16:30 - 18:00 น. สวยละมุนมากเหมือนเดินอยู่ในย่านชุมชนญี่ปุ่น',
      cozyTip:
        'แนะนำเริ่มเดินจากฝั่งสวนลุมพินีช่วง 16:30 น. แสงสีทองกำลังสวย ลมเย็นพัดตลอดทาง และมีทางลาดสำหรับรถเข็นเดินสบายมาก',
      signatureMenus: [
        { name: 'เดินเล่นชมวิว & ถ่ายรูปสตรีทฟีลญี่ปุ่น', price: 'ฟรี' },
        { name: 'เดินเชื่อมต่อไปชมวิวพระอาทิตย์ตกที่สวนเบญจกิติ', price: 'ฟรี' }
      ],
      amenities: ['เข้าฟรี', 'ปรับโฉมใหม่ 2026', 'แสงเย็นสวยมาก', 'มีทางลาดเดินสะดวก']
    },
    {
      id: 'neilson-hays-library',
      kind: 'stroll',
      pinNumber: '★9',
      name: 'ห้องสมุดเนียลสัน เฮส์ (Neilson Hays Library)',
      thaiSubtitle: 'ถ.สุรวงศ์ · อาคารนีโอคลาสสิกสีขาวอายุกว่า 100 ปี',
      badge: 'คลาสสิกอบอุ่น · 4.5★ (สายอาร์ต)',
      badgeType: 'nature',
      tags: ['nature', 'hangout'],
      lat: 13.72722,
      lng: 100.52306,
      walkMins: 14,
      walkMeters: 1100,
      walkNote:
        'เดินจาก MRT สีลม เลียบถนนสีลมแล้วเลี้ยวเข้าถนนสุรวงศ์ (หรือต่อรถแท็กซี่/วิน 5 นาที)',
      rating: 4.5,
      reviewCount: '366',
      hours: 'อังคาร - อาทิตย์ 09:30 - 17:00 น. (ปิดวันจันทร์)',
      priceRange: 'ค่าเข้า 100 บาท (บุคคลทั่วไป)',
      minPrice: 100,
      address: '195 ถ.สุรวงศ์ แขวงสุริยวงศ์ เขตบางรัก กรุงเทพมหานคร 10500',
      phone: '02-233-4999',
      photo:
        'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Bangkok_-_Si_Phraya_-_surawong_street_IMG_7401_neilson_hays_library.jpg/1280px-Bangkok_-_Si_Phraya_-_surawong_street_IMG_7401_neilson_hays_library.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e298d163d8561f:0xe981640e7da555fc?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ห้องสมุดประวัติศาสตร์สไตล์นีโอคลาสสิกสีขาวกลางสวนร่มรื่น มีแกลเลอรีงานศิลปะและคาเฟ่ในสวนเงียบสงบ',
      fullReview:
        'อาคารโบราณสถานสีขาวงดงามที่ออกแบบโดยสถาปนิกชาวอิตาลีและเปิดมาตั้งแต่ปี 1922 ภายในเงียบสงบอบอวลด้วยกลิ่นหนังสือ มีห้องแสดงงานศิลปะ Rotunda Gallery และสวนสีเขียวด้านหน้าพร้อมร้านกาแฟ F.I.X. Cafe ให้มานั่งพักใจหนีความวุ่นวายของสีลมได้อย่างดี',
      cozyTip:
        'เหมาะมากสำหรับเดทช่วงกลางวันวันหยุดปีใหม่ (เช็กวันหยุดนักขัตฤกษ์ก่อนไป) เดินดูแกลเลอรีเสร็จแล้วมานั่งจิบกาแฟในสวนหน้าตึกสีขาว ถ่ายรูปสวยละมุนสุดๆ',
      signatureMenus: [
        { name: 'ค่าเข้าชมห้องสมุด (บุคคลทั่วไป)', price: '100฿' },
        { name: 'เดินชมแกลเลอรี & สวนรอบอาคาร', price: 'รวมในค่าเข้า' },
        { name: 'จิบกาแฟที่ F.I.X. Cafe ในสวน', price: '100 - 160฿' }
      ],
      amenities: ['อาคารประวัติศาสตร์', 'แกลเลอรีศิลปะ', 'มีคาเฟ่ในสวน', 'บรรยากาศเงียบสงบ']
    }
  ]
};
