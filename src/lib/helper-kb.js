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
    `I could not find that. If you need help right now, tap "I need help". Otherwise you can use the Search page, or ask the editor at missionbaynews@gmail.com. A person reads every message.`,
    `No lo encontré. Puede usar la página de búsqueda o preguntar a la editora en missionbaynews@gmail.com.`,
    `我找不到。您可以使用搜尋頁面，或寫信給編輯 missionbaynews@gmail.com。`,
    `我找不到。您可以使用搜索页面，或写信给编辑 missionbaynews@gmail.com。`
  ),
  teach: T('Send this question to the editor so Bay Buddy can learn the answer', 'Enviar esta pregunta a la editora para que Bay Buddy aprenda la respuesta', '把這個問題寄給編輯，讓 Bay Buddy 學會答案', '把这个问题寄给编辑，让 Bay Buddy 学会答案'),
  teachNote: T('This opens your email with your question filled in. Nothing is sent until you press Send, and you do not need to add your name.', 'Esto abre su correo con su pregunta escrita. No se envía nada hasta que usted presione Enviar, y no necesita poner su nombre.', '這會開啟您的電子郵件並填入問題。按「傳送」前不會寄出任何內容，也不需要留名。', '这会打开您的电子邮件并填入问题。按“发送”前不会寄出任何内容，也不需要留名。'),
  teachWrong: T('Not what you meant? Tell the editor', '¿No es lo que quería? Avise a la editora', '不是您要的答案？告訴編輯', '不是您要的答案？告诉编辑'),
  teachSubject: T('Bay Buddy question', 'Pregunta para Bay Buddy', 'Bay Buddy 問題', 'Bay Buddy 问题'),
  searching: T('Looking…', 'Buscando…', '搜尋中…', '搜索中…'),
  ask: T('What do you need today? Tap one, or type your question.', '¿Qué necesita hoy? Toque una opción o escriba su pregunta.', '您今天需要什麼？請點選一項，或輸入您的問題。', '您今天需要什么？请点选一项，或输入您的问题。'),
  nudge: T('Hi! I am Bay Buddy. Do you need help, or have a question?', '¡Hola! Soy Bay Buddy. ¿Necesita ayuda o tiene una pregunta?', '您好！我是 Bay Buddy。您需要幫助，或有問題嗎？', '您好！我是 Bay Buddy。您需要帮助，或有问题吗？'),
  nudgeHelp: T('I need help', 'Necesito ayuda', '我需要幫助', '我需要帮助'),
  nudgeAsk: T('Ask a question', 'Hacer una pregunta', '提問', '提问'),
  helpbar: T('Need help now? Tap here', '¿Necesita ayuda ahora? Toque aquí', '需要幫助嗎？點這裡', '需要帮助吗？点这里'),
  more: T('Anything else?', '¿Algo más?', '還有其他問題嗎？', '还有其他问题吗？'),
  quickLabel: T('Popular questions', 'Preguntas frecuentes', '常見問題', '常见问题'),
  langLabel: T('Language', 'Idioma', '語言', '语言'),
};

// Buttons shown at the start. Each points at a topic id below.
export const QUICK = [
  { topic: 'help', label: T('I need help', 'Necesito ayuda', '我需要幫助', '我需要帮助') },
  { topic: 'utility', label: T('A utility bill question', 'Pregunta sobre una factura', '水電費帳單問題', '水电费账单问题') },
  { topic: 'tides', label: T('Storms, tides and flooding', 'Tormentas, mareas e inundaciones', '風暴、潮汐與淹水', '风暴、潮汐与淹水') },
  { topic: 'buddies', label: T('Find a buddy or neighbor', 'Buscar un compañero o vecino', '找鄰居夥伴', '找邻居伙伴') },
  { topic: 'rent', label: T('Rent and my rights', 'Renta y mis derechos', '租金與我的權利', '租金与我的权利') },
  { topic: 'events', label: T('Events and calendar', 'Eventos y calendario', '活動與日曆', '活动与日历') },
  { topic: 'contact', label: T('Talk to the editor', 'Hablar con la editora', '聯絡編輯', '联络编辑') },
];

