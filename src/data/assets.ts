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

  organicPebbleBlob: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 320" fill="none">
  <defs>
    <linearGradient id="pb_grad" x1="15%" y1="10%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.9"/>
      <stop offset="56%" stop-color="#6366f1" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.88"/>
    </linearGradient>
    <linearGradient id="pb_wash" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#818cf8" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <path d="M98 192 C78 122, 134 46, 218 42 C304 38, 358 106, 344 178 C330 248, 258 292, 184 282 C126 274, 112 242, 98 192 Z" fill="url(#pb_wash)" transform="translate(18 8) rotate(8 220 164)"/>
  <path d="M84 180 C68 110, 128 38, 214 48 C298 58, 344 114, 330 186 C316 254, 246 286, 174 276 C114 268, 96 232, 84 180 Z" fill="url(#pb_grad)"/>
  <path d="M92 178 C78 116, 132 52, 212 60 C288 68, 330 118, 318 182 C306 244, 242 272, 176 264 C122 256, 104 224, 92 178 Z" stroke="#ffffff" stroke-opacity="0.26" stroke-width="1.5"/>
  <path d="M74 166 C60 98, 124 28, 214 36 C306 44, 356 108, 342 184 C328 258, 256 296, 176 286 C110 278, 86 226, 74 166 Z" stroke="#6366f1" stroke-opacity="0.34" stroke-width="1.25" stroke-dasharray="5 6"/>
  <g fill="#4f46e5" fill-opacity="0.55">
    <circle cx="52" cy="76" r="3"/>
    <circle cx="68" cy="76" r="2.2" fill-opacity="0.35"/>
    <circle cx="368" cy="242" r="3"/>
    <circle cx="352" cy="254" r="2" fill="#8b5cf6"/>
  </g>
</svg>`,

  ribbonArchShape: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" fill="none">
  <defs>
    <linearGradient id="ra_grad" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4338ca" stop-opacity="0.88"/>
      <stop offset="52%" stop-color="#6366f1" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.9"/>
    </linearGradient>
    <linearGradient id="ra_soft" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.08"/>
    </linearGradient>
  </defs>
  <path d="M56 248 C56 132, 146 56, 266 56 H356 V118 H268 C184 118, 120 168, 120 248 Z" fill="url(#ra_soft)" transform="translate(14 14)"/>
  <path d="M56 242 C56 126, 146 50, 266 50 H356 V112 H268 C184 112, 120 162, 120 242 Z" fill="url(#ra_grad)"/>
  <path d="M88 242 C88 148, 164 81, 266 81 H356" stroke="#ffffff" stroke-opacity="0.34" stroke-width="1.5"/>
  <path d="M36 254 C36 112, 134 26, 270 26 H378" stroke="#6366f1" stroke-opacity="0.28" stroke-width="1.25"/>
  <g stroke="#4f46e5" stroke-opacity="0.45" stroke-width="1.4">
    <path d="M332 178 v10 M327 183 h10"/>
    <path d="M58 64 v8 M54 68 h8"/>
  </g>
  <circle cx="308" cy="214" r="24" fill="#8b5cf6" fill-opacity="0.14"/>
  <circle cx="308" cy="214" r="10" fill="#6366f1" fill-opacity="0.38"/>
</svg>`,

  layeredWaveBlob: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" fill="none">
  <defs>
    <linearGradient id="lw_outer" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="lw_mid" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.28"/>
    </linearGradient>
    <linearGradient id="lw_core" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#4338ca"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>
  </defs>
  <path d="M62 162 C46 92, 114 34, 212 30 C306 26, 378 82, 364 158 C350 234, 286 276, 198 268 C118 260, 74 218, 62 162 Z" fill="url(#lw_outer)" stroke="#6366f1" stroke-opacity="0.28" stroke-width="1.2"/>
  <path d="M98 160 C86 106, 138 64, 212 60 C284 56, 338 98, 328 158 C318 216, 268 248, 200 240 C138 232, 108 206, 98 160 Z" fill="url(#lw_mid)" stroke="#6366f1" stroke-opacity="0.34" stroke-width="1.2"/>
  <path d="M136 158 C128 122, 164 94, 212 92 C260 90, 294 118, 288 158 C282 194, 250 216, 204 212 C164 208, 142 188, 136 158 Z" fill="url(#lw_core)"/>
  <path d="M158 156 C152 134, 176 116, 210 114 C244 112, 266 132, 262 156 C258 180, 236 194, 206 190 C178 186, 164 176, 158 156 Z" stroke="#ffffff" stroke-opacity="0.34" stroke-width="1.4"/>
  <circle cx="210" cy="154" r="14" fill="#c4b5fd" fill-opacity="0.45"/>
