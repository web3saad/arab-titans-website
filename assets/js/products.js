// Arab Titans product catalog — data taken from the 2023 Product Catalog.
// Each text is [English, Arabic]. Technical values (sizes, standards, grades) stay as written.

const L = {
  size: ["Size", "المقاس"],
  wt: ["WT", "سماكة الجدار"],
  length: ["Length", "الطول"],
  width: ["Width", "العرض"],
  standard: ["Standard", "المواصفة"],
  steelGrade: ["Steel Grade", "درجة الفولاذ"],
  grade: ["Grade", "الدرجة"],
  thickness: ["Thickness", "السماكة"],
  design: ["Design Standard", "معيار التصميم"],
  cls: ["Class", "الفئة"],
  type: ["Type", "النوع"],
  pressure: ["Pressure Rate", "معدل الضغط"],
  body: ["Body Material", "مادة الجسم"],
  thread: ["Thread Standard", "معيار السن"],
  model: ["Model", "الطراز"],
};

// ---------- shared spec sets ----------
const SS_GRADES = "304, 304L, 316, 316L, 321, F321, 310S, 317L, 309, 347, 2205";
const SS_STD = "ASTM A312, S213/213M, DIN17740, JIS G3463, JIS G3448";
const SAW_GRADE = "API 5L GRB/X42/X52/X56/X60/X65/X70, ASTM A36, ASTM A500, ASTM A252 GR.1/GR.2/GR.3, EN10219/EN10210 S275/S355/S460, GB/T 3091 Q235B, Q355B";
const BW = [["size", '1/2" - 48"'], ["thickness", "SCH 5s - SCH XXS"], ["design", "ASME B16.9"], ["grade", "CS & SS"]];
const FLANGE = [["size", '1/2" - 48"'], ["cls", "150LB - 2500LB / 5K - 40K / PN2.5 - PN400"], ["design", "ASME / DIN / EN / JIS"], ["grade", "CS, SS & Alloy Steel"]];
const MAT = "ASME B16.11, Carbon Steel, Stainless Steel, Alloy Steel";
const fg = (thk, type, std = MAT) => [["size", '1/8" - 4"'], ["thickness", thk], ["type", type], ["standard", std]];
const CAST = [["size", '1/8" - 4"'], ["pressure", "150LB"], ["standard", "ASTM A351-CF8M / 1.4408, ASTM A351-CF8 / 1.4401"], ["body", "AISI 304, 304L, 316, 316L, 301, 430"]];
const MALL = [["size", '1/8" - 6"'], ["thread", "ISO7/1, ANSI B1.20.1"], ["standard", "ASME B16.3 / ASME B16.4 / ASME B16.39 / BS EN 10242"]];
const gr = size => [["size", size], ["design", "ASTM A536, GR. 65-45-12 C-E"]];
const plate = (t, w, l) => [["thickness", t], ["width", w], ["length", l]];

