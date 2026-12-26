import type { CameraProduct } from './types';
import { leicaQ343 } from './q3-43';

const sharedPoses = leicaQ343.chapterPoses;
const sharedViewpoints = leicaQ343.viewpoints;

export const leicaQ328: CameraProduct = {
  id: 'q3-28',
  name: 'Leica Q3',
  series: 'Q-SYSTEM · 28MM',
  accentColor: '#E5A93C',
  hero: {
    eyebrow: 'ICONIC WIDE · 28MM SUMMILUX',
    title: '街頭紀實的經典廣角傳奇',
    subtitle:
      '配備大光圈 Summilux 28mm f/1.7 ASPH. 定焦鏡頭與 60MP 全片幅 BSI CMOS 感光元件，結合三倍解析度技術與高速相位對焦，隨時定格靈感瞬間。',
    metrics: [
      { label: '感光元件', value: '60MP Full-Frame' },
      { label: '定焦鏡頭', value: '28mm f/1.7 ASPH.' },
      { label: '防護等級', value: 'IP52 Sealing' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · OPTICAL EXCELLENCE',
      title: 'Summilux 28mm f/1.7 ASPH.',
      description:
        '經典 28mm 廣角視角搭配 f/1.7 超大光圈，在低光環境下依然保有驚人進光量與柔美散景。內建微距切換環（Macro）、Phase-Detection AF 相位對焦與 Optical IS 光學防手震。',
      highlights: [
        { label: '光學設計', value: 'Summilux 28mm f/1.7 ASPH. Lens' },
        { label: '對焦與防震', value: 'Phase-Detection AF & Optical IS' },
        { label: '實體操控', value: '光圈環 · 對焦撥桿 · MACRO 切換環' }
      ]
    },
    sensor: leicaQ343.chapters.sensor,
    craft: {
      eyebrow: '03 · WETZLAR CRAFTSMANSHIP',
      title: '經典黑色菱格皮革與直覺操控',
      description:
        '經典純黑菱格紋覆皮搭配 5.76m-Dot OLED 電子觀景窗與 3 吋 1.84m-Dot 翻轉觸控螢幕。具備 SD UHS-II 卡槽、USB-C / HDMI 介面與 IP52 全天候防塵防滴保護。',
      highlights: leicaQ343.chapters.craft.highlights
    },
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '自由探索 Leica Q3 工藝細節',
      description:
        '拖曳畫面 360° 旋轉檢視 Leica Q3（28mm），體驗光圈葉片開合、翻轉觸控螢幕與棚燈切換，並隨時開啟實機六視角棚拍照片對照鑑賞。'
    }
  },
  specs: [
    leicaQ343.specs[0],
    {
      category: 'Optics',
      titleZh: '大光圈廣角定焦鏡頭',
      valueEn: 'Summilux 28mm f/1.7 ASPH. Lens',
      detailZh: '經典 28mm 街拍黃金焦段與 f/1.7 超大光圈，支援微距模式切換。'
    },
    ...leicaQ343.specs.slice(2)
  ],
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-28/1685004530_1768277.jpg',
      caption: '正面 — 黑色菱格紋皮革、經典紅點與 Summilux 1:1.7/28 ASPH. 鏡頭'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-28/1765195742_IMG_1998886.jpg',
      caption: '背面 — 5.76m-Dot OLED EVF、3 吋翻轉觸控螢幕與極簡按鍵配置'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-28/1765195742_IMG_1998888.jpg',
      caption: '頂部 — 快門轉盤、熱靴 LEICA Q3 刻印、黃色 28 景深刻度與 MACRO 環'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-28/1765195742_IMG_1998889.jpg',
      caption: '底部 — 電池與 SD UHS-II 艙門、腳架孔、IP52 與 MADE IN GERMANY'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-28/1765195742_IMG_1998890.jpg',
      caption: '右側 — 黑色菱格握把覆皮、背帶環與鏡頭對焦撥桿輪廓'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-28/1765195742_IMG_1998891.jpg',
      caption: '左側 — USB-C / HDMI 艙門、EVF 目鏡與黃色 28 焦距刻度'
    }
  ],
  chapterPoses: sharedPoses,
  viewpoints: sharedViewpoints,
  capabilities: { hasApertureControl: true, hasTiltingLcd: true }
};

