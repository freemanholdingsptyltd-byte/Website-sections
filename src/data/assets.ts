export type AssetCategory =
  | 'all'
  | 'people-ui'
  | 'vector-ui'
  | 'design-elements';

export type PreviewBackdrop = 'checker' | 'light' | 'dark' | 'indigo';

export interface SvgAssetItem {
  id: string;
  title: string;
  category: Exclude<AssetCategory, 'all'>;
  categoryLabel: string;
  description: string;
  dimensions: string;
  formatNote: string;
  hasCutout: boolean;
  cutoutPath?: string;
  cutoutFilename?: string;
  featured?: boolean;
  supportsLayers?: boolean;
  layerLabels?: {
    backdrop: string;
    ui: string;
    person: string;
  };
  jsxSnippet: string;
  svgCode: string;
}

export const CUTOUT_FILES = [
  {
    id: 'cutout-man-phone',
    name: 'Australian Man on Phone (3D)',
    detail: 'Sage overshirt · Matte 3D PNG · 617 × 1125',
    path: '/assets/cutouts/aus-man-phone.png?v=3',
    filename: 'aus-man-phone-transparent.png',
  },
  {
    id: 'cutout-woman-glasses',
    name: 'Australian Woman with Glasses (3D)',
    detail: 'Rose vest · Matte 3D PNG · 618 × 1124',
    path: '/assets/cutouts/aus-woman-glasses-phone.png?v=3',
    filename: 'aus-woman-glasses-phone-transparent.png',
  },
  {
    id: 'cutout-woman-tablet',
    name: 'Australian Woman with Tablet (3D)',
    detail: 'Denim chambray shirt · Matte 3D PNG · 580 × 1066',
    path: '/assets/cutouts/aus-woman-tablet.png?v=3',
    filename: 'aus-woman-tablet-transparent.png',
  },
  {
    id: 'cutout-man-call',
    name: 'Australian Founder on Call (3D)',
    detail: 'Navy merino knit · Matte 3D PNG · 730 × 1087',
    path: '/assets/cutouts/aus-man-call.png?v=3',
    filename: 'aus-man-call-transparent.png',
  },
  {
    id: 'cutout-woman-laptop',
    name: 'Australian Specialist with Laptop (3D)',
    detail: 'Off-white linen blouse · Matte 3D PNG · 618 × 748',
    path: '/assets/cutouts/aus-woman-laptop.png?v=4',
    filename: 'aus-woman-laptop-transparent.png',
  },
  {
    id: 'cutout-hero-founder',
    name: 'Australian Founder with Laptop (3D)',
    detail: 'Charcoal blazer · Matte 3D PNG · 678 × 1112',
    path: '/assets/cutouts/aus-hero-founder.png?v=3',
    filename: 'aus-hero-founder-transparent.png',
  },
  {
    id: 'cutout-pricing-advisor',
    name: 'Australian Pricing Advisor (3D)',
    detail: 'Slate-indigo blazer · Matte 3D PNG · 736 × 1130',
    path: '/assets/cutouts/aus-pricing-advisor.png?v=3',
    filename: 'aus-pricing-advisor-transparent.png',
  },
];

