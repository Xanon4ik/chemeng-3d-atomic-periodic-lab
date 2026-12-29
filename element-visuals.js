// =========================================================================
// ChemEng 3D — Real-Life Element Appearance System (element-visuals.js)
// Combines generated macro specimen PNGs (assets/elements/<Sym>.png) with
// accurate procedural studio SVGs for ALL 118 elements (zero broken images!)
// =========================================================================

// Elements with photorealistic generated studio images in assets/elements/<Sym>.jpg
window.GENERATED_IMAGE_ELEMENTS = new Set([
  'H', 'Hg', 'Br', 'S'
]);

// Curated real-world visual descriptors per element family/symbol
const VISUAL_OVERRIDES = {
  H:  { kind: 'gasTube', c1: '#F6B8FF', c2: '#C84DFF', desc: { en: 'Colorless gas; lavender-pink glow in discharge tube', ru: 'Бесцветный газ; сиренево-розовое свечение в разрядной трубке', zh: '无色气体；放电管中发出淡紫粉色辉光' } },
  He: { kind: 'gasTube', c1: '#FFE2B8', c2: '#FF9852', desc: { en: 'Colorless noble gas; peach-gold discharge glow', ru: 'Бесцветный благородный газ; персиково-золотое свечение', zh: '无色稀有气体；放电管呈桃金色辉光' } },
  Ne: { kind: 'gasTube', c1: '#FF9E6E', c2: '#FF2E1F', desc: { en: 'Colorless gas; blazing orange-red neon glow', ru: 'Бесцветный газ; яркое оранжево-красное свечение', zh: '无色气体；炽热的橙红色霓虹辉光' } },
  Ar: { kind: 'gasTube', c1: '#C5B8FF', c2: '#6347FF', desc: { en: 'Colorless noble gas; violet-blue discharge glow', ru: 'Бесцветный газ; сине-фиолетовое свечение', zh: '无色稀有气体；蓝紫色放电辉光' } },
  Kr: { kind: 'gasTube', c1: '#EAF4FF', c2: '#A8B8FF', desc: { en: 'Colorless gas; bright icy-white discharge glow', ru: 'Бесцветный газ; бело-голубое свечение', zh: '无色气体；明亮的冷白蓝色辉光' } },
  Xe: { kind: 'gasTube', c1: '#B5E8FF', c2: '#2B8BFF', desc: { en: 'Colorless dense gas; vivid electric-blue glow', ru: 'Плотный бесцветный газ; ярко-синее свечение', zh: '高密度无色气体；电蓝色辉光' } },
  Rn: { kind: 'gasTube', c1: '#FFD1DC', c2: '#FF4060', desc: { en: 'Colorless heavy radioactive gas (sealed ampoule)', ru: 'Тяжёлый радиоактивный бесцветный газ', zh: '重放射性无色气体（密封安瓿）' } },
  N:  { kind: 'gasTube', c1: '#D5D8FF', c2: '#7D6BFF', desc: { en: 'Colorless gas; lilac-blue plasma discharge', ru: 'Бесцветный газ; сиренево-синий разряд', zh: '无色气体；淡紫蓝色等离子辉光' } },
  O:  { kind: 'gasTube', c1: '#D6F5FF', c2: '#5BC8FA', desc: { en: 'Colorless gas; pale sky-blue liquid/discharge tint', ru: 'Бесцветный газ; бледно-голубой оттенок', zh: '无色气体；淡天蓝色液态/放电光' } },
  F:  { kind: 'gasAmpoule', c1: '#F4FFBA', c2: '#C8E64C', desc: { en: 'Pale yellow-green highly reactive gas', ru: 'Бледно-жёлто-зелёный активный газ', zh: '淡黄绿色高活性气体' } },
  Cl: { kind: 'gasAmpoule', c1: '#DEFF91', c2: '#89D632', desc: { en: 'Yellow-green pungent gas in sealed glass', ru: 'Жёлто-зелёный газ в запаянной ампуле', zh: '黄绿色刺激性气体（密封安瓿）' } },
  Br: { kind: 'liquidAmpoule', c1: '#B84018', c2: '#4A0F04', desc: { en: 'Deep red-brown fuming liquid at STP', ru: 'Тёмно-бурая дымящая жидкость при н.у.', zh: '常温下深红棕色发烟液体' } },
  Hg: { kind: 'liquidPool', c1: '#FFFFFF', c2: '#8D99A6', desc: { en: 'Heavy mirror-silver liquid metal at STP', ru: 'Тяжёлый зеркально-серебристый жидкий металл', zh: '常温下唯一的银色镜面液态金属' } },
  Au: { kind: 'metal', c1: '#FFE97D', c2: '#C48A08', desc: { en: 'Lustrous bright yellow precious metal', ru: 'Блестящий ярко-жёлтый благородный металл', zh: '耀眼金黄色贵金属' } },
  Cu: { kind: 'metal', c1: '#FFA07A', c2: '#A84822', desc: { en: 'Warm reddish-orange ductile metal', ru: 'Тёплый красновато-медный металл', zh: '暖红橙色延展性金属' } },
  S:  { kind: 'crystal', c1: '#FFF275', c2: '#D4A800', desc: { en: 'Bright lemon-yellow orthorhombic crystals', ru: 'Ярко-жёлтые ромбические кристаллы', zh: '亮柠檬黄色斜方晶体' } },
  I:  { kind: 'crystal', c1: '#9F6CFF', c2: '#23133D', desc: { en: 'Dark lustrous gray-violet crystals with purple vapor', ru: 'Тёмно-фиолетовые блестящие кристаллы', zh: '深紫黑色金属光泽晶体' } },
  P:  { kind: 'crystal', c1: '#FF7060', c2: '#8C1F1A', desc: { en: 'Red-brown powder / waxy solid allotropes', ru: 'Красно-бурый или воскообразный фосфор', zh: '红棕色粉末/蜡状固体同素异形体' } },
  C:  { kind: 'crystal', c1: '#A8B2C1', c2: '#1C222D', desc: { en: 'Dark graphite layers or transparent diamond crystal', ru: 'Тёмный графит или прозрачный алмаз', zh: '深色石墨片层或透明金刚石晶体' } },
  Bi: { kind: 'crystal', c1: '#6EE7B7', c2: '#A855F7', desc: { en: 'Silvery metal forming iridescent hopper crystals', ru: 'Серебристый металл с радужными кристаллами', zh: '银白色金属，可长出虹彩阶梯晶体' } },
  Cs: { kind: 'metalAmpoule', c1: '#FFEFA8', c2: '#C79B2E', desc: { en: 'Pale silvery-gold soft metal in sealed ampoule', ru: 'Бледно-золотистый мягкий металл в ампуле', zh: '淡金黄色软金属（密封安瓿）' } },
  Rb: { kind: 'metalAmpoule', c1: '#ECEFF1', c2: '#8E99A2', desc: { en: 'Silvery-white reactive metal under argon', ru: 'Серебристо-белый активный металл под аргоном', zh: '银白色高活性金属（氩气保护）' } },
  Na: { kind: 'metalAmpoule', c1: '#F1F5F9', c2: '#94A3B8', desc: { en: 'Soft silvery metal stored under mineral oil', ru: 'Мягкий серебристый металл в минеральном масле', zh: '柔软银白色金属，浸存于矿物油中' } },
  K:  { kind: 'metalAmpoule', c1: '#E2E8F0', c2: '#7A8694', desc: { en: 'Silvery-gray reactive metal in sealed oil vial', ru: 'Серебристо-серый активный металл в ампуле', zh: '银灰色活泼金属，密封保存' } },
  Li: { kind: 'metalAmpoule', c1: '#E8EDF2', c2: '#64748B', desc: { en: 'Lightest silvery-gray metal stored in oil', ru: 'Самый лёгкий серебристый металл', zh: '最轻的银灰色金属，油封保存' } },
  Fr: { kind: 'radioVial', c1: '#FFE082', c2: '#E65100', desc: { en: 'Extremely rare short-lived radioactive alkali metal', ru: 'Крайне редкий радиоактивный щелочной металл', zh: '极罕见的短寿命放射性碱金属' } },
  U:  { kind: 'metal', c1: '#B0BEC5', c2: '#37474F', desc: { en: 'Dense silvery-gray weakly radioactive actinide metal', ru: 'Плотный серебристо-серый металл', zh: '高密度银灰色弱放射性金属' } },
  Se: { kind: 'crystal', c1: '#9E9E9E', c2: '#3E2723', desc: { en: 'Metallic gray-black brittle crystalline solid', ru: 'Серо-чёрные хрупкие кристаллы', zh: '灰黑色脆性金属光泽晶体' } },
  B:  { kind: 'crystal', c1: '#78909C', c2: '#1C262B', desc: { en: 'Hard dark-gray crystalline metalloid chunks', ru: 'Тёмно-серые твёрдые кристаллы металлоида', zh: '深灰色坚硬类金属晶体块' } },
  Os: { kind: 'metal', c1: '#B8D4E8', c2: '#3A506B', desc: { en: 'Dense bluish-white crystalline metal', ru: 'Плотный голубовато-белый металл', zh: '最致密的蓝白色金属晶体' } },
  Ir: { kind: 'metal', c1: '#EDF2F7', c2: '#64748B', desc: { en: 'Silvery-white ultra-dense corrosion-proof metal', ru: 'Серебристо-белый сверхплотный металл', zh: '银白色超高密度耐蚀贵金属' } },
  Pt: { kind: 'metal', c1: '#F1F5F9', c2: '#7C8794', desc: { en: 'Dense malleable silvery-white noble metal', ru: 'Плотный ковкий серебристо-белый металл', zh: '致密有延展性的银白色贵金属' } },
  Ag: { kind: 'metal', c1: '#FFFFFF', c2: '#9AA5B1', desc: { en: 'Lustrous bright white metallic sheen', ru: 'Ярко-белый зеркальный благородный металл', zh: '明亮洁白镜面光泽贵金属' } },
  Fe: { kind: 'metal', c1: '#CFD8DC', c2: '#455A64', desc: { en: 'Lustrous metallic gray ingot/crystals', ru: 'Серый металлический слиток', zh: '灰白色金属光泽块体' } },
  Si: { kind: 'crystal', c1: '#94A3B8', c2: '#1E293B', desc: { en: 'Blue-gray crystalline wafer & semiconductor chunk', ru: 'Сине-серый кристаллический кремний', zh: '蓝灰色金属光泽单晶硅片' } },
  Ti: { kind: 'metal', c1: '#DCE3E8', c2: '#606F7B', desc: { en: 'Light strong silvery-gray metallic sponge/ingot', ru: 'Лёгкий прочный серебристо-серый металл', zh: '轻质高强银灰色金属' } },
  Co: { kind: 'metal', c1: '#BCCCE0', c2: '#4A5D7A', desc: { en: 'Hard bluish-silver ferromagnetic metal', ru: 'Твёрдый голубовато-серебристый металл', zh: '坚硬带蓝调银灰色金属' } },
  Ni: { kind: 'metal', c1: '#EAE5D9', c2: '#78716C', desc: { en: 'Silvery-white metal with faint golden tinge', ru: 'Серебристо-белый металл с лёгким золотистым оттенком', zh: '带微弱金黄调的银白色金属' } },
  Zn: { kind: 'metal', c1: '#D6E0EB', c2: '#6B7A8C', desc: { en: 'Bluish-pale gray crystalline metal', ru: 'Голубовато-серый кристаллический металл', zh: '淡蓝灰色晶体金属' } },
};