export const leicaQ328Monochrome: CameraProduct = {
  id: 'q3-28-m',
  name: 'Leica Q3 Monochrome',
  series: 'Q-SYSTEM · MONOCHROM',
  accentColor: '#D4D4D8',
  hero: {
    eyebrow: 'PURE LIGHT & SHADOW · B&W 28MM',
    title: '回歸光影本質的黑白美學',
    subtitle:
      '搭載專屬 60MP 全片幅黑白 BSI CMOS 感光元件（無色彩濾鏡與低通濾鏡），結合 Leica Content Credentials 內容憑證與 Summilux 28mm f/1.7 ASPH.，展現極致灰階與高感光純淨度。',
    metrics: [
      { label: '黑白感光元件', value: '60MP B&W CMOS' },
      { label: '定焦鏡頭', value: '28mm f/1.7 ASPH.' },
      { label: '高感光度', value: 'ISO 100-200000' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · OPTICAL PURITY',
      title: 'Summilux 28mm f/1.7 ASPH.',
      description:
        '為黑白攝影量身調校的 28mm f/1.7 大光圈鏡頭，配合對比偵測對焦（Contrast-Detection AF）與 Optical IS 光學防手震，鏡身刻度以低調銀灰呈現，取消正面紅點展現純粹低調風格。',
      highlights: [
        { label: '光學設計', value: 'Summilux 28mm f/1.7 ASPH. Lens' },
        { label: '對焦與防震', value: 'Contrast-Detection AF & Optical IS' },
        { label: '專屬外觀', value: '無紅點低調機身 · 荔枝紋皮革 · 銀灰刻度' }
      ]
    },
    sensor: {
      eyebrow: '02 · MONOCHROM SENSOR',
      title: '純粹黑白感光元件與 ISO 200,000',
      description:
        '移除 Bayer 色彩陣列與低通濾鏡（No Color Array or Low Pass Filter），讓每個像素直接捕捉光線亮度，實現驚人的細節銳利度與 ISO 100–200000 寬廣感光範圍，並內建 Leica Content Credentials 真實影像憑證。',
      resolutions: leicaQ343.chapters.sensor.resolutions,
      videoSpecs: [
        { label: '專業錄影', value: '8K30 · 4K60 4:2:2 10-Bit · FHD ProRes HQ' },
        { label: '感光範圍', value: 'ISO 100 – 200,000' },
        { label: '影像憑證', value: 'Leica Content Credentials Technology' }
      ]
    },
    craft: {
      eyebrow: '03 · STEALTH CRAFTSMANSHIP',
      title: '隱匿於街頭的黑白工藝',
      description:
        '機身採用低調細膩的黑色荔枝紋皮革與頂部 MONOCHROM 陰刻字樣，搭配 5.76m-Dot OLED EVF、3 吋翻轉觸控螢幕與 SD UHS-II / USB-C / HDMI 專業介面。',
      highlights: [
        { label: '電子觀景窗', value: '5.76m-Dot OLED Electronic Viewfinder' },
        { label: '翻轉觸控屏', value: '3" 1.84m-Dot Tilting Touchscreen LCD' },
        { label: '儲存與介面', value: 'SD UHS-II Slot · USB-C and HDMI Ports' }
      ]
    },
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '360° 細賞 Monochrom 黑白美學',
      description:
        '自由旋轉檢視 Leica Q3 Monochrome 的無紅點設計、荔枝紋覆皮、頂部 MONOCHROM 刻印與銀灰鏡身刻度。'
    }
  },
  specs: [
    {
      category: 'Sensor',
      titleZh: '全片幅黑白感光元件',
      valueEn: '60MP Full-Frame B&W BSI CMOS Sensor',
      detailZh: '專為黑白攝影打造的背照式全片幅感光元件，呈現無與倫比的灰階層次。'
    },
    {
      category: 'Architecture',
      titleZh: '無色彩陣列與低通濾鏡',
      valueEn: 'No Color Array or Low Pass Filter',
      detailZh: '光線直達感光元件，大幅提升解像力與高感光信噪比。'
    },
    {
      category: 'Authenticity',
      titleZh: '徠卡內容憑證技術',
      valueEn: 'Leica Content Credentials Technology',
      detailZh: '硬體級數位簽章驗證影像真實性與創作來源。'
    },
    {
      category: 'Optics',
      titleZh: '大光圈廣角定焦鏡頭',
      valueEn: 'Summilux 28mm f/1.7 ASPH. Lens',
      detailZh: '經典 28mm f/1.7 光學系統搭配低調銀灰刻度塗裝。'
    },
    leicaQ343.specs[2],
    {
      category: 'Focus & IS',
      titleZh: '對比偵測對焦與防手震',
      valueEn: 'Contrast-Detection AF & Optical IS',
      detailZh: '精準對比對焦系統搭配光學防手震，穩定捕捉暗部細節。'
    },
    leicaQ343.specs[5],
    leicaQ343.specs[6],
    {
      category: 'Performance',
      titleZh: '極致高感光與高速連拍',
      valueEn: 'ISO 100-200000, Up to 15-fps Shooting',
      detailZh: '最高 ISO 200,000 純淨高感與每秒 15 張連拍性能。'
    },
    leicaQ343.specs[8]
  ],
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-28-m/1763628437_1932610.jpg',
      caption: '正面 — 無紅點極簡黑色機身、荔枝紋皮革與 Summilux 1:1.7/28 ASPH.'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-28-m/1763628417_IMG_2611904.jpg',
      caption: '背面 — 5.76m-Dot OLED EVF、翻轉觸控螢幕與霧黑操控區'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-28-m/1763628417_IMG_2611907.jpg',
      caption: '頂部 — 陰刻 MONOCHROM 字樣與純黑白/銀灰快門及鏡頭刻度'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-28-m/1763628417_IMG_2611908.jpg',
      caption: '底部 — 電池與 SD UHS-II 艙門、無線充電接點與 MADE IN GERMANY'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-28-m/1763628417_IMG_2611906.jpg',
      caption: '右側 — 黑色荔枝紋覆皮、背帶環與鏡頭對焦撥桿'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-28-m/1763628417_IMG_2611905.jpg',
      caption: '左側 — USB-C / HDMI 艙門與低調銀灰 28 焦距刻度'
    }
  ],
  chapterPoses: sharedPoses,
  viewpoints: sharedViewpoints,
  capabilities: { hasApertureControl: true, hasTiltingLcd: true }
};

