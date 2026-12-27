// Bay Buddy: everything the helper knows. Plain facts taken from this website.
// Languages: en = English, es = Spanish, tw = Traditional Chinese, cn = Simplified Chinese.
// To change what the helper says, edit the text below. To add a topic, copy one and change it.
const T = (en, es, tw, cn) => ({ en, es, tw, cn });

export const LANGS = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'tw', label: '繁體' },
  { id: 'cn', label: '简体' },
];

export const UI = {
  name: 'Bay Buddy',
  open: T('Ask Bay Buddy', 'Pregunte a Bay Buddy', '詢問 Bay Buddy', '询问 Bay Buddy'),
  close: T('Close', 'Cerrar', '關閉', '关闭'),
  subtitle: T('Your Mission Bay News helper', 'Su ayudante de Mission Bay News', 'Mission Bay News 小幫手', 'Mission Bay News 小帮手'),
  placeholder: T('Type your question here', 'Escriba su pregunta aquí', '請在這裡輸入問題', '请在这里输入问题'),
  send: T('Ask', 'Preguntar', '詢問', '询问'),
  privacy: T(
    `I don't save your questions. Please don't type your name, address or health details.`,
    `No guardo sus preguntas. Por favor no escriba su nombre, dirección ni datos de salud.`,
    `我不會儲存您的問題。請不要輸入姓名、地址或健康資料。`,
    `我不会保存您的问题。请不要输入姓名、地址或健康资料。`
  ),
  disclaimer: T(
    `Answers, especially translations, may contain mistakes. Any error is unintentional. If you spot one, please tell us at missionbaynews@gmail.com so we can fix it.`,
    `Las respuestas, especialmente las traducciones, pueden tener errores. Cualquier error no es intencional. Si nota alguno, avísenos en missionbaynews@gmail.com para corregirlo.`,
    `答案，尤其是翻譯，可能有錯誤。任何錯誤都不是故意的。如果您發現錯誤，請寄信至 missionbaynews@gmail.com 告訴我們，我們會更正。`,
    `答案，尤其是翻译，可能有错误。任何错误都不是故意的。如果您发现错误，请寄信至 missionbaynews@gmail.com 告诉我们，我们会更正。`
  ),
  short: T('Answers may contain mistakes.', 'Puede haber errores.', '答案可能有錯誤。', '答案可能有错误。'),
  report: T('Report a mistake', 'Informar de un error', '回報錯誤', '回报错误'),
  reportSubject: T('Bay Buddy mistake', 'Error en Bay Buddy', 'Bay Buddy 錯誤', 'Bay Buddy 错误'),
  emergency: T(
    `If anyone is hurt or in danger, call 9-1-1 now.`,
    `Si alguien está herido o en peligro, llame al 9-1-1 ahora.`,
    `如果有人受傷或有危險，請立刻撥打 9-1-1。`,
    `如果有人受伤或有危险，请立刻拨打 9-1-1。`
  ),
  fallback: T(
    `I'm not sure about that one. Here are pages that might help:`,
    `No estoy seguro de eso. Estas páginas pueden ayudar:`,
    `我不太確定。這些網頁也許有幫助：`,
    `我不太确定。这些网页也许有帮助：`
  ),
  nothing: T(
    `I could not find that. You can use the Search page, or ask the editor at missionbaynews@gmail.com.`,
    `No lo encontré. Puede usar la página de búsqueda o preguntar a la editora en missionbaynews@gmail.com.`,
    `我找不到。您可以使用搜尋頁面，或寫信給編輯 missionbaynews@gmail.com。`,
    `我找不到。您可以使用搜索页面，或写信给编辑 missionbaynews@gmail.com。`
  ),
  searching: T('Looking…', 'Buscando…', '搜尋中…', '搜索中…'),
  more: T('Anything else?', '¿Algo más?', '還有其他問題嗎？', '还有其他问题吗？'),
  quickLabel: T('Popular questions', 'Preguntas frecuentes', '常見問題', '常见问题'),
  langLabel: T('Language', 'Idioma', '語言', '语言'),
};

// Buttons shown at the start. Each points at a topic id below.
export const QUICK = [
  { topic: 'emergency', label: T('Emergency', 'Emergencia', '緊急求助', '紧急求助') },
  { topic: 'repairs', label: T('Home repairs', 'Reparaciones', '房屋維修', '房屋维修') },
  { topic: 'bills', label: T('Help with bills', 'Ayuda con cuentas', '帳單補助', '账单补助') },
  { topic: 'meals', label: T('Meals', 'Comidas', '餐食', '餐食') },
  { topic: 'rides', label: T('Rides', 'Transporte', '接送', '接送') },
  { topic: 'ihss', label: T('Caregiver', 'Cuidador', '居家照顧', '居家照顾') },
  { topic: 'rent', label: T('Rent', 'Renta', '租金', '租金') },
  { topic: 'events', label: T('Events', 'Eventos', '活動', '活动') },
];

// Words that mean "this might be an emergency". The helper shows the 9-1-1 reminder first.
export const EMERGENCY_WORDS = [
  '911', '9-1-1', 'emergency', 'fire', 'smoke', 'gas leak', 'smell gas', 'gas smell', 'smells like gas', 'fell', 'fallen', 'stroke', 'suicide', 'suicidal', 'kill myself', 'want to die', 'bleeding', 'chest pain', 'heart attack', 'cant breathe',
  'cannot breathe', 'not breathing', 'unconscious', 'intruder', 'break in', 'trapped', 'flooding now',
  'emergencia', 'incendio', 'fuego', 'humo', 'fuga de gas', 'huele a gas', 'olor a gas', 'se cayo', 'me cai', 'derrame cerebral', 'suicidio', 'suicidarme', 'sangrando', 'dolor de pecho', 'ataque al corazon',
  'no puedo respirar', 'inconsciente', 'ladron', 'atrapado',
  '緊急', '紧急', '火災', '火灾', '著火', '着火', '瓦斯外洩', '煤氣味', '煤气味', '聞到煤氣', '闻到煤气', '煤氣洩漏', '煤气泄漏', '跌倒', '中風', '中风', '自殺', '自杀', '流血', '胸痛', '心臟病', '心脏病',
  '無法呼吸', '无法呼吸', '昏迷', '小偷', '被困',
];

// ---- The mascot. Change MASCOT to 'dog', 'cat' or 'horse' to switch the whole helper. ----
export const MASCOT = 'honey';
export const MASCOT_NAMES = ['honey', 'dog', 'cat', 'horse'];
// 'honey' is a real photo-style picture (Honey Bee, the editor's dog). The others are drawings below.
export const MASCOT_PHOTOS = { honey: '/bay-buddy/honey-bee.jpg' };
const BLINK = (cx1, cx2, cy, r) =>
  `<g class="bb-blink"><circle cx="${cx1}" cy="${cy}" r="${r}" fill="#1a1a1a"/><circle cx="${cx2}" cy="${cy}" r="${r}" fill="#1a1a1a"/>` +
  `<circle cx="${cx1 + 0.7}" cy="${cy - 0.8}" r="0.65" fill="#fff"/><circle cx="${cx2 + 0.7}" cy="${cy - 0.8}" r="0.65" fill="#fff"/></g>`;