</svg>`,

  morphPillCluster: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" fill="none">
  <defs>
    <linearGradient id="mp_pillA" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <linearGradient id="mp_pillB" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.88"/>
      <stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.9"/>
    </linearGradient>
    <pattern id="mp_dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.5" fill="#4f46e5" fill-opacity="0.42"/>
    </pattern>
  </defs>
  <rect x="240" y="34" width="116" height="92" rx="14" fill="url(#mp_dots)"/>
  <path d="M90 198 C62 162, 68 92, 128 66 C188 40, 264 62, 276 124 C288 186, 232 238, 168 232 C128 228, 106 218, 90 198 Z" fill="#6366f1" fill-opacity="0.14"/>
  <rect x="64" y="92" width="194" height="58" rx="29" fill="url(#mp_pillA)" transform="rotate(-12 161 121)"/>
  <rect x="136" y="146" width="210" height="54" rx="27" fill="url(#mp_pillB)" transform="rotate(-12 241 173)"/>
  <circle cx="312" cy="110" r="36" stroke="#4f46e5" stroke-opacity="0.32" stroke-width="10" stroke-dasharray="114 140" stroke-linecap="round" transform="rotate(-40 312 110)"/>
  <circle cx="96" cy="212" r="16" fill="#4f46e5" fill-opacity="0.22"/>
  <circle cx="96" cy="212" r="6" fill="#4f46e5" fill-opacity="0.72"/>
</svg>`,

  meshHalftoneBlob: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" fill="none">
  <defs>
    <radialGradient id="mh_rad" cx="35%" cy="32%" r="72%">
      <stop offset="0%" stop-color="#c4b5fd" stop-opacity="0.92"/>
      <stop offset="52%" stop-color="#6366f1" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#312e81" stop-opacity="0.86"/>
    </radialGradient>
    <pattern id="mh_grid" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
      <circle cx="3" cy="3" r="2" fill="#ffffff" fill-opacity="0.34"/>
    </pattern>
    <clipPath id="mh_clip">
      <path d="M96 178 C68 118, 118 48, 206 46 C294 44, 344 102, 326 174 C308 242, 238 272, 168 256 C126 246, 110 212, 96 178 Z"/>
    </clipPath>
    <clipPath id="mh_half">
      <rect x="206" y="0" width="220" height="300"/>
    </clipPath>
  </defs>
  <ellipse cx="212" cy="156" rx="158" ry="118" stroke="#6366f1" stroke-opacity="0.32" stroke-width="1.3" stroke-dasharray="6 6" transform="rotate(-12 212 156)"/>
  <path d="M96 178 C68 118, 118 48, 206 46 C294 44, 344 102, 326 174 C308 242, 238 272, 168 256 C126 246, 110 212, 96 178 Z" fill="url(#mh_rad)"/>
  <g clip-path="url(#mh_clip)">
    <g clip-path="url(#mh_half)">
      <rect x="80" y="30" width="270" height="250" fill="url(#mh_grid)"/>
    </g>
  </g>
  <circle cx="72" cy="212" r="5" fill="#4f46e5"/>
  <circle cx="352" cy="96" r="4" fill="#8b5cf6"/>
  <circle cx="364" cy="112" r="2.5" fill="#a78bfa"/>
