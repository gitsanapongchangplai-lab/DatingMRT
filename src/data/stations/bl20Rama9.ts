import { StationData } from '../../types/dateGuide';
import { BL20_LOCAL_CAFES, BL20_LOCAL_STROLLS } from './bl20Rama9Local';

export const BL20_RAMA9_DATA: StationData = {
  code: 'BL20',
  nameTh: 'พระราม 9',
  shortTitle: 'MRT พระราม 9',
  headerSubtitle: 'เริ่มเดินจาก MRT พระราม 9 (BL20)',
  heroDescription:
    'รวม 53 คาเฟ่และร้านขนม (เน้นร้าน Local ลับในซอย) และ 31 จุดเดินเล่นและร้านอร่อยโลคอลรอบ MRT พระราม 9, รัชดาซอย 3, พระราม 9 ซอย 7 - 57, ดินแดง และ RCA กดกรองร้าน Local และกดหัวใจจัดแพลนเดทส่งให้แฟนได้เลย',
  origin: {
    name: 'MRT พระราม 9 (BL20)',
    shortName: 'MRT พระราม 9',
    subtitle: 'จุดเริ่มต้น · ทางออก 2 เชื่อมอุโมงค์เซ็นทรัล พระราม 9 & G Tower',
    lat: 13.75786,
    lng: 100.5653,
    mapUrl:
      'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29e8d08839e3d:0xaac9c5f9217557e0?entry=gemini&utm_source=gemini&utm_campaign=gem-default'
  },
  cafes: [
    {
      id: 'beans-rama9',
      kind: 'cafe',
      pinNumber: 1,
      name: 'BEANS Coffee Roaster Central Rama 9',
      thaiSubtitle: 'เซ็นทรัล พระราม 9 · เชื่อม MRT ทางออก 2',
      badge: 'คะแนนสูงสุด 4.9★ · กาแฟดี',
      badgeType: 'date',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.75875,
      lng: 100.5663,
      walkMins: 2,
      walkMeters: 140,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าอุโมงค์เชื่อมเข้าเซ็นทรัล พระราม 9 เดินขึ้นไปโซนร้านกาแฟเพียง 2 นาที',
      rating: 4.9,
      reviewCount: '14',
      hours: 'จ.-ศ. 08:30 - 21:30 | ส.-อา. 10:00 - 21:30 น.',
      priceRange: '90 - 180฿',
      minPrice: 90,
      address: 'Central Rama 9, 9/9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '064-586-1253',
      photo:
        'https://dineout.grab.com/_next/image?url=%2Fapi%2Fimage-proxy%3Furl%3Dhttps%253A%252F%252Fhuawei-food-cms.grab.com%252Fcompressed_webp%252Fmerchants%252F3-C7VGRYW1R3NZUA%252Fphotoexhibitiondetail%252F707f82f3d0534637bf95602343cf92a6_1789110087808705068.webp&w=3840&q=75',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29fda32ab69a5:0x38422a826448c3c?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'โรงคั่วกาแฟสเปเชียลตี้สุดเนี้ยบในเซ็นทรัล พระราม 9 เมล็ดกาแฟคัดคุณภาพดีมาก และ Pain au Chocolat หอมเนยละมุนจนได้รีวิว 4.9★',
      fullReview:
        'สาขาในเซ็นทรัล พระราม 9 ของโรงคั่วกาแฟสเปเชียลตี้ชื่อดังที่คัดเมล็ดคั่วเองอย่างพิถีพิถัน ไฮไลต์นอกจากกาแฟหอมนุ่มคือเพสตรี้ Pain au Chocolat ที่อบกรอบนอกนุ่มใน หอมเนยสดละมุนมาก',
      cozyTip:
        'สั่ง Pain au Chocolat อุ่นร้อนมาแบ่งกันกินคู่กับลาเต้เย็น บรรยากาศร้านคลีนๆ นั่งคุยกันได้เพลินมาก',
      signatureMenus: [
        { name: 'Pain au Chocolat เนยหอมกรอบ', price: '110฿' },
        { name: 'House Blend Iced Latte', price: '110฿' },
        { name: 'Specialty Single Origin', price: '140 - 180฿' }
      ],
      amenities: ['เชื่อม MRT', 'Specialty Coffee', 'เพสตรี้อบสด', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'seven-suns-rama9',
      kind: 'cafe',
      pinNumber: 2,
      name: 'Seven Suns (Central Rama 9)',
      thaiSubtitle: 'ชั้น G เซ็นทรัล พระราม 9',
      badge: 'มัทฉะมินิมอล · ขาวคลีน',
      badgeType: 'date',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.75842,
      lng: 100.5659,
      walkMins: 2,
      walkMeters: 130,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าห้างแล้วขึ้นบันไดเลื่อนมาชั้น G จะเห็นบาร์สีขาวสว่างเด่นชัด',
      rating: 4.8,
      reviewCount: '165',
      hours: 'ทุกวัน 10:45 - 21:30 น.',
      priceRange: '120 - 180฿',
      minPrice: 120,
      address: 'ชั้น G Central Rama 9, 9/9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '065-642-8893',
      photo: 'https://img.wongnai.com/p/400x0/2023/04/21/a01f7bf39a564db6b19760b8291f2592.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f246294b045:0x823ae04c2b0438d?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'บาร์มัทฉะโทนขาวพาสเทลมินิมอลสุดน่ารักกลางชั้น G ชงสดถ้วยต่อถ้วย กลิ่นมัทฉะแท้หอมนุ่มไม่ฝาด มีนมโอ๊ตและนมอัลมอนด์ให้เลือก',
      fullReview:
        'สวรรค์ของสายมัทฉะและโฮจิฉะ ตกแต่งโทนขาวมินิมอลสะอาดตาน่ารักมาก ชงมัทฉะเกรดพรีเมียมสดใหม่แก้วต่อแก้ว สามารถเลือกปรับระดับความหวานและเปลี่ยนเป็นนมโอ๊ตหรือนมอัลมอนด์ได้',
      cozyTip:
        'ถ้าแฟนเป็นสายมัทฉะต้องไม่พลาดแก้ว Signature Matcha หวานน้อย ถ่ายรูปคู่กับบาร์สีขาวของร้านขึ้นกล้องมาก',
      signatureMenus: [
        { name: 'Signature Matcha Latte', price: '135฿' },
        { name: 'Hojicha Oat Milk', price: '145฿' },
        { name: 'Yuzu Matcha สดชื่น', price: '150฿' }
      ],
      amenities: ['เชื่อม MRT', 'บาร์มัทฉะแท้', 'มีนมโอ๊ต/อัลมอนด์', 'โทนขาวมินิมอล']
    },
    {
      id: 'bearhouse-rama9',
      kind: 'cafe',
      pinNumber: 3,
      name: 'Bearhouse (Central Rama 9) Floor 3',
      thaiSubtitle: 'ชั้น 3 เซ็นทรัล พระราม 9',
      badge: 'ไข่มุกโมจิสด · 4.9★',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend', 'budget'],
      lat: 13.75888,
      lng: 100.56575,
      walkMins: 3,
      walkMeters: 160,
      walkNote: 'เข้าเซ็นทรัล พระราม 9 จาก MRT ทางออก 2 แล้วขึ้นบันไดเลื่อนมาที่ชั้น 3',
      rating: 4.9,
      reviewCount: '703',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: '95 - 160฿',
      minPrice: 95,
      address: 'ชั้น 3 Central Rama 9, 9/9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '065-149-9144',
      photo: 'https://img.wongnai.com/p/1920x0/2020/04/22/cc502908e69844d39c730df4d65c4c51.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f5faeeed6f1:0x938db3d0a482adf9?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ร้านชานมไข่มุกโมจิเจ้าดังที่สาขานี้รีวิวแน่นถึง 700+ คะแนน 4.9 ดาว ไข่มุกโมจิทำสดเคี้ยวหนึบ และชาองุ่นปั่นครีมชีสสดชื่นมาก',
      fullReview:
        'ร้านชานมไข่มุกโมจิสุดฮิตที่ปั้นไข่มุกสดจากข้าวไทยจนได้เนื้อนุ่มหนึบหอมละมุน นอกจากชานมเผือกโมจิและชานมอัสสัมแล้ว เมนูชาองุ่นปั่นครีมชีสก็สดชื่นถูกใจสายหวานสุดๆ',
      cozyTip:
        'แวะซื้อคนละแก้วก่อนเดินเล่นหรือเข้าโรงหนัง เมนูชาองุ่นปั่นครีมชีสหวาน 50% กำลังพอดีเลย',
      signatureMenus: [
        { name: 'ชานมไข่มุกโมจิสด', price: '105฿' },
        { name: 'Taro Mochi Milk Tea', price: '125฿' },
        { name: 'ชาองุ่นปั่นครีมชีส (Grape Frappe)', price: '140฿' }
      ],
      amenities: ['เชื่อม MRT', 'ไข่มุกโมจิทำสด', 'รีวิว 4.9★ (700+)', 'เปิดถึง 4 ทุ่ม']
    },
    {
      id: 'pacamara-rama9',
      kind: 'cafe',
      pinNumber: 4,
      name: 'Pacamara Coffee Roasters Central Rama 9',
      thaiSubtitle: 'เซ็นทรัล พระราม 9',
      badge: 'Specialty Bar · ขาวคลีน',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend', 'budget'],
      lat: 13.7583,
      lng: 100.56635,
      walkMins: 3,
      walkMeters: 150,
      walkNote: 'ออก MRT พระราม 9 ทางออก 2 เดินเข้าเซ็นทรัล พระราม 9 ใช้เวลาเดินประมาณ 3 นาที',
      rating: 4.3,
      reviewCount: '46',
      hours: 'ทุกวัน 10:00 - 21:30 น.',
      priceRange: '95 - 180฿',
      minPrice: 95,
      address: 'Central Rama 9, 9/9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '086-334-2184',
      photo: 'https://pacamaracoffee.com/sites/default/files/2023-07/rama2.png',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29ff8a3160d13:0xed264b43965f6249?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'บาร์กาแฟสีขาวสะอาดตาพร้อมเครื่องชงระดับโปร Slayer และ Kalita Dripper เมล็ดคั่วสดหอมกรุ่น มีมุมโต๊ะนั่งคุยกันสบายๆ กลางห้าง',
      fullReview:
        'โรงคั่วกาแฟคุณภาพที่ตกแต่งสาขานี้ด้วยโทนสีขาวมินิมอลคลีนตา จัดเต็มอุปกรณ์ระดับโปรทั้งเครื่อง Slayer, EK43 และบาร์ดริป Kalita เหมาะทั้งคอกาแฟตัวจริงและสายนั่งชิลล์',
      cozyTip:
        'ถ้าแฟนดื่มกาแฟจริงจัง แนะนำลองสั่งดริปจากเมล็ด Seasonal ส่วนอีกแก้วสั่ง Dirty มาจิบสลับกัน',
      signatureMenus: [
        { name: 'Signature Iced Latte', price: '105฿' },
        { name: 'Dirty Coffee นุ่มละมุน', price: '125฿' },
        { name: 'Filter Drip (Kalita)', price: '140 - 180฿' }
      ],
      amenities: ['เชื่อม MRT', 'เครื่องชง Slayer', 'บาร์ดริป Kalita', 'ที่นั่งสบาย']
    },
    {
      id: '1to2-gtower',
      kind: 'cafe',
      pinNumber: 5,
      name: '1:2 Coffee - G Tower',
      thaiSubtitle: 'ตึก G Tower · ติด MRT ทางออก 2',
      badge: 'ราคาน่ารัก · ลอฟท์สีขาว',
      badgeType: 'local',
      tags: ['mall', 'budget', 'cozy-date', 'weekend'],
      lat: 13.75735,
      lng: 100.56605,
      walkMins: 2,
      walkMeters: 140,
      walkNote: 'ออก MRT พระราม 9 ทางออก 2 เดินเชื่อมเข้าตึก G Tower ประมาณ 2 นาที',
      rating: 4.2,
      reviewCount: '71',
      hours: 'ทุกวัน 07:00 - 16:00 น.',
      priceRange: '55 - 100฿',
      minPrice: 55,
      address: 'G Tower, 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '080-293-0646',
      photo: 'https://img.wongnai.com/p/1920x0/2025/03/27/a251dd334eea4a34ae67c94bd38d515d.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f0013894171:0x5f7127013c994320?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คาเฟ่แบรนด์ดังจากเชียงรายในตึก G Tower สไตล์ลอฟท์สีขาวโปร่งสบาย เปิดเพลงแจ๊สคลอเบาๆ เครื่องดื่มดีเกินราคาเริ่มแค่ 55-60฿',
      fullReview:
        'คาเฟ่กว้างขวางตกแต่งสไตล์ลอฟท์สีขาวโปร่งสบายในตึก G Tower เปิดเพลงแจ๊สคลอบรรยากาศชิลล์มาก คุณภาพกาแฟและชาไทยเกินราคาไปไกล เริ่มต้นเพียง 55-60 บาท เหมาะกับเดทช่วงเช้า-บ่าย',
      cozyTip:
        'เหมาะมากสำหรับเดทช่วงสายวันเสาร์-อาทิตย์ คนจะไม่แน่นเท่าวันทำงาน นั่งฟังเพลงแจ๊สจิบกาแฟได้ชิลล์สุดๆ',
      signatureMenus: [
        { name: 'ชาไทยเย็นหอมเข้ม', price: '60฿' },
        { name: 'Iced Americano คั่วกลาง', price: '55฿' },
        { name: 'Matcha Latte / Cocoa Mint', price: '75 - 90฿' }
      ],
      amenities: ['ราคาน่ารัก <100฿', 'ลอฟท์สีขาวโปร่ง', 'เปิดเพลงแจ๊ส', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'minute-coffee-gtower',
      kind: 'cafe',
      pinNumber: 6,
      name: 'Minute Coffee G Tower Rama9',
      thaiSubtitle: 'ตึก G Tower พระราม 9',
      badge: 'ร้าน Local · กาแฟส้มสด',
      badgeType: 'local',
      tags: ['local', 'budget', 'weekend'],
      lat: 13.75705,
      lng: 100.56565,
      walkMins: 2,
      walkMeters: 150,
      walkNote: 'ออก MRT พระราม 9 ทางออก 2 เดินเชื่อมเข้าตึก G Tower เพียง 2 นาที',
      rating: 4.7,
      reviewCount: '50',
      hours: 'จ.-ศ. 07:00 - 15:00 | ส. 08:00 - 16:00 น. (ปิดวันอาทิตย์)',
      priceRange: '55 - 95฿',
      minPrice: 55,
      address: 'G Tower, 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '064-691-7989',
      photo:
        'https://res.cloudinary.com/dv6zo1qh3/image/upload/v1642483838/office-production/g_tower_29913721df.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f408400047f:0x4f328141713df9e9?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ร้านกาแฟโลคอลขวัญใจชาวตึก G Tower รีวิวสูงถึง 4.7★ เด่นเรื่องกาแฟส้มคั้นสดแท้ๆ และชาไทยราคามิตรภาพมาก',
      fullReview:
        'ร้านกาแฟโลคอลเล็กๆ ที่ลูกค้าประจำติดใจจนได้คะแนนรีวิวสูงถึง 4.7 ดาว จุดเด่นคือกาแฟส้มที่ใช้น้ำส้มคั้นสดแท้ๆ รสชาติสดชื่นลงตัวมาก แถมชาไทยและลาเต้ก็ราคาเริ่มต้นไม่ถึงร้อย',
      cozyTip:
        'ร้านเปิดวันเสาร์ด้วย (08:00 - 16:00) แวะซื้อกาแฟส้มสดถือเดินเล่นลานหน้าตึก G Tower รับลมตอนเช้าคือน่ารักมาก',
      signatureMenus: [
        { name: 'กาแฟส้มคั้นสด (Orange Coffee)', price: '75฿' },
        { name: 'ชาไทยเย็น', price: '60฿' },
        { name: 'Iced Latte คั่วกลาง', price: '65฿' }
      ],
      amenities: ['ร้าน Local', 'น้ำส้มคั้นสดแท้', 'ราคาน่ารัก <100฿', 'เปิดวันเสาร์']
    },
    {
      id: 'lonelydaybkk',
      kind: 'cafe',
      pinNumber: 7,
      name: 'Lonelydaybkk',
      thaiSubtitle: 'ชั้น G The 9th Towers ประตู B · เดิน 5 นาที',
      badge: 'Hidden Gem · 4.8★',
      badgeType: 'local',
      tags: ['local', 'cozy-date', 'budget'],
      lat: 13.7571,
      lng: 100.56735,
      walkMins: 5,
      walkMeters: 350,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินทะลุลานหลัง G Tower มาที่อาคาร The 9th Towers ประตู B ใช้เวลาประมาณ 5 นาที',
      rating: 4.8,
      reviewCount: '73',
      hours: 'จ.-ศ. 08:00 - 16:16 น. (ปิดเสาร์-อาทิตย์)',
      priceRange: '75 - 140฿',
      minPrice: 75,
      address: 'ชั้น G อาคารเดอะ ไนน์ ทาวเวอร์ส (ประตู B) ถ.พระราม 9 แขวงห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '085-565-5662',
      photo: 'https://www.bkkmenu.com/files/2018/06/Lonelyday-6.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f2a818b1c31:0xdccd56ecbbd73320?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ร้านกาแฟลับขวัญใจคอกาแฟย่านพระราม 9 ซ่อนตัวอยู่ชั้น G The 9th Towers เด่นเมนู Shakilato และเมล็ด Honduras พกแก้วมาลด 5฿',
      fullReview:
        'คาเฟ่ Specialty ไซส์กะทัดรัดที่ซ่อนตัวอยู่หน้าประตู B อาคาร The 9th Towers โดดเด่นด้วยเมนูซิกเนเจอร์ Shakilato กาแฟเขย่าฟองนุ่มละมุน, Matcha Lemon Fizz สดชื่น และเมล็ด Single Origin Honduras ที่หาดื่มยาก แถมพกแก้วมาเองลด 5 บาทด้วย',
      cozyTip:
        'ร้านเปิดเฉพาะจันทร์-ศุกร์ ปิดเวลาเก๋ๆ 16:16 น. เหมาะมากสำหรับวันลาพักร้อนหรือเดทมื้อกลางวันกับแฟน',
      signatureMenus: [
        { name: 'Shakilato กาแฟเขย่าฟองนุ่ม', price: '95฿' },
        { name: 'Matcha Lemon Fizz', price: '105฿' },
        { name: 'Single Origin Honduras', price: '120 - 140฿' }
      ],
      amenities: ['Hidden Gem', 'พกแก้วมาลด 5฿', 'เมล็ด Single Origin', 'รีวิว 4.8★']
    },
    {
      id: 'remory-cafe-rama9',
      kind: 'cafe',
      pinNumber: 8,
      name: 'Remory Cafe and Hangout Space',
      thaiSubtitle: 'ชั้น 2 เหนือ 7-Eleven คอนโด Ideo Rama 9-Asoke',
      badge: 'คาเฟ่ลับอบอุ่น · มีบอร์ดเกม',
      badgeType: 'date',
      tags: ['local', 'cozy-date', 'weekend', 'budget'],
      lat: 13.75645,
      lng: 100.5681,
      walkMins: 6,
      walkMeters: 450,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินเลียบถนนพระราม 9 ผ่าน G Tower มุ่งหน้าแยกพระราม 9-อโศก ประมาณ 6 นาที ขึ้นบันไดชั้น 2 เหนือ 7-Eleven',
      rating: 4.6,
      reviewCount: '79',
      hours: 'จ.-ศ. 09:00 - 18:00 | ส.-อา. 10:00 - 19:00 น.',
      priceRange: '90 - 220฿',
      minPrice: 90,
      address: 'ชั้น 2 อาคาร Ideo Rama 9-Asoke ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '098-526-9669',
      photo:
        'https://www.lemon8-app.com/seo/image?item_id=7479476640796639745&index=0&sign=49418d74049a823e2ef245cc909f9149',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f01abd447f3:0xe46892abe73fdce4?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คาเฟ่ลับโทนเหลืองอบอุ่นตัดไม้สุดโฮมมี่ ซ่อนตัวอยู่ชั้น 2 เหนือเซเว่น แต่งธีมคริสต์มาสน่ารัก มีอาหารจานเดียวและบอร์ดเกมให้เล่นเพียบ',
      fullReview:
        'คาเฟ่และพื้นที่แฮงเอาท์โทนเหลืองครีมและเฟอร์นิเจอร์ไม้แสนอบอุ่น ซ่อนตัวอยู่ชั้น 2 เหนือ 7-Eleven ช่วงเทศกาลแต่งธีมคริสต์มาสและปีใหม่น่ารักมาก มีทั้งเครื่องดื่มมัทฉะ อาหารจานเดียวอย่างข้าวแกงเขียวหวาน 169฿ Free Wi-Fi และคลังบอร์ดเกมให้เล่นด้วยกันแบบเพลินๆ',
      cozyTip:
        'ชวนแฟนมานั่งเล่นบอร์ดเกมสัก 1-2 เกมพร้อมสั่งมัทฉะและอาหารทานเล่น เป็นเดทบ่ายที่อบอุ่นและเป็นส่วนตัวสุดๆ',
      signatureMenus: [
        { name: 'Matcha Latte หอมละมุน', price: '105฿' },
        { name: 'ข้าวแกงเขียวหวานโฮมเมด', price: '169฿' },
        { name: 'โซนบอร์ดเกม & Hangout', price: 'สั่งเครื่องดื่มนั่งเล่นได้' }
      ],
      amenities: ['คาเฟ่ลับโฮมมี่', 'มีบอร์ดเกมเพียบ', 'Free Wi-Fi', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'peace-oriental-gtower',
      kind: 'cafe',
      pinNumber: 9,
      name: 'Peace Oriental Teahouse (G Tower)',
      thaiSubtitle: 'ชั้น G อาคาร G Tower · เชื่อม MRT ทางออก 2',
      badge: 'บาร์ชาเซนพรีเมียม · 4.7★',
      badgeType: 'date',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.75742,
      lng: 100.56625,
      walkMins: 2,
      walkMeters: 140,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เชื่อมเข้าตึก G Tower แล้วขึ้นบันไดเลื่อนมาชั้น G จะพบบาร์ชาไม้สไตล์เซนสุดสงบ',
      rating: 4.7,
      reviewCount: '420+',
      hours: 'ทุกวัน 07:00 - 21:00 น.',
      priceRange: '130 - 380฿',
      minPrice: 130,
      address: 'ชั้น G อาคาร G Tower ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '097-267-2626',
      photo: 'https://www.bkkmenu.com/files/sharer/peace-oriental-teahouse-rama-9.jpg',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Peace+Oriental+Teahouse+G+Tower+Rama+9',
      shortReview:
        'บาร์ชาสไตล์เซนระดับพรีเมียมใจกลาง G Tower มีโซน Tea Master Bar ชงชาจีนและมัทฉะเกรดพิธีการสดถ้วยต่อถ้วย บรรยากาศสงบอบอุ่นเหมาะนั่งคุยลึกซึ้ง',
      fullReview:
        'สาขา G Tower ของร้านชาตะวันออกชื่อดังที่ออกแบบพื้นที่ด้วยไม้สีอบอุ่นและแสงนวลสไตล์ญี่ปุ่น ไฮไลต์คือเคาน์เตอร์ Tea Master Bar ที่ชมการตีมัทฉะและชงชาเกียวคุโระแบบใกล้ชิด พร้อมไอศกรีมมัทฉะห่อถ่านไม้ไผ่ (Matcha Extremist) ที่เข้มข้นละลายในปาก',
      cozyTip:
        'สั่ง Matcha Extremist ไอศกรีมมัทฉะเข้มข้นมาแบ่งกันชิมคู่กับ Pastel Matcha อุ่นๆ มุมบาร์ไม้ถ่ายรูปแสงละมุนมาก',
      signatureMenus: [
        { name: 'Pastel Matcha นุ่มละมุน', price: '145฿' },
        { name: 'Matcha Extremist ไอศกรีมถ่าน', price: '285฿' },
        { name: 'Clear Matcha / Gyokuro Set', price: '160 - 380฿' }
      ],
      amenities: ['เชื่อม MRT ทางออก 2', 'Tea Master Bar', 'มัทฉะเกรดพิธีการ', 'บรรยากาศสงบ']
    },
    {
      id: 'mini-oriental-gtower',
      kind: 'cafe',
      pinNumber: 10,
      name: 'mini ミニ oriental speedbar (G Tower)',
      thaiSubtitle: 'ชั้น G อาคาร G Tower · เครือ Peace Tea',
      badge: 'ชาพรีเมียมราคาเบา · <100฿',
      badgeType: 'local',
      tags: ['mall', 'budget', 'cozy-date', 'weekend'],
      lat: 13.75752,
      lng: 100.56612,
      walkMins: 2,
      walkMeters: 145,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินเชื่อมเข้า G Tower ขึ้นชั้น G ร้านอยู่โซนสปีดบาร์โทนมินิมอลอบอุ่น',
      rating: 4.7,
      reviewCount: '290+',
      hours: 'จ.-ศ. 07:00 - 17:00 | ส.-อา. 09:00 - 17:00 น.',
      priceRange: '65 - 120฿',
      minPrice: 65,
      address: 'ชั้น G อาคาร G Tower ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '097-267-2626',
      photo:
        'https://ak-d.tripcdn.com/images/1mi72224x94d5i4q60370_R_600_400_R5_Q90.jpg?proc=source/trip',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=mini+oriental+speedbar+G+Tower+Rama+9',
      shortReview:
        'แบรนด์น้องในเครือ Peace Oriental Teahouse ที่ยกคุณภาพมัทฉะและโฮจิฉะแท้มาเสิร์ฟในราคาน่ารักเริ่ม 65฿ พร้อมขนมโดรายากิและพุดดิ้งญี่ปุ่น',
      fullReview:
        'สปีดบาร์ชาญี่ปุ่นสไตล์มินิมอลที่ทำรสชาติชาพรีเมียมให้เข้าถึงง่ายในทุกวัน ชงไวหอมเข้มข้นทั้ง Pastel Houjicha, Clear Matcha และ Matcha Latte โดยยังคงมาตรฐานใบชาจาก Peace พร้อมขนมทานเล่นน่ารักอย่างโดรายากิไส้ถั่วแดงและพุดดิ้งชาเขียว',
      cozyTip:
        'เหมาะแวะซื้อ Pastel Houjicha และโดรายากิคนละชิ้นถือเดินเล่นลานหน้า G Tower ช่วงสายวันหยุด',
      signatureMenus: [
        { name: 'Pastel Houjicha หอมคั่ว', price: '75฿' },
        { name: 'Pastel Matcha Latte', price: '85฿' },
        { name: 'โดรายากิ / พุดดิ้งญี่ปุ่น', price: '65 - 95฿' }
      ],
      amenities: ['เชื่อม MRT ทางออก 2', 'ราคาน่ารัก <100฿', 'ชาแท้เครือ Peace', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'drip-and-drop-gtower',
      kind: 'cafe',
      pinNumber: 11,
      name: 'DRIP & DROP COFFEE SUPPLY',
      thaiSubtitle: 'ชั้น B อาคาร G Tower · เชื่อม MRT ทางออก 2',
      badge: 'Specialty Drip · เปิดถึง 4 ทุ่ม',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend', 'budget'],
      lat: 13.75718,
      lng: 100.56598,
      walkMins: 2,
      walkMeters: 120,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินตามทางเชื่อมใต้ดินเข้าชั้น B อาคาร G Tower จะเห็นร้านกาแฟโทนเท่โปร่งสบาย',
      rating: 4.5,
      reviewCount: '185',
      hours: 'ทุกวัน 07:00 - 22:00 น.',
      priceRange: '75 - 160฿',
      minPrice: 75,
      address: 'ชั้น B อาคาร G Tower ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '081-989-9942',
      photo: 'https://www.bkkmenu.com/files/sharer/drip-and-drop-coffee-supply-bangkok.jpg',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=DRIP+AND+DROP+COFFEE+SUPPLY+G+Tower+Rama+9',
      shortReview:
        'สเปเชียลตี้คอฟฟี่บาร์บรรยากาศโปร่งโล่งชั้น B ตึก G Tower คัดเมล็ดดริปหลายแหล่งและเปิดยาวถึง 4 ทุ่ม เหมาะแวะจิบทั้งเช้าและเย็น',
      fullReview:
        'คาเฟ่สไตล์โมเดิร์นคลีนสำหรับสายกาแฟดริปและเอสเพรสโซในชั้นใต้ดิน G Tower มีเมล็ดกาแฟคั่วอ่อนถึงคั่วเข้มให้เลือกตามสไตล์ พร้อมเมนู Cold Brew และ Dirty ที่รสกลมกล่อม จุดเด่นคือเปิดยาวตั้งแต่ 7 โมงเช้าถึง 4 ทุ่มทุกวัน',
      cozyTip:
        'ถ้าอยากหาคาเฟ่นั่งพักคุยกันหลังเลิกงานช่วงค่ำ ร้านนี้เปิดยาวถึง 22:00 น. และเชื่อมตรง MRT กลับบ้านง่ายมาก',
      signatureMenus: [
        { name: 'Hand Drip Single Origin', price: '110 - 150฿' },
        { name: 'Iced Latte / Flat White', price: '85฿' },
        { name: 'Dirty Coffee เข้มนุ่ม', price: '110฿' }
      ],
      amenities: ['เชื่อม MRT ใต้ดิน', 'เปิดถึง 4 ทุ่ม', 'เมล็ดดริปหลากหลาย', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'alto-coffee-rama9',
      kind: 'cafe',
      pinNumber: 12,
      name: 'Alto Coffee Roasters (Central Rama 9)',
      thaiSubtitle: 'ชั้น B เซ็นทรัล พระราม 9 · โซนทางเชื่อม MRT',
      badge: 'กาแฟคั่วหอม & วาฟเฟิล',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend', 'budget'],
      lat: 13.75825,
      lng: 100.56585,
      walkMins: 2,
      walkMeters: 125,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าชั้น B เซ็นทรัล พระราม 9 ร้านตั้งอยู่โซนทางเชื่อมฝั่งตึก G Tower',
      rating: 4.4,
      reviewCount: '130+',
      hours: 'ทุกวัน 10:00 - 21:30 น.',
      priceRange: '90 - 180฿',
      minPrice: 90,
      address: 'ชั้น B Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-160-3460',
      photo: 'https://itin-dev.wanderlogstatic.com/freeImage/GOJx1IQS56gOeKF0el0JSrVCTlzHVOV8',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Alto+Coffee+Roasters+Central+Rama+9',
      shortReview:
        'ร้านกาแฟคั่วเองแบรนด์ไทยสุดอบอุ่นชั้น B เซ็นทรัล พระราม 9 เด่นเรื่องกาแฟนมเนียนนุ่ม ครอฟเฟิลและวาฟเฟิลอบหอมกรุ่น',
      fullReview:
        'Alto Coffee Roasters สาขาเซ็นทรัล พระราม 9 ตกแต่งโทนไม้อบอุ่นสบายตา เหมาะมานั่งพักขาหลังเดินช้อปปิ้ง เสิร์ฟกาแฟคั่วพิเศษสูตรเฉพาะของร้านคู่กับขนมอบสดอย่างวาฟเฟิลและครัวซองต์ที่ทานคู่กาแฟได้ลงตัว',
      cozyTip:
        'ลองสั่ง Iced Caramel Macchiato หรือ Dirty คู่กับวาฟเฟิลอบร้อน เป็นจุดเริ่มเดทง่ายๆ ทันทีที่ก้าวออกจาก MRT',
      signatureMenus: [
        { name: 'Alto Signature Iced Latte', price: '105฿' },
        { name: 'Cold Brew Yuzu', price: '125฿' },
        { name: 'Waffle & Bakery สดใหม่', price: '95 - 150฿' }
      ],
      amenities: ['เชื่อม MRT ทางออก 2', 'ที่นั่งสบายในห้าง', 'ขนมอบสด', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'nose-tea-rama9',
      kind: 'cafe',
      pinNumber: 13,
      name: 'Nose Tea (Central Rama 9)',
      thaiSubtitle: 'ชั้น 6 เซ็นทรัล พระราม 9 · หน้า Sushiro',
      badge: 'ชาชีสเจ้าดัง · 4.8★',
      badgeType: 'date',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.75865,
      lng: 100.56618,
      walkMins: 3,
      walkMeters: 170,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าเซ็นทรัล พระราม 9 ขึ้นลิฟต์หรือบันไดเลื่อนไปชั้น 6 บริเวณหน้าร้าน Sushiro',
      rating: 4.8,
      reviewCount: '540+',
      hours: 'ทุกวัน 10:00 - 21:30 น.',
      priceRange: '110 - 165฿',
      minPrice: 110,
      address: 'ชั้น 6 Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '095-924-5695',
      photo: 'https://img.wongnai.com/p/1920x0/2025/03/27/4b7ec58b29f544358d2bb9b3b2d018e6.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nose+Tea+Central+Rama+9',
      shortReview:
        'ร้านชานมและชาผลไม้ปั่นครีมชีสสุดฮิตชั้น 6 เซ็นทรัล พระราม 9 ครีมชีสเนื้อเนียนเค็มมันกำลังดี เข้ากับชาองุ่นและชานมซิกเนเจอร์สุดๆ',
      fullReview:
        'Nose Tea ขวัญใจสายชานมครีมชีสที่มีจุดเด่นเป็นซิกเนเจอร์ครีมชีสสูตรพิเศษรสกลมกล่อมไม่เลี่ยน ท็อปลงบนชานมหอมเข้มข้น ชาลิ้นจี่ หรือชาองุ่นปั่นสดชื่น สาขาชั้น 6 เซ็นทรัล พระราม 9 อยู่ใกล้โซนร้านอาหาร แวะซื้อดื่มต่อหลังมื้ออร่อยได้พอดี',
      cozyTip:
        'เมนูแนะนำคู่รัก: แก้วหนึ่งสั่ง Nose Tea Signature หวาน 50% อีกแก้วสั่งชาองุ่นปั่นครีมชีส เอามาชิมสลับกันฟินมาก',
      signatureMenus: [
        { name: 'Nose Tea Signature ชานมครีมชีส', price: '120฿' },
        { name: 'ชาองุ่นปั่นครีมชีส (Grape Tea)', price: '145฿' },
        { name: 'ชาลิ้นจี่ / ชาส้มครีมชีส', price: '135 - 150฿' }
      ],
      amenities: ['เชื่อม MRT', 'ครีมชีสสูตรเด็ด', 'อยู่ชั้น 6 โซนร้านอาหาร', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'chagee-rama9',
      kind: 'cafe',
      pinNumber: 14,
      name: 'CHAGEE (Central Rama 9)',
      thaiSubtitle: 'ชั้น 7 เซ็นทรัล พระราม 9 · โซนโรงหนัง & ร้านอาหาร',
      badge: 'ชานมใบชาพรีเมียม · หอมละมุน',
      badgeType: 'date',
      tags: ['mall', 'cozy-date', 'weekend', 'budget'],
      lat: 13.75872,
      lng: 100.56602,
      walkMins: 3,
      walkMeters: 175,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าเซ็นทรัล พระราม 9 ขึ้นไปชั้น 7 โซนเดียวกับโรงภาพยนตร์และร้านอาหาร',
      rating: 4.7,
      reviewCount: '380+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: '95 - 150฿',
      minPrice: 95,
      address: 'ชั้น 7 Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-103-5999',
      photo: 'https://media.timeout.com/images/106444175/image.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=CHAGEE+Central+Rama+9',
      shortReview:
        'แบรนด์ชานมใบชาแท้จากยูนนานสุดฮิตบนชั้น 7 เซ็นทรัล พระราม 9 กลิ่นชามะลิและอู่หลงหอมฟุ้ง เบาสบายไม่หนักครีมเทียม แพ็กเกจจิ้งหรูน่าถ่ายรูป',
      fullReview:
        'CHAGEE โดดเด่นด้วยชานมสดที่สกัดจากใบชาเต็มใบแท้ๆ ผสมกับนมสดเกรดพรีเมียม ให้กลิ่นหอมดอกไม้ธรรมชาติอย่าง BO·YA Jasmine Green Milk Tea และ Da Hong Pao ดื่มแล้วสดชื่นไม่เลี่ยน แถมร้านตกแต่งหรูหราอบอุ่นเหมาะแวะพักก่อนดูหนังที่ชั้น 7',
      cozyTip:
        'สั่ง BO·YA Jasmine Green Milk Tea หวานน้อย 30% หอมกลิ่นดอกมะลิชัดมาก แถมแก้วลายสวยถือถ่ายรูปคู่กับแฟนได้เลย',
      signatureMenus: [
        { name: 'BO·YA Jasmine Green Milk Tea', price: '105฿' },
        { name: 'Da Hong Pao Milk Tea', price: '115฿' },
        { name: 'White Peach Oolong Milk Tea', price: '115฿' }
      ],
      amenities: ['เชื่อม MRT', 'ชานมใบชาแท้', 'ใกล้โรงหนังชั้น 7', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'kyo-roll-en-rama9',
      kind: 'cafe',
      pinNumber: 15,
      name: 'Kyo Roll En (Central Rama 9)',
      thaiSubtitle: 'ชั้น 7 เซ็นทรัล พระราม 9 · ขนมหวานสไตล์เกียวโต',
      badge: 'โรลเค้ก & ซอฟต์ครีมเกียวโต',
      badgeType: 'date',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.75862,
      lng: 100.5659,
      walkMins: 3,
      walkMeters: 170,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าเซ็นทรัล พระราม 9 ขึ้นไปชั้น 7 โซนร้านอาหารและของหวาน',
      rating: 4.5,
      reviewCount: '310+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: '135 - 290฿',
      minPrice: 135,
      address: 'ชั้น 7 Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-160-3828',
      photo: 'https://img.wongnai.com/p/1920x0/2018/06/04/8156e1a74ad044cb9f046b1b7865eefb.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kyo+Roll+En+Central+Rama+9',
      shortReview:
        'คาเฟ่ขนมหวานญี่ปุ่นสไตล์เกียวโตสุดละมุนบนชั้น 7 เด่นเรื่องโรลเค้กถ่านไม้ไผ่ ซอฟต์ครีมมัทฉะทูโทน และพาร์เฟต์เกียวโตสำหรับแชร์กัน 2 คน',
      fullReview:
        'ร้านของหวานสไตล์ญี่ปุ่นที่เหมาะกับเดทหวานๆ เป็นที่สุด มีทั้งเซ็ตโรลเค้กถ่านไม้ไผ่ครีมสดเสิร์ฟคู่ซอฟต์ครีมมัทฉะอูจิและถ่านไม้ไผ่ พุดดิ้งญี่ปุ่น และคากิโกริสไตล์เกียวโต บรรยากาศโต๊ะไม้ญี่ปุ่นอบอุ่นนั่งคุยสบาย',
      cozyTip:
        'สั่งเซ็ต Kyo Roll Set ที่มีทั้งโรลเค้ก ซอฟต์ครีม และวาราบิโมจิ มาตักแบ่งกัน 2 คนหลังมื้อเย็นคือกำลังพอดีไม่หวานเกินไป',
      signatureMenus: [
        { name: 'Kyo Roll Set (โรลเค้ก + ซอฟต์ครีม)', price: '195฿' },
        { name: 'Sumi & Matcha Soft Cream', price: '135฿' },
        { name: 'Anmitsu / Kyoto Parfait', price: '215 - 265฿' }
      ],
      amenities: ['เชื่อม MRT', 'ขนมหวานญี่ปุ่นแท้', 'โต๊ะนั่งเดทสบาย', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'amor-bangkok-rama9',
      kind: 'cafe',
      pinNumber: 16,
      name: 'Amor Bangkok (Central Rama 9)',
      thaiSubtitle: 'ชั้น B เซ็นทรัล พระราม 9 · เครปเค้กเนื้อนุ่ม',
      badge: 'เค้กราคาน่ารัก · 4.6★',
      badgeType: 'mall',
      tags: ['mall', 'budget', 'cozy-date', 'weekend'],
      lat: 13.75835,
      lng: 100.5661,
      walkMins: 2,
      walkMeters: 135,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินเชื่อมเข้าชั้น B เซ็นทรัล พระราม 9 โซนเบเกอรีและของหวาน',
      rating: 4.6,
      reviewCount: '240+',
      hours: 'ทุกวัน 10:00 - 21:30 น.',
      priceRange: '85 - 150฿',
      minPrice: 85,
      address: 'ชั้น B Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-160-3880',
      photo: 'https://img.wongnai.com/p/1920x0/2018/04/25/9b835e9070a544cb87be084f270febd7.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Amor+Bangkok+Central+Rama+9',
      shortReview:
        'ร้านเค้กขวัญใจคนรักเครปเค้กในชั้น B เซ็นทรัล พระราม 9 เครปเค้กหลายสิบชั้นราดซอสสตรอว์เบอร์รี เค้กชาไทย และบานอฟฟี่อร่อยคุ้มราคาไม่ถึงร้อย',
      fullReview:
        'Amor Bangkok คือร้านเค้กโฮมเมดคุณภาพเกินราคาที่หลายคนหลงรัก จุดเด่นคือมิลล์เครปเค้กแป้งบางครีมนุ่มเบา เค้กชาไทยครีมหอมเข้มข้น และช็อกโกแลตหน้านิ่มที่ราคาเริ่มต้นเพียง 85 - 110 บาท เหมาะซื้อเค้กน่ารักๆ มาแบ่งกันทานในเดทแบบสบายกระเป๋า',
      cozyTip:
        'แนะนำมิลล์เครปเค้กราดซอสสตรอว์เบอร์รีเปรี้ยวอมหวานคู่กับเค้กชาไทย สั่ง 2 ชิ้นงบแค่สองร้อยนิดๆ อร่อยฟินมาก',
      signatureMenus: [
        { name: 'Mille Crepe Cake ซอสสตรอว์เบอร์รี', price: '105฿' },
        { name: 'Thai Tea Crepe Cake', price: '105฿' },
        { name: 'Banoffee Pie / Chocolate Cake', price: '85 - 115฿' }
      ],
      amenities: ['เชื่อม MRT ทางออก 2', 'เค้กราคาน่ารัก <100฿', 'เครปเค้กเนื้อเนียน', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'starbucks-rama9',
      kind: 'cafe',
      pinNumber: 17,
      name: 'Starbucks Central Rama 9',
      thaiSubtitle: 'ชั้น 1 เซ็นทรัล พระราม 9 · มุมกระจกวิวแยกพระราม 9',
      badge: 'นั่งคุยยาวสบาย · วิวเมือง',
      badgeType: 'mall',
      tags: ['mall', 'cozy-date', 'weekend'],
      lat: 13.75852,
      lng: 100.56565,
      walkMins: 2,
      walkMeters: 130,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เข้าห้างแล้วขึ้นบันไดเลื่อนมาชั้น 1 ฝั่งถนนรัชดาภิเษก-พระราม 9',
      rating: 4.5,
      reviewCount: '920+',
      hours: 'ทุกวัน 08:00 - 22:00 น.',
      priceRange: '125 - 220฿',
      minPrice: 125,
      address: 'ชั้น 1 Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-160-3477',
      photo:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Starbucks%20RCR%20ICONSIAM%2020210212.jpg?width=1000',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Starbucks+Central+Rama+9',
      shortReview:
        'จุดนัดเจอยอดฮิตชั้น 1 เซ็นทรัล พระราม 9 โซฟานุ่มกว้างขวาง มุมกระจกมองวิวแยกพระราม 9 เหมาะมานั่งรอแฟน วางแผนทริป หรือจิบเครื่องดื่มซีซันนอล',
      fullReview:
        'สาขาหลักชั้น 1 ของเซ็นทรัล พระราม 9 ที่มีพื้นที่นั่งหลากหลายทั้งโซฟาคู่รัก โต๊ะบาร์ริมกระจก และปลั๊กไฟครบครัน เปิดตั้งแต่ 8 โมงเช้าถึง 4 ทุ่ม เหมาะเป็นจุดนัดพบก่อนเริ่มเดินเที่ยวหรือแวะนั่งพักคุยกันยาวๆ แบบไม่ต้องรีบ',
      cozyTip:
        'มาช่วงเช้าวันเสาร์-อาทิตย์ 08:30 - 10:00 น. โซนริมกระจกแสงสวยและเงียบสงบมากก่อนห้างเปิดเต็มรูปแบบ',
      signatureMenus: [
        { name: 'Iced Shaken Espresso / Pure Matcha', price: '145 - 165฿' },
        { name: 'Caramel Macchiato ร้อน/เย็น', price: '150฿' },
        { name: 'Skinny Blueberry Muffin / Croissant', price: '95 - 135฿' }
      ],
      amenities: ['เชื่อม MRT', 'เปิดเช้า 08:00 น.', 'โซฟานุ่มนั่งสบาย', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'cafe-lappartement-ratchada3',
      kind: 'cafe',
      pinNumber: 18,
      name: "Cafe L'appartement (ซอยรัชดา 3)",
      thaiSubtitle: 'ซอยรัชดาภิเษก 3 แยก 5 · สไตล์อพาร์ตเมนต์ปารีส',
      badge: 'ฟีลปารีส · ถ่ายรูปสวยมาก',
      badgeType: 'date',
      tags: ['local', 'cozy-date', 'weekend'],
      lat: 13.76065,
      lng: 100.5624,
      walkMins: 7,
      walkMeters: 550,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 1 เดินเข้าซอยรัชดาภิเษก 3 (ซอยสถานทูตจีน) ไปยังแยก 5 ประมาณ 7 นาที หรือนั่งวิน 15฿',
      rating: 4.7,
      reviewCount: '210+',
      hours: 'อ.-อา. 09:00 - 17:30 น. (ปิดวันจันทร์)',
      priceRange: '110 - 220฿',
      minPrice: 110,
      address: 'ซอยรัชดาภิเษก 3 แยก 5 แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '092-624-9641',
      photo:
        'https://ak-d.tripcdn.com/images/1mi2x224x8yfxyyz1E44A_R_600_400_R5_Q90.jpg?proc=source/trip',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Cafe+L+appartement+Ratchada+3+Bangkok',
      shortReview:
        'คาเฟ่ลับสไตล์อพาร์ตเมนต์ปารีสในซอยรัชดา 3 ตกแต่งโทนครีมทองหรูละมุน มุมเตาผิงและหน้าต่างฝรั่งเศสถ่ายรูปคู่แฟนสวยเหมือนบินไปยุโรป',
      fullReview:
        'โฮมคาเฟ่สุดโรแมนติกที่ซ่อนตัวในซอยรัชดา 3 แยก 5 ออกแบบจำลองห้องนั่งเล่นอพาร์ตเมนต์ยุโรปสุดคลาสสิก มีทั้งโคมไฟแชนเดอเลียร์ ดอกไม้แห้ง และมุมหน้าต่างรับแสงธรรมชาติ เสิร์ฟกาแฟ Dirty หอมนุ่มและเค้กนมสดฮอกไกโดโฮมเมดเนื้อละมุน',
      cozyTip:
        'แนะนำแต่งตัวโทนครีม ขาว หรือพาสเทลมาช่วง 10:00 - 12:00 น. แสงธรรมชาติส่องผ่านม่านลูกไม้ถ่ายรูปพอร์ตเทรตให้แฟนสวยละมุนมาก',
      signatureMenus: [
        { name: 'Dirty Coffee สูตรบ้านร้าน', price: '130฿' },
        { name: 'Hokkaido Milk Cake เนื้อนุ่ม', price: '155฿' },
        { name: 'Rose Lychee Soda สดชื่น', price: '115฿' }
      ],
      amenities: ['คาเฟ่ลับซอยรัชดา 3', 'สไตล์ปารีสมุมถ่ายรูปเพียบ', 'เค้กโฮมเมด', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: '22sep-cafe-ratchada3',
      kind: 'cafe',
      pinNumber: 19,
      name: '22 Sep. Cafe & Space',
      thaiSubtitle: 'ซอยรัชดาภิเษก 3 แยก 4 · ดีไซน์สีเหลืองสดใส',
      badge: 'เปิดดึก ศ.-อา. · มุมน่ารัก',
      badgeType: 'date',
      tags: ['local', 'cozy-date', 'weekend', 'budget'],
      lat: 13.76015,
      lng: 100.56295,
      walkMins: 6,
      walkMeters: 480,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 1 เดินเข้าซอยรัชดาภิเษก 3 ไปยังแยก 4 ประมาณ 6 นาที ร้านโทนเหลืองพาสเทลสังเกตง่ายมาก',
      rating: 4.6,
      reviewCount: '160+',
      hours: 'จ.-พฤ. 10:00 - 19:00 | ศ.-อา. 10:00 - 22:00 น.',
      priceRange: '85 - 190฿',
      minPrice: 85,
      address: 'ซอยรัชดาภิเษก 3 แยก 4 แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '095-951-2209',
      photo:
        'https://visitamanta.com/wp-content/uploads/2023/12/cafe-ratchada-rama-9-feel-good-beautiful-photos.jpg',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=22+Sep+Cafe+and+Space+Ratchada+3',
      shortReview:
        'คาเฟ่และแฮงเอาท์สเปซสไตล์ Neotenic Design โทนสีเหลืองสดใสสุดคิ้วท์ในซอยรัชดา 3 ขนมและเครื่องดื่มน่ารัก แถมศุกร์-อาทิตย์เปิดยาวถึง 4 ทุ่ม',
      fullReview:
        'คาเฟ่สุดสดใสที่ผสมผสานงานดีไซน์โค้งมนสไตล์เกาหลี-Neotenic เข้ากับพื้นที่นั่งเล่นและ Co-working Space อย่างลงตัว ทุกมุมมีลูกเล่นสีสันอบอุ่นถ่ายรูปสนุก เครื่องดื่มเริ่มต้นไม่ถึงร้อย พร้อมเบเกอรีโฮมเมดและโซนชั้นบนให้นั่งคุยสบายๆ',
      cozyTip:
        'คืนวันศุกร์-อาทิตย์ร้านเปิดถึง 22:00 น. เหมาะเป็นคาเฟ่เดทยามเย็นที่ไม่ต้องรีบกลับแถมคนไม่พลุกพล่านเท่าในห้าง',
      signatureMenus: [
        { name: 'Yuzu Espresso Sparkle', price: '110฿' },
        { name: '22 Sep Signature Latte', price: '95฿' },
        { name: 'Croffle & Homemade Cake', price: '110 - 165฿' }
      ],
      amenities: ['ร้าน Local ซอยรัชดา 3', 'ราคาน่ารัก <100฿', 'ศ.-อา. เปิดถึง 4 ทุ่ม', 'Free Wi-Fi']
    },
    {
      id: 'pressed-cafe-rama9',
      kind: 'cafe',
      pinNumber: 20,
      name: 'PRESSED CAFE (พระราม 9 ซอย 7)',
      thaiSubtitle: 'พระราม 9 ซอย 7 · ใกล้แยก อสมท.',
      badge: 'Loft Minimal · DIY ช็อกโกแลต',
      badgeType: 'local',
      tags: ['local', 'cozy-date', 'weekend', 'budget'],
      lat: 13.75495,
      lng: 100.5712,
      walkMins: 10,
      walkMeters: 780,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินเลียบถนนพระราม 9 ผ่านแยก อสมท. เข้าซอยพระราม 9 ซอย 7 ประมาณ 10 นาที (หรือนั่งวิน 20฿)',
      rating: 4.6,
      reviewCount: '310+',
      hours: 'จ.-ศ. 08:00 - 17:00 | ส.-อา. 09:00 - 17:00 น.',
      priceRange: '80 - 155฿',
      minPrice: 80,
      address: 'พระราม 9 ซอย 7 (ใกล้แยก อสมท.) แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '096-883-5016',
      photo: 'https://www.bkkmenu.com/files/sharer/pressed-cafe.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=PRESSED+CAFE+Rama+9+Soi+7',
      shortReview:
        'คาเฟ่ลอฟต์มินิมอลโทนเทาดำสุดคูลย่านพระราม 9 ซอย 7 แสงแดดลอดมู่ลี่ถ่ายรูปเท่มาก เด่นเมนู Milk Chocolate D.I.Y. ให้บีบช็อกโกแลตเองสนุกๆ',
      fullReview:
        'PRESSED CAFE โดดเด่นด้วยงานตกแต่งโทนขาว-เทา-ดำสุดมินิมอลที่มีลูกเล่นแสงเงาผ่านบานเกล็ดสวยงามมาก นอกจากกาแฟ AeroPress และ Grey Matcha ที่ผสมชาร์โคลเอสเพรสโซกับมัทฉะอูจิแล้ว ไฮไลต์ที่คู่รักชอบสั่งถ่ายวิดีโอคือเซ็ต Milk Chocolate D.I.Y. ที่ให้บีบซอสช็อกโกแลตเข้มข้นลงแก้วนมสดด้วยตัวเอง',
      cozyTip:
        'สั่ง Milk Chocolate D.I.Y. และ Grey Matcha มานั่งมุมริมหน้าต่างมู่ลี่ช่วงบ่ายสอง แสงเงาพาดสวยมากจนเหมือนอยู่คาเฟ่โซล',
      signatureMenus: [
        { name: 'Milk Chocolate D.I.Y. Set', price: '125฿' },
        { name: 'Grey Matcha (Charcoal + Uji Matcha)', price: '135฿' },
        { name: 'Summer Garden Elderflower Soda', price: '95฿' }
      ],
      amenities: ['ร้าน Local', 'เมนู D.I.Y. ถ่ายรูปสนุก', 'ราคาน่ารัก <100฿', 'เปิดเสาร์-อาทิตย์']
    },
    {
      id: 'phil-coffee-rama9',
      kind: 'cafe',
      pinNumber: 21,
      name: 'Phil Coffee Co. (พระราม 9)',
      thaiSubtitle: 'ย่านพระราม 9 (ซอยเสรี 7) · บ้านวินเทจเปิดเพลงแจ๊ส',
      badge: 'Specialty บ้านวินเทจ · 4.8★',
      badgeType: 'local',
      tags: ['local', 'cozy-date', 'weekend'],
      lat: 13.7498,
      lng: 100.5948,
      walkMins: 12,
      walkMeters: 2800,
      walkNote:
        'จาก MRT พระราม 9 ต่อแท็กซี่หรือวินมอเตอร์ไซค์เลียบถนนพระราม 9 มุ่งหน้าซอยเสรี 7 ประมาณ 10-12 นาที',
      rating: 4.8,
      reviewCount: '260+',
      hours: 'ทุกวัน 09:00 - 18:00 น.',
      priceRange: '100 - 220฿',
      minPrice: 100,
      address: 'ซอยเสรี 7 ถ.พระราม 9 แขวงสวนหลวง เขตสวนหลวง กรุงเทพมหานคร 10250',
      phone: '097-282-9879',
      photo:
        'https://ak-d.tripcdn.com/images/1mi46224x91j0jdeiF428_R_600_400_R5_Q90.jpg?proc=source/trip',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Phil+Coffee+Co+Rama+9+Bangkok',
      shortReview:
        'โรงคั่วกาแฟในบ้านวินเทจสองชั้นสุดโฮมมี่ย่านพระราม 9 เปิดเพลงแจ๊สคลอเบาๆ กาแฟคั่วเองระดับท็อปและครัวซองต์อัลมอนด์หอมเนยละมุน',
      fullReview:
        'Phil Coffee Co. สาขาพระราม 9 รีโนเวตบ้านพักอาศัยวินเทจให้กลายเป็นคาเฟ่สองชั้นแสนอบอุ่น รายล้อมด้วยต้นไม้และแสงธรรมชาติ พร้อมเสียงเพลงแจ๊สชวนผ่อนคลาย เมล็ดกาแฟคั่วเองมีให้เลือกทั้ง Dirty ละมุนลิ้นและฟิลเตอร์ซิงเกิลออริจิน ทานคู่ครัวซองต์อัลมอนด์อบสดใหม่คือสวรรค์ของวันหยุด',
      cozyTip:
        'เหมาะเป็นจุดหนีความวุ่นวายจากห้างช่วงบ่ายวันเสาร์-อาทิตย์ ขึ้นไปนั่งชั้น 2 ริมหน้าต่างไม้ ฟังเพลงแจ๊สคุยกันได้ยาวๆ',
      signatureMenus: [
        { name: 'Phil Signature Dirty Latte', price: '130฿' },
        { name: 'Single Origin Filter Drip', price: '140 - 180฿' },
        { name: 'Almond Croissant อบสด', price: '135฿' }
      ],
      amenities: ['บ้านวินเทจอบอุ่น', 'เปิดเพลงแจ๊ส', 'เมล็ดคั่วเอง', 'เปิดเสาร์-อาทิตย์']
    },
    ...BL20_LOCAL_CAFES
  ],
  strolls: [
    {
      id: 'central-rama9-stroll',
      kind: 'stroll',
      pinNumber: '★1',
      name: 'เซ็นทรัล พระราม 9 (Central Rama 9)',
      thaiSubtitle: 'ทางออก 2 อุโมงค์เชื่อมเข้าชั้น B โดยตรง',
      badge: 'เชื่อม MRT · ไฟปีใหม่ 2027',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.75859,
      lng: 100.56609,
      walkMins: 2,
      walkMeters: 120,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินตามทางเชื่อมใต้ดินเข้าห้างชั้น B ได้ทันที ไม่ต้องตากแดดหรือฝน',
      rating: 4.5,
      reviewCount: '31,600+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: 'เข้าฟรี (กิน-ช้อป 60 - 500฿)',
      minPrice: 0,
      address: '9/9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-103-5999',
      photo:
        'https://motionarray.imgix.net/motion-array-3167098-MkjgCOutoA-high_0014.jpg?w=660&q=60&fit=max&auto=format',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29e8d1d1880b7:0x215cdc7915c9483f?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ห้างคู่ใจสายเดทพระราม 9 เชื่อม MRT เข้าแอร์เย็นฉ่ำ ช่วงปีใหม่ลานหน้าห้างตกแต่งไฟสวย มีโรงหนังและฟู้ดคอร์ทชั้น B ราคาน่ารัก',
      fullReview:
        'ศูนย์การค้าใจกลางแยกพระราม 9 ที่เดินจาก MRT ทางออก 2 เชื่อมตรงเข้าชั้น B ได้เลย ช่วงเทศกาลปีใหม่ลานด้านหน้าและโถงกลางตกแต่งไฟสวยงาม มีครบทั้งโรงหนัง SFX Cinema โซนร้านอาหารชั้น 5-6 เกมอาร์เคด และฟู้ดคอร์ทชั้น B ที่ของกินเยอะราคาน่ารักมาก',
      cozyTip:
        'ช่วงเย็นแวะถ่ายรูปไฟประดับลานหน้าห้าง แล้วเดินข้ามฝั่งไปดูกล้องฟิล์มที่ฟอร์จูนทาวน์ หรือแวะนั่งกินขนมชั้น 6 ต่อได้สบายๆ',
      signatureMenus: [
        { name: 'เดินชมไฟประดับลานหน้าห้าง', price: 'ฟรี' },
        { name: 'ฟู้ดคอร์ทชั้น B อาหารจานเดียว', price: '60 - 120฿' },
        { name: 'ดูหนัง SFX Cinema ชั้น 7', price: '220 - 300฿' },
        { name: 'ร้านอาหารและขนมชั้น 5-6', price: '150 - 500฿' }
      ],
      amenities: ['เข้าฟรี', 'เชื่อม MRT ใต้ดิน', 'โรงหนัง & อาร์เคด', 'แอร์เย็นสบาย']
    },
    {
      id: 'fortune-town-stroll',
      kind: 'stroll',
      pinNumber: '★2',
      name: 'ฟอร์จูนทาวน์ (Fortune Town)',
      thaiSubtitle: 'หน้า MRT พระราม 9 ทางออก 1 · ถ.รัชดาภิเษก',
      badge: 'กล้องฟิล์ม & แผ่นเสียง',
      badgeType: 'mall',
      tags: ['free', 'hangout'],
      lat: 13.7591,
      lng: 100.56465,
      walkMins: 2,
      walkMeters: 150,
      walkNote: 'ออก MRT พระราม 9 ทางออก 1 ขึ้นมาหน้าตึกฟอร์จูนทาวน์ทันที เดินเพียง 2 นาที',
      rating: 4.3,
      reviewCount: '12,300+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: 'เข้าฟรี (ช้อปตามชอบ)',
      minPrice: 0,
      address: '7 ถ.รัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '02-248-5855',
      photo: 'https://bangkokforvisitors.com/shopping/malls/BKKfortuneTown.JPG',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29d4918d39f69:0x7c82b5cfabbf1f4a?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คอมมูนิตี้มอลล์สุดคลาสสิกที่เดินเพลินเกินคาด สวรรค์ของคนรักกล้องฟิล์ม แผ่นเสียงไวนิล ของสะสม Toys Land และร้านนวดผ่อนคลาย',
      fullReview:
        'ศูนย์การค้าฝั่งตรงข้ามเซ็นทรัล พระราม 9 ที่มีเสน่ห์แบบเฉพาะตัว นอกจากโซนไอทีแล้วยังรวมร้านกล้องฟิล์มและเลนส์มือสอง ร้านแผ่นเสียงไวนิล หูฟัง โซน Toys Land ของสะสม รวมถึงร้านชาบูโลคอลและร้านนวดไทยราคากันเอง',
      cozyTip:
        'ชวนแฟนไปเดินเลือกฟิล์มถ่ายรูปด้วยกัน หรือลองฟังแผ่นเสียงที่ชั้นบน แล้วค่อยแวะนวดเท้าพักขาก่อนไปต่อมื้อเย็น',
      signatureMenus: [
        { name: 'เดินชมโซนกล้องฟิล์ม & แผ่นเสียง', price: 'ฟรี' },
        { name: 'Toys Land ของสะสม & กาชาปอง', price: '100 - 450฿' },
        { name: 'ร้านอาหาร & ชาบูโลคอล', price: '120 - 350฿' },
        { name: 'นวดเท้าผ่อนคลาย 1 ชม.', price: '250 - 350฿' }
      ],
      amenities: ['เข้าฟรี', 'ติด MRT ทางออก 1', 'โซนกล้องฟิล์ม/ไวนิล', 'แอร์เย็นสบาย']
    },
    {
      id: 'g-tower-plaza-stroll',
      kind: 'stroll',
      pinNumber: '★3',
      name: 'จี ทาวเวอร์ & ลานแกรนด์ พระราม 9 (G Tower)',
      thaiSubtitle: 'ทางออก 2 เชื่อมเซ็นทรัล พระราม 9 · ลานตึกตัว G',
      badge: 'ถ่ายรูปแสงเย็น · แลนด์มาร์ก',
      badgeType: 'festive',
      tags: ['free', 'lights', 'nature'],
      lat: 13.75722,
      lng: 100.56583,
      walkMins: 2,
      walkMeters: 130,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินเชื่อมเข้าชั้น B ตึก G Tower แล้วขึ้นบันไดเลื่อนออกลานด้านหน้า',
      rating: 4.2,
      reviewCount: '1,300+',
      hours: 'ลานด้านนอกเปิดตลอดวัน (ร้านค้า 07:00 - 21:00 น.)',
      priceRange: 'เข้าฟรี',
      minPrice: 0,
      address: '9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-123-1111',
      photo:
        'https://res.cloudinary.com/dv6zo1qh3/image/upload/v1642483838/office-production/g_tower_29913721df.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29e8d23e783e5:0xf51ce6427b7918fc?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'แลนด์มาร์กตึกรูปตัว G สุดโดดเด่น ลานด้านหน้ากว้าง ลมพัดเย็นสบายช่วง 5-6 โมงเย็น แสงทไวไลท์สะท้อนกระจกตึกถ่ายรูปคู่สวยมาก',
      fullReview:
        'อาคารสำนักงานดีไซน์รูปตัว G ที่เป็นสัญลักษณ์ของย่านพระราม 9 ลานด้านหน้ากว้างและลมพัดเย็นสบายในช่วงเย็น มีมุมถ่ายรูปคู่กับสถาปัตยกรรมเมืองใหญ่ยามฟ้าสีพาสเทล พร้อมคาเฟ่ชั้น G และฟู้ดคอร์ทชั้น B ครบครัน',
      cozyTip:
        'มาช่วง 17:30 - 18:30 น. ฟ้ากำลังสีพาสเทล ถ่ายรูปกับตึกตัว G ด้านหลังจะได้มู้ดเมืองใหญ่โรแมนติกมาก',
      signatureMenus: [
        { name: 'เดินเล่น & ถ่ายรูปแสงเย็นลานหน้าตึก', price: 'ฟรี' },
        { name: 'คาเฟ่ชั้น G (1:2 Coffee / Minute)', price: '55 - 100฿' },
        { name: 'ฟู้ดคอร์ทชั้น B', price: '60 - 100฿' }
      ],
      amenities: ['เข้าฟรี', 'เชื่อม MRT ทางออก 2', 'ลานลมโกรก', 'มุมถ่ายรูปเมือง']
    },
    {
      id: 'esplanade-ratchada-stroll',
      kind: 'stroll',
      pinNumber: '★4',
      name: 'เอสพละนาด รัชดาภิเษก (Esplanade Ratchadaphisek)',
      thaiSubtitle: 'MRT ศูนย์วัฒนธรรมฯ ทางออก 3 (ถัดจากพระราม 9 แค่ 1 สถานี)',
      badge: 'ต่อ MRT 1 สถานี · เดทโบว์ลิ่ง',
      badgeType: 'date',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.76595,
      lng: 100.5692,
      walkMins: 6,
      walkMeters: 950,
      walkNote:
        'นั่ง MRT จากพระราม 9 ไป 1 สถานี (2 นาที) ลงศูนย์วัฒนธรรมฯ ออกทางออก 3 เดินเข้าห้างได้เลย',
      rating: 4.3,
      reviewCount: '2,300+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: 'เข้าฟรี (ดูหนัง/โบว์ลิ่ง 160 - 350฿)',
      minPrice: 0,
      address: '99 ถ.รัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '02-078-9988',
      photo: 'https://img.wongnai.com/p/1920x0/2016/07/04/cf907367e5c743d6b178cbbdd70c578c.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f383f8e9e7d:0xdfb01ae832f6f9e1?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'ต่อ MRT แค่ 1 สถานีก็ถึงจุดเดทสุดคลาสสิก มีโรงหนัง โบว์ลิ่ง Blu-O คาราโอเกะ และลานไฟประดับหน้าห้างช่วงปีใหม่',
      fullReview:
        'ศูนย์การค้าสายบันเทิงที่อยู่ถัดจาก MRT พระราม 9 เพียง 1 สถานี ครบทั้งโรงภาพยนตร์ Esplanade Cineplex ลานโบว์ลิ่งและคาราโอเกะ Blu-O และร้านอาหารญี่ปุ่นมากมาย เหมาะกับเดทเย็นที่อยากหากิจกรรมสนุกๆ ทำด้วยกัน',
      cozyTip:
        'ชวนแฟนโยนโบว์ลิ่งขำๆ ที่ Blu-O ช่วงเย็น แล้วเดินทะลุไปหาของกินต่อที่จ๊อดแฟร์ รัชดา ซึ่งอยู่ถัดไปนิดเดียว',
      signatureMenus: [
        { name: 'เดินชมลานไฟประดับหน้าห้าง', price: 'ฟรี' },
        { name: 'โยนโบว์ลิ่ง & คาราโอเกะ Blu-O', price: '160 - 350฿' },
        { name: 'ดูหนัง Esplanade Cineplex', price: '180 - 280฿' }
      ],
      amenities: ['ต่อ MRT 1 สถานี', 'โบว์ลิ่ง & คาราโอเกะ', 'โรงหนัง', 'ร้านอาหารเยอะ']
    },
    {
      id: 'jodd-fairs-ratchada-stroll',
      kind: 'stroll',
      pinNumber: '★5',
      name: 'จ๊อดแฟร์ รัชดา (Jodd Fairs Ratchada)',
      thaiSubtitle: 'ข้างบิ๊กซี รัชดา (MRT ศูนย์วัฒนธรรมฯ ทางออก 4)',
      badge: 'อัปเดตใหม่ · ไนท์มาร์เก็ต',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.76765,
      lng: 100.5712,
      walkMins: 8,
      walkMeters: 1200,
      walkNote:
        'นั่ง MRT จากพระราม 9 ไป 1 สถานีลงศูนย์วัฒนธรรมฯ ออกทางออก 4 เดินผ่านบิ๊กซี รัชดา ประมาณ 3 นาที',
      rating: 4.2,
      reviewCount: '17,300+',
      hours: 'ทุกวัน 17:00 - 01:00 น.',
      priceRange: 'เข้าฟรี (สตรีทฟู้ด 60 - 350฿)',
      minPrice: 0,
      address: '129 ถ.รัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '092-713-5599',
      photo:
        'https://res.klook.com/image/upload/w_750,h_469,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/iql8r8fkfzdsa44fxfix.jpg',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29fb274407d93:0x2aba451897c0b5f?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'อัปเดตล่าสุด! จ๊อดแฟร์หลังพระราม 9 เดิมปิดแล้วตั้งแต่ต้นปี 2025 ย้ายมาเปิดใหม่ที่รัชดา (1 สถานีจากพระราม 9) ไฟราวสวย ดนตรีสดเพราะ',
      fullReview:
        'ตลาดนัดกลางคืนสุดฮิตที่ย้ายจากโลเคชันเดิมหลังเซ็นทรัลพระราม 9 มาเปิดใหม่ยิ่งใหญ่กว่าเดิมข้างบิ๊กซี รัชดา เดินทางง่ายจาก MRT พระราม 9 แค่ 1 สถานี บรรยากาศเต็มไปด้วยไฟราวอบอุ่น ดนตรีสด และสตรีทฟู้ดเจ้าดังครบ',
      cozyTip:
        'มาช่วง 18:30 - 19:30 น. อากาศเริ่มเย็น ไฟราวเปิดครบทั้งตลาด ซื้อของกินมานั่งฟังดนตรีสดกับแฟนคือฟินรับลมหนาวสุดๆ',
      signatureMenus: [
        { name: 'เข้าเดินเล่น & ฟังดนตรีสด', price: 'ฟรี' },
        { name: 'เล้งแซ่บภูเขาไฟ (Volcano Ribs)', price: '180 - 350฿' },
        { name: 'ไอติมมะพร้าวอ่อน', price: '89฿' },
        { name: 'ผัดซีอิ๊วทะเล & สตรีทฟู้ด', price: '80฿' }
      ],
      amenities: ['เข้าฟรี', 'ต่อ MRT 1 สถานี', 'ดนตรีสด & ไฟราว', 'เปิดถึงตี 1']
    },
    {
      id: 'the-street-ratchada-stroll',
      kind: 'stroll',
      pinNumber: '★6',
      name: 'เดอะ สตรีท รัชดา (The Street Ratchada)',
      thaiSubtitle: 'MRT ศูนย์วัฒนธรรมฯ ทางออก 4 (เดินต่อจากจ๊อดแฟร์ได้)',
      badge: 'เปิด 24 ชม. · นั่งชิลล์ดึก',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.76944,
      lng: 100.57258,
      walkMins: 10,
      walkMeters: 1450,
      walkNote:
        'นั่ง MRT 1 สถานีลงศูนย์วัฒนธรรมฯ ทางออก 4 เดินเลียบถนนรัชดาฯ ผ่านบิ๊กซีและจ๊อดแฟร์มาอีกประมาณ 5 นาที',
      rating: 4.4,
      reviewCount: '10,600+',
      hours: 'เปิดบริการ 24 ชั่วโมง',
      priceRange: 'เข้าฟรี (ของกิน 80 - 350฿)',
      minPrice: 0,
      address: '139 ถ.รัชดาภิเษก แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '02-232-1999',
      photo:
        'https://www.thestreet.co.th/upload/blogs/66/Blogs1641271961-COVER%20DEC%203.2-01.png',
      mapUrl:
        'https://www.google.com/maps/place//data=!4m2!3m1!1s0x30e29f182ffdb209:0xb0e50b499216c2d7?entry=gemini&utm_source=gemini&utm_campaign=gem-default',
      shortReview:
        'คอมมูนิตี้มอลล์สายดึกเปิด 24 ชม. ลานหน้าห้างมีไฟประดับและตลาดกลางคืน เหมาะสำหรับคู่รักที่อยากนั่งคุยจิบเครื่องดื่มต่อหลังเที่ยงคืน',
      fullReview:
        'ห้างคอมมูนิตี้มอลล์ขวัญใจสายนอนดึกที่เปิด 24 ชั่วโมง ลานด้านหน้ากว้างขวางตกแต่งไฟประดับสวยงามช่วงปีใหม่ มีทั้งร้านอาหาร คาเฟ่เปิดดึก และซูเปอร์มาร์เก็ต สามารถเดินต่อจากจ๊อดแฟร์ รัชดา มาพักตากแอร์ต่อได้เลย',
      cozyTip:
        'ถ้าเดินจ๊อดแฟร์แล้วยังไม่อยากกลับ แวะเดินต่อมาอีก 3 นาทีเพื่อหาขนมหวานหรือนั่งชิลล์ตากแอร์ต่อที่นี่ได้เลย',
      signatureMenus: [
        { name: 'เดินชมลานไฟประดับหน้าห้าง', price: 'ฟรี' },
        { name: 'ร้านอาหาร & คาเฟ่เปิดดึก 24 ชม.', price: '80 - 300฿' },
        { name: 'ตลาดนัดลานหน้าห้างช่วงค่ำ', price: '60 - 200฿' }
      ],
      amenities: ['เข้าฟรี', 'เปิด 24 ชั่วโมง', 'ต่อ MRT 1 สถานี', 'ร้านอาหารดึกเพียบ']
    },
    {
      id: 'the-shoppes-belle-rama9',
      kind: 'stroll',
      pinNumber: '★7',
      name: 'เดอะ ช็อปปส์ แอท เบลล์ (The Shoppes at Belle)',
      thaiSubtitle: 'หลัง G Tower · เดินจาก MRT พระราม 9 เพียง 5 นาที',
      badge: 'คอมมูนิตี้สงบ · ร้านอาหารเพียบ',
      badgeType: 'local',
      tags: ['free', 'hangout'],
      lat: 13.75825,
      lng: 100.56815,
      walkMins: 5,
      walkMeters: 380,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เดินทะลุลานหลัง G Tower และ The 9th Towers ตรงเข้าสู่โครงการ Belle Grand Rama 9 ประมาณ 5 นาที',
      rating: 4.3,
      reviewCount: '1,900+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: 'เข้าฟรี (อาหาร/คาเฟ่ 80 - 350฿)',
      minPrice: 0,
      address: '131/1 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-168-1350',
      photo:
        'https://jll-global-gdim-res.cloudinary.com/image/upload/c_fill,h_600,w_1200/v1628006207/AP_ML20210803/The-Shoppes-at-Belle-Condo_20210803_c7e3fd91-1fcd-4961-93fd-b130af5fa41f_003.jpg',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=The+Shoppes+at+Belle+Grand+Rama+9',
      shortReview:
        'คอมมูนิตี้พลาซ่าบรรยากาศเงียบสงบหลังตึก G Tower คนไม่พลุกพล่านเท่าห้างใหญ่ รวมร้านอาหารญี่ปุ่น เกาหลี ซูเปอร์มาร์เก็ต และมุมเดินเล่นสบายๆ',
      fullReview:
        'เดอะ ช็อปปส์ แอท เบลล์ แกรนด์ พระราม 9 เป็นแหล่งรวมร้านอาหารนานาชาติ คาเฟ่ ร้านเบเกอรี และวิลล่ามาร์เก็ตในบรรยากาศเป็นส่วนตัว เหมาะมากสำหรับคู่รักที่อยากเดินจูงมือหาของอร่อยทานแบบไม่ต้องต่อคิวยาวในเซ็นทรัล',
      cozyTip:
        'แวะทานมื้อเย็นร้านอาหารญี่ปุ่นหรือเกาหลีที่นี่แล้วเดินซื้อขนมจากซูเปอร์มาร์เก็ตมานั่งคุยกันตรงลานโปร่งด้านล่างชิลล์มาก',
      signatureMenus: [
        { name: 'เดินเล่นลานคอมมูนิตี้พลาซ่า', price: 'ฟรี' },
        { name: 'ร้านอาหารญี่ปุ่น / เกาหลีโลคอล', price: '180 - 380฿' },
        { name: 'คาเฟ่ & เบเกอรีในโครงการ', price: '80 - 160฿' }
      ],
      amenities: ['เข้าฟรี', 'เดินจาก MRT 5 นาที', 'บรรยากาศสงบไม่แออัด', 'ร้านอาหารหลากหลาย']
    },
    {
      id: 'sfx-cinema-rama9',
      kind: 'stroll',
      pinNumber: '★8',
      name: 'SFX Cinema Central Rama 9',
      thaiSubtitle: 'ชั้น 7 เซ็นทรัล พระราม 9 · เชื่อม MRT ทางออก 2',
      badge: 'เดทดูหนัง · Zigma & First Class',
      badgeType: 'cinema',
      tags: ['cinema', 'hangout'],
      lat: 13.75882,
      lng: 100.56605,
      walkMins: 3,
      walkMeters: 165,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 2 เชื่อมเข้าเซ็นทรัล พระราม 9 แล้วขึ้นลิฟต์ตรงสู่ชั้น 7 โซนโรงภาพยนตร์ SFX Cinema',
      rating: 4.5,
      reviewCount: '4,800+',
      hours: 'ทุกวัน 10:00 - 23:00 น.',
      priceRange: '220 - 1,000฿',
      minPrice: 220,
      address: 'ชั้น 7 Central Rama 9 ถ.พระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-268-8888',
      photo: 'https://commons.wikimedia.org/wiki/Special:FilePath/SfwCW.jpg?width=1000',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=SFX+Cinema+Central+Rama+9',
      shortReview:
        'โรงภาพยนตร์ขนาดใหญ่ใจกลางพระราม 9 มีครบทั้งโรงจอยักษ์ Zigma Cinestadium ที่นั่งกว้างสบาย และ First Class Cinema พร้อมเลานจ์ของว่าง',
      fullReview:
        'SFX Cinema ชั้น 7 เซ็นทรัล พระราม 9 เป็นพิกัดเดทดูหนังที่เดินทางง่ายที่สุดแห่งหนึ่งเพราะเชื่อมใต้ดินจาก MRT พระราม 9 ตรงเข้าห้างได้เลย รอบฉายเยอะ มีที่นั่งโซฟาคู่รักและโรง First Class สำหรับวันพิเศษ ดูหนังจบเดินออกมาก็เจอ CHAGEE, Kyo Roll En และร้านอาหารชั้น 6-7 เพียบ',
      cozyTip:
        'จองรอบเย็นแล้วซื้อชา CHAGEE หรือป๊อปคอร์นคาราเมลก่อนเข้าโรง ออกมาจากโรงหนังก็ไปดินเนอร์ชั้น 6 ต่อได้เลย',
      exitBadge: 'ทางออก 2 (อุโมงค์เชื่อมเข้าห้าง)',
      cinemaFormats: ['Zigma Cinestadium', 'First Class Cinema', 'Sofa Sweet Pair', 'Dolby Atmos'],
      showtimeUrl: 'https://www.sfcinemacity.com/showtime/cinema/9936',
      signatureMenus: [
        { name: 'ที่นั่ง Deluxe / Premium', price: '~220 - 260฿' },
        { name: 'Zigma Cinestadium จอยักษ์', price: '~280 - 340฿' },
        { name: 'Sofa Sweet / First Class', price: '~600 - 1,000฿' }
      ],
      amenities: ['เชื่อม MRT ทางออก 2', 'มี First Class Lounge', 'รอบฉายแน่น', 'ติดโซนร้านอาหารชั้น 6-7']
    },
    {
      id: 'ratchada-soi3-market',
      kind: 'stroll',
      pinNumber: '★9',
      name: 'ซอยรัชดา 3 & ตลาดของกินซอยสถานทูตจีน',
      thaiSubtitle: 'MRT พระราม 9 ทางออก 1 · เดินเข้าซอย 4 นาที',
      badge: 'สตรีทฟู้ดโลคอล · เดินเพลิน',
      badgeType: 'local',
      tags: ['free', 'hangout'],
      lat: 13.76045,
      lng: 100.56415,
      walkMins: 4,
      walkMeters: 320,
      walkNote:
        'ออก MRT พระราม 9 ทางออก 1 เดินเลียบฝั่งฟอร์จูนทาวน์มุ่งหน้าไปทางสถานทูตจีน เลี้ยวซ้ายเข้าซอยรัชดาภิเษก 3 ประมาณ 4 นาที',
      rating: 4.5,
      reviewCount: '1,400+',
      hours: 'ทุกวัน 07:00 - 21:30 น. (คึกคักช่วงเที่ยงและ 17:00 - 20:30 น.)',
      priceRange: 'เข้าฟรี (ของกิน 40 - 150฿)',
      minPrice: 0,
      address: 'ซอยรัชดาภิเษก 3 แขวงดินแดง เขตดินแดง กรุงเทพมหานคร 10400',
      phone: '-',
      photo: 'https://visitamanta.com/wp-content/uploads/2023/02/night-markets-update-2022.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ratchadaphisek+Soi+3+Market+Bangkok',
      shortReview:
        'ซอยของกินในตำนานหลังฟอร์จูนทาวน์ที่คึกคักไปด้วยสตรีทฟู้ดราคาน่ารัก อาหารจีนเสฉวน โฮมคาเฟ่ซ่อนตัว และขนมโบราณ เดินชิมกับแฟนได้เพลินมาก',
      fullReview:
        'ซอยรัชดาภิเษก 3 (ซอยสถานทูตจีน) เป็นย่านชุมชนที่มีเสน่ห์แบบกรุงเทพฯ แท้ๆ ตลอดสองข้างทางเต็มไปด้วยร้านก๋วยเตี๋ยวเจ้าเด็ด ร้านหม่าล่า-อาหารจีนต้นตำรับ ของทอดทานเล่น และคาเฟ่ลับน่ารักอย่าง Cafe L’appartement และ 22 Sep. เหมาะเดินเล่นหาของอร่อยแบบโลคอล',
      cozyTip:
        'เดินแวะคาเฟ่ในซอยช่วงบ่าย แล้วช่วง 17:30 น. ค่อยเดินออกมาหาสตรีทฟู้ดและชานมทานเล่นตอนตลาดเย็นตั้งร้านครบ',
      signatureMenus: [
        { name: 'เดินเล่น & ชิมสตรีทฟู้ดในซอย', price: 'เข้าฟรี' },
        { name: 'หม่าล่าเสียบไม้ / อาหารจีนโลคอล', price: '50 - 150฿' },
        { name: 'ขนมหวาน & ผลไม้สดตามฤดูกาล', price: '40 - 80฿' }
      ],
      amenities: ['เข้าฟรี', 'เดินจาก MRT ทางออก 1 แค่ 4 นาที', 'ของกินโลคอลราคาถูก', 'เชื่อมคาเฟ่ลับในซอย']
    },
    {
      id: 'mrta-health-park-rama9',
      kind: 'stroll',
      pinNumber: '★10',
      name: 'สวนสุขภาพ รฟม. (MRTA Health Park)',
      thaiSubtitle: 'ถนนพระราม 9 ใกล้แยกผังเมือง · สวนริมบึงน้ำ',
      badge: 'สวนสีเขียวรับลมเย็น · เข้าฟรี',
      badgeType: 'nature',
      tags: ['free', 'nature'],
      lat: 13.75745,
      lng: 100.5769,
      walkMins: 12,
      walkMeters: 1150,
      walkNote:
        'จาก MRT พระราม 9 ทางออก 2 เดินเลียบถนนพระราม 9 มุ่งหน้าแยกผังเมืองประมาณ 12 นาที หรือนั่งวิน 20฿ ถึงหน้าสวนทันที',
      rating: 4.6,
      reviewCount: '980+',
      hours: 'ทุกวัน 05:00 - 21:00 น.',
      priceRange: 'เข้าฟรี',
      minPrice: 0,
      address: 'สำนักงานการรถไฟฟ้าขนส่งมวลชนแห่งประเทศไทย ถ.พระราม 9 ห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-716-4000',
      photo:
        'https://cms.dmpcdn.com/ugcarticle/2020/05/12/4c7c8bc0-1678-11ec-b7d5-7194f0f78f1d_original.jpeg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=MRTA+Health+Park+Rama+9+Bangkok',
      shortReview:
        'โอเอซิสสีเขียวลับของย่านพระราม 9 มีบึงน้ำขนาดใหญ่และทางเดินริมน้ำรอบละ 900 เมตร ลมพัดเย็นสบาย บรรยากาศสงบเหมาะจูงมือเดินชมพระอาทิตย์ตก',
      fullReview:
        'สวนสุขภาพ รฟม. เป็นสวนสาธารณะขนาดกะทัดรัดที่ดูแลสะอาดร่มรื่นมาก โอบล้อมด้วยบึงน้ำกว้างและลู่วิ่งยางมาตรฐานระยะทางประมาณ 900 เมตรต่อรอบ คนไม่หนาแน่นเท่าสวนใหญ่ใจกลางเมือง เหมาะสำหรับคู่รักที่อยากเปลี่ยนบรรยากาศมาเดินย่อย ถ่ายรูปแสงเย็น หรือนั่งรับลมริมน้ำ',
      cozyTip:
        'มาช่วง 17:15 - 18:15 น. แดดร่มลมตกพอดี แสงอาทิตย์สะท้อนผิวน้ำและตึกสูงย่านพระราม 9 เป็นฉากหลังโรแมนติกมาก',
      signatureMenus: [
        { name: 'เดินจูงมือชมวิวบึงน้ำ 900 ม.', price: 'เข้าฟรี' },
        { name: 'ถ่ายรูปแสงเย็น & เส้นขอบฟ้าพระราม 9', price: 'เข้าฟรี' },
        { name: 'นั่งพักรับลมใต้ต้นไม้ใหญ่', price: 'เข้าฟรี' }
      ],
      amenities: ['เข้าฟรี', 'สวนสีเขียวริมน้ำ', 'ลู่วิ่งยางสะอาด', 'บรรยากาศสงบไม่แออัด']
    },
    {
      id: 'bravo-bkk-rama9',
      kind: 'stroll',
      pinNumber: '★11',
      name: 'บราโว่ แบงค็อก (Bravo BKK พระราม 9)',
      thaiSubtitle: 'ถนนจตุรทิศ ย่านพระราม 9 · Fit by Day, Fun by Night',
      badge: 'พิคเคิลบอลเรืองแสง & อีเวนต์',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.75175,
      lng: 100.57015,
      walkMins: 12,
      walkMeters: 980,
      walkNote:
        'จาก MRT พระราม 9 ทางออก 2 นั่งวินหรือแท็กซี่เลี้ยวเข้าถนนจตุรทิศประมาณ 5 นาที (หรือเดินประมาณ 12 นาที)',
      rating: 4.3,
      reviewCount: '3,600+',
      hours: 'ทุกวัน 10:00 - 22:00 น. (โซนกิจกรรม/ร้านอาหารบางร้านเปิดดึก)',
      priceRange: 'เข้าฟรี (กิจกรรม/อาหาร 150 - 450฿)',
      minPrice: 0,
      address: '99/6-9 ถ.จตุรทิศ แขวงบางกะปิ เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '02-111-5555',
      photo: 'https://storage-wp.thaipost.net/2026/04/Bravo-BKK.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bravo+BKK+Rama+9+Bangkok',
      shortReview:
        'แลนด์มาร์กไลฟ์สไตล์และความบันเทิงโฉมใหม่ย่านพระราม 9 (อดีต Show DC) มีสนามพิคเคิลบอลเรืองแสง Dink A Lot, MGI Hall คอนเสิร์ต และโซนหม่าล่า',
      fullReview:
        'Bravo BKK รีแบรนด์ใหม่ในคอนเซปต์ Fit by Day, Fun by Night อัดแน่นด้วยกิจกรรมเดทสายแอ็กทีฟและสายบันเทิง ทั้งสนามพิคเคิลบอลเรืองแสงสุดเท่ ฟิตเนสขนาดใหญ่ ฮอลล์จัดคอนเสิร์ตและแฟนมีตติ้งระดับประเทศ รวมถึงร้านชาบูหม่าล่าและร้านนั่งชิลล์ช่วงค่ำ',
      cozyTip:
        'ชวนแฟนลองจองคอร์ตตีพิคเคิลบอลเรืองแสงช่วงเย็นที่ Dink A Lot แล้วต่อด้วยหม่าล่าหม้อไฟร้อนๆ เป็นเดทที่สนุกไม่จำเจเลย',
      signatureMenus: [
        { name: 'เดินชมงานอีเวนต์ / โซนไลฟ์สไตล์', price: 'เข้าฟรี' },
        { name: 'ตีพิคเคิลบอลเรืองแสง (Dink A Lot)', price: '~250 - 400฿' },
        { name: 'ชาบูหม่าล่า & สตรีทฟู้ดโซนกลางคืน', price: '180 - 450฿' }
      ],
      amenities: ['เข้าฟรี', 'สนามพิคเคิลบอลเรืองแสง', 'ฮอลล์คอนเสิร์ต MGI Hall', 'ที่จอดรถกว้าง']
    },
    {
      id: 'rca-rama9-stroll',
      kind: 'stroll',
      pinNumber: '★12',
      name: 'อาร์ซีเอ พระราม 9 (RCA Royal City Avenue)',
      thaiSubtitle: 'เชื่อมถนนพระราม 9 - เพชรบุรี · ย่านดนตรีสด & ร้านอาหาร',
      badge: 'แฮงเอาต์กลางคืน · ดนตรีสด',
      badgeType: 'festive',
      tags: ['free', 'lights', 'hangout'],
      lat: 13.7513,
      lng: 100.5778,
      walkMins: 14,
      walkMeters: 1550,
      walkNote:
        'จาก MRT พระราม 9 นั่งแท็กซี่หรือวินมอเตอร์ไซค์เลียบถนนพระราม 9 เลี้ยวเข้า RCA ใช้เวลาประมาณ 6-8 นาที',
      rating: 4.4,
      reviewCount: '5,400+',
      hours: 'โซนร้านอาหาร 11:00 - 22:00 | โซนบาร์และดนตรีสด 18:00 - 02:00 น.',
      priceRange: 'เข้าฟรี (อาหาร/เครื่องดื่ม 150 - 600฿)',
      minPrice: 0,
      address: 'ซอยศูนย์วิจัย (RCA) ถ.พระราม 9 แขวงบางกะปิ เขตห้วยขวาง กรุงเทพมหานคร 10310',
      phone: '-',
      photo:
        'https://commons.wikimedia.org/wiki/Special:FilePath/RCA%20Plaza%20in%20Huai%20Khwang%20District%2C%20Bangkok%2C%20Thailand.jpg?width=1000',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=RCA+Royal+City+Avenue+Rama+9+Bangkok',
      shortReview:
        'ย่านแฮงเอาต์สุดคลาสสิกของถนนพระราม 9 ช่วงกลางวันมีร้านอาหารญี่ปุ่น-เกาหลีและคาเฟ่ ช่วงค่ำคึกคักด้วยร้านดนตรีสดและบาร์ไฟสวย',
      fullReview:
        'Royal City Avenue (RCA) ไม่ได้มีแค่ไนต์คลับในตำนาน แต่ยังเป็นถนนคอมมูนิตี้ที่เต็มไปด้วยร้านอาหารญี่ปุ่น อิซากายะ ปิ้งย่างเกาหลี บาร์ค็อกเทลบรรยากาศอบอุ่น และดนตรีสดให้ชวนแฟนมานั่งฟังเพลงชิลล์ๆ ในคืนวันศุกร์-เสาร์',
      cozyTip:
        'ถ้าชอบบรรยากาศไม่เสียงดังเกินไป แนะนำแวะทานอิซากายะหรือปิ้งย่างเกาหลีโซนต้นซอย RCA ช่วง 19:00 น. แล้วค่อยเดินฟังดนตรีสดต่อ',
      signatureMenus: [
        { name: 'เดินชมบรรยากาศถนนแฮงเอาต์ยามค่ำ', price: 'เข้าฟรี' },
        { name: 'อิซากายะ & ปิ้งย่างเกาหลี', price: '250 - 550฿' },
        { name: 'ร้านดนตรีสด & ค็อกเทลบาร์', price: '200 - 600฿' }
      ],
      amenities: ['เข้าฟรี', 'ดนตรีสดยามค่ำ', 'ร้านอิซากายะ & ปิ้งย่าง', 'เปิดดึกถึงตี 2']
    },
    {
      id: 'the-nine-center-rama9',
      kind: 'stroll',
      pinNumber: '★13',
      name: 'เดอะ ไนน์ เซ็นเตอร์ พระราม 9 (The Nine Center)',
      thaiSubtitle: 'ถนนพระราม 9 (ใกล้เสรีมาร์เก็ต) · มอลล์ Open-Air ร่มรื่น',
      badge: 'หมู่บ้านธรรมชาติ · เดินชิลล์เย็น',
      badgeType: 'nature',
      tags: ['free', 'nature', 'hangout'],
      lat: 13.74125,
      lng: 100.62135,
      walkMins: 15,
      walkMeters: 6200,
      walkNote:
        'จาก MRT พระราม 9 ต่อแท็กซี่ตรงไปตามถนนพระราม 9 ประมาณ 12-15 นาที เหมาะปิดทริปเดทโซนพระราม 9 ตอนเย็น',
      rating: 4.5,
      reviewCount: '9,100+',
      hours: 'ทุกวัน 10:00 - 22:00 น.',
      priceRange: 'เข้าฟรี (ของกิน/คาเฟ่ 60 - 400฿)',
      minPrice: 0,
      address: '999 ถ.พระราม 9 แขวงพัฒนาการ เขตสวนหลวง กรุงเทพมหานคร 10250',
      phone: '02-056-7999',
      photo:
        'https://image.pf.co.th/internal/thumbor/unsafe/pf-www-delighted-image-content.sgp1.digitaloceanspaces.com/images/image/7MK2Y6Mr5.jpg',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=The+Nine+Center+Rama+9+Bangkok',
      shortReview:
        'คอมมูนิตี้มอลล์กึ่งเอาท์ดอร์สไตล์หมู่บ้านธรรมชาติบนถนนพระราม 9 มีต้นไม้ใหญ่ ทางเดินรับลมเย็น ตลาดเสรีมาร์เก็ต และร้านอาหารอร่อยครบ',
      fullReview:
        'เดอะ ไนน์ เซ็นเตอร์ พระราม 9 โดดเด่นด้วยบรรยากาศรีสอร์ทโปร่งโล่งร่มรื่นที่เดินเล่นสบายมากในช่วงเย็น ภายในมีทั้งเสรีมาร์เก็ตแหล่งรวมของอร่อยขึ้นชื่อ คาเฟ่น่ารัก ร้านอาหารครอบครัว และลานกิจกรรมที่มีอีเวนต์น่ารักๆ หมุนเวียนแทบทุกสัปดาห์',
      cozyTip:
        'แวะเดินหาขนมไทยและของอร่อยที่เสรีมาร์เก็ตช่วงบ่ายแก่ๆ แล้วออกมาเดินรับลมถ่ายรูปไฟอุ่นๆ ตรงลานกลางช่วงค่ำ',
      signatureMenus: [
        { name: 'เดินเล่นลาน Open-Air & ถ่ายรูป', price: 'เข้าฟรี' },
        { name: 'ของกินอร่อยในตลาดเสรีมาร์เก็ต', price: '60 - 150฿' },
        { name: 'ร้านอาหาร & คาเฟ่สไตล์รีสอร์ท', price: '150 - 400฿' }
      ],
      amenities: ['เข้าฟรี', 'บรรยากาศ Open-Air ร่มรื่น', 'ตลาดเสรีมาร์เก็ต', 'ลานกิจกรรมวันหยุด']
    },
    ...BL20_LOCAL_STROLLS
  ]
};