export const leicaQ328MetalGray: CameraProduct = {
  id: 'q3-28-mg',
  name: 'Leica Q3 Metal Gray',
  series: 'Q-SYSTEM · METAL GRAY',
  accentColor: '#E20613',
  hero: {
    eyebrow: 'METALLIC EDITION · 28MM SUMMILUX',
    title: '冷冽金屬灰與炙紅刻度的交響',
    subtitle:
      '以獨特槍灰陽極金屬機身搭配經典黑色菱格紋覆皮與紅色 28mm 鏡身刻度，結合 60MP 全片幅 BSI CMOS 與 Summilux 28mm f/1.7 ASPH.，展現強烈工業設計張力。',
    metrics: [
      { label: '機身塗裝', value: 'Metal Gray Finish' },
      { label: '定焦鏡頭', value: '28mm f/1.7 ASPH.' },
      { label: '防護等級', value: 'IP52 Sealing' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · OPTICAL EXCELLENCE',
      title: 'Summilux 28mm f/1.7 ASPH.',
      description:
        '經典 28mm f/1.7 廣角大光圈鏡頭搭配極具辨識度的紅色 28 與英尺焦距刻度，支援 Phase-Detection AF 相位對焦、Optical IS 光學防手震與微距切換功能。',
      highlights: [
        { label: '光學設計', value: 'Summilux 28mm f/1.7 ASPH. Lens' },
        { label: '對焦與防震', value: 'Phase-Detection AF & Optical IS' },
        { label: '專屬配色', value: '紅字 28 景深刻度 · 霧黑鏡筒' }
      ]
    },
    sensor: leicaQ343.chapters.sensor,
    craft: {
      eyebrow: '03 · METAL GRAY CRAFTSMANSHIP',
      title: '槍灰陽極金屬機身與德國工藝',
      description:
        '採用獨特金屬灰（Metal Gray）頂底板與機背塗裝，與深黑菱格覆皮、經典紅點形成鮮明對比；配備 5.76m-Dot OLED EVF、3 吋翻轉觸控螢幕與 IP52 全天候防護。',
      highlights: leicaQ343.chapters.craft.highlights
    },
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '360° 細賞 Metal Gray 金屬光澤',
      description:
        '拖曳旋轉觀察 Leica Q3 Metal Gray 的槍灰金屬質感、紅色鏡身刻度與黑色菱格紋覆皮細節。'
    }
  },
  specs: leicaQ328.specs,
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-28-mg/1779977449_1975600.jpg',
      caption: '正面 — 金屬灰頂底板、黑色菱格覆皮、紅點與 Summilux 1:1.7/28 ASPH.'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-28-mg/1779982317_IMG_2750504.jpg',
      caption: '背面 — 金屬灰機背塗裝、黑色 WETZLAR 刻印與 3 吋翻轉螢幕'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-28-mg/1779982317_IMG_2750507.jpg',
      caption: '頂部 — 槍灰金屬頂板搭配紅色 28 與英尺刻度'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-28-mg/1779982317_IMG_2750508.jpg',
      caption: '底部 — 金屬灰底座、腳架孔、電池艙門與 IP52 防護標示'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-28-mg/1779982317_IMG_2750506.jpg',
      caption: '右側 — 金屬灰機身與黑色菱格覆皮交界線條'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-28-mg/1779982317_IMG_2750505.jpg',
      caption: '左側 — 金屬灰 USB-C 艙門與鏡身紅色 28 焦距刻度'
    }
  ],
  chapterPoses: sharedPoses,
  viewpoints: sharedViewpoints,
  capabilities: { hasApertureControl: true, hasTiltingLcd: true }
};