</svg>`,

  contourWaveDivider: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 160" fill="none" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sd1_wash" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.16"/>
      <stop offset="50%" stop-color="#8b5cf6" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.14"/>
    </linearGradient>
    <linearGradient id="sd1_line" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.2"/>
      <stop offset="50%" stop-color="#8b5cf6" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.2"/>
    </linearGradient>
  </defs>
  <path d="M0 78 C180 28, 360 124, 560 76 C760 28, 980 118, 1200 62 L1200 160 L0 160 Z" fill="url(#sd1_wash)"/>
  <path d="M0 98 C220 52, 410 138, 640 94 C870 50, 1020 128, 1200 88 L1200 160 L0 160 Z" fill="#1b2029"/>
  <path d="M0 58 C180 8, 360 104, 560 56 C760 8, 980 98, 1200 42" stroke="url(#sd1_line)" stroke-width="1.8" stroke-dasharray="6 7"/>
  <circle cx="560" cy="56" r="4" fill="#6366f1"/>
  <circle cx="560" cy="56" r="9" stroke="#8b5cf6" stroke-opacity="0.35" stroke-width="1.5"/>
</svg>`,

  angledGridDivider: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 140" fill="none" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sd2_edge" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.85"/>
      <stop offset="55%" stop-color="#8b5cf6" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#c4b5fd" stop-opacity="0.4"/>
    </linearGradient>
    <pattern id="sd2_dots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1.6" fill="#6366f1" fill-opacity="0.32"/>
    </pattern>
  </defs>
  <polygon points="0,34 1200,104 1200,140 0,140" fill="#eef2f6"/>
  <polygon points="0,48 1200,114 1200,140 0,140" fill="#1b2029"/>
  <polygon points="0,12 420,38 360,82 0,58" fill="url(#sd2_dots)"/>
  <line x1="0" y1="34" x2="1200" y2="104" stroke="url(#sd2_edge)" stroke-width="2.5"/>
  <g stroke="#4f46e5" stroke-opacity="0.55" stroke-width="1.6">
    <path d="M294 22 v12 M288 28 h12"/>
    <path d="M892 64 v12 M886 70 h12"/>
  </g>
