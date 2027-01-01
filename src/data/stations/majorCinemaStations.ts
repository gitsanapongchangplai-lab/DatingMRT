import { PlaceItem, StationData } from '../../types/dateGuide';
import { STATION_LOCAL_SAMPLES } from './allStationsLocalSamples';

function wikimediaPhoto(filename: string): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=1000`;
}

interface MajorStationSpec {
  code: string;
  nameTh: string;
  shortTitle: string;
  lineId: string;
  lineNameTh: string;
  lineColor: string;
  stationLat: number;
  stationLng: number;
  stationSubtitle: string;
  stationMapQuery: string;
  cinemaId: string;
  cinemaName: string;
  cinemaThaiSubtitle: string;
  mallFloor: string;
  exitBadge: string;
  walkMins: number;
  walkMeters: number;
  walkNote: string;
  cinemaLat: number;
  cinemaLng: number;
  rating: number;
  reviewCount: string;
  hours: string;
  priceRange: string;
  minPrice: number;
  address: string;
  phone: string;
  cinemaFormats: string[];
  photo: string;
  showtimeUrl: string;
  mapUrl: string;
  shortReview: string;
  fullReview: string;
  cozyTip: string;
  highlights: Array<{ name: string; price: string }>;
  amenities: string[];
}

function buildMajorStationData(spec: MajorStationSpec): StationData {
  const cinemaPlace: PlaceItem = {
    id: spec.cinemaId,
    kind: 'stroll',
    pinNumber: '★1',
    name: spec.cinemaName,
    thaiSubtitle: spec.cinemaThaiSubtitle,
    badge: 'โรงหนัง Major ติดรถไฟฟ้า',
    badgeType: 'cinema',
    tags: ['cinema', 'major', 'hangout'],
    lat: spec.cinemaLat,
    lng: spec.cinemaLng,
    walkMins: spec.walkMins,
    walkMeters: spec.walkMeters,
    walkNote: spec.walkNote,
    rating: spec.rating,
    reviewCount: spec.reviewCount,
    hours: spec.hours,
    priceRange: spec.priceRange,
    minPrice: spec.minPrice,
    address: spec.address,
    phone: spec.phone,
    photo: spec.photo,
    mapUrl: spec.mapUrl,
    shortReview: spec.shortReview,
    fullReview: spec.fullReview,
    cozyTip: spec.cozyTip,
    signatureMenus: spec.highlights,
    amenities: spec.amenities,
    exitBadge: spec.exitBadge,
    cinemaFormats: spec.cinemaFormats,
    showtimeUrl: spec.showtimeUrl
  };

  const localBucket = STATION_LOCAL_SAMPLES[spec.code];
  const localCafes = localBucket?.cafes ?? [];
  const localStrolls = localBucket?.strolls ?? [];
  const hasLocalSamples = localCafes.length > 0 || localStrolls.length > 0;

  return {
    code: spec.code,
    nameTh: spec.nameTh,
    shortTitle: spec.shortTitle,
    headerSubtitle: hasLocalSamples
      ? `${spec.lineNameTh} · ร้าน Local & โรงหนัง Major`
      : `${spec.lineNameTh} · โรงหนัง Major ติดสถานี`,
    heroDescription: hasLocalSamples
      ? `รวม ${localCafes.length} คาเฟ่ Local ในย่าน, ${localStrolls.length} ร้านอร่อยและจุดเดินเล่นชุมชน พร้อมโรงหนัง ${spec.cinemaName} ติด${spec.shortTitle} (${spec.exitBadge}) กดกรองร้าน Local และกดหัวใจจัดแพลนเดทได้เลย`
      : `จุดนัดเดทดูหนังในเครือ Major Cineplex ติด${spec.shortTitle} (${spec.exitBadge}) เดินเข้าห้างสบายๆ เพียง ~${spec.walkMins} นาที พร้อมเช็กระบบโรงพิเศษและรอบฉายได้ทันที`,
    lineId: spec.lineId,
    lineNameTh: spec.lineNameTh,
    lineColor: spec.lineColor,
    guideCategory: 'major',
    origin: {
      name: `${spec.shortTitle} (${spec.code})`,
      shortName: spec.shortTitle,
      subtitle: `${spec.lineNameTh} · ${spec.stationSubtitle}`,
      lat: spec.stationLat,
      lng: spec.stationLng,
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spec.stationMapQuery)}`
    },
    cafes: localCafes,
    strolls: [cinemaPlace, ...localStrolls]
  };
}