const CATALOG = [
  {
    id: "pipes", name: ["Pipes", "الأنابيب"], items: [
      { img: "p-erw", photo: 1, name: ["ERW / HFW Pipe", "أنابيب ERW / HFW"], specs: [["size", '1" - 24"'], ["wt", "4mm - 20mm"], ["length", "5Mtr - 12Mtr"], ["standard", "API 5L PSL1/PSL2, ASTM A53, ASTM A36, ASTM A500, ASTM 252, EN10219/EN10210/EN10217, GB/T 3091, JIS G3454, AS1163, ASTM A135, ASTM A795, BS534, GOST 10704, GOST 20295, EN10255"], ["steelGrade", "Gr.B/L245, X42-X56, S275/S275J0H, S355J0H, S355J2H, STPG370, GR.1/2/3, SS400, SS490, Q235B/Q355B"]] },
      { img: "p-ssaw", photo: 1, name: ["SSAW / SAWH Pipe", "أنابيب SSAW / SAWH"], specs: [["size", '12" - 56"'], ["wt", "9.53mm - 50mm"], ["length", "6Mtr - 12Mtr"], ["standard", "API 5L PSL1/PSL2, ASTM A36, ASTM A500, ASTM 252, EN10219, GB/T 3091, BS534, EN10255, DIN2460, ASTM A134, ASTM A671/672, ISO 3183"], ["steelGrade", SAW_GRADE]] },
      { img: "p-lsaw", photo: 1, name: ["LSAW / SAWL Pipe", "أنابيب LSAW / SAWL"], specs: [["size", '12" - 56"'], ["wt", "9.53mm - 50mm"], ["length", "6Mtr - 12Mtr"], ["standard", "API 5L PSL1/PSL2, ASTM A36, ASTM A500, ASTM A252, EN10219, GB/T 3091, EN10255, DIN2460, BS534, ASTM A134, ASTM A671/672, ISO 3183"], ["steelGrade", SAW_GRADE]] },
      { img: "p-cs-seamless", photo: 1, name: ["Carbon Steel Seamless Pipe", "أنابيب فولاذ كربوني غير ملحومة"], specs: [["size", '1/4" - 26"'], ["wt", "2mm - 60mm"], ["length", "6Mtr - 12Mtr"], ["standard", "API 5L PSL1/PSL2, API 5CT, GB/T 8163, ASTM A53, ASTM A106, ISO 3183, GB/T 9711"], ["steelGrade", "20, GR.A, GR.B, L245, X42, X46, X52, X56, X60, X65, X70, Q345A, Q345B, Q345C, Q345D, Q345E"]] },
      { img: "p-ss-seamless", photo: 1, name: ["Stainless Seamless Pipe", "أنابيب ستانلس ستيل غير ملحومة"], specs: [["size", "OD 6mm - 630mm"], ["wt", "0.5mm - 30mm"], ["standard", "ASTM A312, S312M, ASTM A213/213M, DIN17740, JIS G3463, JIS G3448"], ["grade", SS_GRADES]] },
      { img: "p-ss-round", name: ["Round Stainless Welded Pipe", "أنابيب ستانلس ستيل ملحومة دائرية"], specs: [["size", "OD 12.7mm - 711mm"], ["wt", "1mm - 10mm"], ["standard", SS_STD], ["grade", SS_GRADES]] },
      { img: "p-ss-square", name: ["Square Stainless Welded Pipe", "أنابيب ستانلس ستيل ملحومة مربعة"], specs: [["size", "15×15 - 250×250mm"], ["wt", "1mm - 10mm"], ["standard", SS_STD], ["grade", SS_GRADES]] },
      { img: "p-ss-rect", photo: 1, name: ["Rectangle Stainless Welded Pipe", "أنابيب ستانلس ستيل ملحومة مستطيلة"], specs: [["size", "20×40 - 200×300mm"], ["wt", "1mm - 10mm"], ["standard", SS_STD], ["grade", SS_GRADES]] },
    ]
  },
  {
    id: "steel", name: ["Steel Fittings", "التجهيزات الفولاذية"], items: [
      { img: "sf-90", name: ["90 Deg Elbow", "كوع 90 درجة"], specs: BW },
      { img: "sf-45", name: ["45 Deg Elbow", "كوع 45 درجة"], specs: BW },
      { img: "sf-180", name: ["180 Deg Elbow", "كوع 180 درجة"], specs: BW },
      { img: "sf-tee", name: ["Tee", "وصلة T"], specs: BW },
      { img: "sf-reducer", name: ["Reducer", "مُخفِّض"], specs: BW },
      { img: "sf-cap", name: ["Cap", "غطاء"], specs: BW },
      { img: "sf-stub", name: ["Stub End", "نهاية قصيرة (Stub End)"], specs: BW },
      { img: "sf-cross", name: ["Cross", "وصلة صليبية"], specs: BW },
    ]
  },
  {
    id: "forged", name: ["Forged Fittings", "التجهيزات المطروقة"], items: [
      { img: "fl-weldneck", name: ["Weldneck Flange", "فلنجة برقبة لحام"], specs: FLANGE },
      { img: "fl-slipon", name: ["Slip-On Flange", "فلنجة منزلقة"], specs: FLANGE },
      { img: "fl-blind", name: ["Blind Flange", "فلنجة عمياء"], specs: FLANGE },
      { img: "fl-socket", name: ["Socketweld Flange", "فلنجة لحام تجويفي"], specs: FLANGE },
      { img: "fl-slipon", name: ["Threaded Flange", "فلنجة ملولبة"], specs: FLANGE },
      { img: "fl-socket", name: ["Lap Joint Flange", "فلنجة وصلة متراكبة"], specs: FLANGE },
      { img: "ff-90", name: ["90 Deg Elbow", "كوع 90 درجة"], specs: fg("2000LBS, 3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-45", name: ["45 Deg Elbow", "كوع 45 درجة"], specs: fg("2000LBS, 3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-tee", name: ["Tee", "وصلة T"], specs: fg("2000LBS, 3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-swage", name: ["Swage Nipple", "نبل مسلوب (Swage)"], specs: fg("SCH40, SCH80, SCH160, STD, XS, XXS", "Threaded / PE / BE", "MSS SP-95, Carbon Steel, Stainless Steel, Alloy Steel") },
      { img: "ff-hexnip", name: ["Hex Nipple", "نبل سداسي"], specs: fg("3000LBS, 6000LBS", "Threaded", "BS3799, Carbon Steel, Stainless Steel, Alloy Steel") },
      { img: "ff-pipenip", name: ["Pipe Nipple", "نبل أنبوب"], specs: fg("SCH40, SCH80, SCH160, STD, XS, XXS", "Threaded / PE / BE") },
      { img: "ff-outlet", name: ["Forged Outlet", "مخرج مطروق"], specs: fg("3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded / Buttweld", "MSS SP-97, Carbon Steel, Stainless Steel, Alloy Steel") },
      { img: "ff-union", name: ["Union", "يونيون (رابط)"], specs: fg("3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded", "MSS SP-83, Carbon Steel, Stainless Steel, Alloy Steel") },
      { img: "ff-bushing", name: ["Bushing", "جلبة تخفيض (Bushing)"], specs: fg("3000LBS, 6000LBS", "Threaded") },
      { img: "ff-hexplug", name: ["Hex Head Plug", "سدادة برأس سداسي"], specs: fg("3000LBS, 6000LBS", "Threaded") },
      { img: "ff-sqplug", name: ["Square Head Plug", "سدادة برأس مربع"], specs: fg("3000LBS, 6000LBS", "Threaded") },
      { img: "ff-boss", name: ["Boss", "قاعدة لحام (Boss)"], specs: fg("3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-cap", name: ["Cap", "غطاء"], specs: fg("3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-fullcoup", name: ["Full Coupling", "وصلة كاملة"], specs: fg("3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-halfcoup", name: ["Half Coupling", "نصف وصلة"], specs: fg("3000LBS, 6000LBS, 9000LBS", "Socketweld / Threaded") },
      { img: "ff-insert", name: ["Reducer Inserts", "حشوات تخفيض"], specs: fg("3000LBS, 6000LBS", "Socketweld", "MSS SP-79, Carbon Steel, Stainless Steel, Alloy Steel") },
    ]
  },
  {
    id: "cast", name: ["Cast Stainless Steel Fittings", "تجهيزات ستانلس ستيل مصبوبة"], items: [
      { img: "cs-90", name: ["90 Deg Elbow Thread NPT", "كوع 90 درجة ملولب NPT"], specs: CAST },
      { img: "cs-tee", name: ["Tee Thread NPT", "وصلة T ملولبة NPT"], specs: CAST },
      { img: "cs-reducing", name: ["Reducing", "مُخفِّض"], specs: CAST },
      { img: "cs-sqplug", name: ["Square Plug", "سدادة مربعة"], specs: CAST },
      { img: "cs-union", name: ["Union Inner Screw", "يونيون بسن داخلي"], specs: CAST },
      { img: "cs-roundcap", name: ["Round Cap", "غطاء دائري"], specs: CAST },
      { img: "cs-unionff", name: ["Union Conical F/F", "يونيون مخروطي أنثى/أنثى"], specs: CAST },
      { img: "cs-unionmm", name: ["Union Conical MM", "يونيون مخروطي ذكر/ذكر"], specs: CAST },
      { img: "cs-unionmm", name: ["Hex Nipple", "نبل سداسي"], specs: CAST },
      { img: "cs-redhex", name: ["Reducing Hex Nipple", "نبل سداسي مُخفِّض"], specs: CAST },
      { img: "cs-socket", name: ["Socket Machined", "جلبة مشغولة آلياً"], specs: CAST },
      { img: "cs-hose", name: ["Hose Nipple", "نبل خرطوم"], specs: CAST },
    ]
  },
  {
    id: "malleable", name: ["Malleable Fittings", "تجهيزات الحديد المطاوع"], items: [
      { img: "mf-90", name: ["90 Deg Elbow", "كوع 90 درجة"], specs: MALL },
      { img: "mf-tee", name: ["Tee", "وصلة T"], specs: MALL },
      { img: "mf-reducer", name: ["Reducer", "مُخفِّض"], specs: MALL },
      { img: "mf-cross", name: ["Cross", "وصلة صليبية"], specs: MALL },
      { img: "mf-socket", name: ["Socket", "جلبة (Socket)"], specs: MALL },
    ]
  },
  {
    id: "grooved", name: ["Grooved Fittings", "التجهيزات المخددة"], items: [
      { img: "gf-90", name: ["90 Deg Elbow", "كوع 90 درجة"], specs: gr('1" - 12"') },
      { img: "gf-45", name: ["45 Deg Elbow", "كوع 45 درجة"], specs: gr('1" - 12"') },
      { img: "gf-tee", name: ["Tee", "وصلة T"], specs: gr('1" - 12"') },
      { img: "gf-cross", name: ["Cross", "وصلة صليبية"], specs: gr('1" - 12"') },
      { img: "gf-hinged", name: ["Hinged Flange Adaptor", "محوّل فلنجة مفصلي"], specs: gr('2" - 8"') },
      { img: "gf-flange", name: ["Flange Adaptor", "محوّل فلنجة"], specs: gr('2" - 12"') },
      { img: "gf-adelbow", name: ["Adaptor Elbow", "كوع محوّل"], specs: [["size", '1 1/4" - 2 1/2"'], ["model", "Grooved, Thread, NPT & BSP"], ["design", "ASTM A536, GR. 65-45-12 C-E"]] },
      { img: "gf-redtee", name: ["Reducing Tee", "وصلة T مُخفِّضة"], specs: gr('2×1" - 5×4"') },
      { img: "gf-conred", name: ["Con. Reducing", "مُخفِّض متحد المركز"], specs: gr('1" - 12"') },
    ]
  },
  {
    id: "plates", name: ["Plates", "الألواح"], items: [
      { img: "pl-boiler", photo: 1, name: ["Plate for Boilers & Pressure Vessels", "ألواح للغلايات وأوعية الضغط"], specs: plate("2mm - 200mm", "30mm - 4000mm", "1000mm - 2000mm"),
        table: [["GB713-97", "20G 16MnG 15CrMoG 19MnG 13MnNiCrMoNbG"], ["GB6654-96", "15MnNbR 15MnVNR Q245R Q345R Q370R"], ["GB3531", "16MnDR 09MnNiDR 15MnNiDR 12MnNiVR 14Cr1MoR"], ["JIS G3103", "SB410 SB450 SB480"], ["JIS G3115", "SPV235 SPV355 SPV420 SPV450 SPV490"], ["JIS G3118", "SGV410 SGV450 SGV480"], ["EN10028-2", "P235GH P355GH P295GH 16Mo3"], ["ASTM/ASME", "A515 GR55/60/65/70, A516 GR55/60/65/70, A204 GR B/C, A517 GR.B, A573 GR70, A302M"]] },
      { img: "pl-strength", photo: 1, name: ["High Strength Steel Plate", "ألواح فولاذ عالية المقاومة"], specs: plate("1.5mm - 200mm", "30mm - 4000mm", "1000mm - 12000mm"),
        table: [["GB/T1591-2017", "Q355(A B C D) Q390(B C D E) Q420(B C D E) Q460(B C D E)"], ["GB/T 16270", "Q500(C D E) Q550(C D E) Q690(D E)"], ["JIS G3106", "SM490(A B C) SM490YA SM520 SM570"], ["ASTM", "A572 GR(42 50 55 60 65) A633(A B C D E)"], ["EN", "S355(JR J0 J2 K2 G2 G3 NL) S420NL S460NL S550NL"]] },
      { img: "pl-abrasion", photo: 1, name: ["Abrasion Resistant Steel Plate", "ألواح فولاذ مقاومة للتآكل الاحتكاكي"], specs: plate("3mm - 80mm", "30mm - 4000mm", "1000mm - 12000mm"),
        table: [["GB/T24166-2009", "NM360 NM450 NM500"], ["", "HARDOX400 HARDOX450 HARDOX500 HARDOX600"], ["", "XAR400 XAR450 XAR500"], ["", "FORA400 FORA500"], ["", "JFE-EH360 400 500"]] },
      { img: "pl-corten", photo: 1, name: ["Cor-Ten Steel Plate", "ألواح فولاذ كورتن"], specs: plate("0.6mm - 100mm", "30mm - 4000mm", "1000mm - 12000mm"),
        table: [["EN10025", "S235J0W S235J2W S355J0W S355J2W S355K2W, COR-TEN A/B"], ["ASTM", "A588 GR A/B/C/K, A606M, A871M GR.60, A709 GR50W, A242 TYPE1"], ["GB/T4171-2008", "Q355GNH Q345GNHL (09CuPCrNiA)"], ["TB/T 1979-2014", "Q450NQR1"], ["JIS G3125", "SPA-H"]] },
      { img: "pl-ship", photo: 1, name: ["Shipbuilding Steel Plates", "ألواح فولاذ لبناء السفن"], specs: plate("3mm - 100mm", "1500mm - 4000mm", "5000mm - 12000mm") },
      { img: "pl-coil", photo: 1, name: ["Stainless Steel Coil / Sheet", "لفائف / صفائح ستانلس ستيل"], specs: plate("3mm - 100mm", "1500mm - 4000mm", "5000mm - 12000mm"),
        grades: [["Austenitic", "304/304H/304L/304J1", "0.25 - 40mm", "2B/BA/NO.4/8K/SB/HL/NO.1"], ["", "321", "0.4 - 40mm", "2B/BA/NO.4/8K/SB/HL/NO.1"], ["", "316/316L", "0.3 - 40mm", "2B/BA/NO.4/8K/SB/HL/NO.1"], ["Ferrite", "430", "0.4 - 30mm", "2B/BA/NO.4/8K/SB/HL"], ["Ultra Pure Ferrite", "443", "0.4 - 2.0mm", "2B"], ["", "436L/439/444/441", "0.5 - 3.0mm", "2B/2D"], ["", "409L", "0.4 - 2.5mm", "2B/2D"], ["Super Duplex", "2101", "1.5 - 2.5mm", "1D/NO.1/2B/2E"], ["", "2304", "3.0 - 30mm", "1D/NO.1/2B/2E"], ["", "2205", "0.8 - 40mm", "1D/NO.1/2B/2E"], ["", "2507", "1.0 - 40mm", "1D/NO.1/2B/2E"]] },
    ]
  },
  {
    id: "flow", name: ["Flow Control & Regulation", "التحكم في التدفق وتنظيمه"], wide: 1, items: [
      { img: "v-valves", photo: 1, name: ["Valves", "الصمامات"],
        text: ["Valves are a vital part of any piping system, playing a key role in controlling the flow in oil, gas and petrochemical plants. Over the years we have been in contact with many valve manufacturers for many different applications, considering the type of valve, manufacturing technology, materials and other specifications. Arab Titans can supply your project with a complete list of your inquiry with almost no technical deviation from the manufacturer or available stock.",
               "تُعد الصمامات جزءاً حيوياً من أي نظام أنابيب، إذ تؤدي دوراً رئيسياً في التحكم بالتدفق في مصانع النفط والغاز والبتروكيماويات. وعلى مدى سنوات عملنا تواصلنا مع العديد من مصنّعي الصمامات لتطبيقات مختلفة، مع مراعاة نوع الصمام وتقنية التصنيع والمواد والمواصفات الأخرى. وتستطيع جبابرة العرب توريد قائمة طلبك كاملة لمشروعك دون أي انحراف فني تقريباً عن المصنّع أو المخزون المتوفر."],
        lists: [
          { title: ["Manual valve types we supply", "أنواع الصمامات اليدوية التي نوردها"], cols: 2, items: [["Ball valve", "صمام كروي"], ["Gate valve", "صمام بوابي"], ["Globe valve", "صمام جلوب"], ["Butterfly valve", "صمام فراشة"], ["Plug valve", "صمام سدادي"], ["Needle valve", "صمام إبري"], ["Diaphragm or Membrane valve", "صمام غشائي"], ["Knife valve", "صمام سكيني"], ["Pinch valve", "صمام انضغاطي"], ["Piston valve", "صمام مكبسي"], ["Solenoid valve", "صمام لولبي (سولينويد)"], ["Spool valve", "صمام بكرة"]] },
          { title: ["We focus on the valve industry in both production and stock, and can quote by mixing available stock and production, considering your:", "نركّز على صناعة الصمامات في مجالَي الإنتاج والمخزون، ولدينا الخبرة لتقديم عرض سعر يجمع بين المخزون المتوفر والإنتاج، مع مراعاة:"], cols: 2, items: [["Budgets", "الميزانيات"], ["Delivery time", "وقت التسليم"], ["Technical requirements", "المتطلبات الفنية"], ["AVL (approved vendor list)", "قائمة الموردين المعتمدين (AVL)"]] },
        ] },
      { img: "v-control2", photo: 1, name: ["Control Valves", "صمامات التحكم"],
        text: ["Control valves are generally classified into two main types based on stem movement: sliding and rotary. Apart from our experience with manual valves, through dealing with control valves we have established contacts with well-known actuator manufacturers. We can supply your projects and inquiries for different types of control valves by referring to the right manufacturers in order to meet your technical and commercial demands.",
               "تُصنَّف صمامات التحكم عموماً إلى نوعين رئيسيين حسب حركة الساق: منزلقة ودوّارة. وإلى جانب خبرتنا في الصمامات اليدوية، أقمنا من خلال تعاملنا مع صمامات التحكم علاقات راسخة مع كبرى الشركات المصنّعة للمشغّلات. ونستطيع توريد مختلف أنواع صمامات التحكم لمشاريعكم واستفساراتكم بالرجوع إلى المصنّعين المناسبين لتلبية متطلباتكم الفنية والتجارية."],
        lists: [
          { title: ["Sliding Stem", "ساق منزلقة"], items: [["Globe valve", "صمام جلوب"], ["Angle body valve", "صمام بجسم زاوي"], ["Angle seat piston valve", "صمام مكبسي بمقعد زاوي"]] },
          { title: ["Rotary", "دوّار"], items: [["Butterfly valve", "صمام فراشة"], ["Ball valve", "صمام كروي"]] },
          { title: ["Other", "أخرى"], items: [["Pinch valve", "صمام انضغاطي"], ["Diaphragm valve", "صمام غشائي"]] },
        ] },
    ]
  },
  {
    id: "fabrication", name: ["Fabrication", "التصنيع"], items: [
      { img: "fb-strainer", name: ["Strainer Filter", "فلتر مصفاة"] },
      { img: "fb-tank", name: ["Industrial Storage Tank", "خزان تخزين صناعي"] },
      { img: "fb-air", name: ["Air Receiver Tank", "خزان استقبال الهواء"] },
      { img: "fb-conical", name: ["Conical Strainer", "مصفاة مخروطية"] },
      { img: "fb-hvac", photo: 1, name: ["HVAC Ducts", "مجاري تكييف الهواء HVAC"] },
    ],
    note: ["We can also manufacture and fabricate the products according to client model, design, dimension & requirement. We are increasing our product range day by day as per industries demand.",
           "يمكننا أيضاً تصنيع المنتجات وفقاً لنموذج العميل وتصميمه وأبعاده ومتطلباته، ونعمل على توسيع مجموعة منتجاتنا يوماً بعد يوم وفقاً لاحتياجات القطاعات."],
  },

  // ---------- Equipment, vehicles, materials & crusher products (from the contracting brochure) ----------
  {
    id: "equipment", name: ["Equipment Rental", "تأجير المعدات"], wide: 1, items: [
      { img: "../equipment", photo: 1, name: ["Aramco Approved & TUV Certified Equipment", "معدات معتمدة من أرامكو وحاصلة على شهادة TUV"],
        text: ["We provide all Aramco Approved and TUV Certified Equipment's. Our equipment can be provided at competitive rental rates and Daily/Weekly/Monthly intervals. Our priority is to solve our client's business requirements with the exact rental equipment and support services they need, where they need it, and when they need it.",
               "نوفّر جميع المعدات المعتمدة من أرامكو والحاصلة على شهادة TUV، ويمكن توفيرها بأسعار تأجير تنافسية ولفترات يومية/أسبوعية/شهرية. أولويتنا تلبية متطلبات أعمال عملائنا بمعدات التأجير وخدمات الدعم التي يحتاجونها تماماً، في المكان والوقت الذي يحتاجونها فيه."],
        lists: [{ title: ["Equipment available for rent", "المعدات المتاحة للتأجير"], cols: 2, items: [
          ["Mobile Crane", "رافعة متحركة"], ["RT Crane", "رافعة للطرق الوعرة (RT)"], ["Crawler Crane", "رافعة مجنزرة"], ["Excavator", "حفّارة"],
          ["Wheel loader", "لودر بعجلات"], ["Backhoe", "باكهو"], ["Roller Compactor", "مدحلة"], ["Grader", "جريدر (ممهّدة)"],
          ["Bobcat", "بوبكات"], ["Man lift", "رافعة أفراد"], ["Scissor lift", "رافعة مقصّية"], ["Forklift", "رافعة شوكية"],
          ["Dumptruck", "شاحنة قلّابة"], ["Trailer", "مقطورة"], ["Generator", "مولّد كهربائي"], ["Welding Machine", "ماكينة لحام"],
          ["Tower Light", "برج إنارة"], ["Boom Truck", "شاحنة برافعة"]] }] },
    ]
  },
  {
    id: "vehicles", name: ["Vehicles & Logistics", "المركبات والخدمات اللوجستية"], wide: 1, items: [
      { img: "../transport", photo: 1, name: ["Car & Light Vehicle Rental, Transportation & Logistics", "تأجير السيارات والمركبات الخفيفة، والنقل والخدمات اللوجستية"],
        text: ["We understand the importance of safe, reliable, and efficient transportation for individuals and businesses alike. That is why we provide a wide range of rental options to suit any need.",
               "ندرك أهمية النقل الآمن والموثوق والفعّال للأفراد والشركات على حد سواء، لذلك نوفّر مجموعة واسعة من خيارات التأجير لتناسب أي احتياج."],
        lists: [
          { title: ["Car & Light Vehicle Rental", "تأجير السيارات والمركبات الخفيفة"], cols: 2, items: [["Pick Up", "بيك أب"], ["Coaster", "كوستر"], ["SUV", "سيارة دفع رباعي"], ["Bus", "حافلة"], ["Hiace", "هايس"], ["Diana", "دينا"]] },
          { title: ["Transportation & Logistics", "النقل والخدمات اللوجستية"], items: [["RC Permit Lowbed", "لوبد بتصريح الهيئة الملكية"], ["RC Permit Flatbed", "سطحة بتصريح الهيئة الملكية"], ["All Kind of Material Transportation", "نقل جميع أنواع المواد"]] },
        ] },
    ]
  },
  {
    id: "materials", name: ["Trading Materials", "مواد التجارة"], wide: 1, items: [
      { img: "../trading", photo: 1, name: ["Trading & Materials", "التجارة والمواد"],
        text: ["Civil construction, safety, mechanical, scaffolding, fence, electrical and welding materials, plus office stationary and printings.",
               "مواد البناء المدني والسلامة والمواد الميكانيكية والسقالات والتسوير والمواد الكهربائية واللحام، إضافة إلى القرطاسية المكتبية والمطبوعات."],
        lists: [{ title: ["Materials we supply", "المواد التي نوردها"], cols: 2, items: [
          ["Civil Construction Materials", "مواد البناء المدني"], ["Safety Materials", "مواد السلامة"], ["All Mechanical Materials", "جميع المواد الميكانيكية"],
          ["Scaffolding Materials", "مواد السقالات"], ["Scaffolding Rental", "تأجير السقالات"], ["Fence Material", "مواد التسوير"],
          ["Office Stationary and Printings", "القرطاسية المكتبية والمطبوعات"], ["Electrical Materials", "المواد الكهربائية"], ["Welding Materials", "مواد اللحام"]] }] },
    ]
  },
  {
    id: "crusher", name: ["Crusher Materials", "مواد الكسارات"], wide: 1, items: [
      { img: "../crusher-materials", photo: 1, name: ["Crushers, Quarries & Crusher Materials", "الكسارات والمحاجر ومواد الكسارات"],
        text: ["Our company is a leading provider of high-quality crushers and crusher materials in Saudi Arabia, designed to meet the unique needs and requirements of various industries, including construction, mining, and quarrying. Our quarries are located in strategic locations across Saudi Arabia and can supply a wide range of materials, including aggregates, limestone, and rocks.",
               "شركتنا من الموردين الرائدين للكسارات ومواد الكسارات عالية الجودة في المملكة العربية السعودية، المصممة لتلبية الاحتياجات والمتطلبات الخاصة لمختلف القطاعات، بما في ذلك البناء والتعدين والمحاجر. وتقع محاجرنا في مواقع استراتيجية في أنحاء المملكة، وتستطيع توريد مجموعة واسعة من المواد، بما في ذلك الركام والحجر الجيري والصخور."],
        lists: [
          { title: ["Crusher materials", "مواد الكسارات"], cols: 2, items: [["Stone", "الحجر"], ["Aggregates", "الركام"], ["Base Course", "طبقة الأساس"], ["Sub Base", "طبقة ما تحت الأساس"], ["Sand", "الرمل"], ["Marl", "المارل"]] },
          { title: ["Crusher & quarry locations", "مواقع الكسارات والمحاجر"], items: [["North Narriyah", "شمال النعيرية"], ["South Narriyah", "جنوب النعيرية"], ["Al-Summan", "الصمّان"]] },
        ] },
    ]
  },
];

// ---------- rendering ----------
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const t = ([en, ar]) => `<span class="en">${esc(en)}</span><span class="ar">${esc(ar)}</span>`;
const ltr = v => `<span dir="ltr">${esc(v)}</span>`;

const ARROW = `<svg class="rtl:-scale-x-100" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 11 11 3M4.5 3H11v6.5"/></svg>`;
const MORE_BTN = `<button data-toggle aria-expanded="false" class="mt-3 inline-flex items-center gap-2 text-[13.5px] text-[#555] hover:text-brand">
  <span class="lbl-more">${t(["Read More", "اقرأ المزيد"])}</span><span class="lbl-less">${t(["Show Less", "عرض أقل"])}</span>${ARROW}</button>`;

function specList(specs) {
  if (!specs) return "";
  return `<dl class="mt-3 text-[12.5px] md:text-[13px] leading-[18px]">${specs.map(([k, v]) =>
    `<div class="flex gap-3 py-[6px] border-t border-[#eee]"><dt class="w-[78px] md:w-[96px] shrink-0 text-[#888]">${t(L[k])}</dt><dd class="min-w-0 text-[#333] [overflow-wrap:anywhere]">${ltr(v)}</dd></div>`).join("")}</dl>`;
}

function extra(p) {
  let inner = "";
  if (p.table) {
    inner = `<table class="spec-table mt-3"><thead><tr><th>${t(["Standard", "المواصفة"])}</th><th>${t(["Material", "المادة"])}</th></tr></thead><tbody>${p.table.map(([s, m]) => `<tr><td>${ltr(s)}</td><td>${ltr(m)}</td></tr>`).join("")}</tbody></table>`;
  } else if (p.grades) {
    inner = `<div class="overflow-x-auto"><table class="spec-table mt-3 min-w-[420px]"><thead><tr><th>${t(["Grade", "الدرجة"])}</th><th>${t(["Materials", "المواد"])}</th><th>${t(["Thickness", "السماكة"])}</th><th>${t(["Surface", "السطح"])}</th></tr></thead><tbody>${p.grades.map(r => `<tr>${r.map(c => `<td>${ltr(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  } else if (p.lists) {
    inner = p.lists.map(l => `<p class="pt-4 text-[13.5px] font-semibold text-ink">${t(l.title)}</p>
      <ul class="dot-list pt-1.5 ${l.cols ? "grid grid-cols-2 gap-x-4" : ""} gap-y-1 text-[13.5px] leading-[20px] text-[#444]">${l.items.map(i => `<li>${t(i)}</li>`).join("")}</ul>`).join("");
  }
  return inner ? `<div class="reveal"><div>${inner}</div></div>${MORE_BTN}` : "";
}

function card(p, wide, i = 0) {
  const imgBox = p.photo
    ? `<img src="assets/img/products/${p.img}.jpg" alt="" loading="lazy" class="w-full h-full object-cover" />`
    : `<img src="assets/img/products/${p.img}.jpg" alt="" loading="lazy" class="max-w-full max-h-full object-contain" />`;
  const pad = p.photo ? "" : "p-3 md:p-7";
  if (wide) {
    return `<article data-item style="--i:${i}" class="cat-card min-w-0 bg-white md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12">
      <div class="cat-img h-[220px] lg:h-full lg:min-h-[320px] lg:col-span-5 overflow-hidden">${imgBox}</div>
      <div class="px-3.5 pt-6 pb-7 md:px-7 lg:col-span-7 lg:px-10 lg:py-10">
        <h3 class="font-display text-[19px] leading-[26px] font-medium lg:text-[24px] lg:leading-[32px]">${t(p.name)}</h3>
        <p class="mt-3 text-[14px] leading-[21px] text-[#666] lg:text-[15px] lg:leading-[24px]">${t(p.text)}</p>
        ${extra(p)}
      </div></article>`;
  }
  return `<article data-item style="--i:${i}" class="cat-card lift min-w-0 bg-white flex md:block">
    <div class="cat-img w-[108px] h-[108px] md:w-full md:h-[220px] shrink-0 flex items-center justify-center overflow-hidden bg-white md:border-b md:border-[#eee] ${pad}">${imgBox}</div>
    <div class="flex-1 min-w-0 px-3.5 py-3.5 md:px-5 md:pt-5 md:pb-6">
      <h3 class="font-display text-[15px] leading-[21px] font-medium md:text-[17px] md:leading-[23px]">${t(p.name)}</h3>
      ${specList(p.specs)}
      ${extra(p)}
    </div></article>`;
}

function renderCatalog() {
  const tabs = document.getElementById("catTabs");
  const grid = document.getElementById("catGrid");
  if (!tabs || !grid) return;

  tabs.innerHTML = CATALOG.map((c, i) =>
    `<button role="tab" data-cat="${c.id}" aria-selected="${i === 0}" class="cat-tab shrink-0 h-[36px] px-4 inline-flex items-center gap-2 rounded-full border border-[#cfcfcf] bg-white text-[13px] font-medium whitespace-nowrap hover:border-brand">
      ${t(c.name)}<span class="cat-count text-[11px] text-[#999]">${String(c.items.length).padStart(2, "0")}</span></button>`).join("");

  window.showCategory = id => {
    const c = CATALOG.find(x => x.id === id) || CATALOG[0];
    tabs.querySelectorAll(".cat-tab").forEach(b => b.setAttribute("aria-selected", String(b.dataset.cat === c.id)));
    grid.innerHTML = c.items.map((p, i) => card(p, c.wide, Math.min(i, 8))).join("") +
      (c.note ? `<div class="md:col-span-2 lg:col-span-3 bg-ink text-white px-5 py-6 lg:px-10 lg:py-8 flex gap-4 items-start">
        <span class="mt-1 w-2 h-2 shrink-0 rounded-full bg-brand"></span>
        <p class="text-[14px] leading-[21px] lg:text-[16px] lg:leading-[25px]">${t(c.note)}</p></div>` : "");
    // keep the chosen tab visible by scrolling only the tab strip sideways (never the page)
    const active = tabs.querySelector(`[data-cat="${c.id}"]`);
    if (active && tabs.scrollWidth > tabs.clientWidth) {
      const tr = tabs.getBoundingClientRect(), ar = active.getBoundingClientRect();
      tabs.scrollBy({ left: (ar.left + ar.width / 2) - (tr.left + tr.width / 2), behavior: "smooth" });
    }
  };

  tabs.addEventListener("click", e => {
    const b = e.target.closest(".cat-tab");
    if (b) window.showCategory(b.dataset.cat);
  });
  window.showCategory(CATALOG[0].id);
}

document.addEventListener("DOMContentLoaded", renderCatalog);