export const leicaQ343F1: CameraProduct = {
  id: 'q3-43-f1',
  name: 'Leica Q3 43 Formula 1 Edition',
  series: 'LIMITED EDITION · FORMULA 1®',
  accentColor: '#E20613',
  hero: {
    eyebrow: 'FORMULA 1® EDITION · CARBON & 43MM APO',
    title: '賽道極速與碳纖維工藝的巔峰',
    subtitle:
      '向 Formula 1® 賽車運動致敬的限量特別版。結合細緻微絨布飾皮（Microvelour Trim）、碳纖維握把與配件細節、賽道紅快門鍵，以及 APO-Summicron 43mm f/2 ASPH. 頂級光學。',
    metrics: [
      { label: '限量設計', value: 'Formula 1® Carbon' },
      { label: '定焦鏡頭', value: '43mm f/2 APO' },
      { label: '高速連拍', value: 'Up to 15-fps' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · TRACK-READY OPTICS',
      title: 'APO-Summicron 43mm f/2 ASPH.',
      description:
        '採用與賽道塗裝呼應的熱血紅色 43 與英尺焦距刻度，搭配 APO 復消色差 43mm f/2 鏡頭，捕捉賽道高速瞬間依然犀利純淨。',
      highlights: [
        { label: '光學設計', value: 'APO-Summicron 43mm f/2 ASPH. Lens' },
        { label: '專屬刻度', value: '賽道紅 43 與英尺刻度塗裝' },
        { label: '碳纖維配件', value: 'Carbon-Fiber Accessory Details' }
      ]
    },
    sensor: leicaQ343.chapters.sensor,
    craft: {
      eyebrow: '03 · FORMULA 1® CRAFTSMANSHIP',
      title: '碳纖維握把、微絨飾皮與 F1® 徽章',
      description:
        '機身覆蓋高質感黑色微絨材質（Microvelour Trim），標配碳纖維紋理前握把、機背碳纖拇指支撐條、碳纖熱靴蓋與紅色快門增高鈕，機頂更刻有低調奢華的 Formula 1® 標誌。',
      highlights: [
        { label: '聯名細節', value: 'Formula 1® Branding and Microvelour Trim' },
        { label: '碳纖套件', value: 'Carbon-Fiber Grip, Rear Trim & Shutter Inlay' },
        { label: '螢幕與介面', value: '3" Tilting LCD · SD UHS-II · USB-C / HDMI' }
      ]
    },
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '360° 鑑賞 Formula 1® 碳纖維細節',
      description:
        '自由旋轉檢視碳纖維前握把、紅色快門鍵、機頂 F1® 刻印、機背碳纖維飾板與紅色 FN 鍵。'
    }
  },
  specs: [
    {
      category: 'Sensor',
      titleZh: '全片幅感光元件',
      valueEn: '60MP Full-Frame CMOS Sensor',
      detailZh: '6000 萬畫素全片幅感光元件，精準捕捉每一幀動態細節。'
    },
    leicaQ343.specs[1],
    leicaQ343.specs[4],
    leicaQ343.specs[2],
    leicaQ343.specs[8],
    leicaQ343.specs[6],
    {
      category: 'Edition',
      titleZh: 'Formula 1® 聯名與微絨飾皮',
      valueEn: 'Formula 1® Branding and Microvelour Trim',
      detailZh: '機頂專屬 F1® 徽章刻印與防滑微絨機身包覆，手感細膩獨特。'
    },
    {
      category: 'Accessories',
      titleZh: '碳纖維專屬配件細節',
      valueEn: 'Carbon-Fiber Accessory Details',
      detailZh: '配備碳纖維前握把、機背碳纖飾條、熱靴蓋與紅色快門鈕。'
    },
    {
      category: 'Performance',
      titleZh: '感光度與高速連拍',
      valueEn: 'ISO 50-100,000, up to 15 fps Shooting',
      detailZh: '寬廣感光範圍與 15 fps 高速連拍，專為極速場景而生。'
    }
  ],
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-43-f1/1792583134_IMG_2855109.jpg',
      caption: '正面 — 碳纖維前握把、微絨飾皮、紅色快門鍵與 43mm APO 鏡頭'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-43-f1/1792583134_IMG_2855106.jpg',
      caption: '背面 — 碳纖維機背飾條、紅色 FN 鍵與 3 吋翻轉觸控螢幕'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-43-f1/1792583134_IMG_2855108.jpg',
      caption: '頂部 — F1® 標誌、碳纖熱靴蓋、紅圈碳纖快門鈕與紅色 43 刻度'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-43-f1/01a25b92eb2e7fe589c43dc256b78f53_1920x1280.jpg',
      caption: '底部 — 無線充電手把底座與腳架孔配置'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-43-f1/1792583134_IMG_2855111.jpg',
      caption: '右側 — 碳纖維握把側面與紅色增高快門鈕輪廓'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-43-f1/1792583134_IMG_2855112.jpg',
      caption: '左側 — 黑色微絨覆皮、USB-C 艙門與紅色 43 焦距刻度'
    }
  ],
  chapterPoses: sharedPoses,
  viewpoints: sharedViewpoints,
  capabilities: { hasApertureControl: true, hasTiltingLcd: true }
};