const MAJOR_STATION_SPECS: MajorStationSpec[] = [
  // 1. BTS Siam (CEN) — Paragon Cineplex
  {
    code: 'CEN',
    nameTh: 'สยาม',
    shortTitle: 'BTS สยาม',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สายสุขุมวิท / สีลม',
    lineColor: '#73B932',
    stationLat: 13.7456,
    stationLng: 100.5341,
    stationSubtitle: 'จุดเชื่อมต่อสายสุขุมวิทและสายสีลม · ทางออก 3 หรือ 5',
    stationMapQuery: 'BTS Siam Station Bangkok',
    cinemaId: 'major-paragon-cineplex',
    cinemaName: 'Paragon Cineplex',
    cinemaThaiSubtitle: 'พารากอน ซีนีเพล็กซ์ · Siam Paragon ชั้น 5',
    mallFloor: 'Siam Paragon ชั้น 5',
    exitBadge: 'ทางออก 3 หรือ 5 (เชื่อมเข้าห้าง)',
    walkMins: 2,
    walkMeters: 160,
    walkNote: 'ออกทางออก 3 หรือ 5 เดินเชื่อมเข้าห้าง Siam Paragon ชั้น M แล้วขึ้นบันไดเลื่อนหรือลิฟต์ตรงสู่ชั้น 5 โซนโรงภาพยนตร์',
    cinemaLat: 13.7466,
    cinemaLng: 100.5347,
    rating: 4.6,
    reviewCount: '12,400+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '240 - 1,400฿',
    minPrice: 240,
    address: 'ชั้น 5 ศูนย์การค้าสยามพารากอน ถนนพระราม 1 ปทุมวัน กรุงเทพฯ',
    phone: '02-129-4635',
    cinemaFormats: ['IMAX with Laser', '4DX', 'Honda Ultimate Screen VIP', 'Enigma', 'ScreenX', 'Kids Cinema'],
    photo: wikimediaPhoto('Siam Paragon.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/paragon-cineplex',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Paragon+Cineplex+Siam+Paragon',
    shortReview: 'โรงหนัง Flagship ใจกลางสยามที่ครบที่สุดทั้ง IMAX Laser จอยักษ์ 4DX และโรง VIP หรูอย่าง Honda Ultimate Screen เดินจาก BTS สยามไม่โดนแดดโดนฝน',
    fullReview: 'พารากอน ซีนีเพล็กซ์ คือจุดนัดเดทดูหนังอันดับต้นๆ ของกรุงเทพฯ เพราะเดินทางง่ายมากจากทั้ง BTS สายสุขุมวิทและสายสีลม มีโรงภาพยนตร์ให้เลือกหลากหลายตั้งแต่โรงปกติไปจนถึง IMAX with Laser จอใหญ่เต็มตา โรง 4DX เอฟเฟกต์จัดเต็ม และโรง VIP ที่มีเลานจ์ให้นั่งพักก่อนเข้าโรง ดูหนังจบเดินลงมาหาของหวานและดินเนอร์ต่อในสยามพารากอนได้เลย',
    cozyTip: 'ถ้าอยากได้ฟีลเดทพิเศษในวันสำคัญ แนะนำจองที่นั่ง Honeymoon Seat หรืออัปเกรดเป็น Honda Ultimate Screen ที่มีเลานจ์ของว่างให้ทานก่อนดูหนัง',
    highlights: [
      { name: 'IMAX with Laser จอยักษ์คมชัด', price: '~380 - 500฿' },
      { name: '4DX เอฟเฟกต์เก้าอี้ขยับ', price: '~400 - 500฿' },
      { name: 'Honeymoon / Opera Chair คู่รัก', price: '~300 - 700฿' },
      { name: 'Honda Ultimate Screen (VIP)', price: '~1,100฿+' }
    ],
    amenities: ['เชื่อม Skywalk BTS สยาม', 'IMAX Laser', 'VIP Lounge', 'ป๊อปคอร์นเมเจอร์ครบทุกรส', 'ร้านอาหารและคาเฟ่ในห้างเพียบ']
  },

  // 2. BTS Phrom Phong (E5) — Quartier CineArt
  {
    code: 'E5',
    nameTh: 'พร้อมพงษ์',
    shortTitle: 'BTS พร้อมพงษ์',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สายสุขุมวิท',
    lineColor: '#73B932',
    stationLat: 13.7305,
    stationLng: 100.5698,
    stationSubtitle: 'ทางออก 1 เชื่อมตรง The EmQuartier',
    stationMapQuery: 'BTS Phrom Phong Station Bangkok',
    cinemaId: 'major-quartier-cineart',
    cinemaName: 'Quartier CineArt',
    cinemaThaiSubtitle: 'ควอเทียร์ ซีเนอาร์ต · The EmQuartier ชั้น 4',
    mallFloor: 'The EmQuartier ชั้น 4 (Waterfall Quartier)',
    exitBadge: 'ทางออก 1 (Skywalk เชื่อมตรง)',
    walkMins: 2,
    walkMeters: 150,
    walkNote: 'ออกทางออก 1 เดินเชื่อม Skywalk เข้า The EmQuartier ฝั่ง Waterfall Quartier แล้วขึ้นบันไดเลื่อนไปชั้น 4',
    cinemaLat: 13.7314,
    cinemaLng: 100.5696,
    rating: 4.6,
    reviewCount: '5,200+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '240 - 1,100฿',
    minPrice: 240,
    address: 'ชั้น 4 อาคาร Waterfall Quartier ดิ เอ็มควอเทียร์ ถนนสุขุมวิท วัฒนา กรุงเทพฯ',
    phone: '02-261-0199',
    cinemaFormats: ['IMAX with Laser', '4DX', 'AEON Theatre VIP', 'ScreenX'],
    photo: wikimediaPhoto('EmQuartier 20240915.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/quartier-cineart',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Quartier+CineArt+EmQuartier',
    shortReview: 'โรงหนังดีไซน์สวยหรูสไตล์อาร์ตกลาง EmQuartier บรรยากาศเงียบสงบกว่าสยาม มีทั้ง IMAX Laser และโรง VIP เหมาะกับเดทดูหนังแบบพรีเมียม',
    fullReview: 'ควอเทียร์ ซีเนอาร์ต ตกแต่งโถงหน้าโรงด้วยโทนสว่างทันสมัยและมุมถ่ายรูปสวยๆ เยอะมาก มีระบบ IMAX with Laser, 4DX, ScreenX และโรง AEON Theatre VIP ที่เก้าอี้นุ่มสบายสุดๆ หลังดูหนังจบสามารถเดินวนโซน Helix Dining หาของอร่อยหรือเดินรับลมที่สวนเบญจสิริข้างๆ ได้เลย',
    cozyTip: 'รอบช่วงเย็นวันศุกร์-เสาร์บรรยากาศดีมาก ดูหนังเสร็จเดินลงไปชมวิวสวนลอยฟ้า Quartier Water Garden ชั้น 5 ต่อได้พอดี',
    highlights: [
      { name: 'IMAX with Laser', price: '~380 - 500฿' },
      { name: 'ScreenX จอ 270 องศา', price: '~340 - 420฿' },
      { name: '4DX รอบหนังแอ็กชัน', price: '~400 - 500฿' },
      { name: 'AEON Theatre VIP', price: '~1,000฿+' }
    ],
    amenities: ['เชื่อม Skywalk BTS พร้อมพงษ์', 'บรรยากาศพรีเมียมไม่แออัด', 'ใกล้สวนเบญจสิริ', 'ร้านอาหาร Helix Dining']
  },

  // 3. BTS Ekkamai (E7) — Major Cineplex Sukhumvit
  {
    code: 'E7',
    nameTh: 'เอกมัย',
    shortTitle: 'BTS เอกมัย',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สายสุขุมวิท',
    lineColor: '#73B932',
    stationLat: 13.7196,
    stationLng: 100.5852,
    stationSubtitle: 'ทางออก 1 เดินเชื่อม Skywalk เข้าอาคารเมเจอร์',
    stationMapQuery: 'BTS Ekkamai Station Bangkok',
    cinemaId: 'major-sukhumvit-ekkamai',
    cinemaName: 'Major Cineplex Sukhumvit',
    cinemaThaiSubtitle: 'เมเจอร์ ซีนีเพล็กซ์ สุขุมวิท (เอกมัย)',
    mallFloor: 'อาคาร Major Cineplex Sukhumvit',
    exitBadge: 'ทางออก 1 (Skywalk เข้าตึกเมเจอร์)',
    walkMins: 2,
    walkMeters: 140,
    walkNote: 'ออกทางออก 1 เดินบนทางเชื่อม Skywalk มุ่งหน้าไปทางซอยเอกมัย มีทางเข้าเชื่อมต่อเข้าตัวอาคารเมเจอร์ สุขุมวิท ชั้น 2 โดยตรง',
    cinemaLat: 13.7199,
    cinemaLng: 100.5844,
    rating: 4.4,
    reviewCount: '9,800+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '180 - 340฿',
    minPrice: 180,
    address: '1221/39 ถนนสุขุมวิท (ปากซอยเอกมัย) คลองตันเหนือ วัฒนา กรุงเทพฯ',
    phone: '02-381-4855',
    cinemaFormats: ['Laserplex', 'Kids Cinema', 'Blu-O Rhythm & Bowl'],
    photo: wikimediaPhoto('Majorcineplexsukhumvit.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/major-sukhumvit',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Major+Cineplex+Sukhumvit+Ekkamai',
    shortReview: 'สาขาสุดคลาสสิกขวัญใจชาวสุขุมวิท ราคาน่ารักกว่าโซนสยาม แถมมีทั้งโยนโบว์ลิ่ง Blu-O คาราโอเกะ และร้านอาหารครบในตึกเดียว',
    fullReview: 'เมเจอร์ ซีนีเพล็กซ์ สุขุมวิท (เอกมัย) เป็นตึกคอมเพล็กซ์โรงหนังที่เดินทางสะดวกสุดๆ ลง BTS เอกมัยแล้วเดินเชื่อมเข้าตึกได้เลย ไม่ต้องเดินไกลในห้างใหญ่ ราคาตั๋วเข้าถึงง่าย มีจอ Laser คมชัด และยังต่อกิจกรรมเดทอย่างโยนโบว์ลิ่งหรือร้องคาราโอเกะที่ Blu-O Rhythm & Bowl ในอาคารเดียวกันได้ด้วย',
    cozyTip: 'ลองจัดคอมโบเดท "ดูหนังรอบบ่าย + โยนโบว์ลิ่ง Blu-O + เดินเล่นคาเฟ่ซอยเอกมัย" ครบจบในสถานีเดียว',
    highlights: [
      { name: 'โรง Laserplex ปกติ / Honeymoon', price: '~180 - 280฿' },
      { name: 'Kids Cinema โซนสดใส', price: '~200 - 260฿' },
      { name: 'โยนโบว์ลิ่ง & คาราโอเกะ Blu-O', price: '~180฿ / เกม' }
    ],
    amenities: ['เชื่อม Skywalk BTS เอกมัย', 'ราคาน่ารัก', 'มี Blu-O โบว์ลิ่งและคาราโอเกะ', 'ติด Gateway Ekamai']
  },

  // 4. BTS Ratchayothin (N11) — Major Cineplex Ratchayothin
  {
    code: 'N11',
    nameTh: 'รัชโยธิน',
    shortTitle: 'BTS รัชโยธิน',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สายสุขุมวิท',
    lineColor: '#73B932',
    stationLat: 13.8291,
    stationLng: 100.5682,
    stationSubtitle: 'ทางออก 1 มี Skywalk เชื่อมเข้าตึกเมเจอร์โดยตรง',
    stationMapQuery: 'BTS Ratchayothin Station Bangkok',
    cinemaId: 'major-ratchayothin',
    cinemaName: 'Major Cineplex Ratchayothin',
    cinemaThaiSubtitle: 'เมเจอร์ ซีนีเพล็กซ์ รัชโยธิน · Flagship โซนเหนือ',
    mallFloor: 'อาคาร Major Cineplex Ratchayothin',
    exitBadge: 'ทางออก 1 (Skywalk ตรงเข้าชั้น 2)',
    walkMins: 2,
    walkMeters: 150,
    walkNote: 'ออกทางออก 1 เดินตาม Skywalk เลี้ยวเข้าตัวอาคารเมเจอร์ รัชโยธิน และโซน Avenue Ratchayothin ได้เลยโดยไม่ต้องลงถนน',
    cinemaLat: 13.8286,
    cinemaLng: 100.5692,
    rating: 4.5,
    reviewCount: '18,500+',
    hours: 'ทุกวัน 10:00 - 23:30 น.',
    priceRange: '180 - 480฿',
    minPrice: 180,
    address: '1839 ถนนพหลโยธิน แขวงลาดยาว เขตจตุจักร กรุงเทพฯ',
    phone: '02-511-5555',
    cinemaFormats: ['IMAX with Laser', '4DX', 'GLS Giant Laser Screen', 'Kids Cinema', 'Blu-O Rhythm & Bowl'],
    photo: wikimediaPhoto('Major Cineplex Ratchayothin.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/major-ratchayothin',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Major+Cineplex+Ratchayothin',
    shortReview: 'เมเจอร์สาขาใหญ่ระดับตำนานโซนพหลโยธิน รอบฉายเยอะมาก ครบทั้ง IMAX with Laser, 4DX และจอใหญ่ GLS แถมรอบตึกมีของกินและตลาดนัดตอนเย็นคึกคัก',
    fullReview: 'เมเจอร์ รัชโยธิน คือแลนด์มาร์กดูหนังของฝั่งกรุงเทพฯ เหนือที่มีจำนวนโรงและรอบฉายเยอะที่สุดแห่งหนึ่ง โดดเด่นด้วย IMAX with Laser, 4DX และโรง GLS (Giant Laser Screen) เชื่อมตรงกับ BTS รัชโยธินทางออก 1 ดูหนังเสร็จยังเดินเล่นโซน Avenue หาสตรีทฟู้ด คาเฟ่ หรือโยนโบว์ลิ่งต่อได้ชิลล์ๆ',
    cozyTip: 'รอบดึกที่นี่คึกคักและปลอดภัยมาก และราคาตั๋ว IMAX/4DX มักย่อมเยากว่าโซนใจกลางเมืองเล็กน้อย',
    highlights: [
      { name: 'IMAX with Laser (จอยักษ์)', price: '~320 - 450฿' },
      { name: '4DX เอฟเฟกต์รอบทิศทาง', price: '~360 - 460฿' },
      { name: 'GLS Giant Laser Screen', price: '~220 - 300฿' },
      { name: 'เดินเล่น Avenue + โบว์ลิ่ง Blu-O', price: 'ฟรี / ~180฿' }
    ],
    amenities: ['เชื่อม Skywalk BTS รัชโยธิน', 'รอบฉายเยอะมาก', 'IMAX Laser & 4DX', 'ร้านอาหารและตลาดนัดเย็นหน้าเมเจอร์']
  },

  // 5. BTS Samrong (E15 / YL23) — Major Cineplex Samrong
  {
    code: 'E15',
    nameTh: 'สำโรง',
    shortTitle: 'BTS สำโรง',
    lineId: 'bts-sukhumvit',
    lineNameTh: 'BTS สายสุขุมวิท / MRT สีเหลือง',
    lineColor: '#73B932',
    stationLat: 13.6462,
    stationLng: 100.5957,
    stationSubtitle: 'จุดเชื่อมต่อ BTS สุขุมวิท & MRT สายสีเหลือง · ทางออก 1',
    stationMapQuery: 'BTS Samrong Station',
    cinemaId: 'major-samrong',
    cinemaName: 'Major Cineplex Samrong',
    cinemaThaiSubtitle: 'เมเจอร์ ซีนีเพล็กซ์ สำโรง · อิมพีเรียลเวิลด์ สำโรง ชั้น 6',
    mallFloor: 'Imperial World Samrong ชั้น 6',
    exitBadge: 'ทางออก 1 (Skywalk เข้าอิมพีเรียล)',
    walkMins: 3,
    walkMeters: 220,
    walkNote: 'ออกทางออก 1 เดินเชื่อม Skywalk ตรงเข้าห้างอิมพีเรียลเวิลด์ สำโรง แล้วขึ้นลิฟต์ไปชั้น 6 โซนโรงหนังเมเจอร์',
    cinemaLat: 13.6476,
    cinemaLng: 100.5956,
    rating: 4.3,
    reviewCount: '3,900+',
    hours: 'ทุกวัน 10:30 - 22:00 น.',
    priceRange: '140 - 260฿',
    minPrice: 140,
    address: 'ชั้น 6 ศูนย์การค้าอิมพีเรียลเวิลด์ สำโรง ถนนสุขุมวิท สำโรงเหนือ สมุทรปราการ',
    phone: '02-756-8211',
    cinemaFormats: ['Laserplex', 'Kids Cinema'],
    photo: wikimediaPhoto('IMPERIAL WORLD SAMRONG (1).jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/major-samrong',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Major+Cineplex+Imperial+World+Samrong',
    shortReview: 'โรงหนังเมเจอร์ราคาเป็นมิตรสุดๆ ในย่านสำโรง เชื่อมตรงทั้ง BTS สายสีเขียวและ MRT สายสีเหลือง เดิน Skywalk เข้าห้างอิมพีเรียลได้เลย',
    fullReview: 'เมเจอร์ ซีนีเพล็กซ์ สำโรง ตั้งอยู่ในห้างอิมพีเรียลเวิลด์ สำโรง เป็นจุดนัดดูหนังที่สะดวกมากสำหรับคู่รักที่เดินทางด้วย BTS สุขุมวิทหรือ MRT สายสีเหลือง (YL23) ราคาตั๋วประหยัดสบายกระเป๋า มีโรงภาพยนตร์ระบบดิจิทัล/เลเซอร์และ Kids Cinema แถมในห้างมีร้านอาหารและลานสเก็ตน้ำแข็งให้เดินเล่นต่อ',
    cozyTip: 'คุ้มค่ามากสำหรับเดทวันธรรมดาหรือ Movie Day วันพุธ ค่าตั๋วประหยัดเหลือเงินไปทานบุฟเฟต์หรือขนมต่อในห้างได้สบาย',
    highlights: [
      { name: 'โรงดิจิทัล / เลเซอร์ ราคาสบายกระเป๋า', price: '~140 - 220฿' },
      { name: 'ที่นั่ง Honeymoon Seat', price: '~180 - 260฿' },
      { name: 'เดินเล่น & ไอซ์สเก็ตในอิมพีเรียล', price: 'หลากหลาย' }
    ],
    amenities: ['เชื่อมทั้ง BTS สำโรง และ MRT สีเหลือง', 'ราคาตั๋วประหยัด', 'มี Skywalk กันแดดฝน']
  },

  // 6. BTS Charoen Nakhon (G2) — ICON CINECONIC
  {
    code: 'G2',
    nameTh: 'เจริญนคร',
    shortTitle: 'BTS เจริญนคร',
    lineId: 'bts-gold',
    lineNameTh: 'BTS สายสีทอง',
    lineColor: '#C79B2E',
    stationLat: 13.7267,
    stationLng: 100.5096,
    stationSubtitle: 'ทางออก G2 เชื่อมตรงเข้า ICONSIAM',
    stationMapQuery: 'BTS Charoen Nakhon Station ICONSIAM',
    cinemaId: 'major-icon-cineconic',
    cinemaName: 'ICON CINECONIC',
    cinemaThaiSubtitle: 'ไอคอน ซีเนคอนิค · ICONSIAM ชั้น 6',
    mallFloor: 'ICONSIAM ชั้น 6',
    exitBadge: 'ทางออก G2 (เชื่อมตรง ICONSIAM)',
    walkMins: 2,
    walkMeters: 140,
    walkNote: 'ลงสถานีเจริญนคร (สายสีทอง) ออกทางออกเชื่อมต่อเข้าชั้น M ของ ICONSIAM แล้วขึ้นลิฟต์โซนโรงหนังตรงไปชั้น 6',
    cinemaLat: 13.7267,
    cinemaLng: 100.5105,
    rating: 4.7,
    reviewCount: '7,400+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '240 - 1,200฿',
    minPrice: 240,
    address: 'ชั้น 6 ศูนย์การค้าไอคอนสยาม 299 ถนนเจริญนคร คลองต้นไทร คลองสาน กรุงเทพฯ',
    phone: '02-288-0228',
    cinemaFormats: ['IMAX with Laser', '4DX', 'VIP Living Room Theatre', 'Kids Cinema'],
    photo: wikimediaPhoto('Iconsiam 2019 ไอคอนสยาม.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/icon-cineconic',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=ICON+CINECONIC+ICONSIAM',
    shortReview: 'โรงหนังสุดหรูริมแม่น้ำเจ้าพระยาที่ตกแต่งสวยอลังการ มีทั้ง IMAX Laser, 4DX และโรง VIP Living Room ดูหนังจบลงมาชมน้ำพุริมน้ำตอนค่ำโรแมนติกสุดๆ',
    fullReview: 'ไอคอน ซีเนคอนิค บนชั้น 6 ของไอคอนสยาม เป็นหนึ่งในโรงภาพยนตร์ที่สวยและโรแมนติกที่สุดในเครือเมเจอร์ เดินทางง่ายด้วย BTS สายสีทองลงสถานีเจริญนครเชื่อมต่อเข้าห้างทันที โดดเด่นด้วย IMAX with Laser, 4DX และโรง VIP Living Room ที่เหมือนนั่งดูหนังในห้องนั่งเล่นส่วนตัว',
    cozyTip: 'แนะนำเลือกรอบดูหนังช่วงบ่ายแก่ๆ พอออกจากโรงช่วง 18:30 - 19:00 น. ลงมาเดินรับลมชมโชว์น้ำพุ ICONIC Multimedia Water Features ริมเจ้าพระยาต่อพอดี',
    highlights: [
      { name: 'IMAX with Laser ริมเจ้าพระยา', price: '~380 - 500฿' },
      { name: '4DX รอบแอ็กชันจัดเต็ม', price: '~400 - 500฿' },
      { name: 'VIP Living Room Theatre', price: '~1,100฿+' },
      { name: 'ชมวิวน้ำพุริมแม่น้ำเจ้าพระยา (ฟรี)', price: 'เข้าฟรี' }
    ],
    amenities: ['เชื่อมตรง BTS สายสีทอง', 'โรงหนังดีไซน์หรูมุมถ่ายรูปเยอะ', 'IMAX Laser & VIP', 'ติดริมแม่น้ำเจ้าพระยา']
  },

  // 7. MRT Thailand Cultural Centre (BL19) — Esplanade Cineplex Ratchadaphisek
  {
    code: 'BL19',
    nameTh: 'ศูนย์วัฒนธรรมฯ',
    shortTitle: 'MRT ศูนย์วัฒนธรรมฯ',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    stationLat: 13.7654,
    stationLng: 100.5698,
    stationSubtitle: 'ทางออก 3 โผล่หน้าห้าง Esplanade รัชดา',
    stationMapQuery: 'MRT Thailand Cultural Centre Station',
    cinemaId: 'major-esplanade-ratchada',
    cinemaName: 'Esplanade Cineplex Ratchadaphisek',
    cinemaThaiSubtitle: 'เอสพลานาด ซีนีเพล็กซ์ รัชดาภิเษก · ชั้น 5',
    mallFloor: 'Esplanade Ratchadaphisek ชั้น 5',
    exitBadge: 'ทางออก 3 (หน้าห้างเอสพลานาด)',
    walkMins: 1,
    walkMeters: 90,
    walkNote: 'ออกทางออก 3 เดินขึ้นบันไดเลื่อนมาจะเจอหน้าห้าง Esplanade รัชดาภิเษกทันที เดินเข้าห้างขึ้นลิฟต์ไปชั้น 5',
    cinemaLat: 13.7662,
    cinemaLng: 100.5693,
    rating: 4.5,
    reviewCount: '8,100+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '180 - 440฿',
    minPrice: 180,
    address: 'ชั้น 5 ศูนย์การค้าเอสพลานาด รัชดาภิเษก 99 ถนนรัชดาภิเษก ดินแดง กรุงเทพฯ',
    phone: '02-354-2133',
    cinemaFormats: ['4DX', 'Laserplex', 'Blu-O Rhythm & Bowl'],
    photo: wikimediaPhoto('Esplanade Ratchadapisek.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/esplanade-ratchada',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Esplanade+Cineplex+Ratchadaphisek',
    shortReview: 'ใกล้ MRT ศูนย์วัฒนธรรมฯ แค่ก้าวเดียว (ทางออก 3) มีโรง 4DX และ Blu-O โบว์ลิ่ง แถมอยู่ห่างจากสถานีพระราม 9 แค่ 1 สถานี วางแพลนเดทต่อกันได้ง่ายมาก',
    fullReview: 'เอสพลานาด รัชดาภิเษก เป็นสาขาในเครือเมเจอร์ที่ขึ้นชื่อเรื่องความสะดวกที่สุดบนสายสีน้ำเงินเพราะทางออก 3 ของ MRT ศูนย์วัฒนธรรมฯ โผล่ตรงหน้าห้างเลย มีโรง 4DX, Laserplex, ลานโบว์ลิ่ง Blu-O และใกล้ตลาดกลางคืนย่านรัชดา เหมาะมากสำหรับจับคู่กับคาเฟ่ย่านพระราม 9 ที่อยู่ถัดไปเพียง 1 สถานี',
    cozyTip: 'จับคู่แพลนเดท "นั่งคาเฟ่ชิลล์ๆ รอบ MRT พระราม 9 -> นั่งต่อ 1 สถานีมาดูหนังที่เอสพลานาด รัชดา" สะดวกสุดๆ',
    highlights: [
      { name: '4DX รัชดาภิเษก', price: '~350 - 440฿' },
      { name: 'Laserplex โรงปกติ / คู่รัก', price: '~180 - 280฿' },
      { name: 'Blu-O โบว์ลิ่ง & คาราโอเกะ', price: '~180฿ / เกม' }
    ],
    amenities: ['หน้าทางออก 3 MRT ศูนย์วัฒนธรรมฯ', 'มีโรง 4DX', 'ห่างจาก MRT พระราม 9 เพียง 1 สถานี', 'มี Blu-O โบว์ลิ่ง']
  },

  // 8. MRT Bang Pho (BL09) — Major Cineplex Gateway at Bangsue
  {
    code: 'BL09',
    nameTh: 'บางโพ',
    shortTitle: 'MRT บางโพ',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    stationLat: 13.8062,
    stationLng: 100.5218,
    stationSubtitle: 'ทางออก 1C / 2A เดินถึง Gateway at Bangsue',
    stationMapQuery: 'MRT Bang Pho Station Bangkok',
    cinemaId: 'major-gateway-bangsue',
    cinemaName: 'Major Cineplex Gateway at Bangsue',
    cinemaThaiSubtitle: 'เมเจอร์ ซีนีเพล็กซ์ เกตเวย์ แอท บางซื่อ · ชั้น 6',
    mallFloor: 'Gateway at Bangsue ชั้น 6',
    exitBadge: 'ทางออก 1C หรือ 2A (เดิน ~3 นาที)',
    walkMins: 3,
    walkMeters: 230,
    walkNote: 'ออกทางออก 1C หรือ 2A เดินเลาะถนนประชาราษฎร์สาย 2 ตรงไปห้าง Gateway at Bangsue ประมาณ 230 เมตร แล้วขึ้นชั้น 6',
    cinemaLat: 13.8061,
    cinemaLng: 100.5240,
    rating: 4.5,
    reviewCount: '3,100+',
    hours: 'ทุกวัน 10:00 - 22:00 น.',
    priceRange: '160 - 280฿',
    minPrice: 160,
    address: 'ชั้น 6 ศูนย์การค้าเกตเวย์ แอท บางซื่อ ถนนประชาราษฎร์สาย 2 บางซื่อ กรุงเทพฯ',
    phone: '02-080-0595',
    cinemaFormats: ['Laserplex', 'Kids Cinema'],
    photo: wikimediaPhoto('Gatewayatbangsue.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/major-gateway-bangsue',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Major+Cineplex+Gateway+at+Bangsue',
    shortReview: 'โรงหนังเมเจอร์บรรยากาศใหม่สะอาดตา คนไม่พลุกพล่าน ใกล้ MRT บางโพและเตาปูน เหมาะกับเดทดูหนังแบบสบายๆ ไม่ต้องเบียดคนเยอะ',
    fullReview: 'เมเจอร์ เกตเวย์ แอท บางซื่อ ตั้งอยู่บนชั้น 6 ของห้าง Gateway at Bangsue โรงใหม่ จอภาพและเสียงคมชัด ที่นั่งสบาย บรรยากาศอบอุ่นเป็นกันเอง ไม่วุ่นวายเหมือนห้างใจกลางเมือง ดูหนังจบมีโซนร้านอาหาร คาเฟ่ และสวนลอยฟ้าวิวแม่น้ำเจ้าพระยาให้เดินพักผ่อนได้ด้วย',
    cozyTip: 'สาขานี้คนไม่แน่น จองที่นั่งแถวกลางสวยๆ ได้ง่ายแม้ช่วงวันหยุดเสาร์-อาทิตย์',
    highlights: [
      { name: 'โรง Laserplex ภาพคมชัด', price: '~160 - 240฿' },
      { name: 'Honeymoon Seat', price: '~200 - 280฿' },
      { name: 'Kids Cinema', price: '~180 - 240฿' }
    ],
    amenities: ['เดินจาก MRT บางโพ ~3 นาที', 'โรงใหม่สะอาดไม่แออัด', 'มีร้านอาหารและคาเฟ่ในห้าง']
  },

  // 9. MRT Phasi Charoen (BL36) — Grand EGV Seacon Bangkae
  {
    code: 'BL36',
    nameTh: 'ภาษีเจริญ',
    shortTitle: 'MRT ภาษีเจริญ',
    lineId: 'mrt-blue',
    lineNameTh: 'MRT สายสีน้ำเงิน',
    lineColor: '#1E5CA8',
    stationLat: 13.7131,
    stationLng: 100.4352,
    stationSubtitle: 'ทางออก 2 เชื่อมตรงเข้า Seacon Bangkae',
    stationMapQuery: 'MRT Phasi Charoen Station',
    cinemaId: 'major-seacon-bangkae',
    cinemaName: 'Grand EGV Seacon Bangkae',
    cinemaThaiSubtitle: 'แกรนด์ อีจีวี ซีคอน บางแค (เครือ Major) · ชั้น 4',
    mallFloor: 'Seacon Bangkae ชั้น 4',
    exitBadge: 'ทางออก 2 (ทางเชื่อมเข้าห้างซีคอน)',
    walkMins: 2,
    walkMeters: 150,
    walkNote: 'ออกทางออก 2 มีทางเชื่อมตรงเข้าสู่ห้างซีคอน บางแค ชั้น 2 แล้วขึ้นบันไดเลื่อนไปชั้น 4 โซนโรงภาพยนตร์ Grand EGV',
    cinemaLat: 13.7125,
    cinemaLng: 100.4342,
    rating: 4.4,
    reviewCount: '6,200+',
    hours: 'ทุกวัน 10:30 - 22:30 น.',
    priceRange: '160 - 300฿',
    minPrice: 160,
    address: 'ชั้น 4 ศูนย์การค้าซีคอน บางแค ถนนเพชรเกษม บางหว้า ภาษีเจริญ กรุงเทพฯ',
    phone: '02-458-2911',
    cinemaFormats: ['Laserplex', 'Kids Cinema', 'Major Cineplex Group'],
    photo: wikimediaPhoto('Grand EGV Seacon Bang Khae.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/grand-egv-seacon-bangkae',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+EGV+Seacon+Bangkae',
    shortReview: 'โรงหนังเครือเมเจอร์ฝั่งธนฯ ที่เชื่อมตรงจาก MRT ภาษีเจริญเข้าห้างซีคอน บางแคเลย โรงเยอะ รอบฉายถี่ และราคาตั๋วคุ้มค่ามาก',
    fullReview: 'แกรนด์ อีจีวี ซีคอน บางแค (บริหารโดยเครือเมเจอร์ ซีนีเพล็กซ์ ใช้โปรโมชันและ M PASS ร่วมกันได้เต็มรูปแบบ) เชื่อมต่อตรงกับ MRT ภาษีเจริญทางออก 2 เหมาะมากสำหรับคู่รักฝั่งธนบุรี มีโรงหนังให้เลือกหลายโรงและในห้างซีคอน บางแคมีลานกิจกรรมธีมหมุนเวียนให้เดินถ่ายรูปต่อหลังดูหนัง',
    cozyTip: 'ใช้บัตร M PASS หรือโปรโมชันเครือ Major Cineplex ได้ตามปกติ และแวะเดินถ่ายรูปตรงลานกิจกรรมชั้น 1 ของซีคอน บางแคก่อนกลับ',
    highlights: [
      { name: 'โรง Laserplex (ใช้สิทธิ์ Major ได้ครบ)', price: '~160 - 240฿' },
      { name: 'Honeymoon Seat', price: '~200 - 280฿' },
      { name: 'Kids Cinema', price: '~180 - 240฿' }
    ],
    amenities: ['ทางเชื่อมตรง MRT ภาษีเจริญ', 'ใช้ M PASS / โปรเมเจอร์ได้ครบ', 'ร้านอาหารและลานกิจกรรมในห้าง']
  },

  // 10. MRT Talad Bang Yai (PP02) — WestGate Cineplex
  {
    code: 'PP02',
    nameTh: 'ตลาดบางใหญ่',
    shortTitle: 'MRT ตลาดบางใหญ่',
    lineId: 'mrt-purple',
    lineNameTh: 'MRT สายสีม่วง',
    lineColor: '#7B3FA0',
    stationLat: 13.8806,
    stationLng: 100.4092,
    stationSubtitle: 'ทางออก 4 Skywalk เชื่อมตรง Central WestGate',
    stationMapQuery: 'MRT Talad Bang Yai Station',
    cinemaId: 'major-westgate-cineplex',
    cinemaName: 'WestGate Cineplex',
    cinemaThaiSubtitle: 'เวสต์เกต ซีนีเพล็กซ์ · เซ็นทรัล เวสต์เกต ชั้น 4',
    mallFloor: 'Central WestGate ชั้น 4',
    exitBadge: 'ทางออก 4 (Skywalk เชื่อมตรงห้าง)',
    walkMins: 3,
    walkMeters: 220,
    walkNote: 'ออกทางออก 4 เดินตาม Skywalk เชื่อมตรงเข้าสู่ Central WestGate ชั้น 2 แล้วขึ้นลิฟต์หรือบันไดเลื่อนไปยังชั้น 4 โซนโรงหนัง',
    cinemaLat: 13.8777,
    cinemaLng: 100.4114,
    rating: 4.6,
    reviewCount: '9,300+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '180 - 950฿',
    minPrice: 180,
    address: 'ชั้น 4 ศูนย์การค้าเซ็นทรัล เวสต์เกต บางใหญ่ นนทบุรี',
    phone: '02-009-3555',
    cinemaFormats: ['IMAX', '4DX', 'VIP Cinema', 'Kids Cinema'],
    photo: wikimediaPhoto('Central Westgate (45).jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/westgate-cineplex',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=WestGate+Cineplex+Central+WestGate',
    shortReview: 'โรงหนัง Flagship ฝั่งนนทบุรีบนสายสีม่วง จัดเต็มครบทั้ง IMAX, 4DX, VIP และ Kids Cinema เชื่อม Skywalk จาก MRT ตลาดบางใหญ่เข้าห้างสบายๆ',
    fullReview: 'เวสต์เกต ซีนีเพล็กซ์ ในเซ็นทรัล เวสต์เกต คือโรงภาพยนตร์เครือเมเจอร์ที่ยิ่งใหญ่และครบครันที่สุดบนแนวรถไฟฟ้าสายสีม่วง มีทั้ง IMAX, 4DX และโรง VIP พร้อมเลานจ์รับรอง ดูหนังเสร็จยังสามารถเดินต่อไปช้อปปิ้งและทานไอศกรีมที่ IKEA บางใหญ่ที่เชื่อมติดกันได้เลย',
    cozyTip: 'คอมโบเดทสุดฮิตฝั่งนนทบุรี: ดูหนังรอบบ่ายที่ WestGate Cineplex แล้วเดินเล่นแต่งบ้าน + ทานมื้อเย็นที่ IKEA บางใหญ่ต่อได้เลย',
    highlights: [
      { name: 'IMAX จอยักษ์ฝั่งนนทบุรี', price: '~320 - 420฿' },
      { name: '4DX เอฟเฟกต์ครบเครื่อง', price: '~360 - 450฿' },
      { name: 'VIP Cinema + Lounge', price: '~850 - 950฿' },
      { name: 'เดินเล่น IKEA บางใหญ่เชื่อมถึงกัน', price: 'เข้าฟรี' }
    ],
    amenities: ['เชื่อม Skywalk MRT ตลาดบางใหญ่', 'ครบทั้ง IMAX 4DX VIP', 'เชื่อมตรง IKEA บางใหญ่']
  },

  // 11. MRT Nonthaburi Civic Center (PP11 / PK01) — Esplanade Ngamwongwan-Khae Rai
  {
    code: 'PP11',
    nameTh: 'ศูนย์ราชการนนทบุรี',
    shortTitle: 'MRT ศูนย์ราชการนนทบุรี',
    lineId: 'mrt-purple',
    lineNameTh: 'MRT สายสีม่วง / สายสีชมพู',
    lineColor: '#7B3FA0',
    stationLat: 13.8604,
    stationLng: 100.5137,
    stationSubtitle: 'จุดเชื่อมต่อสายสีม่วง & ชมพู · ทางออก 1 หรือ 2',
    stationMapQuery: 'MRT Nonthaburi Civic Center Station',
    cinemaId: 'major-esplanade-khaerai',
    cinemaName: 'Esplanade Cineplex Ngamwongwan-Khae Rai',
    cinemaThaiSubtitle: 'เอสพลานาด งามวงศ์วาน-แคราย · ชั้น 4',
    mallFloor: 'Esplanade Ngamwongwan-Khae Rai ชั้น 4',
    exitBadge: 'ทางออก 1 หรือ 2 (เดิน ~3 นาที)',
    walkMins: 3,
    walkMeters: 210,
    walkNote: 'ออกทางออก 1 หรือ 2 เดินเลาะถนนรัตนาธิเบศร์มุ่งหน้าแยกแครายประมาณ 210 เมตร เข้าห้างเอสพลานาด แคราย ขึ้นชั้น 4',
    cinemaLat: 13.8588,
    cinemaLng: 100.5161,
    rating: 4.4,
    reviewCount: '7,600+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '160 - 300฿',
    minPrice: 160,
    address: 'ชั้น 4 ศูนย์การค้าเอสพลานาด งามวงศ์วาน-แคราย ถนนรัตนาธิเบศร์ บางกระสอ นนทบุรี',
    phone: '02-589-6099',
    cinemaFormats: ['GLS Giant Laser Screen', 'Laserplex', 'Kids Cinema', 'Blu-O Rhythm & Bowl'],
    photo: wikimediaPhoto('201701 Nonthaburi Civic Center Station.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/esplanade-ngamwongwan-khaerai',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Esplanade+Cineplex+Ngamwongwan+Khae+Rai',
    shortReview: 'จุดนัดดูหนังสุดสะดวกของจุดเชื่อมต่อสายสีม่วงและสายสีชมพู มีจอใหญ่ GLS ราคาน่ารัก พร้อมโบว์ลิ่ง Blu-O และโลตัสในพื้นที่เดียวกัน',
    fullReview: 'เอสพลานาด ซีนีเพล็กซ์ งามวงศ์วาน-แคราย ตั้งอยู่ติดสถานีศูนย์ราชการนนทบุรีที่เป็นจุดเปลี่ยนสายสำคัญระหว่าง MRT สายสีม่วงและสายสีชมพู มีจำนวนโรงเยอะ รอบฉายหลากหลาย โดดเด่นด้วยจอ GLS (Giant Laser Screen) ขนาดใหญ่เต็มตา และลานโบว์ลิ่ง Blu-O สำหรับชวนแฟนเล่นเกมต่อ',
    cozyTip: 'ถ้านัดแฟนจากฝั่งแจ้งวัฒนะ (สายสีชมพู) กับฝั่งบางซื่อ/บางใหญ่ (สายสีม่วง) ที่นี่คือจุดกึ่งกลางที่นัดเจอง่ายสุดๆ',
    highlights: [
      { name: 'GLS Giant Laser Screen', price: '~200 - 280฿' },
      { name: 'โรง Laserplex ปกติ / คู่รัก', price: '~160 - 240฿' },
      { name: 'Blu-O โบว์ลิ่ง & คาราโอเกะ', price: '~170฿ / เกม' }
    ],
    amenities: ['ใกล้จุดเชื่อม MRT ม่วง + ชมพู', 'มีจอใหญ่ GLS', 'มี Blu-O โบว์ลิ่ง', 'ใกล้สวนอุทยานมกุฏรมยสราญ']
  },

  // 12. MRT Bang Kapi (YL08) — Bangkapi Cineplex
  {
    code: 'YL08',
    nameTh: 'บางกะปิ',
    shortTitle: 'MRT บางกะปิ',
    lineId: 'mrt-yellow',
    lineNameTh: 'MRT สายสีเหลือง',
    lineColor: '#E5B014',
    stationLat: 13.7659,
    stationLng: 100.6429,
    stationSubtitle: 'ทางออก 3 Skywalk เชื่อมตรง เดอะมอลล์ ไลฟ์สโตร์ บางกะปิ',
    stationMapQuery: 'MRT Bang Kapi Station Yellow Line',
    cinemaId: 'major-bangkapi-cineplex',
    cinemaName: 'Bangkapi Cineplex',
    cinemaThaiSubtitle: 'บางกะปิ ซีนีเพล็กซ์ · The Mall Lifestore Bangkapi ชั้น 3',
    mallFloor: 'The Mall Lifestore Bangkapi ชั้น 3',
    exitBadge: 'ทางออก 3 (Skywalk เข้าเดอะมอลล์)',
    walkMins: 2,
    walkMeters: 160,
    walkNote: 'ออกทางออก 3 เดินเชื่อม Skywalk เข้าศูนย์การค้า The Mall Lifestore Bangkapi ชั้น M/1 แล้วขึ้นบันไดเลื่อนไปชั้น 3 โซนบางกะปิ ซีนีเพล็กซ์',
    cinemaLat: 13.7664,
    cinemaLng: 100.6424,
    rating: 4.6,
    reviewCount: '4,800+',
    hours: 'ทุกวัน 10:00 - 23:00 น.',
    priceRange: '180 - 460฿',
    minPrice: 180,
    address: 'ชั้น 3 เดอะมอลล์ ไลฟ์สโตร์ บางกะปิ ถนนลาดพร้าว คลองจั่น บางกะปิ กรุงเทพฯ',
    phone: '02-363-3155',
    cinemaFormats: ['IMAX with Laser', '4DX', 'Laserplex', 'Kids Cinema'],
    photo: wikimediaPhoto('The Mall Lifestore Bangkapi (1).jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/bangkapi-cineplex',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bangkapi+Cineplex+The+Mall+Lifestore+Bangkapi',
    shortReview: 'โรงหนังเมเจอร์โฉมใหม่สุดโมเดิร์นในเดอะมอลล์ ไลฟ์สโตร์ บางกะปิ เชื่อมตรง MRT สายสีเหลือง จัดเต็มทั้ง IMAX with Laser และ 4DX',
    fullReview: 'บางกะปิ ซีนีเพล็กซ์ รีโนเวตใหม่สวยงามทันสมัยระดับ Flagship ของโซนลาดพร้าว-บางกะปิ เชื่อมตรงจาก MRT บางกะปิ (สายสีเหลือง) ด้วย Skywalk เข้าห้างได้เลย ครบเครื่องทั้ง IMAX with Laser จอคมชัดระดับโลก, โรง 4DX และ Kids Cinema แถมรอบๆ ในห้างมีร้านอาหารดังและคาเฟ่เพียบ',
    cozyTip: 'สาขานี้รีโนเวตใหม่เก้าอี้นุ่มและระบบเสียงดีมาก ลองเช็กรอบ IMAX Laser แล้วแวะทานขนมโซน Dining Garden ต่อได้เลย',
    highlights: [
      { name: 'IMAX with Laser โฉมใหม่', price: '~340 - 450฿' },
      { name: '4DX เอฟเฟกต์จัดเต็ม', price: '~360 - 460฿' },
      { name: 'โรง Laserplex ปกติ / คู่รัก', price: '~180 - 260฿' }
    ],
    amenities: ['เชื่อม Skywalk MRT บางกะปิ', 'โรงโฉมใหม่ IMAX Laser & 4DX', 'ร้านอาหารและคาเฟ่ในห้างครบ']
  },

  // 13. MRT Suan Luang Rama IX (YL15) — Seacon Cineplex
  {
    code: 'YL15',
    nameTh: 'สวนหลวง ร.9',
    shortTitle: 'MRT สวนหลวง ร.9',
    lineId: 'mrt-yellow',
    lineNameTh: 'MRT สายสีเหลือง',
    lineColor: '#E5B014',
    stationLat: 13.6941,
    stationLng: 100.6476,
    stationSubtitle: 'ทางออก 1 หรือ 2 หน้าซีคอนสแควร์ ศรีนครินทร์',
    stationMapQuery: 'MRT Suan Luang Rama IX Station',
    cinemaId: 'major-seacon-srinakarin',
    cinemaName: 'Seacon Cineplex',
    cinemaThaiSubtitle: 'ซีคอน ซีนีเพล็กซ์ · ซีคอนสแควร์ ศรีนครินทร์ ชั้น 4',
    mallFloor: 'Seacon Square Srinakarin ชั้น 4',
    exitBadge: 'ทางออก 1 หรือ 2 (หน้าซีคอนสแควร์)',
    walkMins: 2,
    walkMeters: 150,
    walkNote: 'ออกทางออก 1 หรือ 2 ลงหน้าศูนย์การค้าซีคอนสแควร์ ศรีนครินทร์ เดินเข้าประตูหน้าห้างแล้วขึ้นลิฟต์ไปชั้น 4 โซนโรงภาพยนตร์',
    cinemaLat: 13.6939,
    cinemaLng: 100.6481,
    rating: 4.5,
    reviewCount: '6,900+',
    hours: 'ทุกวัน 10:30 - 22:30 น.',
    priceRange: '170 - 420฿',
    minPrice: 170,
    address: 'ชั้น 4 ศูนย์การค้าซีคอนสแควร์ ถนนศรีนครินทร์ หนองบอน ประเวศ กรุงเทพฯ',
    phone: '02-721-9444',
    cinemaFormats: ['Laserplex', 'VIP Cinema', 'Kids Cinema'],
    photo: wikimediaPhoto('Seacon Square Srinagarindra (2).jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/seacon-cineplex',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Seacon+Cineplex+Seacon+Square+Srinakarin',
    shortReview: 'โรงหนังเครือเมเจอร์ขนาดใหญ่โซนศรีนครินทร์ อยู่ติดหน้า MRT สวนหลวง ร.9 แค่เดินเข้าห้าง พร้อมโซน Munx2 และตลาดนัดรถไฟศรีนครินทร์ใกล้ๆ',
    fullReview: 'ซีคอน ซีนีเพล็กซ์ บนชั้น 4 ของซีคอนสแควร์ ศรีนครินทร์ เดินทางสะดวกมากด้วย MRT สายสีเหลืองลงสถานีสวนหลวง ร.9 มีโรงภาพยนตร์จำนวนมาก รอบฉายเยอะ มีทั้งโรง Laserplex และโซน VIP ให้เลือก ดูหนังจบยังเดินเล่นโซนอาร์ต Munx2 หรือเดินไปตลาดนัดรถไฟศรีนครินทร์ช่วงค่ำได้ด้วย',
    cozyTip: 'วันศุกร์-อาทิตย์ แนะนำดูหนังรอบบ่ายแล้วเดินเล่นโซนอาร์ต Munx2 ในห้าง รอค่ำค่อยเดินต่อไปตลาดนัดรถไฟศรีนครินทร์ข้างๆ',
    highlights: [
      { name: 'โรง Laserplex รอบฉายแน่น', price: '~170 - 250฿' },
      { name: 'ที่นั่ง VIP / Honeymoon', price: '~240 - 420฿' },
      { name: 'เดินเล่นโซน Munx2 + ตลาดรถไฟ', price: 'เข้าฟรี' }
    ],
    amenities: ['หน้าสถานี MRT สวนหลวง ร.9', 'จำนวนโรงเยอะรอบฉายถี่', 'ติดโซนอาร์ต Munx2 และตลาดนัดรถไฟ']
  },

  // 14. MRT Outer Ring Road - Ram Inthra (PK25) — Promenade Cineplex
  {
    code: 'PK25',
    nameTh: 'วงแหวนรามอินทรา',
    shortTitle: 'MRT วงแหวนรามอินทรา',
    lineId: 'mrt-pink',
    lineNameTh: 'MRT สายสีชมพู',
    lineColor: '#E05A97',
    stationLat: 13.8257,
    stationLng: 100.6788,
    stationSubtitle: 'ทางออก 2 Skywalk เชื่อม Fashion Island ต่อเนื่อง The Promenade',
    stationMapQuery: 'MRT Outer Ring Road Ram Inthra Station',
    cinemaId: 'major-promenade-cineplex',
    cinemaName: 'Promenade Cineplex',
    cinemaThaiSubtitle: 'พรอมานาด ซีนีเพล็กซ์ · เดอะ พรอมานาด ชั้น 3',
    mallFloor: 'The Promenade ชั้น 3',
    exitBadge: 'ทางออก 2 (Skywalk เข้า Fashion Island)',
    walkMins: 4,
    walkMeters: 310,
    walkNote: 'ออกทางออก 2 เดินเชื่อม Skywalk เข้า Fashion Island แล้วเดินต่อทางเชื่อมในแอร์เข้าสู่ The Promenade ขึ้นไปชั้น 3',
    cinemaLat: 13.8245,
    cinemaLng: 100.6761,
    rating: 4.6,
    reviewCount: '4,300+',
    hours: 'ทุกวัน 10:00 - 22:30 น.',
    priceRange: '180 - 340฿',
    minPrice: 180,
    address: 'ชั้น 3 ศูนย์การค้าเดอะ พรอมานาด ถนนรามอินทรา คันนายาว กรุงเทพฯ',
    phone: '02-108-5033',
    cinemaFormats: ['Laserplex', 'Kids Cinema'],
    photo: wikimediaPhoto('Fashion Island.jpg'),
    showtimeUrl: 'https://www.majorcineplex.com/cinema/promenade-cineplex',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Promenade+Cineplex+The+Promenade+Ram+Inthra',
    shortReview: 'โรงหนังเมเจอร์บรรยากาศยุโรปสุดโรแมนติกในเดอะ พรอมานาด เชื่อมทางเดินแอร์เย็นสบายจาก MRT วงแหวนรามอินทรา (สายสีชมพู) มุมถ่ายรูปน่ารักมาก',
    fullReview: 'พรอมานาด ซีนีเพล็กซ์ ตั้งอยู่บนชั้น 3 ของศูนย์การค้าเดอะ พรอมานาด ที่ตกแต่งสไตล์หมู่บ้านยุโรปอบอุ่นและถ่ายรูปสวยทุกมุม สามารถนั่ง MRT สายสีชมพูลงสถานีวงแหวนรามอินทรา ออกทางออก 2 เชื่อมเข้าแฟชั่นไอส์แลนด์แล้วเดินทะลุทางเชื่อมแอร์เย็นๆ มายังพรอมานาดได้เลย',
    cozyTip: 'ก่อนเข้าโรงหนังอย่าลืมแวะถ่ายรูปกับน้ำพุและลานสถาปัตยกรรมสไตล์ยุโรปชั้น 1 ของ The Promenade บรรยากาศเดทละมุนมาก',
    highlights: [
      { name: 'โรง Laserplex บรรยากาศดี', price: '~180 - 260฿' },
      { name: 'Honeymoon Seat', price: '~240 - 340฿' },
      { name: 'ถ่ายรูปสไตล์ยุโรปใน The Promenade', price: 'เข้าฟรี' }
    ],
    amenities: ['เชื่อม Skywalk MRT วงแหวนรามอินทรา', 'เดินในแอร์ตลอดทาง', 'บรรยากาศยุโรปถ่ายรูปสวย', 'ติด Fashion Island']
  }
];

export const MAJOR_CINEMA_STATIONS: Record<string, StationData> = Object.fromEntries(
  MAJOR_STATION_SPECS.map((spec) => [spec.code, buildMajorStationData(spec)])
);