function getVisualSpec(el) {
  if (VISUAL_OVERRIDES[el.symbol]) return VISUAL_OVERRIDES[el.symbol];
  if (el.number >= 93) {
    return {
      kind: 'radioVial',
      c1: el.number >= 104 ? '#A78BFA' : '#7DD3FC',
      c2: el.number >= 104 ? '#4C1D95' : '#1E3A8A',
      desc: {
        en: 'Synthetic radioactive element (trace atoms / containment vial)',
        ru: 'Синтетический радиоактивный элемент (защитная капсула)',
        zh: '人工合成放射性元素（微量密封容器示意）',
      },
    };
  }
  if (el.phase === 'gas') {
    return { kind: 'gasTube', c1: '#E0F2FE', c2: '#38BDF8', desc: { en: 'Colorless gas at STP (sealed glass tube)', ru: 'Бесцветный газ при н.у.', zh: '常温常压无色气体' } };
  }
  if (el.phase === 'liquid') {
    return { kind: 'liquidAmpoule', c1: '#4ADE80', c2: '#065F46', desc: { en: 'Liquid element at STP', ru: 'Жидкий элемент при н.у.', zh: '常温液态元素' } };
  }
  if (el.category === 'Alkali Metal') {
    return { kind: 'metalAmpoule', c1: '#E5E7EB', c2: '#6B7280', desc: { en: 'Soft silvery reactive metal in sealed oil ampoule', ru: 'Мягкий серебристый активный металл', zh: '柔软银白色活泼金属（密封保存）' } };
  }
  if (el.category === 'Lanthanide' || el.category === 'Actinide') {
    return { kind: 'metal', c1: '#E2E8F0', c2: '#526071', desc: { en: 'Silvery-gray rare-earth / f-block metallic specimen', ru: 'Серебристо-серый редкоземельный металл', zh: '银灰色稀土/f区金属标本' } };
  }
  if (el.category === 'Metalloid' || el.category === 'Nonmetal') {
    return { kind: 'crystal', c1: '#CBD5E1', c2: '#334155', desc: { en: 'Crystalline solid specimen', ru: 'Кристаллическое твёрдое вещество', zh: '晶体固体标本' } };
  }
  // Slight organic metallic tint variation per element Z
  const tintMap = ['#F1F5F9', '#E5E7EB', '#DCE3EA', '#EAE6DC', '#D8E1EC'];
  const c1 = tintMap[el.number % tintMap.length];
  return {
    kind: 'metal',
    c1,
    c2: '#4B5563',
    desc: {
      en: 'Lustrous silvery-gray solid metal at STP',
      ru: 'Блестящий серебристо-серый металл при н.у.',
      zh: '常温常压下具有金属光泽的银灰色固体',
    },
  };
}