export const MASCOTS = {
  dog:
    `<ellipse cx="12.5" cy="23" rx="5.2" ry="10.5" transform="rotate(14 12.5 23)" fill="#8a5a1f"/>` +
    `<ellipse cx="35.5" cy="23" rx="5.2" ry="10.5" transform="rotate(-14 35.5 23)" fill="#8a5a1f"/>` +
    `<ellipse cx="24" cy="25" rx="12.5" ry="12" fill="#d9a24a"/>` +
    `<ellipse cx="24" cy="31" rx="7.2" ry="5.6" fill="#f6dfb0"/>` +
    `<circle cx="19" cy="18.3" r="1" fill="#b9812f"/><circle cx="29" cy="18.3" r="1" fill="#b9812f"/>` +
    BLINK(19, 29, 22.2, 2) +
    `<ellipse cx="24" cy="28.2" rx="2.7" ry="1.9" fill="#1a1a1a"/>` +
    `<path d="M24 30v2.3M24 32.3q-2.5 2-4.3.2M24 32.3q2.5 2 4.3.2" stroke="#1a1a1a" stroke-width="1.1" fill="none" stroke-linecap="round"/>` +
    `<path d="M22.5 33.4q1.5 3.6 3 0z" fill="#e8798f"/>`,
  cat:
    `<path d="M10 23L11.5 8L22 16z" fill="#e59a47"/><path d="M38 23L36.5 8L26 16z" fill="#e59a47"/>` +
    `<path d="M13 19.5L14 12.5L19 16z" fill="#f2a7b3"/><path d="M35 19.5L34 12.5L29 16z" fill="#f2a7b3"/>` +
    `<ellipse cx="24" cy="26" rx="14" ry="12" fill="#e59a47"/>` +
    `<path d="M24 15v4M20 16.2v3M28 16.2v3" stroke="#b5651d" stroke-width="1.4" stroke-linecap="round"/>` +
    `<ellipse cx="24" cy="31.5" rx="6.2" ry="4.6" fill="#fbe3c4"/>` +
    BLINK(18.3, 29.7, 24, 2.1) +
    `<path d="M22.2 28.6h3.6L24 30.8z" fill="#e87f95"/>` +
    `<path d="M24 30.8q-2 2.7-4 1M24 30.8q2 2.7 4 1" stroke="#6b3b12" stroke-width="1" fill="none" stroke-linecap="round"/>` +
    `<path d="M14 31.5L5.5 29.8M14 33.2L5.5 34.6M34 31.5l8.5-1.7M34 33.2l8.5 1.4" stroke="#f5ead0" stroke-width="0.9" stroke-linecap="round"/>`,
  horse:
    `<g transform="translate(24 24) scale(0.9) translate(-24 -24)">` +
    `<path d="M16 13L13.5 3.5L21 10z" fill="#9a6a3f"/><path d="M32 13L34.5 3.5L27 10z" fill="#9a6a3f"/>` +
    `<path d="M16.6 11L15.4 6.5L19.2 9.6z" fill="#f2a7b3"/><path d="M31.4 11L32.6 6.5L28.8 9.6z" fill="#f2a7b3"/>` +
    `<path d="M16 12C14 22 16 34 20 41H28C32 34 34 22 32 12C30 9 18 9 16 12Z" fill="#9a6a3f"/>` +
    `<path d="M18.5 8.5Q24 5 29.5 8.5Q28.5 15 24 16.5Q19.5 15 18.5 8.5Z" fill="#3b2a20"/>` +
    `<path d="M22.6 17L25.4 17L26.4 33L21.6 33z" fill="#f6efe2"/>` +
    `<ellipse cx="24" cy="38" rx="5.4" ry="3.8" fill="#c79a6a"/>` +
    `<ellipse cx="21.9" cy="37.6" rx="0.9" ry="1.4" fill="#2a1a10"/><ellipse cx="26.1" cy="37.6" rx="0.9" ry="1.4" fill="#2a1a10"/>` +
    BLINK(18.4, 29.6, 23, 1.9) +
    `</g>`,
};
// "a friendly pup" in each language, for the greeting
const PET = {
  dog: T('a friendly pup', 'un perrito amigable', '一隻友善的小狗', '一只友善的小狗'),
  cat: T('a friendly kitty', 'un gatito amigable', '一隻友善的小貓', '一只友善的小猫'),
  horse: T('a friendly pony', 'un poni amigable', '一匹友善的小馬', '一匹友善的小马'),
};
export const greeting = (mascot, lang) =>
  mascot === 'honey'
    ? {
        en: `Hi, I'm Bay Buddy! I'm a helper program that looks like Honey Bee, the editor's dog. Tap a button below, or type a few words, like "broken heater" or "ride to the doctor".`,
        es: `Hola, soy Bay Buddy. Soy un programa de ayuda con la cara de Honey Bee, la mascota de la editora. Toque un botón o escriba unas palabras, como "calefacción rota" o "transporte al médico".`,
        tw: `您好，我是 Bay Buddy！我是一個小幫手程式，樣子像編輯的小狗 Honey Bee。請點下面的按鈕，或輸入幾個字，例如「暖氣壞了」或「看醫生接送」。`,
        cn: `您好，我是 Bay Buddy！我是一个小帮手程序，样子像编辑的小狗 Honey Bee。请点下面的按钮，或输入几个字，例如“暖气坏了”或“看医生接送”。`,
      }[lang]
    : {
        en: `Hi, I'm Bay Buddy, ${PET[mascot].en}! I'm really a helper program, not a person. I can help you find pages and answer common questions about Mission Bay News. What would you like to know?`,
        es: `Hola, soy Bay Buddy, ${PET[mascot].es}. En realidad soy un programa de ayuda, no una persona. Puedo ayudarle a encontrar páginas y responder preguntas comunes sobre Mission Bay News. ¿Qué desea saber?`,
        tw: `您好，我是 Bay Buddy，${PET[mascot].tw}！其實我是一個小幫手程式，不是真人。我可以幫您找網頁，並回答有關 Mission Bay News 的常見問題。您想知道什麼？`,
        cn: `您好，我是 Bay Buddy，${PET[mascot].cn}！其实我是一个小帮手程序，不是真人。我可以帮您找网页，并回答有关 Mission Bay News 的常见问题。您想知道什么？`,
      }[lang];

const L = (href, en, es, tw, cn) => ({ href, label: T(en, es, tw, cn) });