// Words that mean "this might be an emergency". The helper shows the 9-1-1 reminder first.
export const EMERGENCY_WORDS = [
  '911', '9-1-1', 'emergency', 'fire', 'smoke', 'gas leak', 'bleeding', 'chest pain', 'heart attack', 'cant breathe',
  'cannot breathe', 'not breathing', 'unconscious', 'intruder', 'break in', 'trapped', 'flooding now',
  'suicide', 'suicidal', 'kill myself', 'want to die', 'overdose', 'cant get up', 'fell and cant',
  'emergencia', 'incendio', 'fuego', 'humo', 'fuga de gas', 'sangrando', 'dolor de pecho', 'ataque al corazon',
  'no puedo respirar', 'inconsciente', 'ladron', 'atrapado',
  '緊急', '紧急', '火災', '火灾', '著火', '着火', '瓦斯外洩', '煤氣', '煤气', '流血', '胸痛', '心臟病', '心脏病',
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
        en: `Hi, I'm Bay Buddy! I look like Honey Bee, the editor's dog, but I'm really a helper program, not a person or a real dog. I can help you find pages and answer common questions about Mission Bay News. What would you like to know?`,
        es: `Hola, soy Bay Buddy. Me parezco a Honey Bee, el perro de la editora, pero en realidad soy un programa de ayuda, no una persona ni un perro de verdad. Puedo ayudarle a encontrar páginas y responder preguntas comunes sobre Mission Bay News. ¿Qué desea saber?`,
        tw: `您好，我是 Bay Buddy！我的樣子像編輯的小狗 Honey Bee，但其實我是一個小幫手程式，不是真人，也不是真的小狗。我可以幫您找網頁，並回答有關 Mission Bay News 的常見問題。您想知道什麼？`,
        cn: `您好，我是 Bay Buddy！我的样子像编辑的小狗 Honey Bee，但其实我是一个小帮手程序，不是真人，也不是真的小狗。我可以帮您找网页，并回答有关 Mission Bay News 的常见问题。您想知道什么？`,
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
      `If anyone is hurt or in danger, call 9-1-1 now. For park emergency questions, the volunteer emergency unit (VIEU) can help: use the contact page or leave a note at the clubhouse office. Our Emergency Plans page has guides you can read now, before you need them.`,
      `Si alguien está herido o en peligro, llame al 9-1-1 ahora. Para preguntas sobre emergencias en el parque, la unidad voluntaria de emergencias (VIEU) puede ayudar: use la página de contacto o deje una nota en la oficina del clubhouse. La página de Planes de Emergencia tiene guías que puede leer antes de necesitarlas.`,
      `如果有人受傷或有危險，請立刻撥打 9-1-1。有關園區緊急事務的問題，志願緊急小組（VIEU）可以協助：請使用聯絡頁面，或在會所辦公室留言。「緊急計畫」頁面有您可以事先閱讀的指南。`,
      `如果有人受伤或有危险，请立刻拨打 9-1-1。有关园区紧急事务的问题，志愿紧急小组（VIEU）可以协助：请使用联络页面，或在会所办公室留言。“紧急计划”页面有您可以事先阅读的指南。`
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
    id: 'heat', kw: ['heat*', 'hot', 'cooling', 'heatstroke', 'calor', 'calurosa', '高溫', '高温', '炎熱', '炎热', '中暑', '酷暑'],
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
      `The Your Rights page explains which San Leandro rent program covers mobilehome owners (Chapter 4-39, not the renters' Rent Review Board) and summarizes two 2023 decisions, one for Mission Bay (the sound wall) and one for Bayshore Commons, with links to the full decisions as PDFs.`,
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
    id: 'seniors', kw: ['senior*', 'elder*', 'food', 'pantry', 'meal*', 'hungry', 'groceries', 'ride*', 'bus', 'shuttle*', 'transport*', 'bart', 'paratransit', 'personas mayores', 'adulto mayor', 'adultos mayores', 'anciano*', 'comida*', 'despensa', 'transporte', 'autobus', 'viaje*', '長者', '长者', '老人', '食物', '食品', '交通', '巴士', '接送'],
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
    id: 'ihss', kw: ['ihss', 'caregiver*', 'care giver*', 'home care', 'in home', 'aide*', 'cuidador*', 'cuidadora*', 'atencion domiciliaria', '看護', '看护', '護理', '护理', '居家', '照顧', '照顾'],
    answer: T(
      `IHSS pays a caregiver to help eligible older, blind or disabled people stay safely at home. To apply, call (510) 577-1800. Caregivers can find how to enroll and attend orientation on the Resources page.`,
      `IHSS paga a un cuidador para ayudar a personas mayores, ciegas o con discapacidad a vivir seguras en casa. Para solicitar, llame al (510) 577-1800. Los cuidadores pueden ver cómo inscribirse y asistir a la orientación en la página de Recursos.`,
      `IHSS 會付費請照顧者協助符合資格的長者、視障或身心障礙人士安全地住在家中。申請請致電 (510) 577-1800。照顧者可在「資源」頁面查看如何登記並參加說明會。`,
      `IHSS 会付费请照顾者协助符合资格的长者、视障或身心障碍人士安全地住在家中。申请请致电 (510) 577-1800。照顾者可在“资源”页面查看如何登记并参加说明会。`
    ),
    links: [L('/resources/#disaster-4', 'In-Home Supportive Services (IHSS)', 'Servicios de Apoyo en el Hogar (IHSS)', '居家支援服務（IHSS）', '居家支援服务（IHSS）')],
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
      `Volunteers are always welcome. Contact MBRA (Mission Bay Residents Association) at mbhoasl@gmail.com, or VIEU (leave a note at the clubhouse office), or email the editor at missionbaynews@gmail.com.`,
      `Los voluntarios siempre son bienvenidos. Contacte a MBRA (Asociación de Residentes de Mission Bay) en mbhoasl@gmail.com, a VIEU (deje una nota en la oficina del clubhouse), o escriba a la editora en missionbaynews@gmail.com.`,
      `歡迎隨時加入志工。請聯絡 MBRA（Mission Bay 住戶協會）mbhoasl@gmail.com，或 VIEU（請在會所辦公室留言），也可寄信給編輯 missionbaynews@gmail.com。`,
      `欢迎随时加入志工。请联络 MBRA（Mission Bay 住户协会）mbhoasl@gmail.com，或 VIEU（请在会所办公室留言），也可寄信给编辑 missionbaynews@gmail.com。`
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
      `At the top of every page you can choose English, 繁體中文 or 简体中文 (automatic translation, which may have mistakes) and make the text larger. Large-print PDFs of the emergency plans are on the Emergency Plans page.`,
      `En la parte superior de cada página puede elegir inglés, 繁體中文 o 简体中文 (traducción automática, que puede tener errores) y agrandar el texto. Los PDF en letra grande de los planes de emergencia están en la página de Planes de Emergencia.`,
      `每一頁上方都可以選擇 English、繁體中文或简体中文（自動翻譯，可能有錯誤），也能把字放大。應急計畫的大字版 PDF 在「緊急計畫」頁面。`,
      `每一页上方都可以选择 English、繁體中文或简体中文（自动翻译，可能有错误），也能把字放大。应急计划的大字版 PDF 在“紧急计划”页面。`
    ),
    links: [L('/emergency-plans/', 'Emergency Plans (large-print PDFs)', 'Planes de Emergencia (PDF en letra grande)', '緊急計畫（大字版 PDF）', '紧急计划（大字版 PDF）')],
  },
  {
    id: 'help', kw: ['need help', 'help me', 'i need help', 'scared', 'afraid', 'lonely', 'alone', 'fell', 'fallen', 'crisis', 'suicid*', 'depress*', 'abus*', 'neglect*', 'unsafe', 'hurt', 'sick', 'ayuda', 'necesito ayuda', 'socorro', 'solo', 'sola', '幫助', '帮助', '救命', '需要幫忙', '需要帮忙'],
    answer: T(
      `I am sorry you need help. Here is who to call. Anyone hurt or in danger: 9-1-1. Food, housing, a doctor or any local service: 2-1-1 (free, any time). Feeling very low or in crisis: call or text 9-8-8. Worried that an older neighbor is being hurt or neglected: Alameda County Adult Protective Services, (510) 577-3500, 24 hours. Feeling alone or want someone to check on you: see Buddies and blocks, or write to the editor at missionbaynews@gmail.com and a person will read it.`,
      `Lamento que necesite ayuda. Estos son los números. Alguien herido o en peligro: 9-1-1. Comida, vivienda, médico o cualquier servicio local: 2-1-1 (gratis, a toda hora). Si se siente muy mal o en crisis: llame o envíe un texto al 9-8-8. Si cree que un vecino mayor sufre maltrato o abandono: Servicios de Protección para Adultos del Condado de Alameda, (510) 577-3500, las 24 horas. Si se siente solo o quiere que alguien lo visite: vea la página Compañeros y bloques, o escriba a la editora en missionbaynews@gmail.com.`,
      `很抱歉您需要幫助。請撥打：有人受傷或有危險：9-1-1。食物、住房、看醫生或任何本地服務：2-1-1（免費，全天候）。心情非常低落或處於危機：撥打或發簡訊 9-8-8。擔心年長鄰居受到傷害或忽視：阿拉米達郡成人保護服務 (510) 577-3500（24 小時）。覺得孤單或想要有人關心：請看「鄰里夥伴」頁面，或寫信給編輯 missionbaynews@gmail.com，會有真人閱讀。`,
      `很抱歉您需要帮助。请拨打：有人受伤或有危险：9-1-1。食物、住房、看医生或任何本地服务：2-1-1（免费，全天候）。心情非常低落或处于危机：拨打或发短信 9-8-8。担心年长邻居受到伤害或忽视：阿拉米达县成人保护服务 (510) 577-3500（24 小时）。觉得孤单或想要有人关心：请看“邻里伙伴”页面，或写信给编辑 missionbaynews@gmail.com，会有真人阅读。`
    ),
    links: [
      L('tel:911', 'Call 9-1-1', 'Llamar al 9-1-1', '撥打 9-1-1', '拨打 9-1-1'),
      L('tel:211', 'Call 2-1-1 for local help', 'Llamar al 2-1-1', '撥打 2-1-1', '拨打 2-1-1'),
      L('tel:988', 'Call or text 9-8-8 (crisis line)', 'Llamar o enviar texto al 9-8-8', '撥打或發簡訊 9-8-8', '拨打或发短信 9-8-8'),
      L('tel:5105773500', 'Adult Protective Services (24 hours)', 'Protección para Adultos (24 horas)', '成人保護服務（24 小時）', '成人保护服务（24 小时）'),
      L('/buddies/', 'Buddies and blocks', 'Compañeros y bloques', '鄰里夥伴', '邻里伙伴'),
      L('/resources/', 'Resources and free advice', 'Recursos y asesoría gratis', '資源與免費諮詢', '资源与免费咨询'),
    ],
  },
  {
    id: 'utility', kw: ['utility', 'utilities', 'bill*', 'water bill', 'gas bill', 'electric bill', 'overcharg*', 'submeter*', 'sub meter', 'meter*', 'master meter', 'factura*', 'agua', 'medidor*', '水費', '水费', '電費', '电费', '帳單', '账单'],
    answer: T("If a water, gas or electric bill looks wrong, you have the right to ask how it was worked out. Our guide explains what every bill must show, gives a letter you can copy, and lists who to call (state housing department, the Public Utilities Commission, legal aid). Pay the bill in full and in writing \"under protest\" while you ask, and keep copies. This is general information, not legal advice.", "Si una factura de agua, gas o electricidad parece incorrecta, tiene derecho a preguntar cómo se calculó. Nuestra guía explica qué debe mostrar cada factura, ofrece una carta para copiar y enumera a quién llamar. Pague la factura completa y por escrito \"bajo protesta\" mientras pregunta, y guarde copias. Es información general, no asesoría legal.", "If a water, gas or electric bill looks wrong, you have the right to ask how it was worked out. Our guide explains what every bill must show, gives a letter you can copy, and lists who to call (state housing department, the Public Utilities Commission, legal aid). Pay the bill in full and in writing \"under protest\" while you ask, and keep copies. This is general information, not legal advice.", "If a water, gas or electric bill looks wrong, you have the right to ask how it was worked out. Our guide explains what every bill must show, gives a letter you can copy, and lists who to call (state housing department, the Public Utilities Commission, legal aid). Pay the bill in full and in writing \"under protest\" while you ask, and keep copies. This is general information, not legal advice."),
    links: [L('/utility-bills-your-rights/', 'Utility bills guide and letter', 'Guía de facturas y carta', '帳單指南與範本信', '账单指南与范本信'), L('/resources/', 'Free legal advice', 'Asesoría legal gratis', '免費法律諮詢', '免费法律咨询')],
  },
  {
    id: 'buddies', kw: ['buddy', 'buddies', 'neighbor*', 'neighbour*', 'friend*', 'check on me', 'check on', 'block captain*', 'companion*', 'company', 'vecino*', 'amigo*', 'compania', '鄰居', '邻居', '朋友', '夥伴', '伙伴'],
    answer: T("A buddy is one neighbor you agree to check on, and who checks on you: a daily sign like opening the blinds, swapped phone numbers, and a short emergency card. A block is six to ten nearby homes that look out for each other after a disaster. If you would like help finding a buddy, write to missionbaynews@gmail.com. We only introduce two neighbors when both say yes.", "Un compañero es un vecino con quien acuerda estar pendiente el uno del otro: una señal diaria como abrir las persianas, números de teléfono y una tarjeta de emergencia. Un bloque son de seis a diez casas cercanas que se cuidan después de un desastre. Si quiere ayuda para encontrar compañero, escriba a missionbaynews@gmail.com. Solo presentamos a dos vecinos si ambos dicen que sí.", "A buddy is one neighbor you agree to check on, and who checks on you: a daily sign like opening the blinds, swapped phone numbers, and a short emergency card. A block is six to ten nearby homes that look out for each other after a disaster. If you would like help finding a buddy, write to missionbaynews@gmail.com. We only introduce two neighbors when both say yes.", "A buddy is one neighbor you agree to check on, and who checks on you: a daily sign like opening the blinds, swapped phone numbers, and a short emergency card. A block is six to ten nearby homes that look out for each other after a disaster. If you would like help finding a buddy, write to missionbaynews@gmail.com. We only introduce two neighbors when both say yes."),
    links: [L('/buddies/', 'Buddies and blocks', 'Compañeros y bloques', '鄰里夥伴', '邻里伙伴'), L('/neighbors-connect/', 'Meet your neighbors', 'Conozca a sus vecinos', '認識鄰居', '认识邻居')],
  },
  {
    id: 'tides', kw: ['tide*', 'king tide*', 'high tide*', 'weather', 'forecast*', 'alert*', 'wind', 'flood watch', 'sea level', 'marea*', 'clima', 'pronostico', '潮', '天氣', '天气'],
    answer: T("The home page shows live National Weather Service alerts for our area and the next high and low tides (from the Oakland Inner Harbor station a few miles away). Our flood guide explains what a Flood Watch or king tide means for Mission Bay. If you have seen flooding in the park, you can tell us.", "La página de inicio muestra alertas en vivo del Servicio Meteorológico Nacional y las próximas mareas. Nuestra guía de inundaciones explica qué significa un aviso de inundación o una marea alta para Mission Bay. Si vio una inundación en el parque, puede contárnoslo.", "The home page shows live National Weather Service alerts for our area and the next high and low tides (from the Oakland Inner Harbor station a few miles away). Our flood guide explains what a Flood Watch or king tide means for Mission Bay. If you have seen flooding in the park, you can tell us.", "The home page shows live National Weather Service alerts for our area and the next high and low tides (from the Oakland Inner Harbor station a few miles away). Our flood guide explains what a Flood Watch or king tide means for Mission Bay. If you have seen flooding in the park, you can tell us."),
    links: [L('/#now-h', 'Live alerts and tides', 'Alertas y mareas en vivo', '即時警報與潮汐', '实时警报与潮汐'), L('/emergency-plans/flood-and-storm-plan/', 'Flood and storm plan', 'Plan de inundaciones y tormentas', '洪水與風暴計畫', '洪水与风暴计划'), L('/storm-reports/', 'Share your storm story', 'Cuente su experiencia', '分享您的風暴經歷', '分享您的风暴经历')],
  },
  {
    id: 'stormreport', kw: ['report flooding', 'storm story', 'storm report*', 'saw flooding', 'flooded', 'water in', 'damage'],
    answer: T("Thank you for telling us. Write when it happened, what you saw and roughly where in the park (no space numbers please). You choose whether we keep it private or use it in a story without your name.", "Gracias por contarnos. Escriba cuándo ocurrió, qué vio y más o menos dónde en el parque (sin números de espacio). Usted decide si lo guardamos en privado o lo usamos en un artículo sin su nombre.", "Thank you for telling us. Write when it happened, what you saw and roughly where in the park (no space numbers please). You choose whether we keep it private or use it in a story without your name.", "Thank you for telling us. Write when it happened, what you saw and roughly where in the park (no space numbers please). You choose whether we keep it private or use it in a story without your name."),
    links: [L('/storm-reports/', 'Share your storm story', 'Cuente su experiencia', '分享您的風暴經歷', '分享您的风暴经历')],
  },
  {
    id: 'sponsor', kw: ['sponsor*', 'advertis*', 'ad rates', 'rate card', 'my business', 'patrocin*', 'anunci*', '贊助', '赞助'],
    answer: T("Local businesses can sponsor the Mission Bay News website. Sponsor messages are always marked \"Sponsored\" and sponsors never decide what we write. The printed newsletter is published separately, so ask its publisher about ads there.", "Los negocios locales pueden patrocinar el sitio web de Mission Bay News. Los mensajes de patrocinadores siempre están marcados como \"Sponsored\" y no deciden lo que escribimos. El boletín impreso se publica por separado.", "Local businesses can sponsor the Mission Bay News website. Sponsor messages are always marked \"Sponsored\" and sponsors never decide what we write. The printed newsletter is published separately, so ask its publisher about ads there.", "Local businesses can sponsor the Mission Bay News website. Sponsor messages are always marked \"Sponsored\" and sponsors never decide what we write. The printed newsletter is published separately, so ask its publisher about ads there."),
    links: [L('/sponsor/', 'Advertise on this website', 'Anunciarse en este sitio', '在本網站刊登廣告', '在本网站刊登广告')],
  },
  {
    id: 'subscribe', kw: ['subscribe*', 'email list', 'mailing list', 'updates by email', 'suscrib*', '訂閱', '订阅'],
    answer: T("You can join our short email list and get a note when new stories, safety information and resources are posted. Your email is used only for that and never shared.", "Puede unirse a nuestra lista de correo y recibir una nota cuando publiquemos nuevas historias e información de seguridad. Su correo se usa solo para eso y nunca se comparte.", "You can join our short email list and get a note when new stories, safety information and resources are posted. Your email is used only for that and never shared.", "You can join our short email list and get a note when new stories, safety information and resources are posted. Your email is used only for that and never shared."),
    links: [L('/subscribe/', 'Join the email list', 'Unirse a la lista', '加入電郵名單', '加入电邮名单')],
  },
  {
    id: 'scam', kw: ['someone called', 'called me', 'calling me', 'medicare', 'scam*', 'fraud*', 'phishing', 'suspicious', 'fake call', 'fake email', 'gift card*', 'medicare call', 'social security call', 'irs', 'got a call', 'text message from', 'estafa*', 'fraude*', 'sospechos*', '詐騙', '诈骗'],
    answer: T("Be careful with unexpected calls, texts and emails. Real government offices (Medicare, Social Security, the IRS) do not call to demand money, gift cards or your account numbers. Never share a code sent to your phone, and never pay with gift cards, wire transfers or cryptocurrency for someone who contacted you. Hang up, then call the real number yourself, or ask a trusted neighbor. To report it: reportfraud.ftc.gov, or the National Elder Fraud Hotline at 1-833-372-8311. If you already paid or shared a password, call your bank right away.", "Tenga cuidado con llamadas, mensajes y correos inesperados. Las oficinas del gobierno (Medicare, Seguro Social, el IRS) no llaman para exigir dinero, tarjetas de regalo ni números de cuenta. Nunca comparta un código enviado a su teléfono ni pague con tarjetas de regalo, transferencias o criptomonedas. Cuelgue y llame usted mismo al número oficial. Para denunciar: reportfraud.ftc.gov o la línea nacional contra el fraude a personas mayores, 1-833-372-8311. Si ya pagó o compartió una contraseña, llame a su banco de inmediato.", "Be careful with unexpected calls, texts and emails. Real government offices (Medicare, Social Security, the IRS) do not call to demand money, gift cards or your account numbers. Never share a code sent to your phone, and never pay with gift cards, wire transfers or cryptocurrency for someone who contacted you. Hang up, then call the real number yourself, or ask a trusted neighbor. To report it: reportfraud.ftc.gov, or the National Elder Fraud Hotline at 1-833-372-8311. If you already paid or shared a password, call your bank right away.", "Be careful with unexpected calls, texts and emails. Real government offices (Medicare, Social Security, the IRS) do not call to demand money, gift cards or your account numbers. Never share a code sent to your phone, and never pay with gift cards, wire transfers or cryptocurrency for someone who contacted you. Hang up, then call the real number yourself, or ask a trusted neighbor. To report it: reportfraud.ftc.gov, or the National Elder Fraud Hotline at 1-833-372-8311. If you already paid or shared a password, call your bank right away."),
    links: [L('https://reportfraud.ftc.gov', 'Report a scam (FTC)', 'Denunciar una estafa (FTC)', '舉報詐騙 (FTC)', '举报诈骗 (FTC)'), L('tel:18333728311', 'Elder Fraud Hotline 1-833-372-8311', 'Línea contra el fraude 1-833-372-8311', '長者詐騙專線', '长者诈骗专线')],
  },
  {
    id: 'techhelp', kw: ['computer', 'laptop', 'phone', 'iphone', 'android', 'ipad', 'tablet', 'wifi', 'wi fi', 'internet', 'password*', 'zoom', 'video call', 'email', 'printer', 'print', 'app', 'update', 'screen', 'keyboard', 'mouse', 'tech', 'computadora', 'telefono', 'contrasena', '電腦', '电脑', '手機', '手机'],
    answer: T("Basic tech help: To make text bigger on this website, use the A buttons at the top of the page. On a phone, you can usually make text larger in Settings under Display or Accessibility. For passwords, a few unrelated words strung together (like \"purple kettle river sunrise\") are easy to remember and hard to guess. Keep phones and computers updated, and never give your password or a phone code to anyone who calls you. For a Zoom meeting, tap the link you were sent and allow the microphone and camera. For hands-on help, ask at your local library or senior center, or ask a trusted neighbor or family member to sit with you. If you have a tech question we did not answer, write to missionbaynews@gmail.com and we will try to help.", "Ayuda básica: para agrandar el texto en este sitio, use los botones A en la parte superior. En un teléfono, normalmente puede agrandar el texto en Ajustes, en Pantalla o Accesibilidad. Para contraseñas, varias palabras sin relación son fáciles de recordar y difíciles de adivinar. Mantenga sus dispositivos actualizados y nunca dé su contraseña ni un código a quien le llame. Para ayuda en persona, pregunte en la biblioteca o el centro de personas mayores, o pida a un vecino o familiar de confianza. Si tiene otra pregunta, escriba a missionbaynews@gmail.com.", "Basic tech help: To make text bigger on this website, use the A buttons at the top of the page. On a phone, you can usually make text larger in Settings under Display or Accessibility. For passwords, a few unrelated words strung together (like \"purple kettle river sunrise\") are easy to remember and hard to guess. Keep phones and computers updated, and never give your password or a phone code to anyone who calls you. For a Zoom meeting, tap the link you were sent and allow the microphone and camera. For hands-on help, ask at your local library or senior center, or ask a trusted neighbor or family member to sit with you. If you have a tech question we did not answer, write to missionbaynews@gmail.com and we will try to help.", "Basic tech help: To make text bigger on this website, use the A buttons at the top of the page. On a phone, you can usually make text larger in Settings under Display or Accessibility. For passwords, a few unrelated words strung together (like \"purple kettle river sunrise\") are easy to remember and hard to guess. Keep phones and computers updated, and never give your password or a phone code to anyone who calls you. For a Zoom meeting, tap the link you were sent and allow the microphone and camera. For hands-on help, ask at your local library or senior center, or ask a trusted neighbor or family member to sit with you. If you have a tech question we did not answer, write to missionbaynews@gmail.com and we will try to help."),
    links: [L('/resources/', 'Resources and senior centers', 'Recursos y centros para mayores', '資源與長者中心', '资源与长者中心'), L('/contact/', 'Ask the editor', 'Preguntar a la editora', '詢問編輯', '询问编辑')],
  },
  {
    id: 'askboard', kw: ['forum', 'discussion', 'discussion board', 'ask a question', 'ask the neighbors', 'q&a', 'questions and answers', 'foro', '論壇', '论坛'],
    answer: T('We have a moderated question and answer board. You do not need to register, and your name is never shown. Send a question to missionbaynews@gmail.com. The editor checks each question and answer before posting, so it stays safe for everyone.', 'Tenemos un tablero de preguntas y respuestas moderado. No necesita registrarse y su nombre nunca se muestra. Envíe su pregunta a missionbaynews@gmail.com. La editora revisa todo antes de publicar.', 'We have a moderated question and answer board. You do not need to register, and your name is never shown. Send a question to missionbaynews@gmail.com.', 'We have a moderated question and answer board. You do not need to register, and your name is never shown. Send a question to missionbaynews@gmail.com.'),
    links: [L('/ask-neighbors/', 'Ask the neighbors', 'Pregunte a los vecinos', '詢問鄰居', '询问邻居')],
  },
  {
    id: 'ice', kw: ['ice agent', 'ice agents', 'ice raid', 'ice came', 'ice is', 'ice at', 'immigration', 'immigrant*', 'deport*', 'migra', 'inmigra*', 'redada*', 'warrant*', '移民', '入境', '驅逐', '驱逐'],
    answer: T("If immigration agents (ICE) come to your door: you do not have to open it. Ask them to slide a warrant under the door. A warrant signed by a judge is different from an ICE form signed by an officer, and an ICE form does not let them into your home. You have the right to stay silent, to ask for a lawyer, and not to sign anything. Do not lie and do not resist. To report ICE activity or get free legal help in Alameda County, call the hotline at (510) 241-4011 (6 AM to 6 PM). In danger, call 911. Our page explains more. This is general information, not legal advice.", "Si agentes de inmigración (ICE) llegan a su puerta: no tiene que abrir. Pídales que pasen una orden por debajo de la puerta. Una orden firmada por un juez es distinta de un formulario de ICE firmado por un oficial, y ese formulario no les permite entrar a su casa. Tiene derecho a guardar silencio, a pedir un abogado y a no firmar nada. No mienta ni se resista. Para reportar actividad de ICE u obtener ayuda legal gratuita en el condado de Alameda, llame a la línea al (510) 241-4011 (6 AM a 6 PM). Si está en peligro, llame al 911. Esto es información general, no asesoría legal.", "If immigration agents (ICE) come to your door: you do not have to open it. Ask them to slide a warrant under the door. A warrant signed by a judge is different from an ICE form signed by an officer, and an ICE form does not let them into your home. You have the right to stay silent, to ask for a lawyer, and not to sign anything. Do not lie and do not resist. To report ICE activity or get free legal help in Alameda County, call the hotline at (510) 241-4011 (6 AM to 6 PM). In danger, call 911. Our page explains more. This is general information, not legal advice.", "If immigration agents (ICE) come to your door: you do not have to open it. Ask them to slide a warrant under the door. A warrant signed by a judge is different from an ICE form signed by an officer, and an ICE form does not let them into your home. You have the right to stay silent, to ask for a lawyer, and not to sign anything. Do not lie and do not resist. To report ICE activity or get free legal help in Alameda County, call the hotline at (510) 241-4011 (6 AM to 6 PM). In danger, call 911. Our page explains more. This is general information, not legal advice."),
    links: [L('/immigration-agents/', 'If immigration agents come', 'Si llegan agentes de inmigración', '移民人員上門怎麼辦', '移民人员上门怎么办'), L('tel:15102414011', 'Hotline (510) 241-4011', 'Línea (510) 241-4011', '熱線 (510) 241-4011', '热线 (510) 241-4011')],
  },
];