// Generate crisp studio-lit SVG Data URI for any element (fallback or primary)
window.getElementSVGDataURI = function (el) {
  const spec = getVisualSpec(el);
  const gid = `g${el.number}`;
  let art = '';

  if (spec.kind === 'gasTube') {
    art = `
      <ellipse cx="100" cy="84" rx="82" ry="28" fill="${spec.c2}" opacity="0.22"/>
      <rect x="20" y="64" width="160" height="40" rx="20" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.34)" stroke-width="2"/>
      <rect x="26" y="70" width="148" height="28" rx="14" fill="url(#${gid}a)"/>
      <rect x="36" y="75" width="128" height="7" rx="3.5" fill="rgba(255,255,255,0.55)"/>
      <rect x="14" y="60" width="18" height="48" rx="4" fill="#334155" stroke="#94A3B8" stroke-width="1"/>
      <rect x="168" y="60" width="18" height="48" rx="4" fill="#334155" stroke="#94A3B8" stroke-width="1"/>
      <circle cx="100" cy="84" r="14" fill="#FFFFFF" opacity="0.28"/>`;
  } else if (spec.kind === 'gasAmpoule' || spec.kind === 'liquidAmpoule') {
    const isLiq = spec.kind === 'liquidAmpoule';
    art = `
      <ellipse cx="100" cy="116" rx="58" ry="18" fill="${spec.c2}" opacity="0.28"/>
      <path d="M84 22 L116 22 L116 48 Q138 66 138 96 A38 38 0 0 1 62 96 Q62 66 84 48 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.38)" stroke-width="2"/>
      <path d="${isLiq ? 'M64 90 Q100 84 136 90 A36 36 0 0 1 64 90 Z' : 'M65 88 Q65 64 86 50 L114 50 Q135 64 135 88 A36 36 0 0 1 65 88 Z'}" fill="url(#${gid}a)"/>
      ${isLiq ? `<ellipse cx="100" cy="90" rx="36" ry="7" fill="${spec.c1}" opacity="0.7"/>` : ''}
      <path d="M76 68 Q68 82 72 104" stroke="rgba(255,255,255,0.55)" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="82" y="18" width="36" height="8" rx="3" fill="#475569"/>`;
  } else if (spec.kind === 'liquidPool') {
    art = `
      <ellipse cx="100" cy="108" rx="70" ry="26" fill="rgba(255,255,255,0.12)"/>
      <ellipse cx="100" cy="96" rx="58" ry="26" fill="url(#${gid}a)" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      <ellipse cx="82" cy="88" rx="22" ry="8" fill="#FFFFFF" opacity="0.72"/>
      <circle cx="144" cy="106" r="10" fill="url(#${gid}a)"/>
      <circle cx="141" cy="103" r="3" fill="#FFFFFF" opacity="0.8"/>`;
  } else if (spec.kind === 'crystal') {
    art = `
      <ellipse cx="100" cy="126" rx="58" ry="14" fill="${spec.c1}" opacity="0.16"/>
      <polygon points="100,26 138,62 126,120 74,120 62,62" fill="url(#${gid}a)" stroke="rgba(255,255,255,0.45)" stroke-width="1.4"/>
      <polygon points="100,26 138,62 100,82" fill="rgba(255,255,255,0.28)"/>
      <polygon points="62,62 100,82 74,120" fill="rgba(0,0,0,0.28)"/>
      <polygon points="130,80 156,94 146,122 118,120" fill="url(#${gid}a)" stroke="rgba(255,255,255,0.32)" stroke-width="1"/>
      <polygon points="66,76 42,92 52,122 82,122" fill="url(#${gid}a)" opacity="0.85" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>`;
  } else if (spec.kind === 'metalAmpoule') {
    art = `
      <ellipse cx="100" cy="126" rx="46" ry="12" fill="rgba(255,255,255,0.08)"/>
      <rect x="66" y="24" width="68" height="104" rx="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.32)" stroke-width="2"/>
      <rect x="70" y="54" width="60" height="70" rx="14" fill="rgba(255,220,120,0.12)"/>
      <polygon points="80,82 116,74 122,110 78,116" fill="url(#${gid}a)" stroke="rgba(255,255,255,0.45)" stroke-width="1.2"/>
      <rect x="74" y="34" width="7" height="74" rx="3.5" fill="rgba(255,255,255,0.38)"/>
      <rect x="64" y="18" width="72" height="12" rx="4" fill="#334155"/>`;
  } else if (spec.kind === 'radioVial') {
    art = `
      <circle cx="100" cy="80" r="56" fill="${spec.c1}" opacity="0.18"/>
      <rect x="64" y="26" width="72" height="104" rx="14" fill="rgba(10,14,24,0.85)" stroke="${spec.c1}" stroke-width="2"/>
      <circle cx="100" cy="78" r="24" fill="url(#${gid}a)"/>
      <circle cx="100" cy="78" r="32" fill="none" stroke="${spec.c1}" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.7"/>
      <rect x="60" y="22" width="80" height="12" rx="3" fill="#1E293B" stroke="#64748B" stroke-width="1"/>
      <rect x="60" y="122" width="80" height="12" rx="3" fill="#1E293B" stroke="#64748B" stroke-width="1"/>`;
  } else {
    // Classic brushed metallic ingot/specimen
    art = `
      <ellipse cx="100" cy="126" rx="68" ry="14" fill="${spec.c1}" opacity="0.14"/>
      <polygon points="48,54 134,42 162,76 76,94" fill="${spec.c1}" opacity="0.92" stroke="rgba(255,255,255,0.65)" stroke-width="1.3"/>
      <polygon points="48,54 76,94 76,124 44,86" fill="url(#${gid}a)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
      <polygon points="76,94 162,76 158,108 76,124" fill="${spec.c2}" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
      <line x1="68" y1="62" x2="128" y2="54" stroke="#FFFFFF" stroke-width="2" opacity="0.55"/>`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 156">
    <defs>
      <radialGradient id="${gid}bg" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#141C2B"/>
        <stop offset="100%" stop-color="#030508"/>
      </radialGradient>
      <linearGradient id="${gid}a" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${spec.c1}"/>
        <stop offset="100%" stop-color="${spec.c2}"/>
      </linearGradient>
    </defs>
    <rect width="200" height="156" fill="url(#${gid}bg)"/>
    ${art}
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

window.getElementAppearance = function (el, lang) {
  const spec = getVisualSpec(el);
  const desc = (spec.desc && (spec.desc[lang] || spec.desc.en)) || el.phase;
  const hasPhoto = window.GENERATED_IMAGE_ELEMENTS.has(el.symbol);
  return {
    imgSrc: hasPhoto ? `assets/elements/${el.symbol}.jpg` : `assets/elements/${el.symbol}.svg`,
    fallbackSrc: window.getElementSVGDataURI(el),
    hasPhoto,
    desc,
  };
};
