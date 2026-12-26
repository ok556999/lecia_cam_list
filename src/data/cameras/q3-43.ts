import type { CameraProduct } from './types';

export const leicaQ343: CameraProduct = {
  id: 'q3-43',
  name: 'Leica Q3 43',
  series: 'Q-SYSTEM · WETZLAR',
  accentColor: '#E5A93C',
  hero: {
    eyebrow: 'NEW PERSPECTIVE · 43MM APO',
    title: '最貼近人眼的純粹視角',
    subtitle:
      '搭載全新開發 APO-Summicron 43mm f/2 ASPH. 鏡頭與 60MP 全片幅 BSI CMOS 感光元件，將德國威茲勒光學工藝與自然真實的視覺比例融為一體。',
    metrics: [
      { label: '感光元件', value: '60MP Full-Frame' },
      { label: '定焦鏡頭', value: '43mm f/2 APO' },
      { label: '防護等級', value: 'IP52 Sealing' }
    ]
  },
  chapters: {
    optics: {
      eyebrow: '01 · OPTICAL EXCELLENCE',
      title: 'APO-Summicron 43mm f/2 ASPH.',
      description:
        '43mm 焦距近乎完美對應人眼自然視角，呈現零變形的真實空間感與柔美散景。結合 APO 復消色差光學設計、相位對焦（Phase-Detection AF）與光學防手震（Optical IS），即使在微光環境或微距模式（Macro）下依然銳利通透。',
      highlights: [
        { label: '光學設計', value: 'APO-Summicron 43mm f/2 ASPH.' },
        { label: '對焦與防震', value: 'Phase-Detection AF & Optical IS' },
        { label: '實體操控', value: '光圈環 · 對焦撥桿 · MACRO 切換環' }
      ]
    },
    sensor: {
      eyebrow: '02 · IMAGING ENGINE',
      title: '6000 萬畫素與三倍解析度技術',
      description:
        '內建 60MP Full-Frame BSI CMOS Sensor 與 Triple Resolution Technology，可依拍攝情境自由切換 60MP、36MP 或 18MP 全片幅輸出，兼顧極致細節與高感光寬容度。支援最高 15-fps 高速連拍、ISO 50–100000，以及專業級 8K30 與 4K60 4:2:2 10-Bit / FHD ProRes HQ 錄影。',
      resolutions: [
        {
          mp: '60MP',
          label: '極致細節模式',
          dimensions: '9520 × 6336 px',
          highlight: '保留最高解析力，適合大幅輸出與自由二次構圖。'
        },
        {
          mp: '36MP',
          label: '均衡創作模式',
          dimensions: '7404 × 4928 px',
          highlight: '全片幅像素合併，平衡高動態範圍與檔案流暢度。'
        },
        {
          mp: '18MP',
          label: '極速低光模式',
          dimensions: '5248 × 3498 px',
          highlight: '強化高 ISO 純淨度與連拍緩存效率，輕鬆駕馭夜景紀實。'
        }
      ],
      videoSpecs: [
        { label: '專業錄影', value: '8K30 · 4K60 4:2:2 10-Bit · FHD ProRes HQ' },
        { label: '感光範圍', value: 'ISO 50 – 100,000' },
        { label: '高速連拍', value: 'Up to 15-fps Shooting' }
      ]
    },
    craft: {
      eyebrow: '03 · WETZLAR CRAFTSMANSHIP',
      title: '為直覺而生的精密操控',
      description:
        '機身披覆 Leica Q3 43 專屬的灰色菱格紋皮革，搭配高解析 5.76m-Dot OLED Electronic Viewfinder 與 3 吋 1.84m-Dot 可翻轉觸控螢幕（Tilting Touchscreen LCD），從高低角度取景皆游刃有餘。配備 SD UHS-II 記憶卡槽、USB-C 與 HDMI 介面，並具備 IP52 防塵防滴認證。',
      highlights: [
        { label: '電子觀景窗', value: '5.76m-Dot OLED Electronic Viewfinder' },
        { label: '翻轉觸控屏', value: '3" 1.84m-Dot Tilting Touchscreen LCD' },
        { label: '介面與防護', value: 'SD UHS-II · USB-C / HDMI · IP52 Weather Sealing' }
      ]
    },
    studio: {
      eyebrow: '04 · 360° INTERACTIVE STUDIO',
      title: '自由探索每一處工藝細節',
      description:
        '拖曳畫面即可 360° 旋轉檢視 Leica Q3 43 的 3D 結構，使用下方控制台體驗光圈葉片開合、翻轉觸控螢幕、切換棚燈風格，或開啟實機六視角棚拍照片對照鑑賞。'
    }
  },
  specs: [
    {
      category: 'Sensor',
      titleZh: '全片幅感光元件',
      valueEn: '60MP Full-Frame BSI CMOS Sensor',
      detailZh: '背照式全片幅感光元件，帶來豐富階調與優異高感光表現。'
    },
    {
      category: 'Optics',
      titleZh: 'APO 定焦鏡頭',
      valueEn: 'APO-Summicron 43mm f/2 ASPH. Lens',
      detailZh: '復消色差非球面鏡片結構，43mm 黃金人眼視角與微距切換功能。'
    },
    {
      category: 'Video',
      titleZh: '電影級錄影規格',
      valueEn: '8K30, 4K60 & 4:2:2 10-Bit, FHD ProRes HQ',
      detailZh: '滿足專業影像製作流程的高規格色彩取樣與編碼支援。'
    },
    {
      category: 'Focus & IS',
      titleZh: '混合對焦與防手震',
      valueEn: 'Phase-Detection AF & Optical IS',
      detailZh: '高速精準相位對焦系統搭配光學影像穩定器，捕捉決定性瞬間。'
    },
    {
      category: 'Resolution',
      titleZh: '三倍解析度技術',
      valueEn: 'Triple Resolution Technology',
      detailZh: '自由選擇 60MP、36MP 或 18MP DNG/JPG，完整運用全片幅面積。'
    },
    {
      category: 'Viewfinder',
      titleZh: 'OLED 電子觀景窗',
      valueEn: '5.76m-Dot OLED Electronic Viewfinder',
      detailZh: '極致細膩流暢的取景畫面，還原真實光影與色彩層次。'
    },
    {
      category: 'Display',
      titleZh: '翻轉觸控螢幕',
      valueEn: '3" 1.84m-Dot Tilting Touchscreen LCD',
      detailZh: '高解析度可傾斜觸控螢幕，支援靈活低角度與腰平取景。'
    },
    {
      category: 'Performance',
      titleZh: '感光度與高速連拍',
      valueEn: 'ISO 50-100000, Up to 15-fps Shooting',
      detailZh: '寬廣感光範圍與最高每秒 15 張連拍，從容應對動態場景。'
    },
    {
      category: 'Connectivity',
      titleZh: '儲存與傳輸介面',
      valueEn: 'SD UHS-II Slot; USB-C and HDMI Ports',
      detailZh: '高速 UHS-II 卡槽與 USB-C / HDMI 介面，支援快速傳輸與外接監看。'
    },
    {
      category: 'Durability',
      titleZh: '全天候防護機身',
      valueEn: 'IP52 Weather Sealing',
      detailZh: '德國製造鎂合金機身搭配 IP52 防塵防潑水密封工藝。'
    }
  ],
  photos: [
    {
      id: 'front',
      labelZh: '正面視圖',
      labelEn: 'Front View',
      src: './images/q3-43/1727340336_1854286.jpg',
      caption: '正面 — 灰色菱格紋皮革、經典紅點標誌與 APO-Summicron 1:2/43 ASPH. 鏡頭'
    },
    {
      id: 'back',
      labelZh: '背面視圖',
      labelEn: 'Rear View',
      src: './images/q3-43/1765196351_IMG_2341066.jpg',
      caption: '背面 — 5.76m-Dot OLED EVF、3 吋翻轉觸控螢幕與極簡按鍵配置'
    },
    {
      id: 'top',
      labelZh: '俯視視圖',
      labelEn: 'Top View',
      src: './images/q3-43/1765196351_IMG_2341067.jpg',
      caption: '頂部 — 快門轉盤、熱靴 LEICA Q3 43 刻印、黃色 43 景深刻度與 MACRO 環'
    },
    {
      id: 'bottom',
      labelZh: '仰視視圖',
      labelEn: 'Bottom View',
      src: './images/q3-43/1765196351_IMG_2341068.jpg',
      caption: '底部 — 電池與 SD UHS-II 艙門、腳架孔、IP52 與 MADE IN GERMANY 標示'
    },
    {
      id: 'right',
      labelZh: '右側視圖',
      labelEn: 'Right View',
      src: './images/q3-43/1765196351_IMG_2341069.jpg',
      caption: '右側 — 人體工學握把覆皮、背帶環與鏡頭對焦撥桿輪廓'
    },
    {
      id: 'left',
      labelZh: '左側視圖',
      labelEn: 'Left View',
      src: './images/q3-43/1765196351_IMG_2341070.jpg',
      caption: '左側 — USB-C 與 HDMI 介面艙門、OLED EVF 目鏡與鏡身焦距刻度'
    }
  ],
  chapterPoses: {
    hero: { position: [2.65, 1.05, 4.15], target: [0.35, 0.05, 0.15], aperture: 2.0, lcdTilt: 0 },
    optics: { position: [0.6, 0.18, 3.65], target: [-0.35, -0.02, 0.85], aperture: 2.0, lcdTilt: 0 },
    sensor: { position: [-3.35, 1.45, 2.75], target: [0.45, 0.05, 0.2], aperture: 5.6, lcdTilt: 0 },
    craft: { position: [-1.55, 1.05, -3.55], target: [0.35, 0.02, -0.35], aperture: 2.8, lcdTilt: 52 },
    studio: { position: [2.8, 1.25, 3.85], target: [0, 0, 0.25], aperture: 2.0, lcdTilt: 0 },
    specs: { position: [0.0, 4.4, 1.25], target: [0, 0, 0.35], aperture: 4.0, lcdTilt: 0 }
  },
  viewpoints: [
    { id: 'front', labelZh: '正面', labelEn: 'Front', position: [0, 0.08, 4.7], target: [0, 0, 0.3] },
    { id: 'back', labelZh: '背面', labelEn: 'Back', position: [0, 0.12, -4.4], target: [0, 0, -0.2] },
    { id: 'top', labelZh: '頂部', labelEn: 'Top', position: [0, 4.9, 0.35], target: [0, 0, 0.35] },
    { id: 'bottom', labelZh: '底部', labelEn: 'Bottom', position: [0, -4.9, 0.35], target: [0, 0, 0.35] },
    { id: 'right', labelZh: '右側', labelEn: 'Right', position: [4.8, 0.1, 0.4], target: [0, 0, 0.4] },
    { id: 'left', labelZh: '左側', labelEn: 'Left', position: [-4.8, 0.1, 0.4], target: [0, 0, 0.4] }
  ],
  capabilities: {
    hasApertureControl: true,
    hasTiltingLcd: true
  }
};