// kw: words people might type (any language). Ending a word with * matches longer forms (earthquak* = earthquake, earthquakes).
export const TOPICS = [
  {
    id: 'hello', kw: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'hola', 'buenos dias', 'buenas tardes', '你好', '您好', '哈囉', '哈啰'],
    answer: T(`Hello! What can I help you find today?`, `¡Hola! ¿Qué puedo ayudarle a encontrar hoy?`, `您好！今天我可以幫您找什麼？`, `您好！今天我可以帮您找什么？`), links: [],
  },
  {
    id: 'thanks', kw: ['thanks', 'thank you', 'thank', 'gracias', '謝謝', '谢谢', '多謝', '多谢'],
    answer: T(`You're welcome! Ask me anything else any time.`, `¡De nada! Pregúnteme lo que quiera, cuando quiera.`, `不客氣！隨時都可以再問我。`, `不客气！随时都可以再问我。`), links: [],
  },
  {
    id: 'emergency', kw: ['emergenc*', '911', '9 1 1', 'urgent', 'danger*', 'emergencia*', 'urgente', 'peligro', '緊急', '紧急', '急救', '危險', '危险'],
    answer: T(
      `If anyone is hurt or in danger, call 9-1-1 now. For park emergency questions, the volunteer emergency unit (VIEU) can help: Peter Cleaveland, 510-351-1742. Our Emergency Plans page has guides you can read now, before you need them.`,
      `Si alguien está herido o en peligro, llame al 9-1-1 ahora. Para preguntas sobre emergencias en el parque, la unidad voluntaria de emergencias (VIEU) puede ayudar: Peter Cleaveland, 510-351-1742. La página de Planes de Emergencia tiene guías que puede leer antes de necesitarlas.`,
      `如果有人受傷或有危險，請立刻撥打 9-1-1。有關園區緊急事務的問題，志願緊急小組（VIEU）可以協助：Peter Cleaveland，510-351-1742。「緊急計畫」頁面有您可以事先閱讀的指南。`,
      `如果有人受伤或有危险，请立刻拨打 9-1-1。有关园区紧急事务的问题，志愿紧急小组（VIEU）可以协助：Peter Cleaveland，510-351-1742。“紧急计划”页面有您可以事先阅读的指南。`
    ),
    links: [L('/emergency-plans/', 'Emergency Plans', 'Planes de Emergencia', '緊急計畫', '紧急计划')],
  },
  {
    id: 'plans', kw: ['plan*', 'prepar*', 'disaster*', 'ready', 'checklist*', 'kit', 'planes', 'desastre*', 'listo', '計畫', '计划', '準備', '准备', '災難', '灾难', '防災', '防灾'],
    answer: T(
      `We have get-ready plans for Mission Bay: your household plan and go bag, flood and storm, power outage, extreme heat, and the evacuation routes map. Most have a large-print PDF.`,
      `Tenemos planes para Mission Bay: su plan del hogar y mochila de emergencia, inundaciones y tormentas, cortes de luz, calor extremo y el mapa de rutas de evacuación. La mayoría tiene un PDF en letra grande.`,
      `我們有適合 Mission Bay 的應急計畫：家庭計畫與應急包、水災與風暴、停電、極端高溫，以及疏散路線圖。大多數都有大字版 PDF。`,
      `我们有适合 Mission Bay 的应急计划：家庭计划与应急包、水灾与风暴、停电、极端高温，以及疏散路线图。大多数都有大字版 PDF。`
    ),
    links: [
      L('/emergency-plans/', 'Emergency Plans', 'Planes de Emergencia', '緊急計畫', '紧急计划'),
      L('/resources/#disaster', 'Disaster and Emergency Resources', 'Recursos de desastre y emergencia', '災難與緊急資源', '灾难与紧急资源'),
    ],
  },
  {
    id: 'gobag', kw: ['go bag', 'gobag', 'bag', 'stay box', 'supplies', 'supply', 'mochila', 'bolsa', 'suministros', '應急包', '应急包', '物資', '物资', '背包', '逃生包'],
    answer: T(
      `The Household Plan page explains what to pack in a go bag to leave, and what to keep in a stay box to stay home, with a contact list and a four-week checklist.`,
      `La página del Plan del Hogar explica qué poner en una mochila para salir y qué guardar en una caja para quedarse en casa, con lista de contactos y un plan de cuatro semanas.`,
      `「家庭計畫」頁面說明離開時要帶什麼（應急包）、留在家裡要備什麼，並附有聯絡人名單和四週清單。`,
      `“家庭计划”页面说明离开时要带什么（应急包）、留在家里要备什么，并附有联络人名单和四周清单。`
    ),
    links: [L('/emergency-plans/household-plan/', 'Household Plan', 'Plan del Hogar', '家庭計畫', '家庭计划')],
  },
  {
    id: 'flood', kw: ['flood*', 'storm*', 'rain*', 'sandbag*', 'pump', 'inundacion*', 'tormenta*', 'lluvia', 'sacos de arena', 'bomba', '洪水', '淹水', '暴雨', '風暴', '风暴', '沙包', '水災', '水灾'],
    answer: T(
      `Our park sits low, and water collects first on the west side. The Flood and Storm Plan covers what to do before, during and after. The flood map shows FEMA's flood zones for our area.`,
      `Nuestro parque está en un lugar bajo y el agua se junta primero en el lado oeste. El Plan de Inundaciones y Tormentas explica qué hacer antes, durante y después. El mapa muestra las zonas de inundación de FEMA.`,
      `我們的園區地勢較低，西側最先積水。「水災與風暴計畫」說明事前、事中與事後該怎麼做。洪水地圖顯示 FEMA 在本區的洪水區域。`,
      `我们的园区地势较低，西侧最先积水。“水灾与风暴计划”说明事前、事中与事后该怎么做。洪水地图显示 FEMA 在本区的洪水区域。`
    ),
    links: [
      L('/emergency-plans/flood-and-storm-plan/', 'Flood and Storm Plan', 'Plan de Inundaciones y Tormentas', '水災與風暴計畫', '水灾与风暴计划'),
      L('/flood-map/', 'Flood info', 'Información de inundaciones', '洪水資訊', '洪水资讯'),
    ],
  },
  {
    id: 'earthquake', kw: ['earthquak*', 'quake*', 'shakeout', 'terremoto*', 'sismo*', 'temblor*', '地震'],
    answer: T(
      `Read the VIEU Earthquake Brochure online or as a PDF. It covers what to do before, during and after an earthquake, what goes in your kit, and how to be pet ready.`,
      `Lea el Folleto de Terremotos de VIEU en línea o en PDF. Explica qué hacer antes, durante y después de un terremoto, qué poner en su kit y cómo preparar a sus mascotas.`,
      `請在線閱讀 VIEU 地震手冊，或下載 PDF。內容包括地震前、中、後該怎麼做、應急物品，以及如何為寵物做準備。`,
      `请在线阅读 VIEU 地震手册，或下载 PDF。内容包括地震前、中、后该怎么做、应急物品，以及如何为宠物做准备。`
    ),
    links: [L('/emergency-plans/vieu-earthquake-brochure/', 'VIEU Earthquake Brochure', 'Folleto de Terremotos de VIEU', 'VIEU 地震手冊', 'VIEU 地震手册')],
  },
  {
    id: 'power', kw: ['power', 'outage*', 'blackout*', 'electric*', 'pg&e', 'pge', 'shutoff*', 'psps', 'apagon*', 'corte de luz', 'electricidad', 'sin luz', '停電', '停电', '斷電', '断电', '電力', '电力'],
    answer: T(
      `The Power Outage Plan covers getting ready for a shutoff, staying safe, and protecting people who use medical equipment. To report an outage, call PG&E at 1-800-743-5000.`,
      `El Plan de Cortes de Luz explica cómo prepararse, mantenerse seguro y proteger a quienes usan equipo médico. Para reportar un corte, llame a PG&E al 1-800-743-5000.`,
      `「停電計畫」說明如何為停電做準備、保持安全，以及保護使用醫療設備的人。要通報停電，請致電 PG&E：1-800-743-5000。`,
      `“停电计划”说明如何为停电做准备、保持安全，以及保护使用医疗设备的人。要通报停电，请致电 PG&E：1-800-743-5000。`
    ),
    links: [L('/emergency-plans/power-outage-plan/', 'Power Outage Plan', 'Plan de Cortes de Luz', '停電計畫', '停电计划')],
  },
  {
    id: 'heat', kw: ['heat', 'heatwave*', 'heat wave*', 'too hot', 'hot weather', 'hot day*', 'cooling', 'heatstroke', 'calor', 'calurosa', '高溫', '高温', '炎熱', '炎热', '中暑', '酷暑'],
    answer: T(
      `The Extreme Heat Plan shows the signs of heat illness, how to stay cool, and a twice-a-day check-in plan for older neighbors. The county also lists open cooling centers.`,
      `El Plan de Calor Extremo muestra las señales de enfermedad por calor, cómo mantenerse fresco y un plan de revisión dos veces al día para vecinos mayores. El condado también publica los centros de enfriamiento abiertos.`,
      `「極端高溫計畫」說明中暑的徵兆、如何保持涼爽，以及每天兩次探望年長鄰居的做法。郡政府也列出開放的避暑中心。`,
      `“极端高温计划”说明中暑的征兆、如何保持凉爽，以及每天两次探望年长邻居的做法。郡政府也列出开放的避暑中心。`
    ),
    links: [
      L('/emergency-plans/extreme-heat-plan/', 'Extreme Heat Plan', 'Plan de Calor Extremo', '極端高溫計畫', '极端高温计划'),
      L('https://veoci.com/v/p/dashboard/m847khukm3', 'County list of cooling and warming centers', 'Lista del condado de centros de enfriamiento y calefacción', '郡政府避暑與取暖中心名單', '郡政府避暑与取暖中心名单'),
    ],
  },
  {
    id: 'gates', kw: ['gate*', 'exit*', 'evacuat*', 'knox', 'route*', 'lock*', 'puerta*', 'salida*', 'evacuacion', 'ruta*', '大門', '大门', '出口', '撤離', '撤离', '逃生', '疏散'],
    answer: T(
      `The Emergency Evacuation Routes map shows which way to go out of the park, and Wicks Boulevard is the main route.`,
      `El mapa de Rutas de Evacuación muestra por dónde salir del parque; Wicks Boulevard es la ruta principal.`,
      `「緊急疏散路線圖」顯示離開園區的方向，Wicks Boulevard 是主要路線。`,
      `“紧急疏散路线图”显示离开园区的方向，Wicks Boulevard 是主要路线。`
    ),
    links: [
      L('/emergency-plans/', 'Emergency Plans (evacuation map)', 'Planes de Emergencia (mapa de evacuación)', '緊急計畫（疏散路線圖）', '紧急计划（疏散路线图）'),
    ],
  },
  {
    id: 'rent', kw: ['rent*', 'rso', 'increase*', 'ordinance*', 'tenant*', 'stabilization', 'right*', 'renta', 'alquiler', 'aumento*', 'derecho*', 'ordenanza', '租金', '漲租', '涨租', '加租', '權利', '权利', '租金管制'],
    answer: T(
      `The Your Rights page explains San Leandro's Rent Stabilization Ordinance, including the 2026 cap of 2.2% and the 90 days' written notice before an increase. To dispute a charge, call the City of San Leandro at 510-577-6006. This is general information, not legal advice.`,
      `La página Sus Derechos explica la Ordenanza de Estabilización de Rentas de San Leandro, incluyendo el límite de 2.2% para 2026 y el aviso por escrito de 90 días antes de un aumento. Para disputar un cobro, llame a la Ciudad de San Leandro al 510-577-6006. Es información general, no asesoría legal.`,
      `「您的權利」頁面說明 San Leandro 的租金穩定條例，包括 2026 年 2.2% 的漲幅上限，以及漲租前必須提前 90 天書面通知。要對收費提出異議，請致電 San Leandro 市政府：510-577-6006。這只是一般資訊，不是法律意見。`,
      `“您的权利”页面说明 San Leandro 的租金稳定条例，包括 2026 年 2.2% 的涨幅上限，以及涨租前必须提前 90 天书面通知。要对收费提出异议，请致电 San Leandro 市政府：510-577-6006。这只是一般信息，不是法律意见。`
    ),
    links: [
      L('/rights/', 'Your Rights (rent)', 'Sus Derechos (renta)', '您的權利（租金）', '您的权利（租金）'),
      L('/park-data/', 'Rent data for county parks', 'Datos de renta de parques del condado', '郡內園區租金資料', '郡内园区租金资料'),
    ],
  },
  {
    id: 'appeals', kw: ['appeal*', 'decision*', 'hearing*', 'capital improvement*', 'fair return', 'sound wall', 'bayshore', 'apelacion*', 'audiencia*', 'muro', '上訴', '上诉', '裁決', '裁决', '聽證', '听证'],
    answer: T(
      `The Your Rights page summarizes two 2023 rent review decisions, one for Mission Bay (the sound wall) and one for Bayshore Commons, with links to the full decisions as PDFs.`,
      `La página Sus Derechos resume dos decisiones de 2023 sobre revisión de rentas, una de Mission Bay (el muro) y una de Bayshore Commons, con enlaces a las decisiones completas en PDF.`,
      `「您的權利」頁面摘要介紹了 2023 年的兩項租金審查裁決，一項是 Mission Bay（隔音牆），一項是 Bayshore Commons，並附有完整裁決的 PDF 連結。`,
      `“您的权利”页面摘要介绍了 2023 年的两项租金审查裁决，一项是 Mission Bay（隔音墙），一项是 Bayshore Commons，并附有完整裁决的 PDF 链接。`
    ),
    links: [L('/rights/', 'Your Rights (rent)', 'Sus Derechos (renta)', '您的權利（租金）', '您的权利（租金）')],
  },
  {
    id: 'legal', kw: ['legal', 'lawyer*', 'attorney*', 'hcd', 'mobilehome*', 'complain*', 'abogado*', 'queja*', '律師', '律师', '法律', '投訴', '投诉'],
    answer: T(
      `The Resources page lists legal help and agencies for mobile home residents, such as the state HCD Mobilehome Assistance Center at 800-952-8356 and ECHO Housing at 510-581-9380.`,
      `La página de Recursos incluye ayuda legal y agencias para residentes de casas móviles, como el Centro de Asistencia de HCD del estado al 800-952-8356 y ECHO Housing al 510-581-9380.`,
      `「資源」頁面列出為活動房屋住戶提供的法律協助與機構，例如州 HCD 活動房屋協助中心：800-952-8356，以及 ECHO Housing：510-581-9380。`,
      `“资源”页面列出为活动房屋住户提供的法律协助与机构，例如州 HCD 活动房屋协助中心：800-952-8356，以及 ECHO Housing：510-581-9380。`
    ),
    links: [L('/resources/', 'Resources and Contacts', 'Recursos y Contactos', '資源與聯絡', '资源与联络')],
  },
  {
    id: 'newsletter', kw: ['newsletter*', 'issue*', 'magazine*', 'back issue*', 'archive*', 'monthly', 'library', 'boletin*', 'revista*', 'numero*', 'archivo*', 'biblioteca', '通訊', '通讯', '月刊', '期刊', '過刊', '过刊', '圖書館', '图书馆'],
    answer: T(
      `Read the newsletter on the Newsletter page. Past issues are in the residents-only library, which needs the residents' password. Sign up on the Join page, and a volunteer will send the password after checking your details.`,
      `Lea el boletín en la página Boletín. Los números anteriores están en la biblioteca solo para residentes, que requiere la contraseña de residentes. Inscríbase en la página Unirse y un voluntario le enviará la contraseña después de revisar sus datos.`,
      `請在「通訊」頁面閱讀月刊。往期內容在僅限住戶的圖書館，需要住戶密碼。請在「加入」頁面報名，志工核對您的資料後會寄給您密碼。`,
      `请在“通讯”页面阅读月刊。往期内容在仅限住户的图书馆，需要住户密码。请在“加入”页面报名，志工核对您的资料后会寄给您密码。`
    ),
    links: [
      L('/newsletter/', 'Newsletter', 'Boletín', '通訊', '通讯'),
      L('/residents/library/', 'Residents library', 'Biblioteca de residentes', '住戶圖書館', '住户图书馆'),
      L('/join/', 'Join', 'Unirse', '加入', '加入'),
    ],
  },
  {
    id: 'join', kw: ['join*', 'sign up', 'signup', 'register*', 'member*', 'password*', 'access', 'unirme', 'inscrib*', 'registr*', 'contrasena*', 'acceso', 'clave', '加入', '註冊', '注册', '報名', '报名', '密碼', '密码'],
    answer: T(
      `Use the Join page. A volunteer checks your name and address against the resident list, then emails you the residents' password. Your details are used only for that.`,
      `Use la página Unirse. Un voluntario revisa su nombre y dirección en la lista de residentes y luego le envía por correo la contraseña de residentes. Sus datos se usan solo para eso.`,
      `請使用「加入」頁面。志工會將您的姓名和地址與住戶名單核對，然後以電子郵件寄給您住戶密碼。您的資料只用於此用途。`,
      `请使用“加入”页面。志工会将您的姓名和地址与住户名单核对，然后以电子邮件寄给您住户密码。您的资料只用于此用途。`
    ),
    links: [L('/join/', 'Join', 'Unirse', '加入', '加入')],
  },
  {
    id: 'contact', kw: ['contact*', 'editor*', 'email*', 'e mail', 'message*', 'write to', 'talk to', 'contacto', 'contactar', 'editora', 'correo*', 'escribir', '聯絡', '联络', '聯繫', '联系', '編輯', '编辑', '電郵', '电邮'],
    answer: T(
      `Use the Contact the Editor page, or email missionbaynews@gmail.com. The editor is Alexandra McKeever, a volunteer.`,
      `Use la página Contactar a la Editora, o escriba a missionbaynews@gmail.com. La editora es Alexandra McKeever, voluntaria.`,
      `請使用「聯絡編輯」頁面，或寄信至 missionbaynews@gmail.com。編輯是志工 Alexandra McKeever。`,
      `请使用“联络编辑”页面，或寄信至 missionbaynews@gmail.com。编辑是志工 Alexandra McKeever。`
    ),
    links: [L('/contact/', 'Contact the editor', 'Contactar a la editora', '聯絡編輯', '联络编辑')],
  },
  {
    id: 'submit', kw: ['submit*', 'send', 'deadline*', 'article*', 'stories', 'story', 'advertis*', 'classified*', 'for sale', 'notice*', 'recipe*', 'letter*', 'enviar', 'plazo', 'fecha limite', 'articulo*', 'anuncio*', 'clasificado*', 'receta*', 'carta*', '投稿', '截止', '文章', '廣告', '广告', '分類廣告', '分类广告', '食譜', '食谱'],
    answer: T(
      `Send articles, photos, notices, recipes and letters to missionbaynews@gmail.com, or drop them in the MissionBayNews box at the MB Center. The deadline is the 10th of each month for the next month's issue. Classified notices need a name and a phone number or email. No tradesman ads.`,
      `Envíe artículos, fotos, avisos, recetas y cartas a missionbaynews@gmail.com, o déjelos en el buzón MissionBayNews en el MB Center. La fecha límite es el día 10 de cada mes para el número del mes siguiente. Los anuncios clasificados necesitan un nombre y un teléfono o correo. No se aceptan anuncios de contratistas.`,
      `請將文章、照片、通知、食譜和來信寄到 missionbaynews@gmail.com，或投入 MB Center 的 MissionBayNews 意見箱。截止日期是每月 10 日，用於下個月的期刊。分類廣告需附姓名和電話或電郵。不刊登承包商廣告。`,
      `请将文章、照片、通知、食谱和来信寄到 missionbaynews@gmail.com，或投入 MB Center 的 MissionBayNews 意见箱。截止日期是每月 10 日，用于下个月的期刊。分类广告需附姓名和电话或电邮。不刊登承包商广告。`
    ),
    links: [L('/contact/', 'Contact the editor', 'Contactar a la editora', '聯絡編輯', '联络编辑')],
  },
  {
    id: 'birthdays', kw: ['birthday*', 'anniversar*', 'bday*', 'cumpleanos', 'aniversario*', '生日', '週年', '周年', '結婚紀念', '结婚纪念'],
    answer: T(
      `The Birthdays and Anniversaries page lists neighbors who chose to be listed, with first names and the day only. To be added, email missionbaynews@gmail.com. It is always voluntary, and you can ask to be removed at any time.`,
      `La página de Cumpleaños y Aniversarios muestra a los vecinos que eligieron aparecer, con solo el nombre y el día. Para agregarse, escriba a missionbaynews@gmail.com. Siempre es voluntario y puede pedir que lo quiten en cualquier momento.`,
      `「生日與週年」頁面列出自願登記的鄰居，只顯示名字和日期。想登記請寄信至 missionbaynews@gmail.com。完全自願，隨時可以要求移除。`,
      `“生日与周年”页面列出自愿登记的邻居，只显示名字和日期。想登记请寄信至 missionbaynews@gmail.com。完全自愿，随时可以要求移除。`
    ),
    links: [L('/birthdays/', 'Birthdays and Anniversaries', 'Cumpleaños y Aniversarios', '生日與週年', '生日与周年')],
  },
  {
    id: 'events', kw: ['event*', 'calendar*', 'schedule*', 'activit*', 'class', 'classes', 'tai chi', 'card game*', 'potluck', 'meeting*', 'evento*', 'calendario*', 'actividad*', 'clase*', 'reunion*', '活動', '活动', '日曆', '日历', '行事曆', '行事历', '聚會', '聚会', '太極', '太极'],
    answer: T(
      `See the Events page for what is coming up, and the Monthly Activity Calendar there for exercise, tai chi, card games, line dancing, club events and meetings. You can print it.`,
      `Vea la página de Eventos para ver lo que viene, y el Calendario Mensual de Actividades allí: ejercicio, tai chi, juegos de cartas, baile en línea, eventos de clubes y reuniones. Puede imprimirlo.`,
      `請看「活動」頁面了解近期活動，頁面上的「每月活動日曆」列出運動、太極、紙牌、排舞、俱樂部活動和會議，也可以列印。`,
      `请看“活动”页面了解近期活动，页面上的“每月活动日历”列出运动、太极、纸牌、排舞、俱乐部活动和会议，也可以打印。`
    ),
    links: [L('/events/#calendar', 'Monthly Activity Calendar', 'Calendario Mensual de Actividades', '每月活動日曆', '每月活动日历'), L('/events/', 'Events', 'Eventos', '活動', '活动'), L('/newsletter/', 'Newsletter', 'Boletín', '通訊', '通讯')],
  },
  {
    id: 'puzzles', kw: ['puzzle*', 'crossword*', 'sudoku*', 'word search*', 'game*', 'rompecabezas', 'crucigrama*', 'sopa de letras', 'juego*', '拼圖', '拼图', '填字', '數獨', '数独', '找字', '遊戲', '游戏'],
    answer: T(
      `The Puzzles page has word searches and Sudoku with answer keys you can print.`,
      `La página de Rompecabezas tiene sopas de letras y Sudoku con claves de respuestas que puede imprimir.`,
      `「遊戲」頁面有找字遊戲和數獨，並附可列印的答案。`,
      `“游戏”页面有找字游戏和数独，并附可打印的答案。`
    ),
    links: [L('/puzzles/', 'Puzzles', 'Rompecabezas', '遊戲', '游戏')],
  },
  {
    id: 'gas', kw: ['smell gas', 'gas smell', 'gas leak*', 'smells like gas', 'huele a gas', 'olor a gas', 'fuga de gas', '煤氣味', '煤气味', '聞到煤氣', '闻到煤气', '煤氣洩漏', '煤气泄漏', '瓦斯外洩'],
    answer: T(
      `If you smell gas, leave right away. Don't touch light switches or use your phone inside. From a safe place outside, call 9-1-1, then PG&E at 1-800-743-5000.`,
      `Si huele a gas, salga de inmediato. No toque interruptores ni use el teléfono adentro. Desde un lugar seguro afuera, llame al 9-1-1 y luego a PG&E al 1-800-743-5000.`,
      `如果聞到煤氣味，請立刻離開。不要碰電燈開關，也不要在屋內使用電話。到屋外安全的地方後，先撥打 9-1-1，再致電 PG&E：1-800-743-5000。`,
      `如果闻到煤气味，请立刻离开。不要碰电灯开关，也不要在屋内使用电话。到屋外安全的地方后，先拨打 9-1-1，再致电 PG&E：1-800-743-5000。`
    ), links: [],
  },
  {
    id: 'crisis', kw: ['lonely', 'alone', 'depress*', 'sad', 'anxious', 'suicid*', 'kill myself', 'want to die', 'someone to talk to', 'crisis', 'triste', 'deprimid*', 'solo', 'sola', 'suicid*', '孤單', '孤单', '憂鬱', '忧郁', '自殺', '自杀', '難過', '难过'],
    answer: T(
      `You don't have to handle this alone. To talk to someone any time, day or night, call or text 988, or call Crisis Support Services at 800-309-2131.`,
      `No tiene que enfrentar esto en soledad. Para hablar con alguien a cualquier hora, llame o envíe un mensaje al 988, o llame a Crisis Support Services al 800-309-2131.`,
      `您不必獨自面對。無論白天或夜晚，都可以致電或傳簡訊到 988，或致電 Crisis Support Services：800-309-2131，找人談談。`,
      `您不必独自面对。无论白天或夜晚，都可以致电或发短信到 988，或致电 Crisis Support Services：800-309-2131，找人谈谈。`
    ), links: [L('/events/#calendar', 'Clubhouse activities', 'Actividades en el club', '會所活動', '会所活动')],
  },
  {
    id: 'stayhome', kw: ['staying in my home', 'stay in my home', 'staying home', 'stay at home', 'living at home', 'age in place', 'quedarme en mi casa', 'vivir en casa', '留在家', '住在家'],
    answer: T(
      `There is help with home repairs, bills, a caregiver at home, meals and rides. This page has a button for each one.`,
      `Hay ayuda con reparaciones, cuentas, un cuidador en casa, comidas y transporte. Esta página tiene un botón para cada una.`,
      `您可以獲得房屋維修、帳單、居家照顧、餐食和接送方面的協助。這個頁面為每一項都設有按鈕。`,
      `您可以获得房屋维修、账单、居家照顾、餐食和接送方面的协助。这个页面为每一项都设有按钮。`
    ), links: [L('/resources/#stay-home', 'Help staying in your home', 'Ayuda para seguir en su casa', '居家生活協助', '居家生活协助')],
  },
  {
    id: 'repairs', kw: ['repair*', 'fix', 'fixed', 'fixing', 'broken', 'furnace*', 'heater*', 'heating', 'water heater*', 'leak', 'leaks', 'leaking', 'roof*', 'plumb*', 'ramp*', 'grab bar*', 'handrail*', 'railing*', 'steps', 'stairs', 'handyman', 'weatheriz*', 'reparar', 'reparacion*', 'arreglar', 'calefaccion', 'calentador*', 'techo', 'gotera*', 'rampa*', 'escalones', 'roto', 'rota', '維修', '维修', '修理', '壞了', '坏了', '暖氣', '暖气', '熱水器', '热水器', '漏水', '屋頂', '屋顶', '坡道', '扶手'],
    answer: T(
      `For a gas furnace or water heater that is broken or unsafe, start with PG&E Energy Savings Assistance: 800-933-9555. It is free if you qualify by income, and it takes mobile homes. For grab bars, rails and ramps, call Rebuilding Together at 510-644-8979 and ask if San Leandro is covered. For bigger repairs, Habitat for Humanity has no-interest mobile home loans: 866-450-4432.`,
      `Si su calefactor o calentador de agua de gas está roto o no es seguro, empiece con Energy Savings Assistance de PG&E: 800-933-9555. Es gratis si califica por ingresos y acepta casas móviles. Para barras de apoyo, pasamanos y rampas, llame a Rebuilding Together al 510-644-8979 y pregunte si cubren San Leandro. Para reparaciones mayores, Habitat for Humanity tiene préstamos sin interés para casas móviles: 866-450-4432.`,
      `如果煤氣暖爐或熱水器壞了或不安全，請先致電 PG&E 節能協助計劃：800-933-9555。符合收入條件即可免費，活動房屋也可以申請。如需安裝扶手或坡道，請致電 Rebuilding Together：510-644-8979，並詢問是否服務 San Leandro。較大的維修可向 Habitat for Humanity 申請活動房屋免息貸款：866-450-4432。`,
      `如果煤气暖炉或热水器坏了或不安全，请先致电 PG&E 节能协助计划：800-933-9555。符合收入条件即可免费，活动房屋也可以申请。如需安装扶手或坡道，请致电 Rebuilding Together：510-644-8979，并询问是否服务 San Leandro。较大的维修可向 Habitat for Humanity 申请活动房屋免息贷款：866-450-4432。`
    ), links: [L('/resources/#repairs', 'All home repair programs', 'Todos los programas de reparación', '所有房屋維修計劃', '所有房屋维修计划')],
  },
  {
    id: 'bills', kw: ['bill', 'bills', 'pay my', 'cant pay', 'cannot pay', 'afford*', 'discount*', 'electric bill*', 'gas bill*', 'pg&e bill*', 'pge bill*', 'phone bill*', 'lifeline', 'liheap', 'care program', 'property tax*', 'taxes', 'low income', 'save money', 'cuenta*', 'pagar', 'factura*', 'descuento*', 'impuesto*', '帳單', '账单', '電費', '电费', '煤氣費', '煤气费', '電話費', '电话费', '房產稅', '房产税', '折扣', '補助', '补助'],
    answer: T(
      `If your income qualifies: PG&E's CARE discount is 866-743-2273. For help paying a PG&E bill, call Spectrum at 510-881-0300. For a phone discount, call California LifeLine at 866-272-0357. For Medicare costs, call 800-541-5555. Keep paying your bills until you are approved.`,
      `Si sus ingresos califican: el descuento CARE de PG&E es el 866-743-2273. Para ayuda con el pago de PG&E, llame a Spectrum al 510-881-0300. Para un descuento de teléfono, llame a California LifeLine al 866-272-0357. Para costos de Medicare, llame al 800-541-5555. Siga pagando sus cuentas hasta que le aprueben.`,
      `如果您的收入符合條件：PG&E CARE 折扣請致電 866-743-2273。如需協助支付 PG&E 帳單，請致電 Spectrum：510-881-0300。電話費折扣請致電 California LifeLine：866-272-0357。Medicare 費用請致電 800-541-5555。在獲得批准之前，請繼續支付帳單。`,
      `如果您的收入符合条件：PG&E CARE 折扣请致电 866-743-2273。如需协助支付 PG&E 账单，请致电 Spectrum：510-881-0300。电话费折扣请致电 California LifeLine：866-272-0357。Medicare 费用请致电 800-541-5555。在获得批准之前，请继续支付账单。`
    ), links: [
      L('/articles/senior-bill-help-whats-real/', 'See if you qualify', 'Vea si califica', '查看您是否符合資格', '查看您是否符合资格'),
      L('/resources/#bills', 'Help paying bills', 'Ayuda con las cuentas', '帳單補助', '账单补助')],
  },
  {
    id: 'medicare', kw: ['medicare', 'medi cal', 'medical insurance', 'health insurance', 'hicap', 'part b', 'seguro medico', '醫療保險', '医疗保险', '醫保', '医保', '白卡', '紅藍卡', '红蓝卡'],
    answer: T(
      `For free Medicare advice, call HICAP at 800-434-0222. To ask about help with the Medicare premium, or about Medi-Cal, call 800-541-5555. Never give your Medicare number to someone who calls you out of the blue.`,
      `Para orientación gratuita sobre Medicare, llame a HICAP al 800-434-0222. Para ayuda con la prima de Medicare, o sobre Medi-Cal, llame al 800-541-5555. Nunca dé su número de Medicare a alguien que le llame sin que usted lo haya pedido.`,
      `如需免費的 Medicare 諮詢，請致電 HICAP：800-434-0222。如需 Medicare 保費補助或 Medi-Cal 的資訊，請致電 800-541-5555。切勿把 Medicare 號碼告訴主動打電話來的陌生人。`,
      `如需免费的 Medicare 咨询，请致电 HICAP：800-434-0222。如需 Medicare 保费补助或 Medi-Cal 的信息，请致电 800-541-5555。切勿把 Medicare 号码告诉主动打电话来的陌生人。`
    ), links: [L('/articles/senior-bill-help-whats-real/', 'Who qualifies for help', 'Quién califica para recibir ayuda', '誰符合補助資格', '谁符合补助资格')],
  },
  {
    id: 'meals', kw: ['food', 'pantry', 'meal*', 'hungry', 'groceries', 'lunch', 'dinner', 'eat', 'cook*', 'comida*', 'despensa', 'almuerzo', 'hambre', '食物', '食品', '餐', '送餐', '午餐'],
    answer: T(
      `For hot meals brought to your home, call S.O.S. Meals on Wheels at 510-582-1263. For lunch at the San Leandro Senior Center, reserve at 510-825-9793. For groceries, call the Davis Street food pantry at 510-347-4620.`,
      `Para comidas calientes a domicilio, llame a S.O.S. Meals on Wheels al 510-582-1263. Para almorzar en el Centro para Personas Mayores de San Leandro, reserve al 510-825-9793. Para alimentos, llame a la despensa de Davis Street al 510-347-4620.`,
      `如需熱餐送到家，請致電 S.O.S. Meals on Wheels：510-582-1263。San Leandro 長者中心午餐請致電預約：510-825-9793。如需食品雜貨，請致電 Davis Street 食物銀行：510-347-4620。`,
      `如需热餐送到家，请致电 S.O.S. Meals on Wheels：510-582-1263。San Leandro 长者中心午餐请致电预约：510-825-9793。如需食品杂货，请致电 Davis Street 食物银行：510-347-4620。`
    ), links: [L('/resources/#meals', 'All food and meal programs', 'Todos los programas de comida', '所有餐食計劃', '所有餐食计划')],
  },
  {
    id: 'rides', kw: ['ride*', 'bus', 'buses', 'shuttle*', 'transport*', 'bart', 'paratransit', 'taxi', 'uber', 'doctor*', 'appointment*', 'flex', 'driv*', 'transporte', 'autobus', 'viaje*', 'medico', 'cita*', '交通', '巴士', '公車', '公车', '接送', '看醫生', '看医生'],
    answer: T(
      `For medical appointments, RideCare volunteer drivers take people 50 and over: 925-222-2273, option 1. The free FLEX Shuttle stops at Mission Bay on Mondays, Tuesdays and Thursdays; sign up at 510-577-7985. For door-to-door rides, call East Bay Paratransit at 510-287-5000.`,
      `Para citas médicas, los conductores voluntarios de RideCare llevan a personas de 50 años o más: 925-222-2273, opción 1. El autobús gratuito FLEX para en Mission Bay los lunes, martes y jueves; inscríbase al 510-577-7985. Para transporte de puerta a puerta, llame a East Bay Paratransit al 510-287-5000.`,
      `看醫生時，RideCare 志工司機可接送 50 歲以上人士：925-222-2273，按 1。免費 FLEX 接駁車每週一、二、四停靠 Mission Bay，請致電 510-577-7985 登記。如需門到門接送，請致電 East Bay Paratransit：510-287-5000。`,
      `看医生时，RideCare 志工司机可接送 50 岁以上人士：925-222-2273，按 1。免费 FLEX 接驳车每周一、二、四停靠 Mission Bay，请致电 510-577-7985 登记。如需门到门接送，请致电 East Bay Paratransit：510-287-5000。`
    ), links: [L('/resources/#rides', 'All rides and times', 'Todo el transporte y horarios', '所有接送與時間', '所有接送与时间')],
  },
  {
    id: 'office', kw: ['park office', 'office', 'manager', 'bsm', 'pool', 'swim*', 'clubhouse', 'trash', 'garbage', 'recycl*', 'street light*', 'parking', 'oficina', 'gerente', 'piscina', 'basura', 'estacionamiento', '辦公室', '办公室', '經理', '经理', '泳池', '游泳', '垃圾', '停車', '停车'],
    answer: T(
      `The park office can answer questions about the pool, clubhouse, trash, parking and common areas: 510-352-4433 or missionbay@bsm-group.com. This website is separate from park management.`,
      `La oficina del parque puede responder preguntas sobre la piscina, el club, la basura, el estacionamiento y las áreas comunes: 510-352-4433 o missionbay@bsm-group.com. Este sitio es independiente de la administración.`,
      `有關泳池、會所、垃圾、停車和公共區域的問題，請聯絡園區辦公室：510-352-4433 或 missionbay@bsm-group.com。本網站與園區管理處無關。`,
      `有关泳池、会所、垃圾、停车和公共区域的问题，请联络园区办公室：510-352-4433 或 missionbay@bsm-group.com。本网站与园区管理处无关。`
    ), links: [L('/resources/', 'Resources and Contacts', 'Recursos y Contactos', '資源與聯絡', '资源与联络')],
  },
  {
    id: 'crime', kw: ['crime*', 'police', 'scam*', 'fraud*', 'stolen', 'theft', 'steal*', 'robbed', 'vandal*', 'suspicious', 'noise', 'noisy', 'loud', 'abuse', 'policia', 'estafa*', 'fraude', 'robo', 'robaron', 'ruido', 'abuso', '警察', '詐騙', '诈骗', '偷', '噪音', '虐待'],
    answer: T(
      `If it is happening now, call 9-1-1. For San Leandro police when it is not an emergency, including noise, call 510-577-2740. To report consumer fraud, call 415-553-7400. If you are worried an older adult is being hurt or cheated, call Adult Protective Services at 866-225-5277.`,
      `Si está ocurriendo ahora, llame al 9-1-1. Para la policía de San Leandro cuando no es una emergencia, incluido el ruido, llame al 510-577-2740. Para denunciar fraude, llame al 415-553-7400. Si le preocupa que lastimen o engañen a una persona mayor, llame a Protección de Adultos al 866-225-5277.`,
      `如果正在發生，請撥打 9-1-1。非緊急情況（包括噪音）請致電 San Leandro 警察局：510-577-2740。舉報消費詐騙請致電 415-553-7400。如果擔心有長者受到傷害或欺騙，請致電成人保護服務：866-225-5277。`,
      `如果正在发生，请拨打 9-1-1。非紧急情况（包括噪音）请致电 San Leandro 警察局：510-577-2740。举报消费诈骗请致电 415-553-7400。如果担心有长者受到伤害或欺骗，请致电成人保护服务：866-225-5277。`
    ), links: [L('/resources/#seniors', 'Senior Resource Guide', 'Guía de Recursos para Personas Mayores', '長者資源指南', '长者资源指南')],
  },
  {
    id: 'outdoors', kw: ['dog', 'dogs', 'dog park*', 'walk*', 'trail*', 'hik*', 'park near', 'bay trail', 'things to do', 'bike*', 'beach', 'marina', 'perro*', 'caminar', 'sendero*', '狗', '遛狗', '步道', '散步', '健行', '海灣步道'],
    answer: T(
      `Our Out and About page has walks, trail maps, parks and places to take your dog. The closest dog park is Marina Dog Park, 14001 Monarch Bay Drive.`,
      `La página Out & About tiene caminatas, mapas de senderos, parques y lugares para llevar a su perro. El parque para perros más cercano es Marina Dog Park, 14001 Monarch Bay Drive.`,
      `「Out & About」頁面列出散步路線、步道地圖、公園和可以遛狗的地方。最近的狗公園是 Marina Dog Park，14001 Monarch Bay Drive。`,
      `“Out & About”页面列出散步路线、步道地图、公园和可以遛狗的地方。最近的狗公园是 Marina Dog Park，14001 Monarch Bay Drive。`
    ), links: [L('/out-and-about/', 'Out and About', 'Paseos y parques', '戶外與公園', '户外与公园')],
  },
  {
    id: 'hearing', kw: ['hearing aid*', 'deaf', 'hard of hearing', 'relay', '711', 'sordo*', 'sorda*', 'audifono*', '助聽器', '助听器', '聽力', '听力', '聾', '聋'],
    answer: T(
      `Dial 711 for the free California Relay Service to reach any phone number. You can text 911 in an emergency if you can't call. Our hearing and language page has more.`,
      `Marque 711 para usar gratis el Servicio de Retransmisión de California y llamar a cualquier número. En una emergencia puede enviar un mensaje de texto al 911 si no puede llamar. Hay más en nuestra página de ayuda auditiva e idiomas.`,
      `撥打 711 可免費使用加州轉接服務，聯絡任何電話號碼。緊急時若無法通話，可以傳簡訊到 911。更多資訊請見聽力與語言協助頁面。`,
      `拨打 711 可免费使用加州转接服务，联络任何电话号码。紧急时若无法通话，可以发短信到 911。更多信息请见听力与语言协助页面。`
    ), links: [L('/accessibility/', 'Hearing and language help', 'Ayuda auditiva e idiomas', '聽力與語言協助', '听力与语言协助')],
  },
  {
    id: 'social', kw: ['facebook', 'san leandro times', 'newspaper*', 'local paper', 'periodico*', '報紙', '报纸', '臉書', '脸书'],
    answer: T(
      `We are on Facebook as Mission Bay Gardens and Owners. The San Leandro Times is our local paper and comes out every Thursday.`,
      `Estamos en Facebook como Mission Bay Gardens and Owners. El San Leandro Times es nuestro periódico local y sale todos los jueves.`,
      `我們的 Facebook 專頁是 Mission Bay Gardens and Owners。San Leandro Times 是本地報紙，每週四出版。`,
      `我们的 Facebook 专页是 Mission Bay Gardens and Owners。San Leandro Times 是本地报纸，每周四出版。`
    ), links: [
      L('https://www.facebook.com/profile.php?id=100086248158622', 'Our Facebook page', 'Nuestra página de Facebook', '我們的 Facebook 專頁', '我们的 Facebook 专页'),
      L('/news/', 'Local News', 'Noticias Locales', '在地新聞', '本地新闻')],
  },
  {
    id: 'seniors', kw: ['senior*', 'elder*', 'resource*', 'phone numbers', 'personas mayores', 'adulto mayor', 'adultos mayores', 'anciano*', 'recursos', '長者', '长者', '老人', '資源', '资源'],
    answer: T(
      `The Senior Resource Guide on the Resources page lists food pantries and meals, rides and shuttles, health and legal help, and important phone numbers.`,
      `La Guía de Recursos para Personas Mayores en la página de Recursos incluye despensas y comidas, transporte, ayuda de salud y legal, y números de teléfono importantes.`,
      `「資源」頁面的長者資源指南列出食物銀行與餐食、接送交通、健康與法律協助，以及重要電話號碼。`,
      `“资源”页面的长者资源指南列出食物银行与餐食、接送交通、健康与法律协助，以及重要电话号码。`
    ),
    links: [L('/resources/#seniors', 'Senior Resource Guide', 'Guía de Recursos para Personas Mayores', '長者資源指南', '长者资源指南')],
  },
  {
    id: 'shelter', kw: ['shelter*', 'warming', 'winter', 'homeless*', 'cold', '211', 'refugio*', 'albergue*', 'invierno', 'frio', '避難', '避难', '收容', '庇護', '庇护', '取暖', '冬天', '寒冷'],
    answer: T(
      `The Disaster and Emergency Resources section lists the county's warming and cooling centers and winter shelter contacts. Shelter openings change every year, so call 211 to find out what is open now.`,
      `La sección de Recursos de Desastre y Emergencia incluye los centros de calefacción y enfriamiento del condado y contactos de refugios de invierno. Las aperturas cambian cada año; llame al 211 para saber qué está abierto ahora.`,
      `「災難與緊急資源」部分列出郡政府的取暖與避暑中心，以及冬季收容所的聯絡方式。收容所開放情況每年不同，請撥打 211 查詢目前開放的地點。`,
      `“灾难与紧急资源”部分列出郡政府的取暖与避暑中心，以及冬季收容所的联络方式。收容所开放情况每年不同，请拨打 211 查询目前开放的地点。`
    ),
    links: [L('/resources/#disaster-2', 'Warming, Cooling and Winter Shelter', 'Calefacción, enfriamiento y refugio de invierno', '取暖、避暑與冬季收容', '取暖、避暑与冬季收容')],
  },
  {
    id: 'ihss', kw: ['ihss', 'caregiver*', 'help at home', 'help me at home', 'bathing', 'housekeep*', 'cleaning help', 'ayuda en casa', 'care giver*', 'home care', 'in home', 'aide*', 'cuidador*', 'cuidadora*', 'atencion domiciliaria', '看護', '看护', '護理', '护理', '居家', '照顧', '照顾'],
    answer: T(
      `IHSS pays a caregiver to help eligible older, blind or disabled people stay safely at home. To apply, call (510) 577-1800. Caregivers can find how to enroll and attend orientation on the Resources page.`,
      `IHSS paga a un cuidador para ayudar a personas mayores, ciegas o con discapacidad a vivir seguras en casa. Para solicitar, llame al (510) 577-1800. Los cuidadores pueden ver cómo inscribirse y asistir a la orientación en la página de Recursos.`,
      `IHSS 會付費請照顧者協助符合資格的長者、視障或身心障礙人士安全地住在家中。申請請致電 (510) 577-1800。照顧者可在「資源」頁面查看如何登記並參加說明會。`,
      `IHSS 会付费请照顾者协助符合资格的长者、视障或身心障碍人士安全地住在家中。申请请致电 (510) 577-1800。照顾者可在“资源”页面查看如何登记并参加说明会。`
    ),
    links: [L('/resources/#ihss', 'In-Home Supportive Services (IHSS)', 'Servicios de Apoyo en el Hogar (IHSS)', '居家支援服務（IHSS）', '居家支援服务（IHSS）')],
  },
  {
    id: 'news', kw: ['news', 'city', 'mayor', 'council*', 'election*', 'vote*', 'civic', 'noticia*', 'ayuntamiento', 'concejo', 'alcalde', 'eleccion*', 'votar', '新聞', '新闻', '市議會', '市议会', '市政', '選舉', '选举', '投票'],
    answer: T(
      `See Local News for stories about San Leandro and our area, and Council Records for what the city has decided about rent, seniors and housing.`,
      `Vea Noticias Locales para historias de San Leandro y nuestra zona, y Registros del Concejo para lo que la ciudad ha decidido sobre rentas, personas mayores y vivienda.`,
      `「在地新聞」有關於 San Leandro 與本區的報導；「市議會紀錄」列出市政府在租金、長者與住房方面的決定。`,
      `“本地新闻”有关于 San Leandro 与本区的报道；“市议会记录”列出市政府在租金、长者与住房方面的决定。`
    ),
    links: [L('/news/', 'Local News', 'Noticias Locales', '在地新聞', '本地新闻'), L('/council-records/', 'Council Records', 'Registros del Concejo', '市議會紀錄', '市议会记录')],
  },
  {
    id: 'photos', kw: ['photo*', 'picture*', 'gallery', 'video*', 'foto*', 'imagen*', 'galeria', '照片', '相片', '圖片', '图片', '相簿'],
    answer: T(`See the Photos page for pictures of our community.`, `Vea la página de Fotos para imágenes de nuestra comunidad.`, `請看「照片」頁面，欣賞社區的照片。`, `请看“照片”页面，欣赏社区的照片。`),
    links: [L('/photos/', 'Photos', 'Fotos', '照片', '照片')],
  },
  {
    id: 'volunteer', kw: ['volunteer*', 'help out', 'vieu', 'mbra', 'association*', 'voluntari*', 'ayudar', 'asociacion', '義工', '义工', '志願', '志愿', '協會', '协会'],
    answer: T(
      `Volunteers are always welcome. Contact MBRA (Mission Bay Residents Association) at mbhoasl@gmail.com, or VIEU's Peter Cleaveland at 510-351-1742, or email the editor at missionbaynews@gmail.com.`,
      `Los voluntarios siempre son bienvenidos. Contacte a MBRA (Asociación de Residentes de Mission Bay) en mbhoasl@gmail.com, a Peter Cleaveland de VIEU al 510-351-1742, o escriba a la editora en missionbaynews@gmail.com.`,
      `歡迎隨時加入志工。請聯絡 MBRA（Mission Bay 住戶協會）mbhoasl@gmail.com，或 VIEU 的 Peter Cleaveland（510-351-1742），也可寄信給編輯 missionbaynews@gmail.com。`,
      `欢迎随时加入志工。请联络 MBRA（Mission Bay 住户协会）mbhoasl@gmail.com，或 VIEU 的 Peter Cleaveland（510-351-1742），也可寄信给编辑 missionbaynews@gmail.com。`
    ),
    links: [L('/contact/', 'Contact the editor', 'Contactar a la editora', '聯絡編輯', '联络编辑')],
  },
  {
    id: 'about', kw: ['about', 'who are you', 'who runs', 'affiliat*', 'management', 'independent*', 'acerca', 'quienes son', 'administracion', 'independiente', '關於', '关于', '你們是誰', '你们是谁', '管理處', '管理处', '獨立', '独立'],
    answer: T(
      `Mission Bay News is a volunteer-run community newsletter and website for residents of Mission Bay in San Leandro. It is not affiliated with park management. The editor is Alexandra McKeever.`,
      `Mission Bay News es un boletín y sitio web comunitario dirigido por voluntarios para los residentes de Mission Bay en San Leandro. No está afiliado con la administración del parque. La editora es Alexandra McKeever.`,
      `Mission Bay News 是由志工經營的社區通訊與網站，服務 San Leandro Mission Bay 的住戶，與園區管理處無關。編輯是 Alexandra McKeever。`,
      `Mission Bay News 是由志工经营的社区通讯与网站，服务 San Leandro Mission Bay 的住户，与园区管理处无关。编辑是 Alexandra McKeever。`
    ),
    links: [L('/about/', 'About', 'Acerca de', '關於我們', '关于我们')],
  },
  {
    id: 'privacy', kw: ['privacy', 'private', 'personal information', 'secure', 'cookie*', 'privacidad', 'privado', 'datos', 'seguro', '隱私', '隐私', '個人資料', '个人资料'],
    answer: T(
      `The Privacy page explains what this site collects and why. This helper does not save your questions.`,
      `La página de Privacidad explica qué recopila este sitio y por qué. Este ayudante no guarda sus preguntas.`,
      `「隱私」頁面說明本網站收集什麼資料以及原因。這個小幫手不會儲存您的問題。`,
      `“隐私”页面说明本网站收集什么资料以及原因。这个小帮手不会保存您的问题。`
    ),
    links: [L('/privacy/', 'Privacy', 'Privacidad', '隱私', '隐私')],
  },
  {
    id: 'language', kw: ['translat*', 'language*', 'chinese', 'spanish', 'english', 'text size', 'bigger', 'larger', 'font*', 'large print', 'traducir', 'traduccion', 'idioma*', 'chino', 'espanol', 'letra grande', 'tamano', '翻譯', '翻译', '語言', '语言', '中文', '西班牙文', '字體', '字体', '大字'],
    answer: T(
      `At the top of every page you can choose English, Español or 中文 (automatic translation, which may have mistakes) and make the text larger. Large-print PDFs of the emergency plans are on the Emergency Plans page.`,
      `En la parte superior de cada página puede elegir English, Español o 中文 (traducción automática, que puede tener errores) y agrandar el texto. Los PDF en letra grande de los planes de emergencia están en la página de Planes de Emergencia.`,
      `每一頁上方都可以選擇 English、Español 或中文（自動翻譯，可能有錯誤），也能把字放大。應急計畫的大字版 PDF 在「緊急計畫」頁面。`,
      `每一页上方都可以选择 English、Español 或中文（自动翻译，可能有错误），也能把字放大。应急计划的大字版 PDF 在“紧急计划”页面。`
    ),
    links: [L('/emergency-plans/', 'Emergency Plans (large-print PDFs)', 'Planes de Emergencia (PDF en letra grande)', '緊急計畫（大字版 PDF）', '紧急计划（大字版 PDF）')],
  },
];