export const leicaQ343Monochrom: CameraProduct = {
  id: 'q3-43-m',
  name: 'Leica Q3 43 Monochrom',
  series: 'Q-SYSTEM · 43MM MONOCHROM',
  accentColor: '#D4D4D8',
  hero: {
    eyebrow: '43MM APO · PURE MONOCHROM',
    title: '人眼視角與極致黑白的完美結合',
    subtitle:
      '首度將 APO-Summicron 43mm f/2 ASPH. 頂級光學與 60MP 純粹黑白 BSI CMOS 感光元件結合，無色彩濾鏡、無低通濾鏡，搭配 Leica Content Credentials，成就最純粹的紀實利器。',
    metrics: [
      { label: '黑白感光元件', value: '60MP B&W CMOS' },
      { label: '定焦鏡頭', value: '43mm f/2 APO' },
      { label: '高感光度', value: 'ISO 100-200000' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · APO MONOCHROM OPTICS',
      title: 'APO-Summicron 43mm f/2 ASPH.',
      description:
        'APO 復消色差 43mm 鏡頭與無色彩濾鏡的黑白感光元件相輔相成，帶來極致銳利度與細膩過渡；搭配 Contrast-Detection AF 與 Optical IS 光學防手震。',
      highlights: [
        { label: '光學設計', value: 'APO-Summicron 43mm f/2 ASPH. Lens' },
        { label: '對焦與防震', value: 'Contrast-Detection AF & Optical IS' },
        { label: '專屬外觀', value: '無紅點機身 · 荔枝紋黑皮 · 銀灰 43 刻度' }
      ]
    },
    sensor: {
      eyebrow: '02 · B&W IMAGING ENGINE',
      title: '60MP 黑白全片幅與 ISO 200,000',
      description:
        '移除色彩陣列與低通濾鏡，讓每道光線毫無損耗地轉換為純粹灰階。支援 8K30、4K60 與 FHD ProRes HQ 黑白錄影、ISO 100–200000、15-fps 連拍與 Leica Content Credentials。',
      resolutions: leicaQ343.chapters.sensor.resolutions,
      videoSpecs: [
        { label: '專業錄影', value: '8K30 · 4K60 · FHD ProRes HQ' },
        { label: '感光範圍', value: 'ISO 100 – 200,000' },
        { label: '影像憑證', value: 'Leica Content Credentials Technology' }
      ]
    },
    craft: leicaQ328Monochrome.chapters.craft,
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '360° 細賞 Q3 43 Monochrom',
      description:
        '自由旋轉檢視無紅點霧黑機身、黑色荔枝紋覆皮、頂部 MONOCHROM 陰刻與銀灰 43 鏡身刻度。'
    }
  },
  specs: [
    leicaQ328Monochrome.specs[0],
    {
      category: 'Architecture',
      titleZh: '無色彩陣列與低通濾鏡',
      valueEn: 'No Color Array or Low-Pass Filter',
      detailZh: '移除色彩與低通濾鏡，釋放 APO 43mm 鏡頭的最高解析力。'
    },
    leicaQ328Monochrome.specs[2],
    leicaQ343.specs[1],
    {
      category: 'Video',
      titleZh: '高畫質黑白錄影規格',
      valueEn: '8K30, 4K60 & FHD ProRes HQ',
      detailZh: '支援 8K30 與 4K60 專業黑白電影級影像錄製。'
    },
    leicaQ328Monochrome.specs[5],
    leicaQ343.specs[5],
    leicaQ343.specs[6],
    leicaQ328Monochrome.specs[8],
    leicaQ343.specs[8]
  ],
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-43-m/1796287611_2016940.jpg',
      caption: '正面 — 無紅點低調黑機身、荔枝紋皮革與 APO-Summicron 1:2/43 ASPH.'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-43-m/1796287702_IMG_2884949.jpg',
      caption: '背面 — 5.76m-Dot OLED EVF、3 吋翻轉觸控螢幕與霧黑按鍵'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-43-m/1796287702_IMG_2884952.jpg',
      caption: '頂部 — 陰刻 MONOCHROM 字樣與純銀灰 43 鏡頭刻度'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-43-m/1796287702_IMG_2884953.jpg',
      caption: '底部 — 電池與 SD UHS-II 艙門、無線充電接點與 MADE IN GERMANY'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-43-m/1796287702_IMG_2884951.jpg',
      caption: '右側 — 黑色荔枝紋覆皮、背帶環與鏡頭對焦撥桿'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-43-m/1796287702_IMG_2884950.jpg',
      caption: '左側 — USB-C / HDMI 艙門與銀灰 43 焦距刻度'
    }
  ],
  chapterPoses: sharedPoses,
  viewpoints: sharedViewpoints,
  capabilities: { hasApertureControl: true, hasTiltingLcd: true }
};

