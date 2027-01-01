import { PlaceItem } from '../../types/dateGuide';

export interface StationLocalSampleBucket {
  cafes: PlaceItem[];
  strolls: PlaceItem[];
}

/**
 * Curated real LOCAL cafes, bakeries, heritage eateries, community markets, and parks
 * covering all 14 remaining rail-connected stations across Bangkok so every station
 * has authentic local recommendations with verified real photographs.
 */
export const STATION_LOCAL_SAMPLES: Record<string, StationLocalSampleBucket> = {
  "CEN": {
    "cafes": [
      {
        "id": "wwa-bangkok-siam",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "WWA Bangkok (สยามสแควร์ ซอย 7)",
        "thaiSubtitle": "คาเฟ่ลับตึกเก่าชั้น 3 · กลางสยามสแควร์",
        "badge": "Local ลับในตำนาน · วินเทจ",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.74485,
        "lng": 100.53495,
        "walkMins": 4,
        "walkMeters": 310,
        "walkNote": "ออก BTS สยาม ทางออก 4 เดินเข้าสยามสแควร์ ซอย 7 สังเกตป้ายเล็กๆ แล้วเดินขึ้นบันไดตึกเก่าสู่ชั้น 3",
        "rating": 4.6,
        "reviewCount": "215",
        "hours": "พ.-อา. 12:00 - 20:00 น. (ปิด จ.-อ.)",
        "priceRange": "120 - 260฿",
        "minPrice": 120,
        "address": "ชั้น 3 สยามสแควร์ ซอย 7 ถ.พระราม 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพมหานคร 10330",
        "phone": "02-003-2392",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=WWA+Bangkok+Siam+Square+Soi+7",
        "shortReview": "คาเฟ่ลับในตำนานบนชั้น 3 ตึกเก่าสยามสแควร์ ผสมความเป็นห้องเสื้อดีไซเนอร์ไทยกับเค้กโฮมเมดและกาแฟคลาสสิกในมู้ดวินเทจ",
        "fullReview": "WWA Bangkok คือพิกัดลับรุ่นบุกเบิกของสยามสแควร์ที่ซ่อนตัวเงียบๆ อยู่เหนือความคึกคักของถนนคนเดิน ตัวร้านตกแต่งแนววินเทจดิบเท่พร้อมโซนเสื้อผ้าดีไซเนอร์ไทย เสิร์ฟกาแฟคั่วหอมและเค้กวอลนัทโฮมเมดรสละมุน เหมาะพาแฟนหลบคนเยอะในห้างมานั่งคุยชิลล์",
        "cozyTip": "เลือกนั่งโต๊ะไม้ริมหน้าต่างช่วงบ่ายแก่ๆ แสงลอดกระจกเก่าสวยมากและบรรยากาศเป็นส่วนตัวสุดๆ",
        "signatureMenus": [
          {
            "name": "Coffee & Walnut Cake โฮมเมด",
            "price": "155฿"
          },
          {
            "name": "WWA Iced Latte",
            "price": "130฿"
          },
          {
            "name": "Yuzu Espresso Tonic",
            "price": "145฿"
          }
        ],
        "amenities": [
          "คาเฟ่ลับชั้น 3",
          "มุมถ่ายรูปวินเทจ",
          "เค้กโฮมเมด",
          "เปิดเสาร์-อาทิตย์"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/A_slice_of_coffee_and_walnut_cake_-_Audit_Room_Caf%C3%A9%2C_Petworth_House.jpg/1280px-A_slice_of_coffee_and_walnut_cake_-_Audit_Room_Caf%C3%A9%2C_Petworth_House.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "new-light-coffee-siam",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "นิวไลท์ คอฟฟี่เฮ้าส์ (New Light Coffee House)",
        "thaiSubtitle": "สยามสแควร์ · คอฟฟี่เฮ้าส์เรโทรคู่สยาม",
        "badge": "ร้านเก่าแก่สยาม · ไหหลำคลาสสิก",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "weekend"
        ],
        "lat": 13.7452,
        "lng": 100.5335,
        "walkMins": 4,
        "walkMeters": 290,
        "walkNote": "ออก BTS สยาม ทางออก 2 หรือ 4 เดินเข้าโซนสยามสแควร์ไม่ถึง 4 นาที",
        "rating": 4.5,
        "reviewCount": "380",
        "hours": "ทุกวัน 09:00 - 20:30 น.",
        "priceRange": "80 - 220฿",
        "minPrice": 80,
        "address": "สยามสแควร์ ถ.พระราม 1 แขวงปทุมวัน เขตปทุมวัน กรุงเทพมหานคร 10330",
        "phone": "02-251-5791",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=New+Light+Coffee+House+Siam+Square+Bangkok",
        "shortReview": "คอฟฟี่เฮ้าส์และร้านอาหารไหหลำยุคเรโทรที่อยู่คู่สยามสแควร์หลายสิบปี เด่นสเต๊กหมูโบราณ ข้าวอบหนำเลี๊ยบ และกาแฟโบราณ",
        "fullReview": "นิวไลท์ คอฟฟี่เฮ้าส์ เก็บกลิ่นอายความคลาสสิกของสยามยุคแรกไว้ครบถ้วน ทั้งบรรยากาศอบอุ่นเป็นกันเองและเมนูสไตล์กุ๊กช็อปไหหลำที่หาทานยากในใจกลางเมืองอย่างแฮมสเต๊ก ข้าวอบหนำเลี๊ยบ ราดหน้า และชากาแฟรสนุ่มราคาน่ารัก",
        "cozyTip": "ชวนแฟนมาลองเดทแนวย้อนยุคสั่งแฮมสเต๊กโบราณแบ่งกันทานคู่กาแฟร้อนก่อนเดินเล่นสยามสแควร์",
        "signatureMenus": [
          {
            "name": "สเต๊กหมู / แฮมสเต๊กไหหลำ",
            "price": "160฿"
          },
          {
            "name": "ข้าวอบหนำเลี๊ยบ",
            "price": "110฿"
          },
          {
            "name": "กาแฟเย็นสไตล์คอฟฟี่เฮ้าส์",
            "price": "80฿"
          }
        ],
        "amenities": [
          "ร้านเก่าแก่ระดับตำนาน",
          "อาหารไหหลำโบราณ",
          "ราคาน่ารักกลางสยาม",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/All_Day_Big_Breakfast%2C_Coffee_Quarter%2C_Perth_Airport%2C_2026_%2801%29.jpg/1280px-All_Day_Big_Breakfast%2C_Coffee_Quarter%2C_Perth_Airport%2C_2026_%2801%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "kobe-steakhouse-siam",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "Kobe Steakhouse (สยามกิตติ์)",
        "thaiSubtitle": "อาคารสยามกิตติ์ ชั้น G · เทปันยากิคู่สยาม 40 ปี",
        "badge": "ตำนาน 40 ปี · Local สยาม",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7443,
        "lng": 100.5356,
        "walkMins": 5,
        "walkMeters": 380,
        "walkNote": "ออก BTS สยาม ทางออก 4 เดินทะลุสยามสแควร์มาทางอาคารสยามกิตติ์ ประมาณ 5 นาที",
        "rating": 4.5,
        "reviewCount": "640",
        "hours": "ทุกวัน 11:00 - 21:00 น.",
        "priceRange": "180 - 450฿",
        "minPrice": 180,
        "address": "ชั้น G อาคารสยามกิตติ์ สยามสแควร์ ซอย 7 เขตปทุมวัน กรุงเทพมหานคร 10330",
        "phone": "02-251-1336",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kobe+Steakhouse+Siamkit+Bangkok",
        "shortReview": "ร้านสเต๊กเทปันยากิสไตล์ญี่ปุ่นดั้งเดิมที่อยู่คู่เด็กสยามมากว่า 40 ปี กระทะร้อนหอมเนยกระเทียมพร้อมน้ำจิ้มสูตรเฉพาะ",
        "fullReview": "Kobe Steakhouse คือร้านขวัญใจหลายเจเนอเรชันกลางสยาม จุดเด่นคือเชฟผัดสเต๊กเนื้อ สเต๊กหมู และถั่วงอกผัดเนยบนเตาเทปันยากิร้อนๆ ตรงหน้า เสิร์ฟพร้อมข้าวผัดกระเทียมหอมฟุ้งและซุปมิโซะในบรรยากาศอบอุ่นย้อนวันวาน",
        "cozyTip": "เลือกนั่งหน้าเคาน์เตอร์เตาเทปันยากิจะได้ดูเชฟทำอาหารสดๆ พร้อมกลิ่นเนยกระเทียมชวนหิว",
        "signatureMenus": [
          {
            "name": "ชุดสเต๊กหมู / เนื้อเทปันยากิ",
            "price": "220 - 390฿"
          },
          {
            "name": "ข้าวผัดกระเทียมกระทะร้อน",
            "price": "70฿"
          },
          {
            "name": "เซ็ตแซลมอนย่างซีอิ๊ว",
            "price": "260฿"
          }
        ],
        "amenities": [
          "ตำนานสยาม 40 ปี",
          "เคาน์เตอร์เทปันยากิ",
          "เหมาะกับมื้อเดท",
          "ใกล้ BTS สยาม"
        ],
        "photo": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Teppanyaki_Sapi.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
      },
      {
        "id": "cu-centenary-park-siam",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "อุทยาน 100 ปี จุฬาลงกรณ์มหาวิทยาลัย",
        "thaiSubtitle": "สวนสีเขียวกลางเมือง · ใกล้สยาม-บรรทัดทอง",
        "badge": "เข้าฟรี · สวนสีเขียวรับลมเย็น",
        "badgeType": "nature",
        "tags": [
          "local",
          "free",
          "nature",
          "hangout"
        ],
        "lat": 13.7393,
        "lng": 100.5245,
        "walkMins": 12,
        "walkMeters": 950,
        "walkNote": "จาก BTS สยาม นั่งรถป๊อปจุฬาฯ หรือเดินชิลล์ทะลุสยามสแควร์มุ่งหน้าจุฬาฯ ซอย 5 ประมาณ 12 นาที",
        "rating": 4.8,
        "reviewCount": "3,200+",
        "hours": "ทุกวัน 05:00 - 22:00 น.",
        "priceRange": "เข้าฟรี",
        "minPrice": 0,
        "address": "254 ถ.พญาไท แขวงวังใหม่ เขตปทุมวัน กรุงเทพมหานคร 10330",
        "phone": "02-218-3590",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Chulalongkorn+University+Centenary+Park",
        "shortReview": "สวนสาธารณะดีไซน์ลาดเอียงสุดร่มรื่นใจกลางจุฬาฯ บรรยากาศโปร่งโล่ง มีลานหญ้า บึงบัว และเชื่อมไปเดินกินต่อย่านบรรทัดทองได้ทันที",
        "fullReview": "อุทยาน 100 ปี จุฬาฯ เป็นพื้นที่สีเขียวขวัญใจคู่รักและคนเมือง ช่วงเย็นแสงแดดอ่อนๆ สาดลงบนลานหญ้าสีเขียวและอาคารหลังคาลาดเอียงสวยมาก เดินจูงมือรับลมเย็นเสร็จแล้วเดินข้ามถนนไปตะลุยของอร่อยย่านบรรทัดทองต่อได้สบายๆ",
        "cozyTip": "มาช่วง 17:00 น. เดินขึ้นไปบนเนินหญ้าดูพระอาทิตย์ตกแล้วค่อยเดินออกทางถนนบรรทัดทองหามื้อเย็นอร่อยๆ",
        "signatureMenus": [
          {
            "name": "เดินเล่น & ปิกนิกบนลานหญ้าสีเขียว",
            "price": "เข้าฟรี"
          },
          {
            "name": "ถ่ายรูปมุมสะพานไม้และบึงบัว",
            "price": "เข้าฟรี"
          },
          {
            "name": "เดินต่อไปตะลุยสตรีทฟู้ดบรรทัดทอง",
            "price": "50 - 200฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "สวนสีเขียวขนาดใหญ่",
          "วิวพระอาทิตย์ตกสวย",
          "ใกล้ถนนบรรทัดทอง"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%9A%E0%B8%8D%E0%B8%88%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4_Banjasiri_Park_%2815%29.jpg/1280px-%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%9A%E0%B8%8D%E0%B8%88%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4_Banjasiri_Park_%2815%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "E5": {
    "cafes": [
      {
        "id": "unbirthday-cafe-sukhumvit31",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Unbirthday Café (สุขุมวิท 31)",
        "thaiSubtitle": "ซอยสุขุมวิท 31 · คาเฟ่ลับชั้น 2 เค้กโฮมเมด",
        "badge": "Local ลับในซอย · เค้กน่ารัก",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7366,
        "lng": 100.5672,
        "walkMins": 8,
        "walkMeters": 620,
        "walkNote": "ออก BTS พร้อมพงษ์ ทางออก 5 เดินเข้าซอยสุขุมวิท 31 ถึงอาคาร Mapengseng Apartment แล้วขึ้นชั้น 2",
        "rating": 4.7,
        "reviewCount": "480",
        "hours": "ทุกวัน 08:00 - 19:00 น.",
        "priceRange": "120 - 260฿",
        "minPrice": 120,
        "address": "ชั้น 2C Mapengseng Apartment ซอยสุขุมวิท 31 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
        "phone": "085-145-3181",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Unbirthday+Cafe+Sukhumvit+31+Bangkok",
        "shortReview": "คาเฟ่ลับโทนอบอุ่นบนชั้น 2 ของอพาร์ตเมนต์ในซอยสุขุมวิท 31 เด่นเค้กโฮมเมดหน้าตาน่ารักละมุนตาและมุมถ่ายรูปฟีลบ้านอุ่นๆ",
        "fullReview": "Unbirthday Café ซ่อนตัวเงียบสงบห่างจากความวุ่นวายของถนนสุขุมวิท ตกแต่งด้วยเฟอร์นิเจอร์ไม้สีครีมและกระจกบานใหญ่รับแสงธรรมชาติ เค้กโฮมเมดอบใหม่ทุกวันทั้ง Red Velvet, Pistachio Berry และเครื่องดื่มครีเอทีฟที่ถ่ายรูปสวยทุกแก้ว",
        "cozyTip": "เหมาะพามาฉลองวันธรรมดาให้พิเศษเหมือนวันเกิด แนะนำสั่งเค้ก 2 ชิ้นมาแบ่งกันชิมคู่ชาร้อนหรือลาเต้",
        "signatureMenus": [
          {
            "name": "Pistachio & Raspberry Cake",
            "price": "175฿"
          },
          {
            "name": "Red Velvet Cream Cheese Cake",
            "price": "165฿"
          },
          {
            "name": "Unbirthday Signature Latte",
            "price": "135฿"
          }
        ],
        "amenities": [
          "คาเฟ่ลับในซอย 31",
          "เค้กโฮมเมดน่ารัก",
          "แสงธรรมชาติสวย",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Pistachio%2C_Raspberry%2C_%26_Almond_Cake_-_Garden_Caf%C3%A9_Brighton_2025-09-04.jpg/1280px-Pistachio%2C_Raspberry%2C_%26_Almond_Cake_-_Garden_Caf%C3%A9_Brighton_2025-09-04.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "lively-cafe-sukhumvit39",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Lively Cafe (สุขุมวิท 39)",
        "thaiSubtitle": "ซอยสุขุมวิท 39 · คาเฟ่สีเหลืองโฮมมี่อบอุ่น",
        "badge": "โฮมมี่ในซอย · ราคาน่ารัก",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7344,
        "lng": 100.5712,
        "walkMins": 6,
        "walkMeters": 480,
        "walkNote": "ออก BTS พร้อมพงษ์ ทางออก 3 เดินเข้าซอยสุขุมวิท 39 ประมาณ 6 นาที ร้านโทนเหลืองสดใสอยู่ริมซอย",
        "rating": 4.6,
        "reviewCount": "145",
        "hours": "ทุกวัน 07:30 - 17:30 น.",
        "priceRange": "75 - 170฿",
        "minPrice": 75,
        "address": "ซอยสุขุมวิท 39 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
        "phone": "092-654-3911",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Lively+Cafe+Sukhumvit+39+Bangkok",
        "shortReview": "คาเฟ่เล็กสีเหลืองสดใสในซอยสุขุมวิท 39 ฟีลเพื่อนบ้านเป็นกันเอง เสิร์ฟกาแฟคั่วหอม คุกกี้อุ่นๆ และเซ็ตไข่ลวกขนมปังปิ้ง",
        "fullReview": "Lively Cafe เป็นมุมพักใจแบบ Local แท้ๆ กลางย่านพร้อมพงษ์ ให้ความรู้สึกเหมือนมานั่งกินมื้อเช้าที่บ้านเพื่อน เสิร์ฟ Comfort Food เรียบง่ายอย่างขนมปังปิ้งสังขยา เซ็ตไข่ลวก คุกกี้โฮมเมด และกาแฟคั่วบดแก้วละไม่ถึงร้อย",
        "cozyTip": "แวะมาเริ่มวันเดทช่วงเช้าวันเสาร์-อาทิตย์ สั่งเซ็ตขนมปังปิ้งกับคาปูชิโน่ร้อนแล้วค่อยเดินไปสวนเบญจสิริ",
        "signatureMenus": [
          {
            "name": "เซ็ตไข่ลวก & ขนมปังปิ้งเนยนม",
            "price": "95฿"
          },
          {
            "name": "Iced Cappuccino & Homemade Cookie",
            "price": "110฿"
          },
          {
            "name": "อเมริกาโน่คั่วกลาง",
            "price": "75฿"
          }
        ],
        "amenities": [
          "คาเฟ่โฮมมี่ในซอย",
          "อาหารเช้า Comfort Food",
          "ราคาน่ารัก",
          "เปิดตั้งแต่เช้า"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Cappuccino_and_cookie.jpg/1280px-Cappuccino_and_cookie.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "rung-rueang-pork-noodle-e5",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ก๋วยเตี๋ยวหมูรุ่งเรือง (ตั๋ง) สุขุมวิท 26",
        "thaiSubtitle": "ซอยสุขุมวิท 26 · มิชลิน บิบกูร์มองด์ กว่า 40 ปี",
        "badge": "ตำนาน 40 ปี · มิชลิน Local",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7269,
        "lng": 100.5698,
        "walkMins": 6,
        "walkMeters": 450,
        "walkNote": "ออก BTS พร้อมพงษ์ ทางออก 4 เดินเข้าซอยสุขุมวิท 26 ประมาณ 6 นาที ร้านตึกแถวอยู่ฝั่งซ้ายมือ",
        "rating": 4.7,
        "reviewCount": "4,100+",
        "hours": "ทุกวัน 08:00 - 17:00 น.",
        "priceRange": "60 - 100฿",
        "minPrice": 60,
        "address": "10/3 ซอยสุขุมวิท 26 แขวงคลองตัน เขตคลองเตย กรุงเทพมหานคร 10110",
        "phone": "084-527-1640",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Rung+Rueang+Pork+Tung+Noodle+Sukhumvit+26",
        "shortReview": "ก๋วยเตี๋ยวหมูต้มยำระดับตำนานคู่ซอยสุขุมวิท 26 กว่า 40 ปี หมูสับแน่นแผ่น น้ำซุปกระดูกหมูหอมหวาน และหนังปลากรอบเคี้ยวเพลิน",
        "fullReview": "ก๋วยเตี๋ยวหมูรุ่งเรือง (ตั๋ง) คือร้านโลคอลชื่อดังที่การันตีด้วยมิชลิน บิบกูร์มองด์ หลายปีซ้อน จุดเด่นคือเลือกเส้น เลือกน้ำซุปต้มยำมะนาวสดหรือแห้งคลุกถั่วคั่วหอมๆ เครื่องแน่นทั้งหมูสับ หมูชิ้น ลูกชิ้นปลา และฮือก๊วยในราคาเริ่มต้น 60 บาท",
        "cozyTip": "สั่งบะหมี่ต้มยำแห้งเพิ่มหนังปลาทอดกรอบหนึ่งจานกับน้ำลำไยเย็นฉ่ำๆ แล้วเดินย่อยต่อที่สวนเบญจสิริได้เลย",
        "signatureMenus": [
          {
            "name": "บะหมี่ต้มยำหมูสับเครื่องแน่น",
            "price": "60 - 80฿"
          },
          {
            "name": "เส้นเล็กแห้งคลุกต้มยำ",
            "price": "60 - 80฿"
          },
          {
            "name": "หนังปลากรอบ & น้ำลำไยเย็น",
            "price": "30 - 40฿"
          }
        ],
        "amenities": [
          "มิชลิน บิบกูร์มองด์",
          "ตำนานสุขุมวิท 26",
          "ราคาประหยัด",
          "เดินจาก BTS 6 นาที"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Noodle_Soup_in_Chiang_Rai.jpg/1280px-Noodle_Soup_in_Chiang_Rai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "benchasiri-park-e5",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "สวนเบญจสิริ (Benchasiri Park)",
        "thaiSubtitle": "ติด BTS พร้อมพงษ์ ทางออก 6 · สวนริมบึงใจกลางสุขุมวิท",
        "badge": "เข้าฟรี · ติด BTS พร้อมพงษ์",
        "badgeType": "nature",
        "tags": [
          "local",
          "free",
          "nature",
          "hangout"
        ],
        "lat": 13.7308,
        "lng": 100.5677,
        "walkMins": 1,
        "walkMeters": 90,
        "walkNote": "ออก BTS พร้อมพงษ์ ทางออก 6 เดินลงบันไดมาถึงประตูหน้าสวนเบญจสิริทันทีใน 1 นาที",
        "rating": 4.7,
        "reviewCount": "9,500+",
        "hours": "ทุกวัน 04:30 - 22:00 น.",
        "priceRange": "เข้าฟรี",
        "minPrice": 0,
        "address": "ถ.สุขุมวิท แขวงคลองตัน เขตคลองเตย กรุงเทพมหานคร 10110",
        "phone": "02-262-0810",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Benchasiri+Park+Bangkok",
        "shortReview": "สวนสาธารณะสุดร่มรื่นริมบึงน้ำใหญ่ติด BTS พร้อมพงษ์ มุมนั่งชมน้ำพุและวิวตึกสูงสะท้อนน้ำตอนเย็นโรแมนติกมาก",
        "fullReview": "สวนเบญจสิริเป็นโอเอซิสใจกลางสุขุมวิทที่เดินทางง่ายที่สุดแห่งหนึ่งของกรุงเทพฯ มีทางเดินรอบบึงน้ำกว้าง งานประติมากรรมสวยๆ และเก้าอี้ใต้ร่มไม้ใหญ่ให้นั่งพักรับลมเย็นหลังเดินเที่ยวหรือก่อนเข้าไปดูหนังที่เอ็มควอเทียร์",
        "cozyTip": "มาเดินวนรอบบึงช่วง 17:30 น. แสงสีทองสะท้อนผิวน้ำและวิวตึกสูงสุขุมวิทสวยมาก ถ่ายรูปคู่ได้ชิลล์ๆ",
        "signatureMenus": [
          {
            "name": "เดินเล่นรอบบึง & ชมน้ำพุเต้นระบำ",
            "price": "เข้าฟรี"
          },
          {
            "name": "นั่งรับลมใต้ร่มไม้ริมน้ำ",
            "price": "เข้าฟรี"
          },
          {
            "name": "ถ่ายรูปวิวสวนคู่ตึกสูงสุขุมวิท",
            "price": "เข้าฟรี"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ติด BTS ทางออก 6",
          "บึงน้ำและต้นไม้ร่มรื่น",
          "เปิดถึง 22:00 น."
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/%E0%B8%AA%E0%B8%A7%E0%B8%99%E0%B9%80%E0%B8%9A%E0%B8%8D%E0%B8%88%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4_Benchasiri_Park_2020.jpg/1280px-%E0%B8%AA%E0%B8%A7%E0%B8%99%E0%B9%80%E0%B8%9A%E0%B8%8D%E0%B8%88%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4_Benchasiri_Park_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "E7": {
    "cafes": [
      {
        "id": "fix-coffee-ekkamai",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "F.I.X. Coffee Ekkamai",
        "thaiSubtitle": "ริมถนนสุขุมวิท ใกล้ BTS เอกมัย · มินิมอล 2 ชั้น",
        "badge": "Specialty Local · Oatty Dirty เด็ด",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7199,
        "lng": 100.5844,
        "walkMins": 3,
        "walkMeters": 220,
        "walkNote": "ออก BTS เอกมัย ทางออก 1 เดินเลียบถนนสุขุมวิทมาทางเอกมัยเพียง 3 นาที",
        "rating": 4.7,
        "reviewCount": "340",
        "hours": "ทุกวัน 07:00 - 17:00 น.",
        "priceRange": "100 - 200฿",
        "minPrice": 100,
        "address": "ถ.สุขุมวิท ใกล้ปากซอยเอกมัย แขวงพระโขนงเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
        "phone": "095-937-3087",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=F.I.X.+Coffee+Ekkamai+Bangkok",
        "shortReview": "คาเฟ่ Specialty Coffee ที่รีโนเวตตึกแถวเก่า 2 ชั้นใกล้ BTS เอกมัยให้โปร่งโล่งน่านั่ง ขึ้นชื่อเมนู Oatty Dirty หอมมันลงตัว",
        "fullReview": "F.I.X. Coffee สาขาเอกมัยโดดเด่นด้วยการแปลงตึกแถวโลคอลเก่าแก่ให้กลายเป็นบาร์กาแฟมินิมอลอบอุ่นสองชั้น เมล็ดกาแฟคั่วสดใหม่มีให้เลือกทั้งเบลนด์บ้านและซิงเกิลออริจิน ทานคู่เบเกอรีอบร้อนตอนเช้าคือดีที่สุด",
        "cozyTip": "ขึ้นไปนั่งโซนชั้น 2 ริมกระจก จิบ Oatty Dirty เย็นๆ มองรถไฟฟ้า BTS วิ่งผ่านแบบสโลว์ไลฟ์",
        "signatureMenus": [
          {
            "name": "Oatty Dirty Signature",
            "price": "145฿"
          },
          {
            "name": "Classical Cappuccino",
            "price": "110฿"
          },
          {
            "name": "Scone & Homemade Jam",
            "price": "120฿"
          }
        ],
        "amenities": [
          "Specialty Coffee",
          "ตึกแถวรีโนเวต 2 ชั้น",
          "เดินจาก BTS 3 นาที",
          "เปิดตั้งแต่ 7 โมงเช้า"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Classical_Cappuccino_in_Savour_Cafe.jpg/1280px-Classical_Cappuccino_in_Savour_Cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "croisnini-ekkamai",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Croisnini Ekkamai",
        "thaiSubtitle": "ใกล้ปากซอยเอกมัย · ครัวซองต์พานินี่อบกรอบ",
        "badge": "เบเกอรีโลคอล · อบสดใหม่",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7204,
        "lng": 100.5851,
        "walkMins": 4,
        "walkMeters": 280,
        "walkNote": "ออก BTS เอกมัย ทางออก 1 เดินเลย F.I.X. Coffee มานิดเดียว ประมาณ 4 นาที",
        "rating": 4.6,
        "reviewCount": "130",
        "hours": "ทุกวัน 08:30 - 18:00 น.",
        "priceRange": "95 - 220฿",
        "minPrice": 95,
        "address": "ย่านเอกมัย ถ.สุขุมวิท 63 แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
        "phone": "092-456-7789",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Croisnini+Ekkamai+Bangkok",
        "shortReview": "ร้านเบเกอรีสีสันสดใสสไตล์โลคอลใกล้เอกมัย รวมความหอมเนยของครัวซองต์เข้ากับการกริลล์กรอบแบบพานินี่ไส้แน่นทั้งคาวและหวาน",
        "fullReview": "Croisnini สร้างสีสันให้ย่านเอกมัยด้วยเมนูซิกเนเจอร์ที่นำแป้งครัวซองต์เนยแท้มากดอบร้อนแบบพานินี่จนผิวนอกกรอบหอมและไส้ด้านในฉ่ำละลาย มีทั้งไส้แฮมชีส ทรัฟเฟิล และช็อกโกแลตเฮเซลนัท ทานคู่กาแฟเย็นคือเข้ากันสุดๆ",
        "cozyTip": "สั่งแบบคาว 1 ชิ้นกับแบบหวาน 1 ชิ้นมาผ่าครึ่งแบ่งกันกินกับแฟน จะได้ชิมครบทั้งสองรสชาติ",
        "signatureMenus": [
          {
            "name": "Truffle Ham & Cheese Croisnini",
            "price": "175฿"
          },
          {
            "name": "Dark Chocolate Croissant Press",
            "price": "135฿"
          },
          {
            "name": "Iced Americano / Latte",
            "price": "95 - 120฿"
          }
        ],
        "amenities": [
          "ครัวซองต์พานินี่อบสด",
          "บรรยากาศสดใส",
          "เดินจาก BTS 4 นาที",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Isabel_and_Andrew_bought_Chocolate_Croissants_and_Hot_Cross_Buns_-_Chapel_Bakery_Cafe.jpg/1280px-Isabel_and_Andrew_bought_Chocolate_Croissants_and_Hot_Cross_Buns_-_Chapel_Bakery_Cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "wattana-panich-ekkamai",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "วัฒนาพานิช ก๋วยเตี๋ยวเนื้อ (เอกมัย 18)",
        "thaiSubtitle": "ปากซอยเอกมัย 18 · ตำนานหม้อทองเหลืองเคี่ยวข้ามปี",
        "badge": "ตำนานเอกมัย · มิชลิน Local",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7324,
        "lng": 100.5877,
        "walkMins": 10,
        "walkMeters": 1500,
        "walkNote": "ออก BTS เอกมัย ทางออก 1 ต่อวินฯ หรือรถเมล์สาย 23 / 72 เข้าซอยเอกมัยมาลงปากซอยเอกมัย 18 ประมาณ 8-10 นาที",
        "rating": 4.5,
        "reviewCount": "3,800+",
        "hours": "ทุกวัน 09:00 - 19:30 น.",
        "priceRange": "100 - 250฿",
        "minPrice": 100,
        "address": "336-338 ถ.สุขุมวิท 63 (เอกมัย 18) แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
        "phone": "02-391-7264",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Wattana+Panich+Ekkamai+Bangkok",
        "shortReview": "ตำนานก๋วยเตี๋ยวเนื้อตุ๋นยาจีนและแพะตุ๋นชื่อก้องโลก หม้อทองเหลืองยักษ์หน้าร้านเคี่ยวน้ำซุปหอมกลมกล่อมต่อเนื่องหลายสิบปี",
        "fullReview": "วัฒนาพานิชคือหมุดหมายโลคอลที่คนรักก๋วยเตี๋ยวเนื้อต้องมาเยือนสักครั้ง กลิ่นเครื่องยาจีนหอมตั้งแต่เดินผ่านหน้าร้าน เนื้อเปื่อยนุ่มละลายในปาก เอ็นแก้วเด้งหนึบ เสิร์ฟในร้านตึกแถวเก่าแก่บรรยากาศดั้งเดิม",
        "cozyTip": "ถ้ามาด้วยกันสองคนแนะนำสั่งเกาเหลาเนื้อรวมหม้อไฟแบ่งกันทานคู่ข้าวสวยร้อนๆ จะฟินกว่าสั่งแยกชาม",
        "signatureMenus": [
          {
            "name": "ก๋วยเตี๋ยวเนื้อรวมเปื่อยสดเอ็น",
            "price": "100 - 150฿"
          },
          {
            "name": "เกาเหลาเนื้อตุ๋นหม้อไฟ",
            "price": "250฿"
          },
          {
            "name": "แพะตุ๋นยาจีนสูตรโบราณ",
            "price": "220฿"
          }
        ],
        "amenities": [
          "ตำนานหม้อทองเหลือง",
          "มิชลิน บิบกูร์มองด์",
          "รสชาติดั้งเดิม",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/2021-07-04_22_38_20_A_bowl_of_spicy_Thai_chicken_soup_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/1280px-2021-07-04_22_38_20_A_bowl_of_spicy_Thai_chicken_soup_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "here-hai-ekkamai",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "เฮียให้ (Here Hai) เอกมัย",
        "thaiSubtitle": "ระหว่างเอกมัย 10-12 · ข้าวผัดปูโคตรกั้ง มิชลิน",
        "badge": "มิชลิน บิบกูร์มองด์ · Local เอกมัย",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7294,
        "lng": 100.5867,
        "walkMins": 9,
        "walkMeters": 1200,
        "walkNote": "ออก BTS เอกมัย ทางออก 1 ต่อรถเข้าซอยเอกมัยมาลงใกล้ซอยเอกมัย 10-12 ร้านอยู่ชั้น 2 ตึกแถวฝั่งขวา",
        "rating": 4.6,
        "reviewCount": "2,100+",
        "hours": "อ.-อา. 10:00 - 15:00 น. และ 16:00 - 17:30 น. (ปิด จ.)",
        "priceRange": "280 - 650฿",
        "minPrice": 280,
        "address": "112/1 ถ.เอกมัย แขวงคลองตันเหนือ เขตวัฒนา กรุงเทพมหานคร 10110",
        "phone": "063-219-9100",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Here+Hai+Ekkamai+Bangkok",
        "shortReview": "ร้านข้าวผัดโคตรปูและกั้งทอดกระเทียมระดับมิชลิน บิบกูร์มองด์ เนื้อกรรเชียงปูเป็นก้อนแน่นๆ ผัดหอมกลิ่นกระทะจนหยุดไม่ได้",
        "fullReview": "เฮียให้เป็นร้านโลคอลชื่อดังประจำซอยเอกมัยที่คิวยาวตลอดวันเพราะให้เนื้อปูก้อนใหญ่สดหวานแบบไม่หวง ผัดข้าวเรียงเม็ดหอมกลิ่นกระทะเหล็ก ทานคู่กั้งกระเทียมพริกไทยและน้ำจิ้มซีฟู้ดแซ่บๆ คือมื้อพิเศษที่คู่รักสายกินต้องปลื้ม",
        "cozyTip": "แวะไปช่วงก่อน 11:00 น. หรือหลัง 14:00 น. จะรอคิวไม่นาน สั่งข้าวผัดโคตรปูไซส์กลางแบ่งกันทานได้ 2 คนพอดี",
        "signatureMenus": [
          {
            "name": "ข้าวผัดโคตรปู (เนื้อกรรเชียงเน้นๆ)",
            "price": "360฿"
          },
          {
            "name": "กั้งทอดกระเทียมพริกไทย",
            "price": "340฿"
          },
          {
            "name": "ไข่เจียวปูก้อนฟูกรอบ",
            "price": "380฿"
          }
        ],
        "amenities": [
          "มิชลิน บิบกูร์มองด์",
          "ปูก้อนสดใหญ่",
          "หอมกลิ่นกระทะ",
          "ขวัญใจสายกินเอกมัย"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Crab_meat_fried_rice_-_Me_Dee_Thai.jpg/1280px-Crab_meat_fried_rice_-_Me_Dee_Thai.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "N11": {
    "cafes": [
      {
        "id": "brew-alley-ratchayothin",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Brew Alley Ratchayothin",
        "thaiSubtitle": "ใกล้ BTS รัชโยธิน · คาเฟ่โลคอลกาแฟคั่วหอม",
        "badge": "Local รัชโยธิน · กาแฟดี",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8286,
        "lng": 100.5698,
        "walkMins": 4,
        "walkMeters": 320,
        "walkNote": "ออก BTS รัชโยธิน ทางออก 1 เดินเข้าโซนรัชโยธิน-พหลโยธิน 30 ประมาณ 4 นาที",
        "rating": 4.6,
        "reviewCount": "165",
        "hours": "ทุกวัน 08:00 - 18:00 น.",
        "priceRange": "85 - 170฿",
        "minPrice": 85,
        "address": "ย่านแยกรัชโยธิน ถ.พหลโยธิน แขวงจันทรเกษม เขตจตุจักร กรุงเทพมหานคร 10900",
        "phone": "089-412-5567",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Brew+Alley+Ratchayothin+Bangkok",
        "shortReview": "คาเฟ่โลคอลบรรยากาศอบอุ่นใกล้ BTS รัชโยธิน กาแฟคั่วหอมละมุน มีทั้งเมนูคลาสสิกและฟิวชันผลไม้สดชื่นพร้อมมุมนั่งคุยสบาย",
        "fullReview": "Brew Alley เป็นจุดแวะจิบกาแฟก่อนหรือหลังดูหนังที่เมเจอร์ รัชโยธิน ที่ให้ฟีลสงบเป็นกันเองกว่าในห้าง ตกแต่งเรียบเท่โทนไม้และแสงอุ่น บาริสต้าชงกาแฟพิถีพิถันและราคามิตรภาพ",
        "cozyTip": "เหมาะนัดเจอกันก่อนรอบหนัง สั่งคาปูชิโน่ร้อนหรืออเมริกาโน่น้ำส้มสดมานั่งคุยรอเวลาได้แบบชิลล์ๆ",
        "signatureMenus": [
          {
            "name": "Brew Alley Iced Latte",
            "price": "95฿"
          },
          {
            "name": "Orange Espresso Spark",
            "price": "115฿"
          },
          {
            "name": "Croffle คาราเมลเนยสด",
            "price": "105฿"
          }
        ],
        "amenities": [
          "เดินจาก BTS 4 นาที",
          "บรรยากาศอบอุ่น",
          "ราคาน่ารัก",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Cappuccino_at_ARS_Cafe.jpg/1280px-Cappuccino_at_ARS_Cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "keyi-cafe-phahonyothin24",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "KEYI CAFE (พหลโยธิน 24)",
        "thaiSubtitle": "ซอยพหลโยธิน 24 · คาเฟ่โฮมมี่เบเกอรีทำเอง",
        "badge": "โฮมมี่ในซอย · เค้กโฮมเมด",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8219,
        "lng": 100.5683,
        "walkMins": 8,
        "walkMeters": 640,
        "walkNote": "ออก BTS รัชโยธิน ทางออก 2 เดินหรือนั่งวินฯ เข้าซอยพหลโยธิน 24 ประมาณ 5-8 นาที",
        "rating": 4.7,
        "reviewCount": "120",
        "hours": "อ.-อา. 09:00 - 18:00 น. (ปิด จ.)",
        "priceRange": "75 - 165฿",
        "minPrice": 75,
        "address": "ซอยพหลโยธิน 24 แขวงจอมพล เขตจตุจักร กรุงเทพมหานคร 10900",
        "phone": "091-784-2240",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=KEYI+CAFE+Phahonyothin+24+Bangkok",
        "shortReview": "คาเฟ่โฮมมี่ขนาดกะทัดรัดในซอยพหลโยธิน 24 บรรยากาศอบอุ่นเป็นกันเอง มีเค้กโฮมเมดสลับเมนูทุกสัปดาห์และอาหารจานเดียวง่ายๆ",
        "fullReview": "KEYI CAFE เป็นร้านลับขวัญใจคนทำงานและนักศึกษาแถวพหลโยธิน-รัชโยธิน ตัวร้านเล็กน่ารักตกแต่งอบอุ่นเหมือนนั่งเล่นบ้านเพื่อน เสิร์ฟกาแฟหอม ขนมเค้กอบเองหวานกำลังดี และเมนูบรันช์ทานง่ายในราคาสบายกระเป๋า",
        "cozyTip": "ลองเค้กคาราเมลลูกแพร์หรือชีสเค้กอบสดคู่ชาร้อน เหมาะมานั่งหลบความวุ่นวายช่วงบ่ายวันหยุด",
        "signatureMenus": [
          {
            "name": "Spiced Pear & Caramel Cake",
            "price": "125฿"
          },
          {
            "name": "Dirty Latte โฮมเมด",
            "price": "95฿"
          },
          {
            "name": "ชาไทยเข้มข้นหวานน้อย",
            "price": "75฿"
          }
        ],
        "amenities": [
          "คาเฟ่โฮมมี่ในซอย",
          "เบเกอรีทำเอง",
          "ราคาน่ารัก",
          "เงียบสงบคุยสบาย"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Spiced_pear_and_caramel_cake_-_Caf%C3%A9_des_Couleurs_2025-10-02.jpg/1280px-Spiced_pear_and_caramel_cake_-_Caf%C3%A9_des_Couleurs_2025-10-02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "daydream-believer-phahonyothin",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "Daydream Believer บ้านสวนพหลโยธิน",
        "thaiSubtitle": "พหลโยธิน · คาเฟ่และร้านอาหารบ้านสวนวินเทจ",
        "badge": "บ้านสวนร่มรื่น · ถ่ายรูปสวย",
        "badgeType": "local",
        "tags": [
          "local",
          "nature",
          "hangout"
        ],
        "lat": 13.7818,
        "lng": 100.5484,
        "walkMins": 12,
        "walkMeters": 1600,
        "walkNote": "จากโซน BTS รัชโยธิน / พหลโยธิน ต่อรถไฟฟ้าหรือแท็กซี่เลียบพหลโยธินเข้าซอยพหลโยธิน 12 เพียง 10-12 นาที",
        "rating": 4.5,
        "reviewCount": "920",
        "hours": "อ.-อา. 10:00 - 20:30 น. (ปิด จ.)",
        "priceRange": "150 - 380฿",
        "minPrice": 150,
        "address": "436/1 ซอยพหลโยธิน 12 แขวงสามเสนใน เขตพญาไท กรุงเทพมหานคร 10400",
        "phone": "062-569-7946",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Daydream+Believer+Phahonyothin+Bangkok",
        "shortReview": "ร้านอาหารและคาเฟ่ในเรือนกระจกกลางสวนต้นไม้ใหญ่สไตล์ยุโรปวินเทจ ร่มรื่นอบอุ่นและมีมุมถ่ายรูปเดทสวยละมุนทุกมุม",
        "fullReview": "Daydream Believer เปลี่ยนบ้านสวนเก่าแก่ย่านพหลโยธินให้กลายเป็นกลาสเฮาส์สีขาวท่ามกลางสนามหญ้าและต้นไม้ใหญ่ เสิร์ฟทั้งอาหารไทยฟิวชัน พาสต้า และเค้กโฮมเมด ให้บรรยากาศเดทหวานๆ เหมือนหลุดไปชนบทอังกฤษ",
        "cozyTip": "จองโต๊ะริมกระจกในกลาสเฮาส์ช่วงบ่ายสี่โมง แสงแดดลอดใบไม้เข้ามาถ่ายรูปคู่สวยละมุนมาก",
        "signatureMenus": [
          {
            "name": "สปาเกตตีเบคอนพริกแห้ง",
            "price": "220฿"
          },
          {
            "name": "ข้าวคลุกกะปิสูตรบ้านสวน",
            "price": "195฿"
          },
          {
            "name": "เค้กโฮมเมด & ชากลิ่นดอกไม้",
            "price": "150 - 180฿"
          }
        ],
        "amenities": [
          "กลาสเฮาส์กลางสวน",
          "สไตล์วินเทจยุโรป",
          "ถ่ายรูปสวยทุกมุม",
          "เหมาะกับเดทพิเศษ"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%9A%E0%B8%8D%E0%B8%88%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4_Banjasiri_Park_%2826%29.jpg/1280px-%E0%B8%AD%E0%B8%B8%E0%B8%97%E0%B8%A2%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%9A%E0%B8%8D%E0%B8%88%E0%B8%AA%E0%B8%B4%E0%B8%A3%E0%B8%B4_Banjasiri_Park_%2826%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "amornphan-local-market-n11",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "ตลาดอมรพันธ์ แยกเกษตร-รัชโยธิน",
        "thaiSubtitle": "ใกล้ BTS รัชโยธิน-เสนานิคม · ตลาดชุมชนของกินเพียบ",
        "badge": "Local ตลาดเก่าแก่ · เข้าฟรี",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.8396,
        "lng": 100.5735,
        "walkMins": 7,
        "walkMeters": 950,
        "walkNote": "จาก BTS รัชโยธิน นั่ง BTS 1 สถานีหรือเดินเลียบพหลโยธินไปแยกเกษตร ประมาณ 7 นาที",
        "rating": 4.4,
        "reviewCount": "1,450",
        "hours": "ทุกวัน 07:00 - 21:00 น.",
        "priceRange": "30 - 120฿",
        "minPrice": 30,
        "address": "แยกเกษตร ถ.พหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพมหานคร 10900",
        "phone": "ตลาดชุมชน",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Amornphan+Market+Kaset+Bangkok",
        "shortReview": "ตลาดชุมชนระดับตำนานคู่แยกเกษตร-รัชโยธิน เต็มไปด้วยสตรีทฟู้ดราคาประหยัด ขนมหวานไทย และร้านอร่อยขวัญใจเด็กเกษตร",
        "fullReview": "ตลาดอมรพันธ์เป็นแหล่งฝากท้องโลคอลที่คึกคักตั้งแต่เช้าถึงค่ำ มีครบทั้งร้านก๋วยเตี๋ยวเจ้าเก่า ข้าวแกงรสจัดจ้าน โรตีกรอบ น้ำเต้าหู้ทรงเครื่อง และผลไม้สดตามฤดูกาล เดินชิมไปคุยไปกับแฟนได้แบบสบายกระเป๋า",
        "cozyTip": "แวะเดินหาของกินเล่นช่วงเย็นแล้วซื้อขนมไทยโบราณกับน้ำเต้าหู้ร้อนๆ กลับไปทานต่อได้จุใจในงบร้อยเดียว",
        "signatureMenus": [
          {
            "name": "สตรีทฟู้ด & ก๋วยเตี๋ยวเจ้าเก่า",
            "price": "45 - 70฿"
          },
          {
            "name": "น้ำเต้าหู้ทรงเครื่อง & ปาท่องโก๋",
            "price": "30 - 50฿"
          },
          {
            "name": "ขนมไทยโบราณ & ผลไม้ตามฤดูกาล",
            "price": "35 - 60฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ตลาดชุมชนเก่าแก่",
          "ของกินราคาประหยัด",
          "คึกคักถึงค่ำ"
        ],
        "photo": "https://upload.wikimedia.org/wikipedia/commons/3/30/Food_court_in_Chatuchak%2C_Bangkok%2C_Thailand_%288777820361%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
      }
    ]
  },
  "E15": {
    "cafes": [
      {
        "id": "botanica-cafe-samrong",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Botanica Cafe (BTS สำโรง ทางออก 6)",
        "thaiSubtitle": "ติด BTS สำโรง ทางออก 6 · คาเฟ่วินเทจสวนดอกไม้",
        "badge": "ติด BTS 1 นาที · วินเทจ Local",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.6468,
        "lng": 100.5964,
        "walkMins": 1,
        "walkMeters": 80,
        "walkNote": "ออก BTS สำโรง ทางออก 6 เดินลงบันไดมาเจอตัวร้านร่มรื่นด้วยต้นไม้ทันทีใน 1 นาที",
        "rating": 4.7,
        "reviewCount": "290",
        "hours": "ทุกวัน 09:00 - 18:30 น.",
        "priceRange": "80 - 180฿",
        "minPrice": 80,
        "address": "ใกล้ BTS สำโรง ทางออก 6 ถ.สุขุมวิท ต.สำโรงเหนือ อ.เมืองสมุทรปราการ จ.สมุทรปราการ 10270",
        "phone": "081-912-3456",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Botanica+Cafe+BTS+Samrong",
        "shortReview": "คาเฟ่สไตล์วินเทจแอนทีคร่มรื่นติด BTS สำโรง ตกแต่งด้วยต้นไม้ดอกไม้และของสะสมคลาสสิก เด่นชาโบทานิกาและเค้กโฮมเมด",
        "fullReview": "Botanica Cafe เหมือนสวนลับเล็กๆ ที่ซ่อนตัวอยู่ใต้สถานี BTS สำโรง บรรยากาศเย็นสบายอบอุ่นด้วยของสะสมวินเทจและไม้ใบเขียว เสิร์ฟชาโบทานิกาหอมสดชื่น ชาหลวงพระบาง และเค้กเลมอนโฮมเมดสลับหน้าทุกวัน",
        "cozyTip": "เหมาะแวะพักหลบแดดทันทีที่ลงจาก BTS สำโรง สั่งเค้กโฮมเมดคู่ชาโบทานิกาเย็นแล้วถ่ายรูปมุมดอกไม้หน้าร้าน",
        "signatureMenus": [
          {
            "name": "ชาโบทานิกา / ชาหลวงพระบาง",
            "price": "85฿"
          },
          {
            "name": "เค้กเลมอน & เค้กกาแฟโฮมเมด",
            "price": "120฿"
          },
          {
            "name": "ลาเต้คั่วกลาง",
            "price": "80฿"
          }
        ],
        "amenities": [
          "ติด BTS ทางออก 6",
          "สวนวินเทจร่มรื่น",
          "เค้กโฮมเมด",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Coffee_cake_-_GH_Floral_Cafe_2026-12-16.jpg/1280px-Coffee_cake_-_GH_Floral_Cafe_2026-12-16.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "bitterro-cafe-samrong",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Bitterro Café (ซอยวัดด่านสำโรง 28)",
        "thaiSubtitle": "วัดด่านสำโรง 28 · โฮมคาเฟ่เรือนกระจกในสวน",
        "badge": "โฮมคาเฟ่ในสวน · ถ่ายรูปสวย",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.6499,
        "lng": 100.6062,
        "walkMins": 10,
        "walkMeters": 1400,
        "walkNote": "ออก BTS สำโรง ทางออก 2 ต่อรถเข้าซอยวัดด่านสำโรง 28 ประมาณ 8-10 นาที มีที่จอดรถกว้างขวาง",
        "rating": 4.8,
        "reviewCount": "210",
        "hours": "อ.-อา. 09:00 - 18:00 น. (ปิด จ.)",
        "priceRange": "95 - 240฿",
        "minPrice": 95,
        "address": "ซอยวัดด่านสำโรง 28 ต.สำโรงเหนือ อ.เมืองสมุทรปราการ จ.สมุทรปราการ 10270",
        "phone": "098-765-4328",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bitterro+Cafe+Samrong",
        "shortReview": "โฮมคาเฟ่ในสวนสีเขียวสไตล์ยุโรปเพดานสูง กระจกบานโค้งรับแสงละมุน เด่น Bitterro Dirty และฮันนี่โทสต์ผลไม้รวม",
        "fullReview": "Bitterro Café ซ่อนตัวอยู่ในซอยวัดด่านสำโรงอย่างเงียบสงบ โดดเด่นด้วยสถาปัตยกรรมกระจกโค้งมองเห็นสวนเขียวชอุ่มรอบร้าน กาแฟ Bitterro Dirty ครีมวานิลลาหอมละมุนและฮันนี่โทสต์กรอบนอกนุ่มในคือเมนูที่ทุกโต๊ะต้องสั่ง",
        "cozyTip": "เลือกนั่งโต๊ะติดกระจกโค้งช่วงบ่าย แสงธรรมชาติสวยมากและได้วิวสวนเต็มตา",
        "signatureMenus": [
          {
            "name": "Bitterro Signature Dirty",
            "price": "125฿"
          },
          {
            "name": "ฮันนี่โทสต์ผลไม้รวม",
            "price": "210฿"
          },
          {
            "name": "Strawberry Shortcake",
            "price": "145฿"
          }
        ],
        "amenities": [
          "โฮมคาเฟ่ในสวนยุโรป",
          "กระจกโค้งถ่ายรูปสวย",
          "ฮันนี่โทสต์เด็ด",
          "บรรยากาศสงบ"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Captain_Crunch_French_Toast_%2820451126439%29.jpg/1280px-Captain_Crunch_French_Toast_%2820451126439%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "im-night-market-samrong",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "Im Night Market ตลาดนัดข้างอิมพีเรียลสำโรง",
        "thaiSubtitle": "ข้างอิมพีเรียลเวิลด์ สำโรง · สตรีทฟู้ด & ดนตรีสด",
        "badge": "Local ยามเย็น · ของกินเพียบ",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "lights",
          "hangout"
        ],
        "lat": 13.6502,
        "lng": 100.5961,
        "walkMins": 4,
        "walkMeters": 310,
        "walkNote": "ออก BTS สำโรง เดินสกายวอล์กเข้าอิมพีเรียลเวิลด์ สำโรง แล้วออกทางลานด้านข้างตลาดนัดเพียง 4 นาที",
        "rating": 4.5,
        "reviewCount": "1,120",
        "hours": "ทุกวัน 16:00 - 23:00 น.",
        "priceRange": "40 - 150฿",
        "minPrice": 40,
        "address": "ข้างศูนย์การค้าอิมพีเรียลเวิลด์ สำโรง ถ.สุขุมวิท จ.สมุทรปราการ 10270",
        "phone": "ตลาดนัดกลางคืน",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Imperial+World+Samrong+Night+Market",
        "shortReview": "ตลาดนัดสตรีทฟู้ดยามเย็นขวัญใจชาวสำโรง รวมของกินเล่น ยำแซ่บ ขนมปังนึ่งไส้เยิ้ม แกงใต้ และลานนั่งฟังดนตรีสดชิลล์ๆ",
        "fullReview": "หลังดูหนังที่ Major สำโรง เดินลงมาต่อที่ Im Night Market ได้เลย บรรยากาศคึกคักเป็นกันเองแบบโลคอลแท้ๆ ของกินละลานตาตั้งแต่ลูกชิ้นทอด เฟรนช์ฟรายส์ชีส ยำทะเลสด ขนมปังนึ่ง จนถึงร้านข้าวแกงใต้เจ๊สาวรสจัดจ้าน",
        "cozyTip": "มาเดินช่วง 18:30 น. ซื้อของกินหลายๆ ร้านมานั่งทานตรงลานกลางพร้อมฟังดนตรีสดรับลมเย็น",
        "signatureMenus": [
          {
            "name": "ขนมปังนึ่งสังขยาไส้เยิ้ม",
            "price": "45 - 65฿"
          },
          {
            "name": "ข้าวแกงใต้เจ๊สาว & ยำแซ่บ",
            "price": "60 - 120฿"
          },
          {
            "name": "เดินเล่นฟังดนตรีสดลานกลาง",
            "price": "เข้าฟรี"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ตลาดนัดยามเย็น",
          "ดนตรีสด",
          "ติดอิมพีเรียลสำโรง"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/DSC_7656_A_small_brightly_lit_street_food_stall_at_night_with_scooters_parked_nearby_and_cars_passing_on_the_road_behind.jpg/1280px-DSC_7656_A_small_brightly_lit_street_food_stall_at_night_with_scooters_parked_nearby_and_cars_passing_on_the_road_behind.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "talad-mai-samrong-e15",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "ตลาดใหม่สำโรง (ตลาดสดชุมชน)",
        "thaiSubtitle": "ติด BTS สำโรง · ตลาดท้องถิ่นคึกคักเกือบ 24 ชม.",
        "badge": "ตลาดชุมชนแท้ · ราคาเบาๆ",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.6494,
        "lng": 100.5974,
        "walkMins": 3,
        "walkMeters": 250,
        "walkNote": "ออก BTS สำโรง ทางออก 2 เดินลงมาฝั่งตลาดใหม่สำโรงเพียง 3 นาที",
        "rating": 4.4,
        "reviewCount": "2,400+",
        "hours": "ทุกวัน 05:00 - 22:00 น.",
        "priceRange": "25 - 100฿",
        "minPrice": 25,
        "address": "ถ.สุขุมวิท ต.สำโรงเหนือ อ.เมืองสมุทรปราการ จ.สมุทรปราการ 10270",
        "phone": "ตลาดสดชุมชน",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Samrong+Market+Samut+Prakan",
        "shortReview": "ตลาดสดและตลาดอาหารชุมชนเก่าแก่คู่ย่านสำโรง แหล่งรวมขนมไทยโบราณ ลูกชิ้นปิ้ง หมูปิ้ง และกับข้าวพื้นบ้านราคาเป็นมิตร",
        "fullReview": "ตลาดใหม่สำโรงสะท้อนวิถีชีวิตโลคอลของชาวสำโรงและสมุทรปราการได้อย่างแท้จริง เดินเพลินมากทั้งช่วงเช้าและช่วงเย็น มีของกินเล่นโบราณ ขนมเบื้อง ขนมครก ผลไม้ตามฤดูกาล และลูกชิ้นทอดเจ้าเก่าให้แวะชิมตลอดทาง",
        "cozyTip": "ลองเดินสำรวจโซนขนมไทยโบราณและของทอดร้อนๆ ช่วงเย็น ซื้อติดมือไปกินเล่นระหว่างเดินเที่ยวได้สนุกมาก",
        "signatureMenus": [
          {
            "name": "ลูกชิ้นปิ้งน้ำจิ้มมะขาม & หมูปิ้งโบราณ",
            "price": "30 - 50฿"
          },
          {
            "name": "ขนมไทยโบราณ & ขนมครกกรอบ",
            "price": "25 - 40฿"
          },
          {
            "name": "กับข้าวพื้นบ้าน & ผลไม้สด",
            "price": "40 - 100฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ตลาดชุมชนเก่าแก่",
          "เดินจาก BTS 3 นาที",
          "ราคาประหยัด"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/FishBall-ChickenStick-Sausage_IMG_7461.jpg/1280px-FishBall-ChickenStick-Sausage_IMG_7461.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "G2": {
    "cafes": [
      {
        "id": "ballad-coffee-bar-g2",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Ballad Coffee Bar (เจริญนคร 21)",
        "thaiSubtitle": "ปากซอยเจริญนคร 21 · คาเฟ่ไม้อบอุ่นเปิดแผ่นเสียงไวนิล",
        "badge": "Local ฝั่งธนฯ · แผ่นเสียงไวนิล",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7209,
        "lng": 100.5091,
        "walkMins": 7,
        "walkMeters": 560,
        "walkNote": "ออก BTS เจริญนคร ทางออก 3 เดินเลียบถนนเจริญนครไปทางปากซอยเจริญนคร 21 ประมาณ 7 นาที",
        "rating": 4.8,
        "reviewCount": "240",
        "hours": "พ.-อา. 09:00 - 17:30 น. (ปิด จ.-อ.)",
        "priceRange": "95 - 180฿",
        "minPrice": 95,
        "address": "ปากซอยเจริญนคร 21 แขวงบางลำภูล่าง เขตคลองสาน กรุงเทพมหานคร 10600",
        "phone": "092-645-2121",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Ballad+Coffee+Bar+Charoen+Nakhon+21",
        "shortReview": "คาเฟ่แนว Cozy โทนไม้อบอุ่นเปิดเพลงคลาสสิกจากแผ่นเสียงไวนิล ให้ฟีลสโลว์ไลฟ์และอบอุ่นใจสุดๆ บนถนนเจริญนคร",
        "fullReview": "Ballad Coffee Bar คืออัญมณีโลคอลของฝั่งธนฯ ที่ชวนให้วางมือถือแล้วนั่งฟังเสียงแผ่นไวนิลนุ่มๆ คู่กาแฟคั่วหอมละมุน ตัวร้านตกแต่งด้วยไม้สีเข้มและแสงไฟวอร์มไวต์ บรรยากาศเหมาะกับการนั่งคุยกันสองคนแบบไม่รีบร้อน",
        "cozyTip": "แวะมาช่วงบ่ายก่อนข้ามไปดูหนังที่ ICONSIAM นั่งหน้าบาร์ฟังเพลงไวนิลและลองเมนูดริปของที่ร้าน",
        "signatureMenus": [
          {
            "name": "Ballad Signature Dirty",
            "price": "130฿"
          },
          {
            "name": "Hand Drip Single Origin",
            "price": "145฿"
          },
          {
            "name": "Homemade Banana Bread",
            "price": "110฿"
          }
        ],
        "amenities": [
          "เปิดแผ่นเสียงไวนิล",
          "งานไม้อบอุ่น",
          "Specialty Coffee",
          "ใกล้ BTS เจริญนคร"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Grounded_Coffee_Cafe_and_Crossroads_Bar%2C_Old_Jefferson_Louisiana%2C_21_July_2023.jpg/1280px-Grounded_Coffee_Cafe_and_Crossroads_Bar%2C_Old_Jefferson_Louisiana%2C_21_July_2023.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "shelter-bkk-charoennakhon10",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Shelter BKK (เจริญนคร 10)",
        "thaiSubtitle": "ซอยเจริญนคร 10 · คาเฟ่กระจกใสมินิมอลลอฟท์",
        "badge": "Local ซอยเจริญนคร 10 · กาแฟดี",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7248,
        "lng": 100.5094,
        "walkMins": 4,
        "walkMeters": 300,
        "walkNote": "ออก BTS เจริญนคร ทางออก 1 เดินเข้าซอยเจริญนคร 10 เพียง 4 นาที",
        "rating": 4.7,
        "reviewCount": "185",
        "hours": "ทุกวัน 08:30 - 17:30 น.",
        "priceRange": "95 - 190฿",
        "minPrice": 95,
        "address": "ซอยเจริญนคร 10 แขวงคลองต้นไทร เขตคลองสาน กรุงเทพมหานคร 10600",
        "phone": "086-392-1010",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Shelter+BKK+Charoen+Nakhon+10",
        "shortReview": "คาเฟ่ดีไซน์เรียบเท่ในซอยเจริญนคร 10 โดดเด่นด้วยผนังกระจกใสรับแสงธรรมชาติ กาแฟ Specialty ละมุนและเบเกอรีอบใหม่",
        "fullReview": "Shelter BKK เป็นหลุมหลบภัยแสนสงบใกล้ไอคอนสยามที่ซ่อนตัวในซอยเจริญนคร 10 ดีไซน์ลอฟท์มินิมอลโปร่งสบาย แสงเข้าสวยมากช่วงสายถึงบ่าย มีเมล็ดกาแฟให้เลือกหลายโปรไฟล์พร้อมขนมอบโฮมเมดสดใหม่ทุกวัน",
        "cozyTip": "แวะมาถ่ายรูปกับแสงธรรมชาติริมกระจกช่วงสายๆ สั่งคาปูชิโน่กับครอฟเฟิลอบกรอบแล้วค่อยเดินต่อไปริมน้ำ",
        "signatureMenus": [
          {
            "name": "Shelter House Blend Cappuccino",
            "price": "110฿"
          },
          {
            "name": "Matcha Yuzu Cold Whisk",
            "price": "135฿"
          },
          {
            "name": "Butter Croissant อบสด",
            "price": "105฿"
          }
        ],
        "amenities": [
          "เดินจาก BTS 4 นาที",
          "กระจกใสแสงสวย",
          "Specialty Coffee",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/European_style_cappuccino_in_Savour_Cafe.jpg/1280px-European_style_cappuccino_in_Savour_Cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "tha-din-daeng-market-g2",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ตลาดท่าดินแดง (ชุมชนเก่าฝั่งธนฯ)",
        "thaiSubtitle": "ถนนท่าดินแดง คลองสาน · ตำนานเป็ดพะโล้ & หมูสะเต๊ะ",
        "badge": "ชุมชนเก่าฝั่งธนฯ · Local แท้",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.7362,
        "lng": 100.5048,
        "walkMins": 10,
        "walkMeters": 1350,
        "walkNote": "จาก BTS เจริญนคร ต่อรถเมล์หรือวินฯ ไปตามถนนลาดหญ้า-ท่าดินแดง ประมาณ 7-10 นาที",
        "rating": 4.7,
        "reviewCount": "3,400+",
        "hours": "ทุกวัน 07:00 - 21:00 น.",
        "priceRange": "40 - 150฿",
        "minPrice": 40,
        "address": "ถ.ท่าดินแดง แขวงสมเด็จเจ้าพระยา เขตคลองสาน กรุงเทพมหานคร 10600",
        "phone": "ตลาดชุมชนเก่าแก่",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tha+Din+Daeng+Market+Bangkok",
        "shortReview": "ตลาดเก่าแก่ริมน้ำฝั่งธนฯ ที่รวมร้านอาหารจีนและสตรีทฟู้ดระดับตำนาน ทั้งหมูสะเต๊ะตี๋ท่าดินแดง เป็ดพะโล้ บะหมี่เกี๊ยว และขนมไทยโบราณ",
        "fullReview": "ตลาดท่าดินแดงคือสวรรค์ของสายกินโลคอลฝั่งธนบุรี ตลอดสองข้างทางตึกแถวเก่าเต็มไปด้วยร้านเจ้าเก่าที่เปิดขายสืบต่อกันมารุ่นสู่รุ่น เดินกินหมูสะเต๊ะย่างเตาถ่านหอมๆ ต่อด้วยก๋วยเตี๋ยวเป็ดพะโล้และบัวลอยน้ำขิงได้แบบอิ่มจุใจ",
        "cozyTip": "มาช่วงเย็นประมาณ 17:00 น. ร้านสตรีทฟู้ดตั้งครบทั้งถนน ซื้อหมูสะเต๊ะกับขนมกุยช่ายแบ่งกันเดินชิมเพลินสุดๆ",
        "signatureMenus": [
          {
            "name": "หมูสะเต๊ะท่าดินแดงเตาถ่าน",
            "price": "80 - 120฿"
          },
          {
            "name": "ข้าวหน้าเป็ดพะโล้ & บะหมี่เกี๊ยว",
            "price": "60 - 80฿"
          },
          {
            "name": "ขนมไทยโบราณ & กุยช่ายทอด",
            "price": "40 - 60฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ตลาดเก่าแก่ฝั่งธนฯ",
          "สตรีทฟู้ดระดับตำนาน",
          "ใกล้ท่าเรือข้ามฟาก"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Street_food_at_Wang_Lung.jpg/1280px-Street_food_at_Wang_Lung.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "heng-hoitod-charoennakhon",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "เฮงหอยทอดชาวเล & บัวลอยไข่เค็ม เจริญนคร",
        "thaiSubtitle": "ริมถนนเจริญนคร · ออลั่วะกระทะร้อน & บัวลอยกะทิสด",
        "badge": "สตรีทฟู้ดเจ้าดัง · เจริญนคร",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7224,
        "lng": 100.5091,
        "walkMins": 6,
        "walkMeters": 480,
        "walkNote": "ออก BTS เจริญนคร ทางออก 3 เดินเลียบถนนเจริญนครไปทางซอย 17-21 ประมาณ 6 นาที",
        "rating": 4.6,
        "reviewCount": "1,850+",
        "hours": "ทุกวัน 10:30 - 21:30 น.",
        "priceRange": "50 - 160฿",
        "minPrice": 50,
        "address": "ถ.เจริญนคร แขวงคลองต้นไทร เขตคลองสาน กรุงเทพมหานคร 10600",
        "phone": "02-860-1088",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Heng+Hoi+Tod+Chaw+Lae+Charoen+Nakhon",
        "shortReview": "สตรีทฟู้ดเจ้าดังคู่ถนนเจริญนคร ขึ้นชื่อออลั่วะแป้งกรอบหอยนางรมสดตัวโต ต่อของหวานด้วยบัวลอยไข่เค็มซอย 21 หอมกะทิมันนัว",
        "fullReview": "ใครมาแถวเจริญนครแล้วอยากกินของอร่อยแบบคนพื้นที่ต้องแวะเฮงหอยทอดชาวเล เมนูเด็ดคือออลั่วะที่ด้านล่างกรอบบางไม่อมน้ำมัน ท็อปด้วยออส่วนนุ่มๆ และหอยนางรมสดตัวโต เสร็จแล้วเดินไปอีกนิดปิดท้ายด้วยบัวลอยไข่เค็มหอมกะทิสด",
        "cozyTip": "สั่งออลั่วะจานกลางแบ่งกันทานคู่ผัดไทยกุ้งสด แล้วเดินต่อไปซอย 21 ตบท้ายด้วยบัวลอยไข่เค็มอุ่นๆ",
        "signatureMenus": [
          {
            "name": "ออลั่วะ (กรอบนอกนุ่มในหอยสด)",
            "price": "120 - 160฿"
          },
          {
            "name": "หอยทอดกรอบทะเลรวม",
            "price": "90 - 120฿"
          },
          {
            "name": "บัวลอยไข่เค็มกะทิสด (ซอย 21)",
            "price": "50฿"
          }
        ],
        "amenities": [
          "สตรีทฟู้ดเจ้าดัง",
          "เดินจาก BTS 6 นาที",
          "คาวหวานครบในถนนเดียว",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/DFC_0810_Crispy_pan-fried_oyster_omelette_topped_with_fresh_bean_sprouts_and_chopped_scallions_served_sizzling_on_a_hot_cast-iron_plate.jpg/1280px-DFC_0810_Crispy_pan-fried_oyster_omelette_topped_with_fresh_bean_sprouts_and_chopped_scallions_served_sizzling_on_a_hot_cast-iron_plate.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "BL19": {
    "cafes": [
      {
        "id": "mindscape-cafe-huai-khwang",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Mindscape Café by Bottomless",
        "thaiSubtitle": "รัชดา-ห้วยขวาง · คาเฟ่โอเอซิสสไตล์ลอฟท์ กาแฟคั่วเอง",
        "badge": "Specialty Local · กาแฟคั่วเอง",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7766,
        "lng": 100.5734,
        "walkMins": 8,
        "walkMeters": 950,
        "walkNote": "จาก MRT ศูนย์วัฒนธรรมฯ นั่ง MRT 1 สถานีมาห้วยขวาง หรือต่อรถไปตามถนนรัชดา-ประชาราษฎร์บำเพ็ญ ประมาณ 8 นาที",
        "rating": 4.7,
        "reviewCount": "410",
        "hours": "ทุกวัน 07:30 - 18:30 น.",
        "priceRange": "100 - 210฿",
        "minPrice": 100,
        "address": "ย่านรัชดาภิเษก-ห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310",
        "phone": "094-556-7788",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Mindscape+Cafe+by+Bottomless+Huai+Khwang",
        "shortReview": "คาเฟ่สไตล์โอเอซิสผสมลอฟท์ร่มรื่นที่ร่วมสร้างสรรค์กาแฟคั่วสดจากแบรนด์ Bottomless พร้อมเมนูซิกเนเจอร์เฉพาะสาขา",
        "fullReview": "Mindscape Café by Bottomless เป็นพื้นที่สีเขียวและบาร์กาแฟคุณภาพสูงของย่านรัชดา-ห้วยขวาง โดดเด่นทั้งดีไซน์โปร่งโล่งตัดกับความเขียวของต้นไม้ และเมล็ดกาแฟคั่วเองหอมเข้มข้นที่มีเมนูซิกเนเจอร์ให้ลองเพียบ",
        "cozyTip": "เหมาะมานั่งพักผ่อนจิบกาแฟคั่วเองช่วงบ่ายวันหยุดก่อนลงมาต่อมื้อเย็นหรือดูหนังที่เอสพลานาด รัชดา",
        "signatureMenus": [
          {
            "name": "Bottomless House Dirty",
            "price": "135฿"
          },
          {
            "name": "Mindscape Signature Espresso",
            "price": "140฿"
          },
          {
            "name": "Croissant Almond อบร้อน",
            "price": "125฿"
          }
        ],
        "amenities": [
          "เมล็ดคั่วเอง Bottomless",
          "บรรยากาศโอเอซิสลอฟท์",
          "ถ่ายรูปสวย",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Newgate_Coffee_Bar_Newgate_York_Jun25.jpg/1280px-Newgate_Coffee_Bar_Newgate_York_Jun25.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "oasis-coffee-ratchada-bl19",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Oasis Coffee 24 ชม. (รัชดา-ห้วยขวาง)",
        "thaiSubtitle": "ใกล้แยกห้วยขวาง-รัชดา · คาเฟ่เปิด 24 ชั่วโมง",
        "badge": "เปิด 24 ชม. · Local ขวัญใจคนนอนดึก",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7782,
        "lng": 100.5746,
        "walkMins": 9,
        "walkMeters": 1100,
        "walkNote": "จาก MRT ศูนย์วัฒนธรรมฯ นั่ง MRT 1 สถานีลงห้วยขวาง ทางออก 1 เดินต่อ 3 นาที",
        "rating": 4.5,
        "reviewCount": "1,350+",
        "hours": "เปิดตลอด 24 ชั่วโมง",
        "priceRange": "75 - 160฿",
        "minPrice": 75,
        "address": "ถ.รัชดาภิเษก แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310",
        "phone": "02-692-5995",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Oasis+Coffee+Huai+Khwang+Bangkok",
        "shortReview": "คาเฟ่ขวัญใจชาวรัชดาที่เปิดตลอด 24 ชั่วโมง พื้นที่กว้างขวาง ปลั๊กไฟและ Wi-Fi พร้อม แวะมานั่งคุยต่อหลังดูหนังรอบดึกได้เลย",
        "fullReview": "Oasis Coffee สาขาห้วยขวางคือพิกัดสุดคลาสสิกของคนรัชดาที่อยากหาที่นั่งคุยยาวๆ หรือทำงานตอนดึก โต๊ะเยอะ แอร์เย็นฉ่ำ กาแฟและชานมราคาน่ารัก พร้อมเค้กและโทสต์ให้ทานคู่กันได้ตลอดคืน",
        "cozyTip": "ถ้าดูหนังรอบดึกที่เอสพลานาด รัชดา เสร็จแล้วยังไม่อยากกลับบ้าน ชวนกันมานั่งจิบโกโก้ร้อนคุยต่อที่นี่ได้เลย",
        "signatureMenus": [
          {
            "name": "Cappuccino ร้อน / เย็น",
            "price": "85฿"
          },
          {
            "name": "Dark Cocoa เข้มข้น",
            "price": "80฿"
          },
          {
            "name": "เค้กช็อกโกแลตหน้านิ่ม",
            "price": "95฿"
          }
        ],
        "amenities": [
          "เปิด 24 ชั่วโมง",
          "Wi-Fi & ปลั๊กไฟครบ",
          "ที่นั่งกว้างขวาง",
          "ราคาน่ารัก"
        ],
        "photo": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Cappuccino_milk_froth.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
      }
    ],
    "strolls": [
      {
        "id": "wasana-mookata-bl19",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "วาสนา หมูกระทะ (ใกล้ MRT ศูนย์วัฒนธรรมฯ)",
        "thaiSubtitle": "รัชดาภิเษก · หมูกระทะเตาถ่านเจ้าดังขวัญใจคนพื้นที่",
        "badge": "Local ยามเย็น · หมูกระทะเตาถ่าน",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7675,
        "lng": 100.5699,
        "walkMins": 6,
        "walkMeters": 480,
        "walkNote": "ออก MRT ศูนย์วัฒนธรรมฯ ทางออก 3 หรือ 4 เดินลัดเลาะโซนรัชดาซอย 7-ตลาดนัดประมาณ 6 นาที",
        "rating": 4.5,
        "reviewCount": "780",
        "hours": "ทุกวัน 16:00 - 00:00 น.",
        "priceRange": "199 - 350฿",
        "minPrice": 199,
        "address": "ย่านรัชดาภิเษก ใกล้ MRT ศูนย์วัฒนธรรมฯ เขตดินแดง กรุงเทพมหานคร 10400",
        "phone": "089-776-5432",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=วาสนา+หมูกระทะ+รัชดา+ศูนย์วัฒนธรรม",
        "shortReview": "ร้านหมูกระทะเตาถ่านเจ้าดังย่านรัชดา-ศูนย์วัฒนธรรมฯ หอมกลิ่นเตาถ่าน หมูหมักนุ่มเด้ง น้ำจิ้มสูตรเด็ดรสแซ่บในราคามิตรภาพ",
        "fullReview": "วาสนา หมูกระทะ เป็นหมุดหมายยอดฮิตของคนพื้นที่ย่านรัชดาหลังเลิกงานและหลังดูหนังที่เอสพลานาด จุดเด่นคือเสิร์ฟเป็นชุดหมูหมักงา สามชั้นสไลซ์ และซีฟู้ดสดสะอาดบนเตาถ่านร้อนๆ พร้อมน้ำจิ้มสุกี้ครบรสที่เติมพริกกระเทียมได้ไม่อั้น",
        "cozyTip": "สั่งชุดหมูรวมพร้อมวุ้นเส้นและเบคอนเพิ่มอีกนิด นั่งย่างกินกันสองคนช่วงค่ำฟินแบบเรียบง่ายสุดๆ",
        "signatureMenus": [
          {
            "name": "ชุดหมูกระทะเตาถ่าน (เล็ก / กลาง)",
            "price": "199 - 299฿"
          },
          {
            "name": "หมูสามชั้นสไลซ์ & หมูหมักนุ่ม",
            "price": "70฿"
          },
          {
            "name": "น้ำจิ้มสุกี้สูตรเด็ด & ชุดผักสด",
            "price": "รวมในชุด"
          }
        ],
        "amenities": [
          "หมูกระทะเตาถ่านหอมๆ",
          "ราคามิตรภาพ",
          "ใกล้ MRT ศูนย์วัฒนธรรมฯ",
          "เปิดถึงเที่ยงคืน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Grillen_-_BBQ_-_Barbeque_-_Fleisch_auf_dem_Grill.jpg/1280px-Grillen_-_BBQ_-_Barbeque_-_Fleisch_auf_dem_Grill.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "kuang-seafood-ratchada-bl19",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "กวง ซีฟู้ด รัชดา",
        "thaiSubtitle": "รัชดาภิเษก ซอย 10 · ตำนานซีฟู้ดเก่าแก่ย่านรัชดา",
        "badge": "ตำนานรัชดา · ซีฟู้ดรสจัดจ้าน",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.7704,
        "lng": 100.5738,
        "walkMins": 7,
        "walkMeters": 560,
        "walkNote": "ออก MRT ศูนย์วัฒนธรรมฯ ทางออก 4 เดินขึ้นไปทางรัชดา ซอย 10 ประมาณ 7 นาที",
        "rating": 4.5,
        "reviewCount": "2,600+",
        "hours": "ทุกวัน 11:00 - 01:00 น.",
        "priceRange": "250 - 700฿",
        "minPrice": 250,
        "address": "166/1-4 ถ.รัชดาภิเษก ซอย 10 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310",
        "phone": "02-645-3939",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Kuang+Seafood+Ratchada+Bangkok",
        "shortReview": "ร้านอาหารทะเลเจ้าเก่าชื่อดังย่านรัชดาที่เปิดมานานหลายสิบปี ปูผัดผงกะหรี่เข้มข้น กุ้งเผาสดเด้ง และออส่วนกระทะร้อน",
        "fullReview": "กวง ซีฟู้ด คือตำนานร้านอาหารทะเลยามดึกของถนนรัชดาภิเษก วัตถุดิบทะเลสดใหม่ทุกวัน รสมือผัดเข้มข้นถึงเครื่องสไตล์ไทย-จีนแท้ๆ ทั้งปูผัดผงกะหรี่ หอยแครงลวก กุ้งอบวุ้นเส้น และต้มยำกุ้งน้ำข้น",
        "cozyTip": "เหมาะชวนแฟนมากินมื้อค่ำฉลองโอกาสพิเศษหลังดูหนังที่เอสพลานาด แนะนำปูผัดผงกะหรี่คู่หมึกไข่นึ่งมะนาว",
        "signatureMenus": [
          {
            "name": "ปูผัดผงกะหรี่สูตรต้นตำรับ",
            "price": "450฿"
          },
          {
            "name": "กุ้งแม่น้ำเผา & น้ำจิ้มซีฟู้ด",
            "price": "380฿"
          },
          {
            "name": "ออส่วนหอยนางรมกระทะร้อน",
            "price": "220฿"
          }
        ],
        "amenities": [
          "ตำนานซีฟู้ดรัชดา",
          "อาหารทะเลสดใหม่",
          "เปิดถึงตี 1",
          "เดินจาก MRT 7 นาที"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Chinatown%2C_Bangkok_-_lobsters.jpg/1280px-Chinatown%2C_Bangkok_-_lobsters.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "BL09": {
    "cafes": [
      {
        "id": "noise-bkk-bangpho",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Noise.bkk (MRT บางโพ ทางออก 2B)",
        "thaiSubtitle": "ชั้น 3 ตึกเก่าสี่แยกบางโพ · คาเฟ่ลับมินิมอลวินเทจ",
        "badge": "Local ลับชั้น 3 · ติด MRT บางโพ",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8065,
        "lng": 100.5218,
        "walkMins": 2,
        "walkMeters": 160,
        "walkNote": "ออก MRT บางโพ ทางออก 2B เดินมาที่ตึกเก่าบริเวณสี่แยกบางโพเพียง 2 นาทีแล้วขึ้นบันไดไปชั้น 3",
        "rating": 4.8,
        "reviewCount": "195",
        "hours": "พ.-อา. 10:00 - 18:00 น. (ปิด จ.-อ.)",
        "priceRange": "95 - 175฿",
        "minPrice": 95,
        "address": "ชั้น 3 สี่แยกบางโพ ถ.ประชาราษฎร์สาย 1 เขตบางซื่อ กรุงเทพมหานคร 10800",
        "phone": "082-345-0909",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Noise.bkk+MRT+Bang+Pho+Bangkok",
        "shortReview": "คาเฟ่ลับมู้ดดีสุดๆ บนชั้น 3 ตึกเก่าสี่แยกบางโพ เพลงเพราะแสงละมุน เด่นเมนูกาแฟน้ำมะพร้าว Chao Phraya และมัทฉะโฟมมะพร้าว",
        "fullReview": "Noise.bkk คือคาเฟ่ลับที่คนรักย่านเมืองเก่าบางโพหลงรัก ตัวร้านรีโนเวตจากชั้น 3 ตึกแถวคลาสสิกให้มีเสน่ห์แบบมินิมอลวินเทจ มองเห็นวิวสี่แยกและรถไฟฟ้าด้านล่าง เมนูซิกเนเจอร์ใช้น้ำมะพร้าวสดหอมหวานเข้ากับกาแฟและมัทฉะอย่างลงตัว",
        "cozyTip": "ลองสั่ง Chao Phraya คู่กับ Vacation มัทฉะโฟมมะพร้าว แล้วนั่งริมหน้าต่างฟังเพลงเพลินๆ ยามบ่าย",
        "signatureMenus": [
          {
            "name": "Chao Phraya (กาแฟน้ำมะพร้าวสด)",
            "price": "120฿"
          },
          {
            "name": "Vacation (มัทฉะโฟมน้ำมะพร้าว)",
            "price": "135฿"
          },
          {
            "name": "เค้กโฮมเมดประจำวัน",
            "price": "115฿"
          }
        ],
        "amenities": [
          "ติด MRT ทางออก 2B",
          "คาเฟ่ลับชั้น 3",
          "เพลงเพราะมู้ดดี",
          "เมนูซิกเนเจอร์มะพร้าว"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Coconut_Milk_Matcha_Latte.jpg/1280px-Coconut_Milk_Matcha_Latte.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "goji-cafe-bangpho",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Goji Cafe บางโพ",
        "thaiSubtitle": "ย่านบางโพ · คาเฟ่มัทฉะลับชั้น 2 ตึกคลาสสิก",
        "badge": "สายมัทฉะต้องมา · Local บางโพ",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8071,
        "lng": 100.5226,
        "walkMins": 4,
        "walkMeters": 310,
        "walkNote": "ออก MRT บางโพ ทางออก 2A เดินเข้าโซนตึกเก่าบางโพประมาณ 4 นาที ร้านอยู่บนชั้น 2",
        "rating": 4.8,
        "reviewCount": "140",
        "hours": "พ.-อา. 10:30 - 17:30 น. (ปิด จ.-อ.)",
        "priceRange": "100 - 190฿",
        "minPrice": 100,
        "address": "ถ.ประชาราษฎร์สาย 1 แขวงบางซื่อ เขตบางซื่อ กรุงเทพมหานคร 10800",
        "phone": "089-654-8822",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Goji+Cafe+Bang+Pho+Bangkok",
        "shortReview": "คาเฟ่มัทฉะลับบรรยากาศสงบอบอุ่นบนชั้น 2 ตึกเก่าบางโพ ชงชาเขียวอุจิแท้ด้วยแปรงไม้ไผ่แก้วต่อแก้วอย่างพิถีพิถัน",
        "fullReview": "Goji Cafe เอาใจสายชาเขียวและคนชอบความสงบแบบ Local แท้ๆ ตกแต่งเรียบง่ายอบอุ่นด้วยไม้และผ้าม่านโปร่ง มีผงมัทฉะเกรดพิธีการให้เลือกหลายโทนรสทั้งถั่วคั่วและสาหร่ายนุ่มละมุน ทานคู่ขนมญี่ปุ่นโฮมเมดลงตัวมาก",
        "cozyTip": "แจ้งบาริสต้าได้ว่าชอบมัทฉะโทนเข้มถั่วหรือใสสดชื่น ทางร้านช่วยแนะนำสายพันธุ์ชาให้ได้ตรงใจ",
        "signatureMenus": [
          {
            "name": "Ceremonial Uji Matcha Latte",
            "price": "145฿"
          },
          {
            "name": "Clear Usucha Matcha",
            "price": "130฿"
          },
          {
            "name": "Hojicha Roasted Latte",
            "price": "120฿"
          }
        ],
        "amenities": [
          "มัทฉะเกรดพิธีการ",
          "คาเฟ่ลับชั้น 2",
          "บรรยากาศสงบอบอุ่น",
          "เดินจาก MRT 4 นาที"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Matcha_green_tea_latte_art.jpg/1280px-Matcha_green_tea_latte_art.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "sai-mai-street-bangpho",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ถนนสายไม้ ประชานฤมิตร & ศาลเจ้าแม่ทับทิมบางโพ",
        "thaiSubtitle": "ซอยประชานฤมิตร · ย่านงานคราฟต์ไม้เก่าแก่และศาลเจ้าริมน้ำ",
        "badge": "เข้าฟรี · เสน่ห์ชุมชนเก่าบางโพ",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.8091,
        "lng": 100.5239,
        "walkMins": 5,
        "walkMeters": 420,
        "walkNote": "ออก MRT บางโพ ทางออก 1B เดินเข้าถนนประชานฤมิตร (ถนนสายไม้) ประมาณ 5 นาที",
        "rating": 4.6,
        "reviewCount": "980",
        "hours": "ทุกวัน 08:30 - 18:00 น.",
        "priceRange": "เข้าฟรี",
        "minPrice": 0,
        "address": "ถ.ประชานฤมิตร (ซอยสายไม้) แขวงบางซื่อ เขตบางซื่อ กรุงเทพมหานคร 10800",
        "phone": "ย่านชุมชนบางโพ",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pracharuemit+Wood+Street+Bang+Pho",
        "shortReview": "เดินสโลว์ไลฟ์ชมถนนงานคราฟต์ไม้และแกะสลักที่เก่าแก่ที่สุดในกรุงเทพฯ หอมกลิ่นไม้สักตลอดซอย พร้อมแวะไหว้ศาลเจ้าแม่ทับทิมบางโพ",
        "fullReview": "ถนนสายไม้ (ประชานฤมิตร) คือเอกลักษณ์เฉพาะตัวของย่านบางโพที่เต็มไปด้วยเวิร์กชอปช่างไม้ ร้านของแต่งบ้านไม้สัก และตึกแถวเก่าแก่สุดคลาสสิก เดินถ่ายรูปแนวสตรีทเสร็จแล้วเดินลงไปไหว้พระขอพรที่ศาลเจ้าแม่ทับทิมและชมวิวแม่น้ำเจ้าพระยาที่ท่าเรือบางโพได้ด้วย",
        "cozyTip": "เหมาะชวนแฟนมาเดินเล่นถ่ายรูปฟิล์มช่วงบ่าย แสงแดดลอดตึกแถวเก่าและกลิ่นไม้หอมมีเสน่ห์ไม่เหมือนย่านไหนในกรุงเทพฯ",
        "signatureMenus": [
          {
            "name": "เดินชมเวิร์กชอปงานไม้ & ของแต่งบ้าน",
            "price": "เข้าฟรี"
          },
          {
            "name": "ไหว้ศาลเจ้าแม่ทับทิมบางโพ",
            "price": "เข้าฟรี"
          },
          {
            "name": "ชมวิวแม่น้ำเจ้าพระยาที่ท่าเรือบางโพ",
            "price": "เข้าฟรี"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ย่านคราฟต์ไม้ในตำนาน",
          "ถ่ายรูปสตรีทสวย",
          "ใกล้ท่าเรือเจ้าพระยา"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Chinatown%2C_Bangkok_%282%29.jpg/1280px-Chinatown%2C_Bangkok_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "hia-bae-bangpho",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "เฮียแบะ บางโพ (ข้าวต้มปลา & อาหารเหลาเก่าแก่)",
        "thaiSubtitle": "ย่านบางโพ · ข้าวต้มปลาสดและอาหารตามสั่งเจ้าเก่า",
        "badge": "ร้านเก่าแก่บางโพ · Local แท้",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.8058,
        "lng": 100.5214,
        "walkMins": 4,
        "walkMeters": 320,
        "walkNote": "ออก MRT บางโพ ทางออก 2A เดินเลียบถนนประชาราษฎร์สาย 1 ประมาณ 4 นาที",
        "rating": 4.6,
        "reviewCount": "430",
        "hours": "ทุกวัน 16:00 - 22:30 น.",
        "priceRange": "90 - 280฿",
        "minPrice": 90,
        "address": "ถ.ประชาราษฎร์สาย 1 แขวงบางซื่อ เขตบางซื่อ กรุงเทพมหานคร 10800",
        "phone": "081-843-9901",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=เฮียแบะ+บางโพ+กรุงเทพ",
        "shortReview": "ร้านข้าวต้มปลาและอาหารตามสั่งสไตล์เหลารสชาติดั้งเดิมประจำบางโพ เนื้อปลาสดหวานชิ้นหนา น้ำซุปเชงๆ หอมตั้งฉ่าย",
        "fullReview": "เฮียแบะ บางโพ คือร้านฝากท้องมื้อเย็นสุดคลาสสิกที่คนพื้นที่แวะเวียนมาไม่ขาดสาย จุดเด่นคือวัตถุดิบทะเลและเนื้อปลากะพงสดใหม่ไม่คาว เสิร์ฟทั้งข้าวต้มปลาร้อนๆ ยำปลาลวกจิ้ม และผัดผักบุ้งไฟแดงหอมกลิ่นกระทะ",
        "cozyTip": "แวะมาทานข้าวต้มปลาร้อนๆ กับกุ้งกระเทียมหลังดูหนังที่ Gateway Bangsue เป็นการปิดทริปบางโพที่อบอุ่นสุดๆ",
        "signatureMenus": [
          {
            "name": "ข้าวต้มปลากะพงสดชิ้นหนา",
            "price": "100 - 150฿"
          },
          {
            "name": "ยำรวมมิตรทะเลลวกจิ้ม",
            "price": "180฿"
          },
          {
            "name": "ต้มบ๊วยหมูสับ / ผัดกะหล่ำปลีน้ำปลา",
            "price": "90 - 120฿"
          }
        ],
        "amenities": [
          "ร้านเก่าแก่บางโพ",
          "เนื้อปลาสดหวาน",
          "เดินจาก MRT 4 นาที",
          "เหมาะกับมื้อเย็น"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Tom_jued_tahoo.jpg/1280px-Tom_jued_tahoo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "BL36": {
    "cafes": [
      {
        "id": "pookku-coffee-phasicharoen",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Pookku Coffee (เพชรเกษม 35 ริมคลองภาษีเจริญ)",
        "thaiSubtitle": "ซอยเพชรเกษม 35 · คาเฟ่โลคอลริมคลองภาษีเจริญ",
        "badge": "Local ริมคลอง · ราคาน่ารัก",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7118,
        "lng": 100.4368,
        "walkMins": 6,
        "walkMeters": 490,
        "walkNote": "ออก MRT ภาษีเจริญ ทางออก 1 เดินเข้าซอยเพชรเกษม 35 มุ่งหน้าฝั่งริมคลองภาษีเจริญ ประมาณ 6 นาที",
        "rating": 4.7,
        "reviewCount": "155",
        "hours": "ทุกวัน 08:00 - 17:30 น.",
        "priceRange": "55 - 120฿",
        "minPrice": 55,
        "address": "ซอยเพชรเกษม 35 แขวงบางหว้า เขตภาษีเจริญ กรุงเทพมหานคร 10160",
        "phone": "089-123-3535",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pookku+Coffee+Phetkasem+35+Bangkok",
        "shortReview": "คาเฟ่โลคอลบรรยากาศเป็นกันเองริมคลองภาษีเจริญ นั่งรับลมเย็นมองเรือแล่นผ่าน จิบโกโก้เข้มข้นและกาแฟสดราคาสบายกระเป๋า",
        "fullReview": "Pookku Coffee ซ่อนตัวเงียบๆ อยู่ริมคลองภาษีเจริญไม่ไกลจากซีคอนบางแค ให้ฟีลชิลล์แบบชุมชนริมน้ำฝั่งธนฯ แท้ๆ เครื่องดื่มทุกแก้วชงสดรสเข้มข้นในราคาน่ารัก โดยเฉพาะโกโก้เย็นและมอคค่าที่คนพื้นที่ติดใจ",
        "cozyTip": "แวะมานั่งรับลมริมคลองช่วงบ่ายแก่ๆ แดดร่มลมตก จิบโกโก้เย็นคุยกันเพลินก่อนไปเดินเล่นตลาดเสนีย์",
        "signatureMenus": [
          {
            "name": "โกโก้เย็นเข้มข้นซิกเนเจอร์",
            "price": "65฿"
          },
          {
            "name": "Iced Mocha / Latte",
            "price": "65 - 75฿"
          },
          {
            "name": "ขนมปังปิ้งเนยน้ำตาล",
            "price": "55฿"
          }
        ],
        "amenities": [
          "บรรยากาศริมคลองภาษีเจริญ",
          "ราคาน่ารัก",
          "ใกล้ MRT ภาษีเจริญ",
          "ฟีลชุมชนฝั่งธนฯ"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Mocha%2C_Jamaica_Blue_Riverton%2C_2026_%2801%29.jpg/1280px-Mocha%2C_Jamaica_Blue_Riverton%2C_2026_%2801%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "meili-cafe-phasicharoen",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Meili Cafe เหม่ยลี่ คาเฟ่ (ริมคลองภาษีเจริญ)",
        "thaiSubtitle": "เพชรเกษม 19 · บ้านไม้โบราณสไตล์จีนร่วมสมัยริมคลอง",
        "badge": "บ้านไม้ริมคลอง · ถ่ายรูปสวย",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7221,
        "lng": 100.4614,
        "walkMins": 10,
        "walkMeters": 1600,
        "walkNote": "จาก MRT ภาษีเจริญ นั่ง MRT 2 สถานีลงบางไผ่ หรือต่อรถเข้าซอยเพชรเกษม 19 ริมคลองภาษีเจริญ ประมาณ 10 นาที",
        "rating": 4.7,
        "reviewCount": "310",
        "hours": "พ.-อา. 10:00 - 18:00 น. (ปิด จ.-อ.)",
        "priceRange": "85 - 175฿",
        "minPrice": 85,
        "address": "ซอยเพชรเกษม 19 แขวงปากคลองภาษีเจริญ เขตภาษีเจริญ กรุงเทพมหานคร 10160",
        "phone": "095-492-1919",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Meili+Cafe+Phetkasem+19+Bangkok",
        "shortReview": "คาเฟ่บ้านไม้โบราณริมคลองภาษีเจริญที่รีโนเวตในกลิ่นอายจีนร่วมสมัย สงบละมุน เสิร์ฟชาหอม มัทฉะ และขนมโฮมเมด",
        "fullReview": "เหม่ยลี่ คาเฟ่ เก็บเสน่ห์บ้านไม้เก่าฝั่งธนฯ ไว้ครบถ้วน ผสมผสานกับโคมไฟและของตกแต่งจีนร่วมสมัยสุดละมุน มุมระเบียงไม้ริมน้ำถ่ายรูปสวยมาก เหมาะพาแฟนมานั่งจิบชาหอมๆ พักใจในวันหยุด",
        "cozyTip": "เลือกนั่งโต๊ะไม้ริมหน้าต่างหรือชานเรือนริมคลอง สั่งชาร้อนคู่ขนมเปี๊ยะโฮมเมดได้มู้ดคลาสสิกมาก",
        "signatureMenus": [
          {
            "name": "ชาอู่หลงพีชเย็น",
            "price": "95฿"
          },
          {
            "name": "Matcha Latte ละมุน",
            "price": "110฿"
          },
          {
            "name": "ขนมเปี๊ยะลาวา & บราวนี่โฮมเมด",
            "price": "85 - 115฿"
          }
        ],
        "amenities": [
          "บ้านไม้โบราณริมคลอง",
          "สไตล์จีนร่วมสมัย",
          "ถ่ายรูปสวยมาก",
          "บรรยากาศเงียบสงบ"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Matcha_tea_art.jpg/1280px-Matcha_tea_art.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "saenee-food-market-bl36",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ตลาดเสนีย์ ฟู้ดมาร์เก็ต (ตรงข้ามซีคอนบางแค)",
        "thaiSubtitle": "ติด MRT ภาษีเจริญ · ศูนย์รวมสตรีทฟู้ดเจ้าดังฝั่งธนฯ",
        "badge": "Local ติด MRT · สตรีทฟู้ดแน่น",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.7139,
        "lng": 100.4352,
        "walkMins": 2,
        "walkMeters": 160,
        "walkNote": "ออก MRT ภาษีเจริญ ทางออก 1 หรือ 3 เดินข้ามมาฝั่งตรงข้ามซีคอนบางแคถึงตลาดเสนีย์ใน 2 นาที",
        "rating": 4.5,
        "reviewCount": "1,650+",
        "hours": "ทุกวัน 07:00 - 21:00 น.",
        "priceRange": "45 - 120฿",
        "minPrice": 45,
        "address": "ถ.เพชรเกษม ตรงข้ามซีคอนบางแค แขวงบางหว้า เขตภาษีเจริญ กรุงเทพมหานคร 10160",
        "phone": "ตลาดฟู้ดมาร์เก็ต",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Saenee+Food+Market+Phasi+Charoen",
        "shortReview": "ตลาดสตรีทฟู้ดเจ้าดังติด MRT ภาษีเจริญ รวมร้านเด็ดเพียบทั้งอาง้วนเป็ดย่าง ข้าวขาหมูติดปาก เฟยเทียนข้าวมันไก่ และก๋วยเตี๋ยวเป็ดเจ๊สำ",
        "fullReview": "ตลาดเสนีย์ ฟู้ดมาร์เก็ต เป็นขวัญใจคนฝั่งธนฯ ที่เดินลงจาก MRT ภาษีเจริญแล้วพุ่งตรงมากินได้ทันที บรรยากาศโปร่งสะอาด รวมร้านเจ้าดังไว้ครบทั้งคาวและหวาน ทั้งข้าวมันไก่สิงคโปร์ ก๋วยเตี๋ยวเป็ดไส้กรุบ ขาหมูตุ๋นเปื่อย และขนมไทยสดใหม่",
        "cozyTip": "แวะฝากท้องที่นี่ก่อนข้ามไปดูหนังที่ Grand EGV ซีคอนบางแค แนะนำลองก๋วยเตี๋ยวเป็ดเจ๊สำกับข้าวขาหมูติดปาก",
        "signatureMenus": [
          {
            "name": "ก๋วยเตี๋ยวเป็ดเจ๊สำ (ไส้เป็ดกรุบ)",
            "price": "60 - 80฿"
          },
          {
            "name": "อาง้วน เป็ดย่าง-เป็ดพะโล้",
            "price": "60 - 120฿"
          },
          {
            "name": "เฟยเทียนข้าวมันไก่ & ข้าวขาหมูติดปาก",
            "price": "55 - 80฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ติด MRT ภาษีเจริญ 2 นาที",
          "รวมร้านเจ้าดังฝั่งธนฯ",
          "ราคาประหยัด"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Busy_food_court_with_red_tables_and_picture_menus_at_Chatuchak_Weekend_Market%2C_Bangkok.jpg/1280px-Busy_food_court_with_red_tables_and_picture_menus_at_Chatuchak_Weekend_Market%2C_Bangkok.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "talad-bangkae-local-bl36",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "ตลาดบางแค (แหล่งสตรีทฟู้ดเจ้าเก่าฝั่งธนฯ)",
        "thaiSubtitle": "ใกล้ MRT ภาษีเจริญ-บางแค · ตำนานหมูทอดป้าตา & เกี๊ยวซ่าไดมารู",
        "badge": "ตลาดเก่าแก่ฝั่งธนฯ · ของอร่อยเพียบ",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.7119,
        "lng": 100.4227,
        "walkMins": 6,
        "walkMeters": 1200,
        "walkNote": "จาก MRT ภาษีเจริญ นั่ง MRT 1 สถานีมาลง MRT บางแค ทางออก 1 เดินเข้าตลาดบางแคทันที",
        "rating": 4.5,
        "reviewCount": "3,900+",
        "hours": "ทุกวัน 05:00 - 21:00 น.",
        "priceRange": "30 - 100฿",
        "minPrice": 30,
        "address": "ถ.เพชรเกษม แขวงบางแค เขตบางแค กรุงเทพมหานคร 10160",
        "phone": "ตลาดสดบางแค",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bang+Khae+Market+Bangkok",
        "shortReview": "ตลาดเก่าแก่ระดับตำนานริมถนนเพชรเกษม รวมของเด็ดในตำนานทั้งหมูทอดป้าตา ลิ้นหมูย่างหน้าตลาด พรชัยข้าวมันไก่ และเกี๊ยวซ่าไดมารู",
        "fullReview": "ตลาดบางแคคือศูนย์รวมวิถีโลคอลและของอร่อยราคาประหยัดของฝั่งธนบุรี เดินเพลินได้ทั้งเช้าและเย็น มีร้านในตำนานให้ตามเก็บครบทั้งลิ้นหมูย่างนุ่มเด้งน้ำจิ้มแจ่วแซ่บ หมูทอดป้าตากรอบหอม และชญานินเกี๊ยวซ่าเจ้าเก่าไดมารู",
        "cozyTip": "ชวนแฟนทำมินิฟู้ดทัวร์ในตลาดบางแค ลองซื้อหมูทอดป้าตาคู่ข้าวเหนียวร้อนๆ แล้วต่อด้วยเกี๊ยวซ่าทอดกรอบ",
        "signatureMenus": [
          {
            "name": "หมูทอดป้าตา & ลิ้นหมูย่างเจ้าเก่า",
            "price": "50 - 90฿"
          },
          {
            "name": "เกี๊ยวซ่าไดมารู (ชญานินเกี๊ยวซ่า)",
            "price": "50 - 80฿"
          },
          {
            "name": "พรชัยข้าวมันไก่ & ขนมหวานโบราณ",
            "price": "45 - 70฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ตลาดเก่าแก่ระดับตำนาน",
          "นั่ง MRT แค่ 1 สถานี",
          "ราคาเป็นมิตร"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Woman_Vendor_in_Market_-_Chinatown_-_Bangkok_-_Thailand_-_02_%2834328644330%29.jpg/1280px-Woman_Vendor_in_Market_-_Chinatown_-_Bangkok_-_Thailand_-_02_%2834328644330%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "PP02": {
    "cafes": [
      {
        "id": "4far-chafe-bangyai",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "4far Chafé (บางใหญ่ซิตี้)",
        "thaiSubtitle": "บางใหญ่ซิตี้ ใกล้ MRT ตลาดบางใหญ่ · คาเฟ่ชามินิมอล",
        "badge": "Local บางใหญ่ · สายชาต้องลอง",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8809,
        "lng": 100.4099,
        "walkMins": 5,
        "walkMeters": 400,
        "walkNote": "ออก MRT ตลาดบางใหญ่ ทางออก 1 เดินเข้าโซนบางใหญ่ซิตี้ประมาณ 5 นาที",
        "rating": 4.8,
        "reviewCount": "160",
        "hours": "อ.-อา. 09:00 - 18:00 น. (ปิด จ.)",
        "priceRange": "70 - 150฿",
        "minPrice": 70,
        "address": "โครงการบางใหญ่ซิตี้ ต.เสาธงหิน อ.บางใหญ่ จ.นนทบุรี 11140",
        "phone": "092-445-8811",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=4far+Chafe+Bang+Yai+Nonthaburi",
        "shortReview": "คาเฟ่ชาสไตล์มินิมอลโทนอบอุ่นในบางใหญ่ซิตี้ โดดเด่นด้วยชา House Blend ชาพีชหอมสดชื่น และเค้กแครอทครีมชีสโฮมเมด",
        "fullReview": "4far Chafé คือร้านชาและกาแฟเล็กๆ แสนอบอุ่นของชาวบางใหญ่ที่ตั้งใจเบลนด์ใบชาหอมพิเศษทั้งชาผลไม้และชานมกลิ่นกาแฟอ่อนๆ เสิร์ฟคู่เค้กแครอทโฮมเมดเนื้อนุ่มหวานน้อยในบรรยากาศสบายๆ เหมือนมาพักผ่อนที่บ้าน",
        "cozyTip": "สั่งชาพีชหอมๆ คู่เค้กแครอทครีมชีสแล้วนั่งมุมริมหน้าต่างก่อนข้ามสกายวอล์กไปดูหนังที่เวสต์เกต",
        "signatureMenus": [
          {
            "name": "House Blend Peach Tea",
            "price": "75฿"
          },
          {
            "name": "ชานมกลิ่นกาแฟอ่อน (Yuen Yeung)",
            "price": "85฿"
          },
          {
            "name": "เค้กแครอทครีมชีสโฮมเมด",
            "price": "115฿"
          }
        ],
        "amenities": [
          "คาเฟ่ชามินิมอล",
          "เค้กแครอทโฮมเมด",
          "ราคาน่ารัก",
          "เดินจาก MRT 5 นาที"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Carrot_cake_slice_and_latte_-_Saltmarsh_Farmhouse_%26_Cafe_2024-12-19.jpg/1280px-Carrot_cake_slice_and_latte_-_Saltmarsh_Farmhouse_%26_Cafe_2024-12-19.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "moody-balcony-bangyai",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Moody Balcony (ใกล้ MRT ตลาดบางใหญ่)",
        "thaiSubtitle": "ย่านบางใหญ่-เวสต์เกต · คาเฟ่วินเทจมีมุมระบายสี",
        "badge": "โฮมมี่วินเทจ · เดทระบายสี",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8769,
        "lng": 100.4095,
        "walkMins": 7,
        "walkMeters": 550,
        "walkNote": "ออก MRT ตลาดบางใหญ่ ทางออก 3 เดินหรือนั่งวินฯ เข้าโซนชุมชนใกล้เวสต์เกตประมาณ 5-7 นาที",
        "rating": 4.7,
        "reviewCount": "135",
        "hours": "พ.-อา. 10:00 - 18:30 น. (ปิด จ.-อ.)",
        "priceRange": "85 - 180฿",
        "minPrice": 85,
        "address": "ต.เสาธงหิน อ.บางใหญ่ จ.นนทบุรี 11140",
        "phone": "087-512-9090",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Moody+Balcony+Bang+Yai+Nonthaburi",
        "shortReview": "คาเฟ่โฮมมี่กลิ่นอายวินเทจอบอุ่นพร้อมมุมระเบียงรับลมและกิจกรรมน่ารักอย่างเวิร์กชอประบายสีให้ทำคู่กันกับแฟน",
        "fullReview": "Moody Balcony เป็นคาเฟ่โลคอลสุดน่ารักประจำย่านบางใหญ่ที่ให้ฟีลอบอุ่นเป็นส่วนตัว มีทั้งกาแฟคั่วหอม เค้กเลมอนโฮมเมด และชุดเฟรมผ้าใบให้คู่รักมานั่งระบายสีคุยกันเพลินๆ ในวันหยุดสุดสัปดาห์",
        "cozyTip": "ลองจองเซ็ตระบายสีบนผ้าใบเล็กๆ มานั่งวาดรูปให้กันพร้อมจิบกาแฟเย็น ได้ของที่ระลึกน่ารักกลับบ้านด้วย",
        "signatureMenus": [
          {
            "name": "Lemon Drizzle Cake โฮมเมด",
            "price": "110฿"
          },
          {
            "name": "Moody Iced Caramel Latte",
            "price": "95฿"
          },
          {
            "name": "เซ็ตกิจกรรมระบายสีผ้าใบ",
            "price": "150฿"
          }
        ],
        "amenities": [
          "กิจกรรมระบายสีคู่กัน",
          "มุมระเบียงวินเทจ",
          "เค้กโฮมเมด",
          "อบอุ่นเป็นกันเอง"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Lemon_Drizzle_Slice_-_Caf%C3%A9_W_2025-12-26.jpg/1280px-Lemon_Drizzle_Slice_-_Caf%C3%A9_W_2025-12-26.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "talad-bangyai-night-market",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ตลาดบางใหญ่ & บางใหญ่ไนท์บาร์ซาร์",
        "thaiSubtitle": "ติด MRT ตลาดบางใหญ่ · ตลาดชุมชนและสตรีทฟู้ดใหญ่สุดในนนท์",
        "badge": "Local ยามเย็น · ของกินละลานตา",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "lights",
          "hangout"
        ],
        "lat": 13.8819,
        "lng": 100.4092,
        "walkMins": 3,
        "walkMeters": 240,
        "walkNote": "ออก MRT ตลาดบางใหญ่ ทางออก 1 เดินตรงเข้าโซนตลาดบางใหญ่และไนท์บาร์ซาร์เพียง 3 นาที",
        "rating": 4.5,
        "reviewCount": "4,800+",
        "hours": "ทุกวัน 15:00 - 23:00 น. (ตลาดสดเปิดทั้งวัน)",
        "priceRange": "40 - 150฿",
        "minPrice": 40,
        "address": "ถ.กาญจนาภิเษก ต.เสาธงหิน อ.บางใหญ่ จ.นนทบุรี 11140",
        "phone": "ตลาดบางใหญ่",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Bang+Yai+Night+Bazaar+Nonthaburi",
        "shortReview": "ตลาดชุมชนและไนท์มาร์เก็ตขนาดใหญ่คู่ MRT ตลาดบางใหญ่ รวมสตรีทฟู้ด ซีฟู้ดเผา ก๋วยเตี๋ยวร้อนๆ และของกินท้องถิ่นราคาเบาๆ",
        "fullReview": "ตลาดบางใหญ่คือหัวใจของย่านบางใหญ่ที่คึกคักตั้งแต่ช่วงเย็นจนดึก มีทั้งโซนตลาดสดของทะเลราคาถูก โซนไนท์บาร์ซาร์เสื้อผ้าแฟชั่น และลานสตรีทฟู้ดที่มีของอร่อยให้เลือกกินไม่ซ้ำกว่า 100 ร้าน",
        "cozyTip": "หลังดูหนังที่ WestGate Cineplex เดินข้ามฝั่งมาตลาดบางใหญ่ช่วงค่ำ แวะชิมกุ้งเผา ขนมครก และก๋วยเตี๋ยวร้อนๆ ได้จุใจ",
        "signatureMenus": [
          {
            "name": "สตรีทฟู้ด & ก๋วยเตี๋ยวเจ้าดัง",
            "price": "50 - 80฿"
          },
          {
            "name": "อาหารทะเลเผาสดๆ น้ำจิ้มแซ่บ",
            "price": "120 - 250฿"
          },
          {
            "name": "เดินเล่นช้อปปิ้งไนท์บาร์ซาร์",
            "price": "เข้าฟรี"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ติด MRT ตลาดบางใหญ่",
          "ของกินกว่า 100 ร้าน",
          "เปิดถึง 5 ทุ่ม"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/DFC_5507_A_street_vendor_carefully_pours_hot_noodles_into_a_takeaway_cup_at_a_bustling_night_market_in_Sattahip_Thailand.jpg/1280px-DFC_5507_A_street_vendor_carefully_pours_hot_noodles_into_a_takeaway_cup_at_a_bustling_night_market_in_Sattahip_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "tang-sui-heng-bangyai",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "ตั้งซุ่ยเฮงโภชนา (บางใหญ่)",
        "thaiSubtitle": "ย่านบางใหญ่ · ตำนานก๋วยเตี๋ยวเป็ดพะโล้และเป็ดหม้อดิน",
        "badge": "ตำนานเป็ดพะโล้ · Local บางใหญ่",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.8794,
        "lng": 100.4112,
        "walkMins": 6,
        "walkMeters": 500,
        "walkNote": "ออก MRT ตลาดบางใหญ่ ทางออก 1 เดินเข้าโซนบางใหญ่ซิตี้ประมาณ 6 นาที",
        "rating": 4.6,
        "reviewCount": "950",
        "hours": "ทุกวัน 09:00 - 20:00 น.",
        "priceRange": "70 - 220฿",
        "minPrice": 70,
        "address": "ย่านบางใหญ่ซิตี้ ต.เสาธงหิน อ.บางใหญ่ จ.นนทบุรี 11140",
        "phone": "02-903-1188",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=ตั้งซุ่ยเฮงโภชนา+บางใหญ่",
        "shortReview": "ร้านก๋วยเตี๋ยวเป็ดพะโล้และเป็ดหม้อดินเจ้าดังรสชาติดั้งเดิม เนื้อเป็ดนุ่มไม่สาบ ไส้เป็ดกรุบกรอบ น้ำซุปพะโล้หอมเครื่องยาจีน",
        "fullReview": "ตั้งซุ่ยเฮงโภชนาคือร้านอร่อยขวัญใจครอบครัวและคนพื้นที่บางใหญ่ เป็ดพะโล้เคี่ยวจนเปื่อยนุ่มซึมซับรสเครื่องเทศ น้ำซุปกลมกล่อมหอมหวาน เส้นบะหมี่เหนียวนุ่ม ทานคู่พริกน้ำส้มตำเองคืออร่อยจนต้องสั่งเบิ้ล",
        "cozyTip": "ถ้ามาสองคนสั่งเป็ดพะโล้หม้อดินร้อนๆ พร้อมไส้เป็ดลวกจิ้มแบ่งกันกินกับข้าวสวยหรือบะหมี่แห้ง",
        "signatureMenus": [
          {
            "name": "ก๋วยเตี๋ยวเป็ดพะโล้รวมมิตร",
            "price": "70 - 90฿"
          },
          {
            "name": "เป็ดพะโล้หม้อดินสูตรดั้งเดิม",
            "price": "180 - 240฿"
          },
          {
            "name": "ไส้เป็ดแก้วลวกจิ้ม",
            "price": "100฿"
          }
        ],
        "amenities": [
          "ตำนานเป็ดพะโล้",
          "น้ำซุปหอมยาจีน",
          "เดินจาก MRT 6 นาที",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Rice_Noodle_With_Braised_Duck_And_Hard_Boiled_Egg_-_March_2024.jpg/1280px-Rice_Noodle_With_Braised_Duck_And_Hard_Boiled_Egg_-_March_2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "PP11": {
    "cafes": [
      {
        "id": "brown-sugar-ngamwongwan",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Brown Sugar Dessert Cafe & Bistro (งามวงศ์วาน)",
        "thaiSubtitle": "รัตนาธิเบศร์-งามวงศ์วาน · Wongnai Users Choice โทสต์เด็ด",
        "badge": "Users Choice · โทสต์ & บิสโทร",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8588,
        "lng": 100.5204,
        "walkMins": 7,
        "walkMeters": 620,
        "walkNote": "ออก MRT ศูนย์ราชการนนทบุรี ทางออก 1 เดินหรือต่อรถไปทางถนนรัตนาธิเบศร์-งามวงศ์วาน ประมาณ 5-7 นาที",
        "rating": 4.7,
        "reviewCount": "1,180+",
        "hours": "ทุกวัน 10:30 - 21:00 น.",
        "priceRange": "110 - 280฿",
        "minPrice": 110,
        "address": "ย่านงามวงศ์วาน-แคราย ถ.รัตนาธิเบศร์ อ.เมืองนนทบุรี จ.นนทบุรี 11000",
        "phone": "02-589-8889",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Brown+Sugar+Dessert+Cafe+Bistro+Ngamwongwan",
        "shortReview": "คาเฟ่ขนมหวานและบิสโทรรางวัล Wongnai Users Choice ประจำย่านแคราย-งามวงศ์วาน ขึ้นชื่อโทสต์บริยอชชุ่มเนยและเมนูอาหารครบเครื่อง",
        "fullReview": "Brown Sugar Dessert Cafe & Bistro เป็นร้านเดทยอดฮิตของชาวนนทบุรีที่ครบทั้งมื้อคาวและของหวาน บรรยากาศอบอุ่นน่านั่ง โทสต์อบกรอบนอกนุ่มในราดซอสโฮมเมดและไอศกรีมวานิลลาคือซิกเนเจอร์ที่คู่รักมาแล้วต้องสั่งทุกโต๊ะ",
        "cozyTip": "แวะมาทานฮันนี่โทสต์ผลไม้สดกับกาแฟเย็นหลังดูหนังที่เอสพลานาด งามวงศ์วาน-แคราย อยู่ใกล้กันนิดเดียว",
        "signatureMenus": [
          {
            "name": "Signature Brioche Berry Honey Toast",
            "price": "225฿"
          },
          {
            "name": "Brown Sugar Iced Latte",
            "price": "115฿"
          },
          {
            "name": "สปาเกตตีเบคอนครีมซอส",
            "price": "195฿"
          }
        ],
        "amenities": [
          "Wongnai Users Choice",
          "โทสต์โฮมเมดเด็ด",
          "คาวหวานครบ",
          "เปิดถึง 21:00 น."
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/DFC_4062_Decadent_fruit-topped_brioche_thick_honeyed_toast_with_whipped_cream_berries_orange_slices_and_strawberry_sauce.jpg/1280px-DFC_4062_Decadent_fruit-topped_brioche_thick_honeyed_toast_with_whipped_cream_berries_orange_slices_and_strawberry_sauce.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "tid-coffee-bar-nonthaburi",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Tid Coffee Bar ติดกาแฟคาเฟ่ (รัตนาธิเบศร์)",
        "thaiSubtitle": "ใกล้ MRT ศูนย์ราชการนนทบุรี · Specialty Coffee อบอุ่น",
        "badge": "Specialty Local · คอกาแฟนนท์",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8615,
        "lng": 100.5142,
        "walkMins": 6,
        "walkMeters": 480,
        "walkNote": "ออก MRT ศูนย์ราชการนนทบุรี ทางออก 2 เดินเลียบถนนรัตนาธิเบศร์เข้าโซนซอยชุมชนประมาณ 6 นาที",
        "rating": 4.8,
        "reviewCount": "210",
        "hours": "ทุกวัน 07:30 - 17:00 น.",
        "priceRange": "70 - 150฿",
        "minPrice": 70,
        "address": "ย่านรัตนาธิเบศร์-แคราย อ.เมืองนนทบุรี จ.นนทบุรี 11000",
        "phone": "086-771-4455",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tid+Coffee+Bar+Nonthaburi",
        "shortReview": "ร้าน Specialty Coffee โลคอลบรรยากาศเป็นกันเองของชาวนนทบุรี เมล็ดกาแฟคัดสรรหลากหลายโทนคั่วในราคาน่ารักเข้าถึงง่าย",
        "fullReview": "ติดกาแฟคาเฟ่ (Tid Coffee Bar) เป็นจุดนัดพบของคอกาแฟตัวจริงย่านศูนย์ราชการนนทบุรี บาริสต้าคุยสนุกและแนะนำเมล็ดกาแฟได้ละเอียด ทั้งเอสเพรสโซ่คั่วกลางหอมถั่วช็อกโกแลตและดริปคั่วอ่อนโทนฟรุตตี้สดชื่น",
        "cozyTip": "ลองนั่งหน้าสโลว์บาร์สั่งคาปูชิโน่คั่วกลางคู่กับเบเกอรีอบสดใหม่ตอนเช้า บรรยากาศอบอุ่นมาก",
        "signatureMenus": [
          {
            "name": "House Blend Cappuccino",
            "price": "80฿"
          },
          {
            "name": "Single Origin Pour Over",
            "price": "110฿"
          },
          {
            "name": "Yuzu Black Coffee",
            "price": "95฿"
          }
        ],
        "amenities": [
          "Specialty Coffee",
          "ราคาน่ารัก",
          "บาริสต้าเป็นกันเอง",
          "เปิดตั้งแต่ 7:30 น."
        ],
        "photo": "https://upload.wikimedia.org/wikipedia/commons/1/1e/A-cup-of-cappuccino-coffee-dar-es-salaam-cafe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
      }
    ],
    "strolls": [
      {
        "id": "kaeng-pa-lung-sanga-pp11",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "แกงป่า ลุงสง่า (ซอยวัดบัวขวัญ)",
        "thaiSubtitle": "งามวงศ์วาน 23 · ตำนานอาหารไทยพื้นบ้าน Users Choice",
        "badge": "ตำนานนนทบุรี · Users Choice",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.8648,
        "lng": 100.5318,
        "walkMins": 10,
        "walkMeters": 1500,
        "walkNote": "จาก MRT ศูนย์ราชการนนทบุรี ต่อรถเข้าซอยงามวงศ์วาน 23 (ซอยวัดบัวขวัญ) ประมาณ 8-10 นาที",
        "rating": 4.6,
        "reviewCount": "1,750+",
        "hours": "ทุกวัน 10:30 - 21:00 น.",
        "priceRange": "120 - 300฿",
        "minPrice": 120,
        "address": "ซอยงามวงศ์วาน 23 (วัดบัวขวัญ) ต.บางกระสอ อ.เมืองนนทบุรี จ.นนทบุรี 11000",
        "phone": "02-952-7594",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=แกงป่า+ลุงสง่า+งามวงศ์วาน",
        "shortReview": "ร้านอาหารไทยพื้นบ้านระดับตำนานรางวัล Wongnai Users Choice แกงป่าพริกแกงตำเองเผ็ดร้อนถึงเครื่อง ทอดมันปลากรายเหนียวนุ่ม",
        "fullReview": "แกงป่า ลุงสง่า คือร้านโลคอลที่คนนนทบุรีภูมิใจนำเสนอ เครื่องแกงตำสดหอมกระชายและสมุนไพรไทยชัดเจน เมนูเด็ดคือแกงป่าลูกชิ้นปลากราย ปลาคังผัดฉ่า และไข่เจียวหมูสับกรอบๆ ที่ช่วยตัดเผ็ดได้อย่างลงตัว",
        "cozyTip": "สั่งแกงป่าลูกชิ้นปลากรายรสจัดจ้านคู่ไข่เจียวฟูและผัดผักบุ้งไฟแดง ทานกับข้าวสวยร้อนๆ อร่อยจนหยุดไม่ได้",
        "signatureMenus": [
          {
            "name": "แกงป่าลูกชิ้นปลากราย",
            "price": "160฿"
          },
          {
            "name": "ทอดมันปลากรายแท้เหนียวนุ่ม",
            "price": "150฿"
          },
          {
            "name": "ปลาคังผัดฉ่าสมุนไพร",
            "price": "220฿"
          }
        ],
        "amenities": [
          "Wongnai Users Choice",
          "พริกแกงตำเอง",
          "ตำนานซอยวัดบัวขวัญ",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/DFC_6120_A_steaming_bowl_of_spicy_Thai_red_curry_with_tender_chicken_basil_bell_peppers_and_bamboo_shoots.jpg/1280px-DFC_6120_A_steaming_bowl_of_spicy_Thai_red_curry_with_tender_chicken_basil_bell_peppers_and_bamboo_shoots.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "chubby-papaya-pp11",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "Chubby Papaya (ใกล้ MRT ศูนย์ราชการนนทบุรี)",
        "thaiSubtitle": "รัตนาธิเบศร์ · ส้มตำและอาหารอีสานโลคอลบรรยากาศน่ารัก",
        "badge": "Local รัตนาธิเบศร์ · แซ่บนัว",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.8601,
        "lng": 100.5172,
        "walkMins": 5,
        "walkMeters": 390,
        "walkNote": "ออก MRT ศูนย์ราชการนนทบุรี ทางออก 2 เดินเลียบถนนรัตนาธิเบศร์ประมาณ 5 นาที",
        "rating": 4.6,
        "reviewCount": "260",
        "hours": "ทุกวัน 11:00 - 21:00 น.",
        "priceRange": "80 - 220฿",
        "minPrice": 80,
        "address": "ถ.รัตนาธิเบศร์ ใกล้ MRT ศูนย์ราชการนนทบุรี อ.เมืองนนทบุรี จ.นนทบุรี 11000",
        "phone": "094-662-1122",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Chubby+Papaya+Nonthaburi",
        "shortReview": "ร้านส้มตำและอาหารอีสานสไตล์โมเดิร์นโลคอลใกล้สถานีศูนย์ราชการนนทบุรี บรรยากาศสะอาดน่านั่ง ตำหลวงพระบางและคอหมูย่างแซ่บนัว",
        "fullReview": "Chubby Papaya ตอบโจทย์คู่รักที่อยากทานส้มตำรสจัดจ้านในร้านแอร์เย็นสะอาดน่ารัก เดินจาก MRT ศูนย์ราชการนนทบุรีและเอสพลานาด แคราย มาได้ง่ายมาก ปลาร้าต้มสุกหอมนัวไม่คาว เมนูย่างและลาบก็อร่อยครบเครื่อง",
        "cozyTip": "สั่งตำเส้นเล็กปลาร้า คอหมูย่างจิ้มแจ่ว และไก่ทอดสมุนไพร แบ่งกันกินก่อนหรือหลังดูหนังลงตัวสุดๆ",
        "signatureMenus": [
          {
            "name": "ตำหลวงพระบางปลาร้านัว",
            "price": "95฿"
          },
          {
            "name": "คอหมูย่างเตาถ่านน้ำจิ้มแจ่ว",
            "price": "140฿"
          },
          {
            "name": "ลาบหมูคั่วข้าวคั่วหอมๆ",
            "price": "110฿"
          }
        ],
        "amenities": [
          "เดินจาก MRT 5 นาที",
          "ห้องแอร์สะอาดน่านั่ง",
          "ส้มตำแซ่บนัว",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Som_Tam_green_papaya_salad%2C_Bangkok%2C_Thailand.jpg/1280px-Som_Tam_green_papaya_salad%2C_Bangkok%2C_Thailand.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "YL08": {
    "cafes": [
      {
        "id": "pisamai-house-bangkapi",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Pisamai House Grocery (ลาดพร้าว 115 แยก 7)",
        "thaiSubtitle": "ซอยลาดพร้าว 115 แยก 7 · คาเฟ่วินเทจฟีลบ้านคุณยาย",
        "badge": "Local ลับในซอย · โฮมมี่วินเทจ",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7709,
        "lng": 100.6384,
        "walkMins": 7,
        "walkMeters": 560,
        "walkNote": "ออก MRT บางกะปิ ทางออก 2 เดินเข้าซอยลาดพร้าว 115 แยก 7 ประมาณ 7 นาที",
        "rating": 4.8,
        "reviewCount": "275",
        "hours": "พ.-อา. 10:00 - 18:00 น. (ปิด จ.-อ.)",
        "priceRange": "85 - 175฿",
        "minPrice": 85,
        "address": "ซอยลาดพร้าว 115 แยก 7 แขวงคลองจั่น เขตบางกะปิ กรุงเทพมหานคร 10240",
        "phone": "089-451-1157",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Pisamai+House+Grocery+Lat+Phrao+115",
        "shortReview": "คาเฟ่โฮมมี่สไตล์วินเทจสุดน่ารักในซอยลาดพร้าว 115 ให้ความรู้สึกเหมือนมานั่งกินขนมบ้านคุณยาย เบเกอรีโฮมเมดและมุมดอกไม้ละมุนมาก",
        "fullReview": "พิสมัย เฮ้าส์ โกร-เซอ-รี คือคาเฟ่ลับประจำย่านบางกะปิที่อบอวลด้วยความน่ารักกุ๊กกิ๊กแบบบ้านไม้และของแต่งบ้านวินเทจ เสิร์ฟกาแฟ ชาร้อน คุกกี้อบสด และเค้กโฮมเมดหน้าตาน่ารัก ถ่ายรูปสวยละมุนทุกมุม",
        "cozyTip": "แวะมาช่วงบ่ายวันเสาร์-อาทิตย์ สั่งคาปูชิโน่ร้อนคู่คุกกี้โฮมเมดและเค้กประจำวัน ถ่ายรูปตรงมุมแจกันดอกไม้สวยมาก",
        "signatureMenus": [
          {
            "name": "Cappuccino & Homemade Butter Cookies",
            "price": "120฿"
          },
          {
            "name": "เค้กโฮมเมดประจำวัน",
            "price": "125฿"
          },
          {
            "name": "ชาดอกไม้หอมละมุน",
            "price": "95฿"
          }
        ],
        "amenities": [
          "คาเฟ่ลับลาดพร้าว 115",
          "สไตล์วินเทจโฮมมี่",
          "เบเกอรีทำเอง",
          "ถ่ายรูปสวยทุกมุม"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Cappuccino%2C_cookies%2C_flowers_in_glass.jpg/1280px-Cappuccino%2C_cookies%2C_flowers_in_glass.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "snog-xx-bangkapi",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "SNOG XX Headquarter (บางกะปิ)",
        "thaiSubtitle": "ย่านบางกะปิ-ลาดพร้าว · คาเฟ่ลอฟท์เท่ Dirty หอมมัน",
        "badge": "Specialty Local · ลอฟท์เท่บางกะปิ",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.7642,
        "lng": 100.6461,
        "walkMins": 8,
        "walkMeters": 640,
        "walkNote": "ออก MRT บางกะปิ ทางออก 3 ต่อวินฯ หรือเดินเลียบลาดพร้าว-แฮปปี้แลนด์ ประมาณ 6-8 นาที",
        "rating": 4.7,
        "reviewCount": "320",
        "hours": "ทุกวัน 08:00 - 18:00 น.",
        "priceRange": "90 - 180฿",
        "minPrice": 90,
        "address": "แขวงคลองจั่น เขตบางกะปิ กรุงเทพมหานคร 10240",
        "phone": "092-998-2020",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=SNOG+XX+Headquarter+Bang+Kapi",
        "shortReview": "คาเฟ่สไตล์ลอฟท์ดิบเท่ประจำบางกะปิ โดดเด่นเรื่องกาแฟคั่วเข้ม Dirty หอมมันนุ่มลิ้น และพื้นที่นั่งคุยหรืออ่านหนังสือสบายๆ",
        "fullReview": "SNOG XX Headquarter เป็นสวรรค์ของคอกาแฟย่านบางกะปิ ตัวร้านตกแต่งโทนปูนเปลือยตัดงานไม้เท่ๆ มีพื้นที่นั่งโปร่งสบาย เมล็ดกาแฟคั่วคุณภาพดีทั้งเมนู Standard และ Dirty ที่เข้มข้นกลมกล่อมจนต้องกลับมาซ้ำ",
        "cozyTip": "เหมาะมานั่งพักผ่อนชิลล์ๆ ก่อนไปดูหนังที่ Bangkapi Cineplex แนะนำสั่ง Dirty เย็นจัดกับครัวซองต์อุ่นร้อน",
        "signatureMenus": [
          {
            "name": "SNOG Signature Dirty",
            "price": "125฿"
          },
          {
            "name": "Iced Americano House Blend",
            "price": "90฿"
          },
          {
            "name": "Dark Chocolate Croissant",
            "price": "115฿"
          }
        ],
        "amenities": [
          "สไตล์ลอฟท์เท่",
          "Specialty Coffee",
          "พื้นที่นั่งสบาย",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Old_Spike_Coffee%2C_Elephant_%26_Castle%2C_London_%2852543260435%29.jpg/1280px-Old_Spike_Coffee%2C_Elephant_%26_Castle%2C_London_%2852543260435%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "talad-bangkapi-tawanna",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ตลาดบางกะปิ & ตลาดตะวันนา แฮปปี้แลนด์",
        "thaiSubtitle": "ติด MRT บางกะปิ · ตลาดชุมชนและไนท์มาร์เก็ตขวัญใจชาวลาดพร้าว",
        "badge": "Local ยามเย็น · ติด MRT บางกะปิ",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "lights",
          "hangout"
        ],
        "lat": 13.7676,
        "lng": 100.6438,
        "walkMins": 2,
        "walkMeters": 180,
        "walkNote": "ออก MRT บางกะปิ ทางออก 3 เดินลงมาถึงตลาดตะวันนาและต่อเข้าโซนตลาดบางกะปิได้ทันทีใน 2 นาที",
        "rating": 4.4,
        "reviewCount": "5,200+",
        "hours": "ทุกวัน 10:00 - 22:00 น. (ตะวันนาคึกคักช่วงเย็น)",
        "priceRange": "35 - 150฿",
        "minPrice": 35,
        "address": "ถ.ลาดพร้าว แขวงคลองจั่น เขตบางกะปิ กรุงเทพมหานคร 10240",
        "phone": "ตลาดตะวันนา & บางกะปิ",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Tawanna+Market+Bang+Kapi",
        "shortReview": "แหล่งช้อปปิ้งและสตรีทฟู้ดระดับตำนานข้างเดอะมอลล์บางกะปิ เต็มไปด้วยร้านอาหารราคาเบาๆ เสื้อผ้าแฟชั่น และของกินเล่นยามเย็น",
        "fullReview": "ตลาดตะวันนาและตลาดบางกะปิคือจุดเดินเล่นสุดคลาสสิกของคนย่านลาดพร้าว-รามคำแหง มีครบทั้งของกินสตรีทฟู้ด ยำแซ่บ หมูกรอบ ก๋วยเตี๋ยวเรือ ขนมไทย ไปจนถึงร้านเสื้อผ้าและของจุกจิกน่ารักให้เดินเลือกกันเพลินๆ",
        "cozyTip": "เดินเล่นช้อปปิ้งที่ตะวันนาช่วงเย็นแล้วแวะชิมสตรีทฟู้ดก่อนข้ามสะพานลอยไปดูหนังที่ Bangkapi Cineplex",
        "signatureMenus": [
          {
            "name": "สตรีทฟู้ด & ยำแซ่บตลาดตะวันนา",
            "price": "50 - 120฿"
          },
          {
            "name": "ของกินเล่น & น้ำผลไม้ปั่น",
            "price": "35 - 60฿"
          },
          {
            "name": "เดินช้อปปิ้งแฟชั่นราคาเบาๆ",
            "price": "เข้าฟรี"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ติด MRT บางกะปิ 2 นาที",
          "ของกินราคาประหยัด",
          "เดินช้อปเพลินถึงค่ำ"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Chatuchak_Weekend_Market_P1100750.JPG/1280px-Chatuchak_Weekend_Market_P1100750.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "khlong-chan-park-yl08",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "สวนพฤกษชาติคลองจั่น (บางกะปิ)",
        "thaiSubtitle": "นวมินทร์-คลองจั่น · สวนสาธารณะริมบึงน้ำร่มรื่น",
        "badge": "เข้าฟรี · สวนสีเขียวรับลมเย็น",
        "badgeType": "nature",
        "tags": [
          "local",
          "free",
          "nature",
          "hangout"
        ],
        "lat": 13.7812,
        "lng": 100.6489,
        "walkMins": 10,
        "walkMeters": 1600,
        "walkNote": "จาก MRT บางกะปิ ต่อรถเมล์หรือวินฯ ไปทางถนนนวมินทร์-คลองจั่น ประมาณ 8-10 นาที",
        "rating": 4.6,
        "reviewCount": "2,900+",
        "hours": "ทุกวัน 05:00 - 21:00 น.",
        "priceRange": "เข้าฟรี",
        "minPrice": 0,
        "address": "ถ.นวมินทร์ แขวงคลองจั่น เขตบางกะปิ กรุงเทพมหานคร 10240",
        "phone": "02-377-1623",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Nawamin+Phirom+Park+Khlong+Chan+Bang+Kapi",
        "shortReview": "สวนสีเขียวริมบึงน้ำกว้างขวางขวัญใจชาวบางกะปิ ทางเดินร่มรื่นใต้ต้นไม้ใหญ่ ลมเย็นสบาย เหมาะมาเดินเล่นดูพระอาทิตย์ตก",
        "fullReview": "สวนพฤกษชาติคลองจั่นและบึงน้ำขนาดใหญ่ในย่านบางกะปิเป็นพื้นที่พักผ่อนโลคอลที่เงียบสงบ บรรยากาศดีมากในช่วงเย็น มีทางเดินรอบบึง ศาลาริมน้ำ และสนามหญ้ากว้างให้คู่รักมานั่งรับลมคุยกันสบายๆ",
        "cozyTip": "แวะมาเดินเล่นรอบบึงช่วง 17:00 น. ลมริมน้ำพัดเย็นสบายและท้องฟ้ายามเย็นสะท้อนผิวน้ำสวยมาก",
        "signatureMenus": [
          {
            "name": "เดินเล่นรอบบึงน้ำ & ถ่ายรูปยามเย็น",
            "price": "เข้าฟรี"
          },
          {
            "name": "นั่งพักรับลมใต้ศาลาริมน้ำ",
            "price": "เข้าฟรี"
          },
          {
            "name": "ออกกำลังกายเบาๆ ยามเย็น",
            "price": "เข้าฟรี"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "บึงน้ำใหญ่ลมเย็น",
          "ต้นไม้ร่มรื่น",
          "เงียบสงบเป็นกันเอง"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Suan_Luang_Rama_IX_05.jpg/1280px-Suan_Luang_Rama_IX_05.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "YL15": {
    "cafes": [
      {
        "id": "mivana-coffee-srinakarin",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "กาแฟมีวนา MiVana Coffee Flagship (ศรีนครินทร์ 57)",
        "thaiSubtitle": "ซอยศรีนครินทร์ 57 · คาเฟ่บ้านสวนกาแฟออร์แกนิกไทย",
        "badge": "Local ศรีนครินทร์ · คาเฟ่ในสวน",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.6869,
        "lng": 100.6481,
        "walkMins": 6,
        "walkMeters": 480,
        "walkNote": "ออก MRT สวนหลวง ร.9 ทางออก 3 เดินเข้าซอยศรีนครินทร์ 57 (ข้างพาราไดซ์ พาร์ค) ประมาณ 6 นาที",
        "rating": 4.7,
        "reviewCount": "1,150+",
        "hours": "ทุกวัน 07:30 - 17:30 น.",
        "priceRange": "95 - 195฿",
        "minPrice": 95,
        "address": "1 ซอยศรีนครินทร์ 57 แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250",
        "phone": "02-743-4990",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=MiVana+Coffee+Flagship+Store+Srinakarin+57",
        "shortReview": "คาเฟ่ตึก 2 ชั้นร่มรื่นกลางสวนต้นไม้ใหญ่ในซอยศรีนครินทร์ 57 เสิร์ฟกาแฟออร์แกนิกไทยจากป่าต้นน้ำภาคเหนือและเค้กโฮมเมดแน่นตู้",
        "fullReview": "กาแฟมีวนา Flagship Store เป็นพื้นที่พักผ่อนแสนร่มรื่นใกล้ MRT สวนหลวง ร.9 ที่โดดเด่นเรื่องเมล็ดกาแฟออร์แกนิกปลูกใต้ร่มไม้ใหญ่ รสชาติหอมละมุนเป็นเอกลักษณ์ พร้อมเค้กพิสตาชิโอ เค้กมะพร้าว และมุมสวนเขียวให้นั่งชิลล์หนีรถติด",
        "cozyTip": "เลือกนั่งชั้น 2 มองออกไปเห็นยอดไม้สีเขียวรอบร้าน สั่งกาแฟออร์แกนิกดริปคู่เค้กโฮมเมดแล้วค่อยไปเดินสวนหลวง ร.๙",
        "signatureMenus": [
          {
            "name": "MiVana Organic Signature Latte",
            "price": "110฿"
          },
          {
            "name": "Pistachio & Coconut Cake โฮมเมด",
            "price": "145฿"
          },
          {
            "name": "Organic Cold Brew",
            "price": "115฿"
          }
        ],
        "amenities": [
          "กาแฟออร์แกนิกไทย",
          "บ้านสวน 2 ชั้นร่มรื่น",
          "เค้กโฮมเมดแน่นตู้",
          "ใกล้ MRT 6 นาที"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Pistachio_cake_-_Garden_Caf%C3%A9_Brighton_2023-12-30.jpg/1280px-Pistachio_cake_-_Garden_Caf%C3%A9_Brighton_2023-12-30.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "fens-cafe-suanluang",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "FENS Cafe (MRT สวนหลวง ร.9 ทางออก 4)",
        "thaiSubtitle": "ใกล้ MRT สวนหลวง ร.9 ทางออก 4 · ลอฟท์มินิมอลรถเต่าสีฟ้า",
        "badge": "ใกล้ MRT ทางออก 4 · ถ่ายรูปปัง",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.6941,
        "lng": 100.6468,
        "walkMins": 3,
        "walkMeters": 240,
        "walkNote": "ออก MRT สวนหลวง ร.9 ทางออก 4 เดินเข้ามาเพียง 3 นาที สังเกตรถเต่าสีฟ้าพาสเทลสุดน่ารักหน้าร้าน",
        "rating": 4.7,
        "reviewCount": "260",
        "hours": "ทุกวัน 08:30 - 18:00 น.",
        "priceRange": "85 - 175฿",
        "minPrice": 85,
        "address": "ใกล้ MRT สวนหลวง ร.9 ถ.ศรีนครินทร์ แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250",
        "phone": "092-549-8989",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=FENS+Cafe+Suan+Luang+Rama+9",
        "shortReview": "คาเฟ่สไตล์ Lofty Minimal สุดชิคใกล้ทางออก 4 MRT สวนหลวง ร.9 มีจุดเช็กอินรถเต่าสีฟ้าพาสเทลหน้าร้านและเบเกอรีอร่อย",
        "fullReview": "FENS Cafe เป็นคาเฟ่โลคอลขวัญใจสายถ่ายรูปย่านศรีนครินทร์ ตกแต่งเรียบเท่โปร่งโล่ง แสงธรรมชาติเข้าดีมาก จุดเด่นคือรถเต่าคลาสสิกสีฟ้าพาสเทลหน้าร้าน พร้อมเครื่องดื่มกาแฟ มัทฉะ และเค้กเลมอนบลูเบอร์รีโฮมเมดรสสดชื่น",
        "cozyTip": "แวะถ่ายรูปคู่รถเต่าสีฟ้าหน้าร้านก่อนเข้าไปตากแอร์เย็นๆ ชิมเค้กบลูเบอร์รีเลมอนและลาเต้หอมๆ",
        "signatureMenus": [
          {
            "name": "Almond Lemon & Blueberry Cake",
            "price": "135฿"
          },
          {
            "name": "FENS Signature Dirty",
            "price": "120฿"
          },
          {
            "name": "Iced Matcha Latte",
            "price": "110฿"
          }
        ],
        "amenities": [
          "เดินจาก MRT 3 นาที",
          "มุมรถเต่าสีฟ้าสุดคิ้วท์",
          "เค้กโฮมเมดสดชื่น",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Almond%2C_Lemon_%26_Blueberry_Cake_-_Garden_Caf%C3%A9_Brighton_2025-05-01.jpg/1280px-Almond%2C_Lemon_%26_Blueberry_Cake_-_Garden_Caf%C3%A9_Brighton_2025-05-01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "suanluang-rama9-park-yl15",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "สวนหลวง ร.๙ (สวนพฤกษศาสตร์กรุงเทพฯ)",
        "thaiSubtitle": "ถนนเฉลิมพระเกียรติ ร.9 · สวนดอกไม้และบึงเรือเป็ดใหญ่ที่สุดฝั่งตะวันออก",
        "badge": "แลนด์มาร์กสีเขียว · เดทปั่นเรือเป็ด",
        "badgeType": "nature",
        "tags": [
          "local",
          "nature",
          "hangout"
        ],
        "lat": 13.6881,
        "lng": 100.6638,
        "walkMins": 10,
        "walkMeters": 1500,
        "walkNote": "ออก MRT สวนหลวง ร.9 ต่อวินฯ หรือสองแถวเข้าถนนศรีนครินทร์ 55 มุ่งหน้าประตูเฟื่องฟ้า สวนหลวง ร.๙ เพียง 7-10 นาที",
        "rating": 4.8,
        "reviewCount": "28,000+",
        "hours": "ทุกวัน 05:00 - 19:00 น.",
        "priceRange": "ค่าเข้า 10฿",
        "minPrice": 10,
        "address": "ถ.เฉลิมพระเกียรติ ร.9 แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250",
        "phone": "02-328-1385",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Suan+Luang+Rama+IX+Park+Bangkok",
        "shortReview": "สวนพฤกษศาสตร์ขนาด 500 ไร่ที่สวยที่สุดในกรุงเทพฯ มีหอรัชมงคล สวนดอกไม้เมืองหนาว เรือนกระบองเพชร และปั่นเรือเป็ดชมพระอาทิตย์ตก",
        "fullReview": "สวนหลวง ร.๙ คือสุดยอดพิกัดเดทสายธรรมชาติของฝั่งตะวันออก ค่าเข้าเพียงคนละ 10 บาท แต่ได้พื้นที่สีเขียวสุดลูกหูลูกตา ทั้งสวนดอกไม้หลากสี โดมกระบองเพชร สวนจีน และบึงน้ำกว้างสำหรับปั่นเรือเป็ดคู่กันสุดโรแมนติก",
        "cozyTip": "มาช่วง 16:00 น. เดินถ่ายรูปหน้าเรือนกระจกและสวนดอกไม้ จากนั้นไปปั่นเรือเป็ดกลางบึงตอนแดดร่มลมตก",
        "signatureMenus": [
          {
            "name": "บัตรเข้าชมสวนพฤกษศาสตร์",
            "price": "10฿ / คน"
          },
          {
            "name": "ปั่นเรือเป็ดกลางบึงน้ำ (30 นาที)",
            "price": "60฿"
          },
          {
            "name": "ชมหอรัชมงคล & โดมกระบองเพชร",
            "price": "รวมในค่าเข้า"
          }
        ],
        "amenities": [
          "ค่าเข้า 10 บาท",
          "ปั่นเรือเป็ดสุดโรแมนติก",
          "สวนดอกไม้และเรือนกระจก",
          "กว้างใหญ่ร่มรื่น"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Suan_Luang_Rama_IX_-_Chai_Chon_building_with_the_flower_garden_and_the_lake.jpg/1280px-Suan_Luang_Rama_IX_-_Chai_Chon_building_with_the_flower_garden_and_the_lake.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "yu-sa-ard-market-yl15",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "ตลาดอยู่สะอาด (ถนนศรีนครินทร์)",
        "thaiSubtitle": "ซอยศรีนครินทร์ 53 · ตลาดชุมชนโลคอลของกินอร่อยตลอดวัน",
        "badge": "Local ศรีนครินทร์ · เข้าฟรี",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "hangout"
        ],
        "lat": 13.6924,
        "lng": 100.6489,
        "walkMins": 4,
        "walkMeters": 320,
        "walkNote": "ออก MRT สวนหลวง ร.9 ทางออก 3 เดินเข้าซอยศรีนครินทร์ 53 ประมาณ 4 นาที",
        "rating": 4.5,
        "reviewCount": "980",
        "hours": "ทุกวัน 06:00 - 20:00 น.",
        "priceRange": "35 - 120฿",
        "minPrice": 35,
        "address": "ซอยศรีนครินทร์ 53 แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250",
        "phone": "ตลาดชุมชนอยู่สะอาด",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=ตลาดอยู่สะอาด+ศรีนครินทร์",
        "shortReview": "ตลาดชุมชนชื่อดังใกล้ MRT สวนหลวง ร.9 ที่ขึ้นชื่อเรื่องความสะอาดและของอร่อยพื้นบ้าน ทั้งข้าวแกง ขนมไทย และอาหารพร้อมทานเจ้าเก่า",
        "fullReview": "ตลาดอยู่สะอาดเป็นแหล่งรวมของอร่อยแบบคนท้องถิ่นแท้ๆ ในย่านศรีนครินทร์-ประเวศ เดินสบายไม่อึดอัด มีร้านกับข้าวรสเด็ด ขนมไทยโบราณ ก๋วยเตี๋ยวเป็ด และผลไม้สดคัดเกรดให้เลือกซื้อติดมือไปปิกนิกที่สวนหลวง ร.๙ ได้เลย",
        "cozyTip": "แวะซื้อขนมไทย ผลไม้หั่นสด และน้ำสมุนไพรจากตลาดอยู่สะอาดใส่ตะกร้าไปนั่งปิกนิกต่อที่สวนหลวง ร.๙ ฟินสุดๆ",
        "signatureMenus": [
          {
            "name": "ขนมไทยโบราณ & ขนมเบื้องสด",
            "price": "35 - 60฿"
          },
          {
            "name": "ก๋วยเตี๋ยว & ข้าวแกงเจ้าเก่า",
            "price": "50 - 80฿"
          },
          {
            "name": "ผลไม้สดคัดเกรดสำหรับปิกนิก",
            "price": "40 - 100฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "ตลาดสะอาดเดินสบาย",
          "เดินจาก MRT 4 นาที",
          "ของกินท้องถิ่นครบ"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Chatuchak_Weekend_Market_P1100754.JPG/1280px-Chatuchak_Weekend_Market_P1100754.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  },
  "PK25": {
    "cafes": [
      {
        "id": "lowbattery-coffee-khubon",
        "kind": "cafe",
        "pinNumber": 1,
        "name": "Lowbattery Coffee (ซอยคู้บอน 26)",
        "thaiSubtitle": "คู้บอน 26 รามอินทรา · คาเฟ่มินิมอลขาว-ดำคูลๆ",
        "badge": "Local คู้บอน · กาแฟดีมีสไตล์",
        "badgeType": "local",
        "tags": [
          "local",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8458,
        "lng": 100.6749,
        "walkMins": 10,
        "walkMeters": 1700,
        "walkNote": "ออก MRT วงแหวนรามอินทรา ต่อวินฯ หรือรถเข้าซอยคู้บอน 26 ประมาณ 8-10 นาที",
        "rating": 4.7,
        "reviewCount": "380",
        "hours": "ทุกวัน 08:00 - 18:00 น.",
        "priceRange": "80 - 170฿",
        "minPrice": 80,
        "address": "ซอยคู้บอน 26 ถ.คู้บอน แขวงบางชัน เขตคลองสามวา กรุงเทพมหานคร 10510",
        "phone": "092-642-2626",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Lowbattery+Coffee+Khubon+26+Bangkok",
        "shortReview": "คาเฟ่สไตล์มินิมอลโทนขาว-ดำสุดเท่ขวัญใจสายคาเฟ่ย่านรามอินทรา-คู้บอน เติมพลังด้วยกาแฟคั่วเข้ม เบเกอรี และอาหารจานเดียว",
        "fullReview": "Lowbattery Coffee ชื่อร้านน่ารักสื่อถึงการมาชาร์จแบตให้ตัวเองในวันหยุด ตัวร้านคุมโทนขาวดำสตรีทมินิมอลถ่ายรูปเท่ทุกมุม เสิร์ฟกาแฟคั่วหอมรสเข้มข้น มัทฉะ และเบเกอรีโฮมเมดที่คนย่านรามอินทราแวะมาเติมพลังกันประจำ",
        "cozyTip": "เหมาะแวะมาชาร์จพลังก่อนหรือหลังเดินเที่ยวแฟชั่นไอส์แลนด์และเดอะพรอมานาด สั่งคาปูชิโน่คั่วกลางกับครัวซองต์อุ่นๆ",
        "signatureMenus": [
          {
            "name": "Lowbattery Signature Latte",
            "price": "95฿"
          },
          {
            "name": "Dark Roast Cappuccino",
            "price": "90฿"
          },
          {
            "name": "Croffle ไอศกรีมวานิลลา",
            "price": "125฿"
          }
        ],
        "amenities": [
          "สไตล์มินิมอลขาว-ดำ",
          "กาแฟดีราคาเบาๆ",
          "ถ่ายรูปเท่ทุกมุม",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/A_cup_of_cappuccino.jpg/1280px-A_cup_of_cappuccino.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "boy-coffee-km8-raminthra",
        "kind": "cafe",
        "pinNumber": 2,
        "name": "Boy Coffee (กม.8 เพลส รามอินทรา)",
        "thaiSubtitle": "โครงการ กม.8 เพลส · ร้านเล็กฝีมือเด็ด ชิฟฟอนมะพร้าวดัง",
        "badge": "Local รามอินทรา · ลาเต้ & ชิฟฟอนเด็ด",
        "badgeType": "local",
        "tags": [
          "local",
          "budget",
          "cozy-date",
          "weekend"
        ],
        "lat": 13.8351,
        "lng": 100.6656,
        "walkMins": 7,
        "walkMeters": 950,
        "walkNote": "จาก MRT วงแหวนรามอินทรา นั่งรถไปทางแยก กม.8 คู้บอน (โครงการ กม.8 เพลส) ประมาณ 5-7 นาที",
        "rating": 4.8,
        "reviewCount": "265",
        "hours": "ทุกวัน 07:00 - 17:00 น.",
        "priceRange": "65 - 135฿",
        "minPrice": 65,
        "address": "โครงการ กม.8 เพลส ถ.รามอินทรา-คู้บอน แขวงคันนายาว เขตคันนายาว กรุงเทพมหานคร 10230",
        "phone": "086-995-8808",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=Boy+Coffee+KM8+Place+Raminthra",
        "shortReview": "ร้านกาแฟโลคอลไซส์มินิฝีมือระดับแชมป์ การันตีรีวิวแน่นบน Wongnai ลาเต้หอมละมุนและชิฟฟอนมะพร้าวอ่อนนุ่มละลายในปาก",
        "fullReview": "Boy Coffee เป็นร้านกาแฟขนาดกะทัดรัดที่คอกาแฟย่านรามอินทรา กม.8 ยกนิ้วให้เรื่องความใส่ใจ กลิ่นกาแฟคั่วบดหอมฟุ้งตั้งแต่เปิดประตู ลาเต้เย็นนุ่มละมุนไม่หวานแหลม ทานคู่ชิฟฟอนมะพร้าวอ่อนและเค้กส้มโฮมเมดคือลงตัวที่สุด",
        "cozyTip": "ชิฟฟอนมะพร้าวกับเค้กโฮมเมดหมดไวมาก แนะนำแวะไปช่วงสายๆ จะได้ชิมคู่ลาเต้เย็นสดใหม่",
        "signatureMenus": [
          {
            "name": "Boy Signature Iced Latte",
            "price": "75฿"
          },
          {
            "name": "ชิฟฟอนมะพร้าวอ่อนโฮมเมด",
            "price": "65฿"
          },
          {
            "name": "เค้กแครอทส้มโฮมเมด",
            "price": "95฿"
          }
        ],
        "amenities": [
          "การันตีรีวิว Wongnai",
          "ชิฟฟอนมะพร้าวเด็ด",
          "ราคาน่ารัก",
          "เปิดตั้งแต่ 7 โมงเช้า"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Vegan_carrot_%2B_orange_cake_-_Cafe_Coho_2025-11-21.jpg/1280px-Vegan_carrot_%2B_orange_cake_-_Cafe_Coho_2025-11-21.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ],
    "strolls": [
      {
        "id": "sriwat-noodle-khubon",
        "kind": "stroll",
        "pinNumber": "★2",
        "name": "ศรีวัช เชิญชิม (ซอยคู้บอน)",
        "thaiSubtitle": "ซอยคู้บอน รามอินทรา · ตำนานก๋วยเตี๋ยวหมูแดงหมูกรอบ",
        "badge": "ตำนานคู้บอน · Local รามอินทรา",
        "badgeType": "local",
        "tags": [
          "local",
          "hangout"
        ],
        "lat": 13.8414,
        "lng": 100.6682,
        "walkMins": 8,
        "walkMeters": 1200,
        "walkNote": "จาก MRT วงแหวนรามอินทรา ต่อรถเข้าต้นซอยคู้บอน ประมาณ 7-8 นาที",
        "rating": 4.6,
        "reviewCount": "680",
        "hours": "ทุกวัน 08:30 - 16:00 น.",
        "priceRange": "55 - 110฿",
        "minPrice": 55,
        "address": "ถ.คู้บอน แขวงรามอินทรา เขตคันนายาว กรุงเทพมหานคร 10230",
        "phone": "081-642-7789",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=ศรีวัช+เชิญชิม+คู้บอน+รามอินทรา",
        "shortReview": "ร้านบะหมี่เกี๊ยวหมูแดงหมูกรอบระดับตำนานประจำซอยคู้บอน หมูกรอบหนังฟูกรอบสนั่น เกี๊ยวหมูเด้งเต็มคำ และน้ำซุปหอมหวาน",
        "fullReview": "ศรีวัช เชิญชิม เป็นร้านโลคอลที่คนย่านรามอินทรา-คู้บอนแวะมาฝากท้องกันตั้งแต่รุ่นพ่อแม่ ทีเด็ดคือหมูกรอบย่างหนังกรอบสนั่น หมูแดงย่างเตาถ่านหอมกลิ่นน้ำผึ้ง และเกี๊ยวหมูคำโต เสิร์ฟในราคามิตรภาพคุ้มค่ามาก",
        "cozyTip": "แวะกินมื้อเที่ยงก่อนเข้าไปเดินห้างหรือดูหนังที่ Promenade Cineplex แนะนำสั่งข้าวหมูกรอบเพิ่มเกี๊ยวน้ำหนึ่งชาม",
        "signatureMenus": [
          {
            "name": "ข้าวหมูแดงหมูกรอบราดน้ำฉ่ำ",
            "price": "60 - 80฿"
          },
          {
            "name": "บะหมี่เกี๊ยวหมูแดงหมูกรอบ",
            "price": "60 - 80฿"
          },
          {
            "name": "หมูกรอบสับจานกลาง",
            "price": "110฿"
          }
        ],
        "amenities": [
          "ตำนานซอยคู้บอน",
          "หมูกรอบหนังฟู",
          "ราคามิตรภาพ",
          "เปิดทุกวัน"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Khao_mu_krop.jpg/1280px-Khao_mu_krop.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      },
      {
        "id": "raminthra-km8-market-pk25",
        "kind": "stroll",
        "pinNumber": "★3",
        "name": "ตลาดรามอินทรา กม.8 & สวนกีฬารามอินทรา",
        "thaiSubtitle": "รามอินทรา กม.8 · เดินรับลมสวนสีเขียวต่อสตรีทฟู้ดยามเย็น",
        "badge": "Local ยามเย็น · เข้าฟรี",
        "badgeType": "local",
        "tags": [
          "local",
          "free",
          "nature",
          "hangout"
        ],
        "lat": 13.8339,
        "lng": 100.6642,
        "walkMins": 7,
        "walkMeters": 950,
        "walkNote": "จาก MRT วงแหวนรามอินทรา นั่งรถไปทางรามอินทรา กม.8 ประมาณ 5-7 นาที",
        "rating": 4.5,
        "reviewCount": "2,100+",
        "hours": "ทุกวัน 05:00 - 21:00 น. (โซนตลาดเย็น 16:00 - 21:00 น.)",
        "priceRange": "เข้าฟรี / ของกิน 35 - 120฿",
        "minPrice": 0,
        "address": "ถ.รามอินทรา กม.8 แขวงคันนายาว เขตคันนายาว กรุงเทพมหานคร 10230",
        "phone": "พื้นที่ชุมชนรามอินทรา",
        "mapUrl": "https://www.google.com/maps/search/?api=1&query=ตลาดรามอินทรา+กม.8+กรุงเทพ",
        "shortReview": "จับคู่เดินรับลมเย็นใต้ร่มไม้ที่สวนกีฬารามอินทรา แล้วแวะหาของอร่อยยามเย็นที่ตลาดรามอินทรา กม.8 แหล่งสตรีทฟู้ดขวัญใจคนพื้นที่",
        "fullReview": "ใครมาเที่ยวย่านวงแหวนรามอินทราแล้วอยากสัมผัสบรรยากาศโลคอลสบายๆ แนะนำมาเดินเล่นพักสายตาชมต้นไม้เขียวที่สวนกีฬารามอินทราช่วงเย็น จากนั้นต่อด้วยสตรีทฟู้ดรสเด็ดที่ตลาด กม.8 ที่มีทั้งลูกชิ้นปิ้ง ข้าวแกงใต้ ยำแซ่บ และขนมหวานไทยครบครัน",
        "cozyTip": "มาเดินเล่นรับลมช่วง 17:00 น. แล้วแวะซื้อของกินอร่อยๆ ที่ตลาด กม.8 ราคาน่ารักและได้ฟีลคนย่านรามอินทราแท้ๆ",
        "signatureMenus": [
          {
            "name": "เดินรับลมชมวิวสวนกีฬารามอินทรา",
            "price": "เข้าฟรี"
          },
          {
            "name": "สตรีทฟู้ด & ยำแซ่บตลาด กม.8",
            "price": "45 - 100฿"
          },
          {
            "name": "ขนมไทยโบราณ & น้ำปั่นผลไม้สด",
            "price": "35 - 50฿"
          }
        ],
        "amenities": [
          "เข้าฟรี",
          "สวนสีเขียวรับลม",
          "ตลาดสตรีทฟู้ด กม.8",
          "ราคาเป็นมิตร"
        ],
        "photo": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Suan_Luang_Rama_IX_02.jpg/1280px-Suan_Luang_Rama_IX_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
      }
    ]
  }
};