</svg>`,

  curveRibbonDivider: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 150" fill="none" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sd3_a" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4f46e5" stop-opacity="0.1"/>
      <stop offset="38%" stop-color="#4f46e5" stop-opacity="0.72"/>
      <stop offset="72%" stop-color="#8b5cf6" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="sd3_b" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.08"/>
      <stop offset="50%" stop-color="#c4b5fd" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#4338ca" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <path d="M0 108 C220 144, 380 28, 600 76 C820 124, 980 20, 1200 56" stroke="url(#sd3_a)" stroke-width="18" stroke-linecap="round"/>
  <path d="M0 54 C240 20, 400 128, 620 82 C840 36, 990 124, 1200 94" stroke="url(#sd3_b)" stroke-width="10" stroke-linecap="round"/>
  <g fill="#ffffff" stroke="#4f46e5" stroke-width="2.5">
    <circle cx="318" cy="70" r="6"/>
    <circle cx="610" cy="79" r="7" stroke="#6d28d9"/>
    <circle cx="894" cy="78" r="6"/>
  </g>
</svg>`,

  hairlineDotSeparator: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 100" fill="none">
  <defs>
    <linearGradient id="sd4_left" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0"/>
      <stop offset="100%" stop-color="#4f46e5" stop-opacity="0.65"/>
    </linearGradient>
    <linearGradient id="sd4_right" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6d28d9" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <line x1="24" y1="50" x2="344" y2="50" stroke="url(#sd4_left)" stroke-width="1.5"/>
  <line x1="456" y1="50" x2="776" y2="50" stroke="url(#sd4_right)" stroke-width="1.5"/>
  <g fill="#4f46e5">
    <circle cx="290" cy="50" r="2" fill-opacity="0.35"/>
    <circle cx="308" cy="50" r="2.5" fill-opacity="0.55"/>
    <circle cx="328" cy="50" r="3" fill-opacity="0.8"/>
    <circle cx="472" cy="50" r="3" fill="#6d28d9" fill-opacity="0.8"/>
    <circle cx="492" cy="50" r="2.5" fill="#7c3aed" fill-opacity="0.55"/>
    <circle cx="510" cy="50" r="2" fill="#8b5cf6" fill-opacity="0.35"/>
  </g>
  <circle cx="400" cy="50" r="22" stroke="#6366f1" stroke-opacity="0.28" stroke-width="1.25" stroke-dasharray="4 4"/>
  <rect x="391" y="41" width="18" height="18" rx="4" transform="rotate(45 400 50)" fill="#4f46e5" fill-opacity="0.14" stroke="#4f46e5" stroke-width="1.8"/>
  <circle cx="400" cy="50" r="3.5" fill="#6d28d9"/>
  <g stroke="#64748b" stroke-opacity="0.4" stroke-width="1.2">
    <line x1="164" y1="43" x2="164" y2="57"/>
    <line x1="636" y1="43" x2="636" y2="57"/>
  </g>
</svg>`,

  steppedCornerBracket: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" fill="none">
  <defs>
    <linearGradient id="sd5_tl" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f46e5"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="sd5_br" x1="100%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#6d28d9"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <path d="M40 128 V52 C40 42.0589 48.0589 34 58 34 H158" stroke="url(#sd5_tl)" stroke-width="3" stroke-linecap="round"/>
  <path d="M56 106 V62 C56 55.3726 61.3726 50 68 50 H122" stroke="#6366f1" stroke-opacity="0.3" stroke-width="1.4" stroke-dasharray="4 4"/>
  <path d="M380 152 V228 C380 237.941 371.941 246 362 246 H262" stroke="url(#sd5_br)" stroke-width="3" stroke-linecap="round"/>
  <path d="M364 174 V218 C364 224.627 358.627 230 352 230 H298" stroke="#8b5cf6" stroke-opacity="0.3" stroke-width="1.4" stroke-dasharray="4 4"/>
  <rect x="76" y="70" width="268" height="140" rx="14" stroke="#6366f1" stroke-opacity="0.22" stroke-width="1.2" fill="#4f46e5" fill-opacity="0.04"/>
  <g stroke="#4f46e5" stroke-opacity="0.55" stroke-width="1.4">
    <path d="M352 44 v12 M346 50 h12"/>
    <path d="M68 224 v12 M62 230 h12"/>
  </g>
  <g fill="#4f46e5" fill-opacity="0.5">
    <circle cx="182" cy="34" r="2.5"/>
    <circle cx="196" cy="34" r="2" fill-opacity="0.3"/>
    <circle cx="238" cy="246" r="2.5" fill="#8b5cf6"/>
    <circle cx="224" cy="246" r="2" fill="#8b5cf6" fill-opacity="0.3"/>
  </g>
</svg>`,

  darkGlowHairline: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 90" fill="none">
  <defs>
    <linearGradient id="dm1_line" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#465063" stop-opacity="0"/>
      <stop offset="22%" stop-color="#6366f1" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#c4b5fd" stop-opacity="0.95"/>
      <stop offset="78%" stop-color="#6366f1" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#465063" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="dm1_glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.46"/>
      <stop offset="55%" stop-color="#6366f1" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="600" cy="45" rx="340" ry="30" fill="url(#dm1_glow)"/>
  <line x1="20" y1="45" x2="1180" y2="45" stroke="url(#dm1_line)" stroke-width="1.6"/>
  <rect x="595" y="40" width="10" height="10" rx="2" transform="rotate(45 600 45)" fill="#c4b5fd"/>
  <circle cx="520" cy="45" r="2.5" fill="#818cf8" fill-opacity="0.8"/>
  <circle cx="680" cy="45" r="2.5" fill="#818cf8" fill-opacity="0.8"/>
  <line x1="460" y1="41" x2="460" y2="49" stroke="#64748b" stroke-opacity="0.6" stroke-width="1.2"/>
  <line x1="740" y1="41" x2="740" y2="49" stroke="#64748b" stroke-opacity="0.6" stroke-width="1.2"/>
</svg>`,

  darkDashedCircuit: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 100" fill="none">
  <defs>
    <linearGradient id="dm2_base" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#465063" stop-opacity="0"/>
      <stop offset="15%" stop-color="#64748b" stop-opacity="0.55"/>
      <stop offset="85%" stop-color="#64748b" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#465063" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="dm2_pulse" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0"/>
      <stop offset="35%" stop-color="#818cf8" stop-opacity="0.9"/>
      <stop offset="65%" stop-color="#c4b5fd" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <path d="M24 50 H410 L438 28 H762 L790 50 H1176" stroke="url(#dm2_base)" stroke-width="1.5"/>
  <path d="M24 50 H410 L438 72 H762 L790 50 H1176" stroke="url(#dm2_base)" stroke-width="1.5" stroke-dasharray="6 6"/>
  <path d="M350 50 H410 L438 28 H762 L790 50 H850" stroke="url(#dm2_pulse)" stroke-width="2" stroke-linecap="round"/>
  <circle cx="410" cy="50" r="5" fill="#1b2029" stroke="#a5b4fc" stroke-width="2"/>
  <circle cx="790" cy="50" r="5" fill="#1b2029" stroke="#c4b5fd" stroke-width="2"/>
  <circle cx="600" cy="28" r="3.5" fill="#c4b5fd"/>
  <circle cx="600" cy="72" r="2.8" fill="#818cf8" fill-opacity="0.65"/>
</svg>`,

  darkContourCrease: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 110" fill="none" preserveAspectRatio="none">
  <defs>
    <linearGradient id="dm3_a" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0"/>
      <stop offset="28%" stop-color="#818cf8" stop-opacity="0.65"/>
      <stop offset="50%" stop-color="#c4b5fd" stop-opacity="0.88"/>
      <stop offset="72%" stop-color="#8b5cf6" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="dm3_b" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#465063" stop-opacity="0"/>
      <stop offset="50%" stop-color="#94a3b8" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#465063" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <path d="M0 64 C220 26, 420 92, 600 54 C780 16, 980 86, 1200 48" stroke="url(#dm3_a)" stroke-width="1.6"/>
  <path d="M0 44 C240 82, 420 20, 600 54 C780 88, 960 22, 1200 62" stroke="url(#dm3_b)" stroke-width="1.25"/>
  <path d="M0 54 C280 54, 420 74, 600 54 C780 34, 920 54, 1200 54" stroke="url(#dm3_b)" stroke-width="1" stroke-dasharray="4 6"/>
  <circle cx="600" cy="54" r="4.5" fill="#c4b5fd"/>
  <circle cx="600" cy="54" r="11" stroke="#a5b4fc" stroke-opacity="0.32" stroke-width="1.2"/>
  <circle cx="348" cy="57" r="2.2" fill="#818cf8" fill-opacity="0.7"/>
  <circle cx="852" cy="50" r="2.2" fill="#a78bfa" fill-opacity="0.7"/>
</svg>`,

  darkBracketNotch: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 96" fill="none">
  <defs>
    <linearGradient id="dm4_edge" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#465063" stop-opacity="0"/>
      <stop offset="18%" stop-color="#64748b" stop-opacity="0.58"/>
      <stop offset="50%" stop-color="#c4b5fd" stop-opacity="0.92"/>
      <stop offset="82%" stop-color="#64748b" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="#465063" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="dm4_fill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#6366f1" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <path d="M460 32 H740 L712 64 H488 Z" fill="url(#dm4_fill)"/>
  <path d="M24 32 H460 C478 32, 480 64, 502 64 H698 C720 64, 722 32, 740 32 H1176" stroke="url(#dm4_edge)" stroke-width="1.6" stroke-linecap="round"/>
  <g fill="#c4b5fd">
    <circle cx="556" cy="48" r="2" fill-opacity="0.3"/>
    <circle cx="578" cy="48" r="2.4" fill-opacity="0.6"/>
    <circle cx="600" cy="48" r="3.2"/>
    <circle cx="622" cy="48" r="2.4" fill-opacity="0.6"/>
    <circle cx="644" cy="48" r="2" fill-opacity="0.3"/>
  </g>
</svg>`,

  darkGradientSlashes: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 84" fill="none">
  <defs>
    <linearGradient id="dm5_rule" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#465063" stop-opacity="0"/>
      <stop offset="25%" stop-color="#64748b" stop-opacity="0.48"/>
      <stop offset="50%" stop-color="#a5b4fc" stop-opacity="0.72"/>
      <stop offset="75%" stop-color="#64748b" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#465063" stop-opacity="0"/>
    </linearGradient>
    <pattern id="dm5_ticks" width="24" height="32" patternUnits="userSpaceOnUse">
      <line x1="6" y1="28" x2="18" y2="4" stroke="#a5b4fc" stroke-opacity="0.48" stroke-width="1.6" stroke-linecap="round"/>
    </pattern>
    <linearGradient id="dm5_fade" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="22%" stop-color="#ffffff"/>
      <stop offset="78%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#000000"/>
    </linearGradient>
    <mask id="dm5_mask">
      <rect x="0" y="0" width="1200" height="84" fill="url(#dm5_fade)"/>
    </mask>
  </defs>
  <line x1="40" y1="24" x2="1160" y2="24" stroke="url(#dm5_rule)" stroke-width="1.2"/>
  <rect x="120" y="26" width="960" height="32" fill="url(#dm5_ticks)" mask="url(#dm5_mask)"/>
  <line x1="40" y1="60" x2="1160" y2="60" stroke="url(#dm5_rule)" stroke-width="1.2"/>
  <rect x="593" y="35" width="14" height="14" rx="3" fill="#4f46e5" stroke="#c4b5fd" stroke-width="1.6"/>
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
  {
    id: 'organic-pebble-blob',
    title: 'Layered Pebble Blob Mask',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Smooth asymmetric rounded-triangle blob with an offset translucent shadow layer, dashed outer contour, and anchor micro-dots.',
    dimensions: '420 × 320',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<OrganicPebbleBlobSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.organicPebbleBlob,
  },
  {
    id: 'ribbon-arch-shape',
    title: 'Gradient Ribbon Arch',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Curved architectural ribbon arc sweeping smoothly from left to top-right with nested hairline guides and subtle circular accents.',
    dimensions: '420 × 300',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<RibbonArchShapeSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.ribbonArchShape,
  },
  {
    id: 'layered-wave-blob',
    title: 'Stacked Contour Blob',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Three concentric topographic organic blobs with stepped indigo-to-violet opacity washes and crisp inner contour lines.',
    dimensions: '420 × 300',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<LayeredWaveBlobSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.layeredWaveBlob,
  },
  {
    id: 'morph-pill-cluster',
    title: 'Geometric Pill & Blob Cluster',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Angled stadium pills layered over a soft organic wash, quarter-ring arc, and dot-matrix square for feature and pricing backdrops.',
    dimensions: '420 × 280',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<MorphPillClusterSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.morphPillCluster,
  },
  {
    id: 'mesh-halftone-blob',
    title: 'Halftone & Halo Blob',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Radial-gradient organic blob clipped with a diagonal halftone dot field and encircled by a dashed orbital hairline ring.',
    dimensions: '420 × 300',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<MeshHalftoneBlobSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.meshHalftoneBlob,
  },
  {
    id: 'contour-wave-divider',
    title: 'Layered Contour Wave Divider',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Full-width wave section transition bridging light bands into #1b2029 dark slate with a translucent indigo crest and dashed contour line.',
    dimensions: '1200 × 160',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<ContourWaveDividerSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.contourWaveDivider,
  },
  {
    id: 'angled-grid-divider',
    title: 'Asymmetric Angle & Micro-Grid Divider',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Crisp diagonal section divider with a hairline indigo gradient edge, subtle dot-matrix pocket, and corner registration ticks.',
    dimensions: '1200 × 140',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<AngledGridDividerSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.angledGridDivider,
  },
  {
    id: 'curve-ribbon-divider',
    title: 'Swooping Ribbon & Node Divider',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Double intersecting indigo-violet S-curve divider accented with three minimalist milestone nodes for separating Hero and feature bands.',
    dimensions: '1200 × 150',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<CurveRibbonDividerSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.curveRibbonDivider,
  },
  {
    id: 'hairline-dot-separator',
    title: 'Editorial Rule & Accent Node Bar',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Fading hairline divider centered around a soft rotated diamond emblem with tapering opacity dots and technical tick marks.',
    dimensions: '800 × 100',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<HairlineDotSeparatorSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.hairlineDotSeparator,
  },
  {
    id: 'stepped-corner-bracket',
    title: 'Architectural Corner Frame & Ticks',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Paired L-shaped indigo-violet corner brackets with dashed inner guides, crosshairs, and tinted center box for framing quotes or previews.',
    dimensions: '420 × 280',
    formatNote: 'Pure transparent SVG',
    hasCutout: false,
    jsxSnippet: `<SteppedCornerBracketSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.steppedCornerBracket,
  },
  {
    id: 'dark-glow-hairline',
    title: 'Dark Mode Luminous Horizon Line',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Transparent fading divider with a soft centered indigo-violet glow bloom and diamond node—built to break up dark slate (#1b2029) sections.',
    dimensions: '1200 × 90',
    formatNote: 'Pure transparent SVG · Dark mode',
    hasCutout: false,
    jsxSnippet: `<DarkGlowHairlineSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.darkGlowHairline,
  },
  {
    id: 'dark-dashed-circuit',
    title: 'Dark Mode Dashed Circuit Rule',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Minimal split-path circuit divider with muted slate dashes, luminous periwinkle highlight trace, and hollow junction nodes for dark bands.',
    dimensions: '1200 × 100',
    formatNote: 'Pure transparent SVG · Dark mode',
    hasCutout: false,
    jsxSnippet: `<DarkDashedCircuitSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.darkDashedCircuit,
  },
  {
    id: 'dark-contour-crease',
    title: 'Dark Mode Soft Contour Wave Seam',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Three ultra-fine overlapping contour wave hairlines in translucent periwinkle and slate to gently separate blocks inside dark sections.',
    dimensions: '1200 × 110',
    formatNote: 'Pure transparent SVG · Dark mode',
    hasCutout: false,
    jsxSnippet: `<DarkContourCreaseSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.darkContourCrease,
  },
  {
    id: 'dark-bracket-notch',
    title: 'Dark Mode Center Notch Divider',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Architectural hairline opening into a smooth central cradle notch with subtle indigo wash and fading 5-dot cadence on dark surfaces.',
    dimensions: '1200 × 96',
    formatNote: 'Pure transparent SVG · Dark mode',
    hasCutout: false,
    jsxSnippet: `<DarkBracketNotchSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.darkBracketNotch,
  },
  {
    id: 'dark-gradient-slashes',
    title: 'Dark Mode Angled Tick Band',
    category: 'design-elements',
    categoryLabel: 'Design Elements',
    description:
      'Fading angled slash ticks framed between two fine horizontal rules with a crisp centered square accent—crafted for long dark pages.',
    dimensions: '1200 × 84',
    formatNote: 'Pure transparent SVG · Dark mode',
    hasCutout: false,
    jsxSnippet: `<DarkGradientSlashesSvg className="w-full h-auto" />`,
    svgCode: PURE_SVG_STRINGS.darkGradientSlashes,
  },
];