export const PURE_SVG_STRINGS = {
  sydneyRouteMap: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" fill="none">
  <defs>
    <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0d1524" flood-opacity="0.09"/>
    </filter>
  </defs>
  <g filter="url(#cardShadow)">
    <rect x="20" y="20" width="290" height="225" rx="16" fill="#ffffff" stroke="#e4e8ef"/>
    <clipPath id="mapClip"><rect x="28" y="28" width="274" height="145" rx="11"/></clipPath>
    <g clip-path="url(#mapClip)">
      <rect x="28" y="28" width="274" height="145" fill="#e8eff8"/>
      <path d="M28 70 C85 58, 120 98, 165 88 C215 76, 245 45, 302 58 L302 28 L28 28 Z" fill="#dbeafe"/>
      <path d="M180 128 C210 108, 250 100, 302 108 L302 135 C255 128, 215 142, 180 156 Z" fill="#bfdbfe"/>
      <path d="M28 112 L302 92 M115 28 L138 173 M210 28 L195 173" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
      <path d="M72 132 C108 116, 138 96, 178 92 C210 89, 232 76, 250 66" stroke="url(#routeGrad)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="72" cy="132" r="7" fill="#ffffff" stroke="#4f46e5" stroke-width="3.5"/>
      <circle cx="250" cy="66" r="8" fill="#6d28d9" stroke="#ffffff" stroke-width="3"/>
      <text x="64" y="154" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600" fill="#334155">Parramatta</text>
      <text x="220" y="50" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="600" fill="#334155">Sydney CBD</text>
    </g>
    <text x="38" y="198" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#0d1524">Client Visit · NSW</text>
    <text x="38" y="218" font-family="DM Sans, sans-serif" font-size="11" fill="#4b5565">24.2 km  ·  Parramatta → Sydney</text>
    <text x="242" y="218" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="#4338ca">$94.60</text>
  </g>
  <g filter="url(#cardShadow)">
    <rect x="248" y="88" width="152" height="148" rx="14" fill="#ffffff" stroke="#e4e8ef"/>
    <text x="264" y="114" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#0d1524">Mileage</text>
    <text x="352" y="113" font-family="DM Sans, sans-serif" font-size="10" font-weight="600" fill="#6d28d9">Pending</text>
    <text x="264" y="138" font-family="DM Sans, sans-serif" font-size="10" fill="#64748b">Submitted</text>
    <rect x="264" y="144" width="120" height="20" rx="5" fill="#f1f5f9"/>
    <text x="272" y="158" font-family="DM Sans, sans-serif" font-size="10" fill="#334155">Tue 18 Mar · AEST</text>
    <text x="264" y="180" font-family="DM Sans, sans-serif" font-size="10" fill="#64748b">Total (incl. GST)</text>
    <text x="264" y="196" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#0d1524">$94.60 AUD</text>
    <rect x="264" y="205" width="56" height="22" rx="6" fill="#ffffff" stroke="#e4e8ef"/>
    <text x="276" y="219" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="600" fill="#4b5565">Decline</text>
    <rect x="326" y="205" width="58" height="22" rx="6" fill="#4f46e5"/>
    <text x="336" y="219" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="600" fill="#ffffff">Approve</text>
  </g>
</svg>`,

  browserMobilePreview: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 300" fill="none">
  <defs>
    <filter id="deviceShadow" x="-10%" y="-10%" width="125%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#0d1524" flood-opacity="0.1"/>
    </filter>
  </defs>
  <g filter="url(#deviceShadow)">
    <rect x="18" y="22" width="356" height="228" rx="14" fill="#ffffff" stroke="#e4e8ef"/>
    <path d="M18 36 C18 28.268 24.268 22 32 22 L360 22 C367.732 22 374 28.268 374 36 L374 56 L18 56 Z" fill="#eef2f6"/>
    <line x1="18" y1="56" x2="374" y2="56" stroke="#e4e8ef"/>
    <circle cx="36" cy="39" r="3.5" fill="#cbd5e1"/>
    <circle cx="48" cy="39" r="3.5" fill="#cbd5e1"/>
    <circle cx="60" cy="39" r="3.5" fill="#cbd5e1"/>
    <rect x="126" y="30" width="144" height="18" rx="5" fill="#ffffff" stroke="#e4e8ef"/>
    <text x="148" y="42.5" font-family="DM Sans, sans-serif" font-size="9.5" fill="#4b5565">yourbusiness.com.au</text>
    <rect x="38" y="72" width="22" height="22" rx="6" fill="#4f46e5"/>
    <rect x="262" y="80" width="38" height="5" rx="2.5" fill="#cbd5e1"/>
    <rect x="310" y="80" width="26" height="5" rx="2.5" fill="#cbd5e1"/>
    <rect x="38" y="122" width="44" height="5" rx="2.5" fill="#8b5cf6" opacity="0.6"/>
    <rect x="38" y="138" width="160" height="11" rx="5.5" fill="#0d1524"/>
    <rect x="38" y="156" width="122" height="11" rx="5.5" fill="#0d1524"/>
    <rect x="38" y="180" width="152" height="5" rx="2.5" fill="#cbd5e1"/>
    <rect x="38" y="191" width="118" height="5" rx="2.5" fill="#cbd5e1"/>
    <rect x="38" y="210" width="76" height="22" rx="6" fill="#4f46e5"/>
    <rect x="228" y="112" width="118" height="118" rx="10" fill="#eef2f6"/>
    <clipPath id="heroThumb"><rect x="228" y="112" width="118" height="118" rx="10"/></clipPath>
    <g clip-path="url(#heroThumb)">
      <path d="M214 235 L268 156 L316 235 Z" fill="#8b5cf6" opacity="0.35"/>
      <path d="M262 235 L312 168 L368 235 Z" fill="#4f46e5" opacity="0.6"/>
    </g>
  </g>
  <g filter="url(#deviceShadow)">
    <rect x="328" y="68" width="114" height="208" rx="18" fill="#ffffff" stroke="#0d1524" stroke-width="3"/>
    <rect x="368" y="79" width="34" height="4" rx="2" fill="#cbd5e1"/>
    <rect x="344" y="96" width="18" height="18" rx="5" fill="#4f46e5"/>
    <rect x="406" y="102" width="18" height="4" rx="2" fill="#cbd5e1"/>
    <rect x="344" y="128" width="76" height="7" rx="3.5" fill="#0d1524"/>
    <rect x="344" y="140" width="56" height="7" rx="3.5" fill="#0d1524"/>
    <rect x="344" y="158" width="82" height="58" rx="8" fill="#eef2f6"/>
    <rect x="344" y="228" width="82" height="4" rx="2" fill="#cbd5e1"/>
    <rect x="344" y="238" width="60" height="4" rx="2" fill="#cbd5e1"/>
    <rect x="344" y="250" width="48" height="14" rx="4" fill="#4f46e5"/>
  </g>
</svg>`,

  contourWaveTile: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 280" fill="none">
  <path d="M-20 82 C90 42, 180 120, 290 78 C390 40, 440 96, 510 74" stroke="#6366f1" stroke-opacity="0.32" stroke-width="1.25"/>
  <path d="M-20 156 C85 198, 210 108, 325 162 C410 200, 455 138, 510 156" stroke="#6366f1" stroke-opacity="0.24" stroke-width="1.25"/>
  <path d="M-20 226 C110 198, 195 256, 315 224 C405 200, 460 242, 510 222" stroke="#8b5cf6" stroke-opacity="0.22" stroke-width="1.25"/>
  <g stroke="#64748b" stroke-opacity="0.45" stroke-width="1.2">
    <path d="M92 52 v8 M88 56 h8"/>
    <path d="M352 108 v8 M348 112 h8"/>
    <path d="M214 202 v8 M210 206 h8"/>
    <path d="M416 190 v8 M412 194 h8"/>
  </g>
  <g fill="#4f46e5" fill-opacity="0.42">
    <circle cx="54" cy="126" r="2.2"/>
    <circle cx="164" cy="68" r="2"/>
    <circle cx="268" cy="134" r="2.5"/>
    <circle cx="388" cy="58" r="2"/>
    <circle cx="136" cy="212" r="2.2"/>
    <circle cx="318" cy="236" r="2"/>
  </g>
</svg>`,

  editorialArrows: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" fill="none">
  <path d="M42 132 C76 122, 108 106, 124 88 C134 76, 122 64, 110 74 C98 86, 118 112, 152 104 C174 99, 192 84, 206 66" stroke="#4f46e5" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M194 67 L207 64 L206 78" stroke="#4f46e5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M254 84 C264 60, 290 54, 306 72 C320 88, 304 114, 286 108 C272 104, 276 88, 292 88 C320 88, 344 106, 368 128" stroke="#8b5cf6" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M356 129 L370 130 L367 116" stroke="#8b5cf6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#4f46e5">
    <path d="M72 198 C72 182, 82 170, 96 168 L98 175 C90 177, 86 182, 85 188 H94 V206 H72 Z"/>
    <path d="M104 198 C104 182, 114 170, 128 168 L130 175 C122 177, 118 182, 117 188 H126 V206 H104 Z"/>
  </g>
  <path d="M188 168 C222 162, 246 180, 246 218" stroke="#4338ca" stroke-width="10" stroke-linecap="round" opacity="0.22"/>
  <path d="M286 216 C286 182, 314 166, 356 166" stroke="#8b5cf6" stroke-width="10" stroke-linecap="round" opacity="0.26"/>
  <circle cx="322" cy="212" r="3" fill="#4f46e5"/>
  <circle cx="338" cy="212" r="3" fill="#6366f1"/>
  <circle cx="354" cy="212" r="3" fill="#8b5cf6"/>
  <circle cx="370" cy="212" r="3" fill="#a78bfa"/>
  <circle cx="386" cy="212" r="3" fill="#c4b5fd"/>
</svg>`,

  dotMatrixShapes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" fill="none">
  <defs>
    <pattern id="indigoDots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.6" fill="#4f46e5" fill-opacity="0.45"/>
    </pattern>
    <pattern id="violetDots" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.35" fill="#8b5cf6" fill-opacity="0.45"/>
    </pattern>
  </defs>
  <path d="M40 165 C22 110, 62 38, 128 36 C192 34, 214 96, 206 150 C198 202, 134 226, 86 212 C56 204, 48 188, 40 165 Z" fill="#4f46e5" fill-opacity="0.08"/>
  <path d="M126 30 C166 20, 224 44, 228 96 C232 138, 198 168, 162 152 C126 136, 98 38, 126 30 Z" fill="url(#indigoDots)"/>
  <rect x="262" y="42" width="116" height="92" rx="12" fill="url(#violetDots)"/>
  <g fill="#4f46e5" fill-opacity="0.85">
    <circle cx="272" cy="184" r="3"/>
    <circle cx="290" cy="184" r="3"/>
    <circle cx="308" cy="184" r="3"/>
    <circle cx="326" cy="184" r="3"/>
    <circle cx="344" cy="184" r="3"/>
  </g>
  <path d="M272 214 C308 204, 344 204, 378 214" stroke="#8b5cf6" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="4 4"/>
</svg>`,

  leaveSummaryWidget: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 260" fill="none">
  <defs>
    <filter id="uiShadow" x="-12%" y="-12%" width="124%" height="128%">
      <feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#0d1524" flood-opacity="0.08"/>
    </filter>
  </defs>
  <g filter="url(#uiShadow)">
    <rect x="34" y="24" width="232" height="106" rx="14" fill="#ffffff" stroke="#e4e8ef"/>
    <circle cx="88" cy="77" r="28" stroke="#eef2f6" stroke-width="8"/>
    <circle cx="88" cy="77" r="28" stroke="#4f46e5" stroke-width="8" stroke-dasharray="120 176" stroke-linecap="round" transform="rotate(-90 88 77)"/>
    <circle cx="88" cy="77" r="28" stroke="#8b5cf6" stroke-width="8" stroke-dasharray="28 176" stroke-dashoffset="-124" stroke-linecap="round" transform="rotate(-90 88 77)"/>
    <text x="88" y="83" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="700" fill="#0d1524">2</text>
    <text x="134" y="59" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#0d1524">My Summary</text>
    <circle cx="138" cy="77" r="3.5" fill="#4f46e5"/>
    <text x="148" y="81" font-family="DM Sans, sans-serif" font-size="11" fill="#4b5565">1 Annual Leave</text>
    <circle cx="138" cy="96" r="3.5" fill="#8b5cf6"/>
    <text x="148" y="100" font-family="DM Sans, sans-serif" font-size="11" fill="#4b5565">1 Personal Leave</text>
  </g>
  <g filter="url(#uiShadow)">
    <rect x="132" y="148" width="254" height="84" rx="14" fill="#ffffff" stroke="#e4e8ef"/>
    <circle cx="170" cy="190" r="19" fill="#e0e7ff"/>
    <text x="170" y="195" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#4338ca">LR</text>
    <text x="202" y="182" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700" fill="#0d1524">Lachlan has requested</text>
    <text x="202" y="199" font-family="DM Sans, sans-serif" font-size="11" fill="#4b5565">annual leave · 14–16 May</text>
    <circle cx="332" cy="190" r="11" fill="#f1f5f9"/>
    <path d="M328.5 186.5 L335.5 193.5 M335.5 186.5 L328.5 193.5" stroke="#64748b" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="360" cy="190" r="11" fill="#4f46e5"/>
    <path d="M355.5 190 L358.8 193.2 L364.8 186.8" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g filter="url(#uiShadow)">
    <rect x="282" y="218" width="114" height="28" rx="14" fill="#1b2029"/>
    <path d="M298 232 l3 3 l6 -6" stroke="#c4b5fd" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="313" y="236" font-family="DM Sans, sans-serif" font-size="10.5" font-weight="600" fill="#f3f5f8">No conflicts</text>
  </g>
</svg>`,

  automationHandoverFlow: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" fill="none">
  <defs>
    <filter id="flowShadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#0d1524" flood-opacity="0.07"/>
    </filter>
  </defs>
  <line x1="68" y1="74" x2="68" y2="206" stroke="#c7d2fe" stroke-width="2" stroke-dasharray="4 4"/>
  <g filter="url(#flowShadow)">
    <rect x="26" y="24" width="368" height="62" rx="14" fill="#ffffff" stroke="#e4e8ef"/>
    <circle cx="68" cy="55" r="18" fill="#eef2ff"/>
    <text x="68" y="59" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#4338ca">01</text>
    <text x="102" y="49" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#6d28d9">Trigger</text>
    <text x="102" y="67" font-family="DM Sans, sans-serif" font-size="13" font-weight="600" fill="#0d1524">New enquiry received</text>
  </g>
  <g filter="url(#flowShadow)">
    <rect x="26" y="108" width="368" height="62" rx="14" fill="#ffffff" stroke="#e4e8ef"/>
    <circle cx="68" cy="139" r="18" fill="#f3e8ff"/>
    <text x="68" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#6d28d9">02</text>
    <text x="102" y="133" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#6d28d9">Action</text>
    <text x="102" y="151" font-family="DM Sans, sans-serif" font-size="13" font-weight="600" fill="#0d1524">Reply and notify the team</text>
  </g>
  <g filter="url(#flowShadow)">
    <rect x="26" y="192" width="368" height="62" rx="14" fill="#1b2029" stroke="#465063"/>
    <circle cx="68" cy="223" r="18" fill="#312e81"/>
    <text x="68" y="227" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#c4b5fd">03</text>
    <text x="102" y="217" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#c4b5fd">Check</text>
    <text x="102" y="235" font-family="DM Sans, sans-serif" font-size="13" font-weight="600" fill="#f3f5f8">Status visible to your team</text>
  </g>
</svg>`,
};

export const SVG_ASSETS: SvgAssetItem[] = [
  {
    id: 'hero-founder-composite',
    title: 'Home Hero — Founder & Workflow Chips',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent Australian founder cutout holding a laptop, framed with subtle indigo contour lines and floating enquiry, SMS reply, and booking tiles.',
    dimensions: '600 × 520',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-hero-founder.png?v=3',
    cutoutFilename: 'aus-hero-founder-transparent.png',
    featured: true,
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Contour arc & grid',
      ui: 'Workflow status tiles',
      person: 'Australian cutout',
    },
    jsxSnippet: `<HeroFounderComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.automationHandoverFlow,
  },
  {
    id: 'pricing-advisor-composite',
    title: 'Pricing Advisor — Fixed Quote Card',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent Australian client advisor cutout holding a tablet, paired with a fixed-price written scope card and optional care plan summary badge.',
    dimensions: '600 × 520',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-pricing-advisor.png?v=3',
    cutoutFilename: 'aus-pricing-advisor-transparent.png',
    featured: true,
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Soft indigo arc',
      ui: 'Fixed quote summary',
      person: 'Australian cutout',
    },
    jsxSnippet: `<PricingAdvisorComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.leaveSummaryWidget,
  },
  {
    id: 'man-on-phone',
    title: 'Man on Phone — Journey Composite',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent Australian cutout looking down at his phone, layered with an indigo-violet curved bracket, Sydney CBD route map card, and AUD mileage approval card.',
    dimensions: '640 × 520',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-man-phone.png?v=3',
    cutoutFilename: 'aus-man-phone-transparent.png',
    featured: true,
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Curved bracket',
      ui: 'Map & mileage cards',
      person: 'Australian cutout',
    },
    jsxSnippet: `<ManOnPhoneComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.sydneyRouteMap,
  },
  {
    id: 'woman-payroll-sync',
    title: 'Woman on Phone — Payroll Sync',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent cutout of a smiling Australian woman with glasses holding her phone, paired with sync icon tile, leave allowance badge, donut summary, and Aussie avatar approval card.',
    dimensions: '640 × 520',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-woman-glasses-phone.png?v=3',
    cutoutFilename: 'aus-woman-glasses-phone-transparent.png',
    featured: true,
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Soft contour arc',
      ui: 'Sync & leave cards',
      person: 'Australian cutout',
    },
    jsxSnippet: `<WomanPayrollComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.leaveSummaryWidget,
  },
  {
    id: 'organic-blob-portrait',
    title: 'Organic Blob Testimonial Frame',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Australian café owner masked inside an organic teardrop SVG shape with pale backing blob, curved indigo dot matrix, and hand-drawn swooping arrow.',
    dimensions: '540 × 440',
    formatNote: 'SVG clipPath + JPEG portrait',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-owner-testimonial.jpg',
    cutoutFilename: 'aus-owner-testimonial.jpg',
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Blob & dot matrix',
      ui: 'Loop pointer arrow',
      person: 'Masked portrait',
    },
    jsxSnippet: `<OrganicBlobPortrait showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.dotMatrixShapes,
  },
  {
    id: 'woman-tablet-enquiry',
    title: 'Manager on Tablet — Booking Card',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent multicultural Australian business manager cutout holding a tablet, paired with a crisp Surry Hills appointment card and subtle dot-grid backdrop.',
    dimensions: '560 × 480',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-woman-tablet.png?v=3',
    cutoutFilename: 'aus-woman-tablet-transparent.png',
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Dot grid arc',
      ui: 'Booking card',
      person: 'Australian cutout',
    },
    jsxSnippet: `<WomanTabletComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.dotMatrixShapes,
  },
  {
    id: 'founder-on-call',
    title: 'Founder on Call — Support Badge',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent Australian founder cutout smiling on a call, styled with a quiet indigo arc ring and Sydney local callback card.',
    dimensions: '560 × 480',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-man-call.png?v=3',
    cutoutFilename: 'aus-man-call-transparent.png',
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Arc ring shape',
      ui: 'Callback card',
      person: 'Australian cutout',
    },
    jsxSnippet: `<FounderCallComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.contourWaveTile,
  },
  {
    id: 'specialist-laptop-launch',
    title: 'Specialist with Laptop — Launch Review',
    category: 'people-ui',
    categoryLabel: 'People & UI',
    description:
      'Transparent Indigenous Australian specialist cutout paired with a crisp .com.au desktop and mobile preview frame for pre-launch walkthroughs.',
    dimensions: '600 × 480',
    formatNote: 'Transparent PNG + SVG layers',
    hasCutout: true,
    cutoutPath: '/assets/cutouts/aus-woman-laptop.png?v=4',
    cutoutFilename: 'aus-woman-laptop-transparent.png',
    supportsLayers: true,
    layerLabels: {
      backdrop: 'Soft grid plane',
      ui: 'Browser preview',
      person: 'Australian cutout',
    },
    jsxSnippet: `<SpecialistLaunchComposition showBackdrop showUi showPerson />`,
    svgCode: PURE_SVG_STRINGS.browserMobilePreview,
  },
  {
    id: 'sydney-route-map',
    title: 'Sydney Route & Mileage Card',
    category: 'vector-ui',
    categoryLabel: 'Vector UI',
    description:
      'Pure vector SVG map card charting Parramatta to Sydney CBD with an overlapping AUD mileage claim and approve/decline controls.',
    dimensions: '420 × 280',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<SydneyRouteMapSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.sydneyRouteMap,
  },
  {
    id: 'browser-mobile-preview',
    title: 'Desktop & Mobile Launch Preview',
    category: 'vector-ui',
    categoryLabel: 'Vector UI',
    description:
      'Clean browser frame showing yourbusiness.com.au with an overlapping responsive mobile preview, matching the TechStack Sydney visual grammar.',
    dimensions: '460 × 300',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<BrowserMobilePreviewSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.browserMobilePreview,
  },
  {
    id: 'leave-summary-widget',
    title: 'Leave Balance & Roster Card',
    category: 'vector-ui',
    categoryLabel: 'Vector UI',
    description:
      'Pure vector SVG donut chart summary, leave request card with initials avatar, and dark no-conflicts indicator.',
    dimensions: '420 × 260',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<LeaveSummaryWidgetSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.leaveSummaryWidget,
  },
  {
    id: 'contour-wave-tile',
    title: 'Contour Wave Backdrop Tile',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Flowing indigo and violet sine wave hairlines paired with subtle crosshairs and micro dots inspired by the TechStack Sydney canvas backdrop.',
    dimensions: '480 × 280',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<ContourWaveTileSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.contourWaveTile,
  },
  {
    id: 'editorial-arrows',
    title: 'Loop Arrows & Quote Marks',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Hand-drawn swooping pointer arrows, bold quote marks, subtle curved brackets, and a 5-dot horizontal accent row on a transparent canvas.',
    dimensions: '420 × 260',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<EditorialArrowsSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.editorialArrows,
  },
  {
    id: 'dot-matrix-shapes',
    title: 'Organic Blob & Dot Matrix Pack',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Soft backing blob shape, curved indigo dot-matrix patch, rounded violet grid block, and dashed connector stroke.',
    dimensions: '420 × 260',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<DotMatrixShapesSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.dotMatrixShapes,
  },
  {
    id: 'automation-handover-flow',
    title: 'Automation Handover Sequence',
    category: 'vector-ui',
    categoryLabel: 'Vector UI',
    description:
      'Three-step Trigger, Action, and Check workflow card diagram modeled after the TechStack Sydney business automations handover section.',
    dimensions: '420 × 280',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<AutomationHandoverFlowSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.automationHandoverFlow,
  },
];