export const leicaQ343DanielArsham: CameraProduct = {
  id: 'q3-43-m-da',
  name: 'Leica Q3 43 Monochrom Daniel Arsham',
  series: 'ARTIST EDITION · DANIEL ARSHAM',
  accentColor: '#B8C0CC',
  hero: {
    eyebrow: 'DANIEL ARSHAM SPECIAL EDITION · MONOCHROM',
    title: '未來考古美學的單色雕塑',
    subtitle:
      '當代藝術家 Daniel Arsham 聯名限量特別版。以雕塑感石灰色機身、同色菱格皮革、拉絲銀色 43mm APO 鏡頭與同色調 Leica 標誌，將 60MP 純粹黑白相機化作可收藏的現代藝術品。',
    metrics: [
      { label: '藝術家限量版', value: 'Daniel Arsham' },
      { label: '黑白感光元件', value: '60MP B&W CMOS' },
      { label: '銀色定焦鏡', value: '43mm f/2 APO' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · SILVER ANODIZED APO OPTICS',
      title: '銀色 APO-Summicron 43mm f/2 ASPH.',
      description:
        '專屬陽極拉絲銀色鏡筒搭配深炭黑 43 刻度與黑色對焦撥桿，結合 Contrast-Detection AF 與 Optical IS 光學防手震，兼具雕塑視覺與頂級黑白光學表現。',
      highlights: [
        { label: '光學設計', value: 'APO-Summicron 43mm f/2 ASPH. Lens' },
        { label: '對焦與防震', value: 'Contrast-Detection AF & Optical IS' },
        { label: '藝術塗裝', value: '拉絲銀鏡筒 · 炭黑 43 刻度 · 限量編號' }
      ]
    },
    sensor: leicaQ328Monochrome.chapters.sensor,
    craft: {
      eyebrow: '03 · SCULPTURAL EDITION',
      title: '石灰色調單色極簡工藝',
      description:
        '全機貫徹 Daniel Arsham 標誌性的石灰單色美學：從同色調浮雕 Leica 圓標、淺灰菱格覆皮、銀灰轉盤與機背按鍵，到極簡留白機背，處處體現當代雕塑質感。',
      highlights: [
        { label: '聯名限量', value: 'Daniel Arsham Special Edition' },
        { label: '翻轉觸控屏', value: '3" 1.84m-Dot Tilting Touchscreen LCD' },
        { label: '儲存與介面', value: 'SD UHS-II Slot · USB-C and HDMI Ports' }
      ]
    },
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '360° 鑑賞 Daniel Arsham 藝術版',
      description:
        '自由旋轉細賞石灰色機身、同色 Leica 圓標、銀色 APO-Summicron 43mm 鏡頭與極簡留白機背設計。'
    }
  },
  specs: [
    leicaQ328Monochrome.specs[0],
    leicaQ328Monochrome.specs[1],
    leicaQ328Monochrome.specs[2],
    leicaQ343.specs[1],
    leicaQ343.specs[2],
    leicaQ328Monochrome.specs[5],
    {
      category: 'Edition',
      titleZh: 'Daniel Arsham 藝術家特別版',
      valueEn: 'Daniel Arsham Special Edition',
      detailZh: '專屬石灰色機身、銀色鏡筒與同色調單色設計，全球限量典藏。'
    },
    leicaQ343.specs[6],
    leicaQ328Monochrome.specs[8],
    leicaQ343.specs[8]
  ],
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-43-m-da/1796287611_2016939.jpg',
      caption: '正面 — 石灰色機身與菱格皮革、同色 Leica 標誌與銀色 43mm APO 鏡頭'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-43-m-da/1796287702_IMG_2884920.jpg',
      caption: '背面 — 極簡無字石灰色機背、銀灰按鍵與 3 吋翻轉觸控螢幕'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-43-m-da/1796287702_IMG_2884923.jpg',
      caption: '頂部 — 石灰頂板、銀色轉盤與拉絲銀色鏡筒深灰 43 刻度'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-43-m-da/1796287702_IMG_2884924.jpg',
      caption: '底部 — 石灰色底座、銀色鏡身限量刻號與黑色對焦撥桿'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-43-m-da/1796287702_IMG_2884922.jpg',
      caption: '右側 — 淺灰菱格覆皮、銀色鏡頭筒與黑色對焦撥桿對比'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-43-m-da/1796287702_IMG_2884921.jpg',
      caption: '左側 — 石灰色介面艙門與拉絲銀鏡筒 43 焦距刻度'
    }
  ],
  chapterPoses: sharedPoses,
  viewpoints: sharedViewpoints,
  capabilities: { hasApertureControl: true, hasTiltingLcd: true }
};
