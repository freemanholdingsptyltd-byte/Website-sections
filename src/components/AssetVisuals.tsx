import { Calendar, Check, Download, MessageSquare, Phone, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { PURE_SVG_STRINGS } from '../data/assets';

export interface LayerProps {
  showBackdrop?: boolean;
  showUi?: boolean;
  showPerson?: boolean;
  darkSurface?: boolean;
  compact?: boolean;
  interactiveStatus?: 'pending' | 'approved' | 'declined';
  onApprove?: () => void;
  onDecline?: () => void;
}

export function ManOnPhoneComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
  interactiveStatus = 'pending',
  onApprove,
  onDecline,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[540px] h-[390px] sm:h-[430px]'
      }`}
    >
      {/* Subtle curved bracket backdrop matching attached image 1, tuned to TechStack indigo/violet */}
      {showBackdrop && (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 420"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="manArcGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="52%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <path
            d="M44 128 H152 V214 C152 272 192 308 250 308 H382 V388 H168 C94 388 44 334 44 256 Z"
            fill="url(#manArcGrad)"
            opacity={darkSurface ? '0.82' : '0.92'}
          />
          <circle cx="386" cy="112" r="2.5" fill={darkSurface ? '#a5b4fc' : '#4f46e5'} opacity="0.45" />
          <path
            d="M52 88 h10 M57 83 v10"
            stroke={darkSurface ? '#c4b5fd' : '#6366f1'}
            strokeWidth="1.5"
            opacity="0.45"
          />
        </svg>
      )}

      {/* Floating Sydney Route & Journey Map Card */}
      {showUi && (
        <div
          className={`absolute right-[6%] top-[5%] z-10 w-[56%] overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_14px_32px_rgba(13,21,36,0.12)] ${
            compact ? 'scale-[0.9] origin-top-right' : ''
          }`}
        >
          <div className="relative h-[92px] sm:h-[118px] w-full bg-[#e8eff8] overflow-hidden">
            <svg viewBox="0 0 280 140" className="h-full w-full" fill="none" aria-hidden="true">
              <path d="M0 44 C70 30, 110 80, 160 68 C210 55, 240 28, 280 38 L280 0 L0 0 Z" fill="#dbeafe" />
              <path d="M170 96 C205 78, 242 74, 280 80 L280 108 C242 100, 204 112, 170 124 Z" fill="#bfdbfe" />
              <path d="M0 84 L280 66 M95 0 L118 140 M190 0 L178 140" stroke="#ffffff" strokeWidth="4" opacity="0.88" />
              <path
                d="M58 102 C95 88, 128 66, 168 62 C202 58, 224 44, 238 36"
                stroke="#4f46e5"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <circle cx="58" cy="102" r="6" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
              <circle cx="238" cy="36" r="6.5" fill="#6d28d9" stroke="#ffffff" strokeWidth="2.5" />
            </svg>
            <span className="absolute left-3 bottom-2 text-[10px] font-medium text-[#334155]">
              Parramatta
            </span>
            <span className="absolute right-3 top-2 text-[10px] font-medium text-[#334155]">
              Sydney CBD
            </span>
          </div>
          <div className="flex items-end justify-between px-3 py-2.5">
            <div className="min-w-0">
              <div className="text-[12px] font-bold text-[#0d1524] leading-tight">Journey</div>
              <div className="mt-0.5 text-[10px] text-[#4b5565] truncate">Parramatta → Sydney</div>
            </div>
            <div className="text-right font-mono text-[11px] font-semibold text-[#4338ca] tabular-nums">
              $94.60
            </div>
          </div>
        </div>
      )}

      {/* Floating AUD Mileage Approval Card */}
      {showUi && (
        <div
          className={`absolute right-[0%] top-[24%] z-30 w-[40%] max-w-[190px] rounded-xl border border-[#e4e8ef] bg-white p-3 shadow-[0_14px_30px_rgba(13,21,36,0.14)] ${
            compact ? 'hidden sm:block scale-[0.82] origin-right' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-bold text-[#0d1524]">Mileage</span>
            <span
              className={`text-[10px] font-medium ${
                interactiveStatus === 'approved'
                  ? 'text-emerald-700'
                  : interactiveStatus === 'declined'
                  ? 'text-rose-700'
                  : 'text-[#6d28d9]'
              }`}
            >
              {interactiveStatus === 'approved'
                ? 'Approved'
                : interactiveStatus === 'declined'
                ? 'Declined'
                : 'Pending'}
            </span>
          </div>
          <div className="mt-2 space-y-1.5 text-[10px] text-[#4b5565]">
            <div className="flex justify-between">
              <span>Date</span>
              <span className="font-medium text-[#0d1524]">Tue 18 Mar</span>
            </div>
            <div className="flex justify-between">
              <span>GST</span>
              <span className="font-mono tabular-nums text-[#0d1524]">$8.60</span>
            </div>
            <div className="flex justify-between border-t border-[#eef2f6] pt-1.5">
              <span>Total</span>
              <span className="font-mono font-semibold tabular-nums text-[#0d1524]">$94.60 AUD</span>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            {onDecline ? (
              <button
                type="button"
                onClick={onDecline}
                className="rounded-md border border-[#e4e8ef] bg-white px-2 py-1 text-[10px] font-semibold text-[#4b5565] transition-colors hover:bg-[#f8f9fb] whitespace-nowrap cursor-pointer"
              >
                Decline
              </button>
            ) : (
              <span className="rounded-md border border-[#e4e8ef] bg-white px-2 py-1 text-center text-[10px] font-semibold text-[#4b5565] whitespace-nowrap">
                Decline
              </span>
            )}
            {onApprove ? (
              <button
                type="button"
                onClick={onApprove}
                className="rounded-md bg-[#4f46e5] px-2 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
              >
                Approve
              </button>
            ) : (
              <span className="rounded-md bg-[#4f46e5] px-2 py-1 text-center text-[10px] font-semibold text-white whitespace-nowrap">
                Approve
              </span>
            )}
          </div>
        </div>
      )}

      {/* Real Transparent Australian Cutout */}
      {showPerson && (
        <img
          src="/assets/cutouts/aus-man-phone.png?v=3"
          alt="Stylized matte 3D Australian man in sage overshirt using his smartphone"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-20 mx-auto h-full w-auto max-w-[82%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(13,21,36,0.12)]"
        />
      )}
    </div>
  );
}

export function WomanPayrollComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[540px] h-[400px] sm:h-[440px]'
      }`}
    >
      {/* Subtle contour arc & dot grid */}
      {showBackdrop && (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 420"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <path
            d="M72 340 C58 212, 128 96, 250 74 C368 52, 434 152, 426 286 C420 368, 344 402, 240 398 C154 394, 82 396, 72 340 Z"
            fill={darkSurface ? '#6366f1' : '#eef2ff'}
            opacity={darkSurface ? '0.18' : '0.85'}
          />
          <path
            d="M28 190 C110 132, 210 210, 320 156 C398 118, 444 166, 472 152"
            stroke={darkSurface ? '#a5b4fc' : '#4f46e5'}
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <circle cx="96" cy="96" r="2.5" fill="#8b5cf6" opacity="0.45" />
          <circle cx="114" cy="96" r="2.5" fill="#6366f1" opacity="0.3" />
          <circle cx="132" cy="96" r="2.5" fill="#4f46e5" opacity="0.2" />
        </svg>
      )}

      {/* Real Transparent Australian Cutout */}
      {showPerson && (
        <img
          src="/assets/cutouts/aus-woman-glasses-phone.png?v=3"
          alt="Stylized matte 3D Australian woman with glasses looking at her phone"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 mx-auto h-full w-auto max-w-[78%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(13,21,36,0.1)]"
        />
      )}

      {/* Sync Integration Tile (bottom left, echoing reference 3) */}
      {showUi && (
        <div
          className={`absolute bottom-[8%] left-[5%] z-20 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6366f1] via-[#7c3aed] to-[#4f46e5] text-white shadow-[0_14px_28px_rgba(79,70,229,0.28)] ${
            compact ? 'scale-90 bottom-[6%] left-[3%]' : ''
          }`}
        >
          <RefreshCw className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.9} />
          <span className="absolute -left-2.5 -top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#6d28d9] text-white shadow-sm ring-2 ring-white">
            <Download className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </div>
      )}

      {/* Floating Leave Balance Card */}
      {showUi && (
        <div
          className={`absolute right-[3%] top-[36%] z-20 flex items-center gap-2.5 rounded-xl border border-[#e4e8ef] bg-white px-3 py-2 shadow-[0_12px_28px_rgba(13,21,36,0.11)] ${
            compact ? 'scale-[0.82] origin-right top-[34%]' : ''
          }`}
        >
          <img
            src="/assets/cutouts/avatar-tessa.jpg"
            alt="Tessa"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-[#0d1524]">3 days remaining</div>
            <div className="text-[10px] text-[#4b5565] tabular-nums">20 days annual leave</div>
          </div>
        </div>
      )}

      {/* Floating Summary Ring Card */}
      {showUi && (
        <div
          className={`absolute right-[10%] top-[55%] z-20 flex items-center gap-2.5 rounded-xl border border-[#e4e8ef] bg-white px-3 py-2 shadow-[0_12px_28px_rgba(13,21,36,0.11)] ${
            compact ? 'hidden sm:flex scale-[0.8] origin-right' : ''
          }`}
        >
          <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
            <circle cx="20" cy="20" r="15" fill="none" stroke="#eef2f6" strokeWidth="4.5" />
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="#4f46e5"
              strokeWidth="4.5"
              strokeDasharray="64 95"
              strokeLinecap="round"
              transform="rotate(-90 20 20)"
            />
            <circle
              cx="20"
              cy="20"
              r="15"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="4.5"
              strokeDasharray="16 95"
              strokeDashoffset="-68"
              strokeLinecap="round"
              transform="rotate(-90 20 20)"
            />
            <text
              x="20"
              y="24"
              textAnchor="middle"
              className="fill-[#0d1524] font-heading text-[12px] font-bold"
            >
              2
            </text>
          </svg>
          <div className="text-[10px] leading-snug">
            <div className="font-bold text-[#0d1524]">My Summary</div>
            <div className="text-[#4b5565]">1 Annual Leave</div>
            <div className="text-[#4b5565]">1 Personal Leave</div>
          </div>
        </div>
      )}

      {/* Floating Approval Card with Lachlan avatar */}
      {showUi && (
        <div
          className={`absolute bottom-[6%] right-[4%] z-20 rounded-xl border border-[#e4e8ef] bg-white px-3 py-2.5 shadow-[0_14px_30px_rgba(13,21,36,0.12)] ${
            compact ? 'scale-[0.8] origin-bottom-right' : ''
          }`}
        >
          <div className="flex items-center gap-2.5">
            <img
              src="/assets/cutouts/avatar-lachlan.jpg"
              alt="Lachlan"
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-full object-cover"
            />
            <div className="text-[10px] leading-tight pr-2">
              <div className="font-semibold text-[#0d1524]">Lachlan requested</div>
              <div className="text-[#4b5565]">annual leave · Sydney</div>
            </div>
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#eef2f6] text-[#64748b]">
                <X className="h-3 w-3" />
              </span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4f46e5] text-white">
                <Check className="h-3 w-3" />
              </span>
            </div>
          </div>
          <div className="mt-1.5 flex justify-end">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#1b2029] px-2 py-0.5 text-[10px] font-medium text-[#f3f5f8]">
              <Check className="h-2.5 w-2.5 text-[#c4b5fd]" />
              No conflicts
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function OrganicBlobPortraitComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[520px] h-[360px] sm:h-[400px]'
      }`}
    >
      <svg viewBox="0 0 540 420" className="h-full w-full overflow-visible" fill="none">
        <defs>
          <clipPath id="testimonialBlobClip">
            <path d="M108 168 C94 94, 152 38, 224 44 C294 50, 326 98, 386 112 C422 120, 424 156, 396 206 C362 268, 320 356, 232 364 C150 370, 120 250, 108 168 Z" />
          </clipPath>
          <pattern id="blobDotPattern" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.75" fill={darkSurface ? '#a5b4fc' : '#4f46e5'} fillOpacity="0.48" />
          </pattern>
        </defs>

        {showBackdrop && (
          <g>
            <path
              d="M16 142 C4 68, 80 12, 162 24 C236 34, 272 108, 266 196 C260 288, 206 382, 114 398 C34 412, 24 214, 16 142 Z"
              fill={darkSurface ? '#6366f1' : '#e0e7ff'}
              opacity={darkSurface ? '0.2' : '0.68'}
            />
            <path
              d="M58 106 C64 44, 130 14, 198 34 C252 50, 272 122, 234 188 C196 254, 116 266, 78 214 C56 184, 54 148, 58 106 Z"
              fill="url(#blobDotPattern)"
            />
          </g>
        )}

        {showPerson && (
          <g>
            <path
              d="M108 168 C94 94, 152 38, 224 44 C294 50, 326 98, 386 112 C422 120, 424 156, 396 206 C362 268, 320 356, 232 364 C150 370, 120 250, 108 168 Z"
              fill="#eef2f6"
            />
            <image
              href="/assets/cutouts/aus-owner-testimonial.jpg"
              x="76"
              y="32"
              width="370"
              height="346"
              preserveAspectRatio="xMidYMin slice"
              clipPath="url(#testimonialBlobClip)"
            />
          </g>
        )}

        {/* Hand-drawn swooping loop arrow pointing right to quote */}
        {showUi && (
          <g stroke={darkSurface ? '#a5b4fc' : '#4f46e5'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M512 246 C474 228, 456 200, 466 180 C474 164, 492 174, 486 192 C478 214, 438 206, 404 162" />
            <path d="M402 176 L402 160 L418 163" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function WomanTabletComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[460px] h-[380px]'
      }`}
    >
      {showBackdrop && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-[12%] top-[10%] bottom-[6%] rounded-[28px] ${
            darkSurface ? 'techstack-dot-grid-dark opacity-70' : 'techstack-dot-grid'
          }`}
        />
      )}

      {showPerson && (
        <img
          src="/assets/cutouts/aus-woman-tablet.png?v=3"
          alt="Stylized matte 3D Australian woman manager holding a tablet"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 mx-auto h-full w-auto max-w-[82%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(13,21,36,0.12)]"
        />
      )}

      {showUi && (
        <div
          className={`absolute bottom-[6%] left-[4%] z-20 max-w-[92%] rounded-xl border border-[#e4e8ef] bg-white px-3.5 py-2.5 shadow-[0_14px_28px_rgba(13,21,36,0.12)] ${
            compact ? 'scale-[0.86] origin-bottom-left' : ''
          }`}
        >
          <div className="text-[11px] font-bold text-[#0d1524] whitespace-nowrap">Site Walkthrough Booked</div>
          <div className="mt-0.5 text-[10px] text-[#4b5565] whitespace-nowrap">Surry Hills · Thu 10:30 am AEST</div>
        </div>
      )}
    </div>
  );
}

export function FounderCallComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[460px] h-[380px]'
      }`}
    >
      {showBackdrop && (
        <svg viewBox="0 0 420 380" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          <circle
            cx="210"
            cy="210"
            r="142"
            stroke={darkSurface ? '#a5b4fc' : '#4f46e5'}
            strokeOpacity={darkSurface ? '0.28' : '0.2'}
            strokeWidth="22"
            strokeDasharray="280 620"
            strokeLinecap="round"
            transform="rotate(-120 210 210)"
          />
          <circle cx="210" cy="210" r="118" fill={darkSurface ? '#6366f1' : '#eef2ff'} opacity={darkSurface ? '0.16' : '0.85'} />
        </svg>
      )}

      {showPerson && (
        <img
          src="/assets/cutouts/aus-man-call.png?v=3"
          alt="Stylized matte 3D Australian tech founder smiling on a phone call"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 mx-auto h-full w-auto max-w-[80%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(13,21,36,0.12)]"
        />
      )}

      {showUi && (
        <div
          className={`absolute bottom-[10%] right-[4%] z-20 flex items-center gap-2.5 rounded-xl border border-[#e4e8ef] bg-white px-3.5 py-2.5 shadow-[0_14px_28px_rgba(13,21,36,0.12)] ${
            compact ? 'scale-[0.84] origin-bottom-right' : ''
          }`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4f46e5] text-white">
            <Phone className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-bold text-[#0d1524]">Sydney Support Line</div>
            <div className="font-mono text-[10px] text-[#4b5565] tabular-nums">(02) 9123 4567</div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SpecialistLaunchComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[540px] h-[390px]'
      }`}
    >
      {showBackdrop && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-[6%] top-[14%] bottom-[8%] rounded-2xl border ${
            darkSurface
              ? 'border-[#465063] bg-[#222936]/55'
              : 'border-[#e4e8ef] bg-[#f8f9fb]/75'
          }`}
        />
      )}

      {showUi && (
        <div
          className={`absolute left-[0%] top-[16%] z-10 w-[58%] overflow-hidden rounded-xl border border-[#e4e8ef] bg-white shadow-[0_16px_32px_rgba(13,21,36,0.1)] ${
            compact ? 'scale-[0.86] origin-top-left' : ''
          }`}
        >
          <div className="flex h-7 items-center gap-1.5 border-b border-[#e4e8ef] bg-[#eef2f6] px-2.5">
            <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
            <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
            <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
            <span className="mx-auto rounded bg-white px-2.5 py-0.5 text-[9px] text-[#4b5565] whitespace-nowrap">
              yourbusiness.com.au
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 p-3.5">
            <div className="space-y-2">
              <div className="h-1.5 w-10 rounded-full bg-[#8b5cf6]/60" />
              <div className="h-2.5 w-full rounded-full bg-[#0d1524]" />
              <div className="h-2.5 w-4/5 rounded-full bg-[#0d1524]" />
              <div className="h-1.5 w-full rounded-full bg-[#cbd5e1]" />
              <div className="h-5 w-16 rounded bg-[#4f46e5]" />
            </div>
            <div className="rounded-lg bg-[#eef2f6] h-20 sm:h-24 overflow-hidden relative">
              <div className="absolute -bottom-3 left-1 h-16 w-16 rotate-[-18deg] rounded-t-2xl bg-[#8b5cf6]/35" />
              <div className="absolute -bottom-4 right-0 h-16 w-16 rotate-[22deg] rounded-t-2xl bg-[#4f46e5]/55" />
            </div>
          </div>
        </div>
      )}

      {showPerson && (
        <img
          src="/assets/cutouts/aus-woman-laptop.png?v=4"
          alt="Stylized matte 3D Indigenous Australian specialist holding a full open silver laptop"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute bottom-0 right-0 z-20 h-[94%] w-auto max-w-[68%] object-contain object-bottom drop-shadow-[0_12px_24px_rgba(13,21,36,0.12)]"
        />
      )}
    </div>
  );
}

export function HeroFounderComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[520px] h-[410px] sm:h-[460px]'
      }`}
    >
      {showBackdrop && (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="heroFounderArc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity={darkSurface ? '0.32' : '0.14'} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={darkSurface ? '0.26' : '0.1'} />
            </linearGradient>
          </defs>
          <path
            d="M72 372 C46 254, 108 118, 236 86 C356 56, 434 148, 424 278 C416 376, 338 416, 224 414 C138 412, 86 410, 72 372 Z"
            fill="url(#heroFounderArc)"
          />
          <path
            d="M36 226 C118 176, 212 246, 326 196 C394 166, 434 186, 464 176"
            stroke={darkSurface ? '#a5b4fc' : '#4f46e5'}
            strokeOpacity={darkSurface ? '0.32' : '0.22'}
            strokeWidth="1.25"
          />
          <path
            d="M90 108 h10 M95 103 v10 M392 118 h10 M397 113 v10"
            stroke={darkSurface ? '#c4b5fd' : '#6366f1'}
            strokeWidth="1.4"
            opacity="0.5"
          />
        </svg>
      )}

      {showPerson && (
        <img
          src="/assets/cutouts/aus-hero-founder.png?v=3"
          alt="Stylized matte 3D Australian founder in a charcoal blazer holding a laptop"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 mx-auto h-full w-auto max-w-[82%] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(13,21,36,0.14)]"
        />
      )}

      {showUi && (
        <>
          <div
            className={`absolute left-[2%] top-[24%] z-20 flex items-center gap-2.5 rounded-xl border border-[#e4e8ef] bg-white px-3 py-2 shadow-[0_12px_28px_rgba(13,21,36,0.11)] ${
              compact ? 'scale-[0.8] origin-left' : ''
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef2ff] text-[#4338ca]">
              <MessageSquare className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <div className="text-[11px] font-bold text-[#0d1524]">Form submitted</div>
              <div className="text-[10px] text-[#4b5565]">SMS reply sent in 10s</div>
            </div>
          </div>

          <div
            className={`absolute right-[2%] top-[44%] z-20 flex items-center gap-2.5 rounded-xl border border-[#e4e8ef] bg-white px-3 py-2 shadow-[0_12px_28px_rgba(13,21,36,0.11)] ${
              compact ? 'scale-[0.8] origin-right' : ''
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4f46e5] text-white">
              <Calendar className="h-3.5 w-3.5" />
            </span>
            <div className="leading-tight">
              <div className="text-[11px] font-bold text-[#0d1524]">Calendar booked</div>
              <div className="text-[10px] text-[#4b5565]">10-min scope chat · AEST</div>
            </div>
          </div>

          <div
            className={`absolute bottom-[8%] left-[8%] z-20 flex items-center gap-2 rounded-xl border border-[#465063] bg-[#1b2029] px-3 py-2 text-[#f3f5f8] shadow-[0_14px_28px_rgba(13,21,36,0.18)] ${
              compact ? 'hidden sm:flex scale-[0.82] origin-bottom-left' : ''
            }`}
          >
            <Check className="h-3.5 w-3.5 text-[#c4b5fd]" strokeWidth={2.5} />
            <span className="text-[10.5px] font-medium">Clear scope before build</span>
          </div>
        </>
      )}
    </div>
  );
}

export function PricingAdvisorComposition({
  showBackdrop = true,
  showUi = true,
  showPerson = true,
  darkSurface = false,
  compact = false,
}: LayerProps) {
  return (
    <div
      className={`relative mx-auto w-full select-none ${
        compact ? 'max-w-[360px] h-[270px]' : 'max-w-[520px] h-[410px] sm:h-[450px]'
      }`}
    >
      {showBackdrop && (
        <svg
          aria-hidden="true"
          viewBox="0 0 480 440"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          <path
            d="M84 114 H168 C294 114, 386 198, 386 322 V394 H84 Z"
            fill={darkSurface ? '#6366f1' : '#eef2ff'}
            opacity={darkSurface ? '0.2' : '0.9'}
          />
          <path
            d="M114 78 C242 54, 368 122, 412 244"
            stroke={darkSurface ? '#a5b4fc' : '#4f46e5'}
            strokeOpacity={darkSurface ? '0.35' : '0.26'}
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <circle cx="386" cy="96" r="2.5" fill="#8b5cf6" opacity="0.5" />
          <circle cx="404" cy="96" r="2.5" fill="#6366f1" opacity="0.35" />
          <circle cx="422" cy="96" r="2.5" fill="#4f46e5" opacity="0.2" />
        </svg>
      )}

      {showPerson && (
        <img
          src="/assets/cutouts/aus-pricing-advisor.png?v=3"
          alt="Stylized matte 3D Australian client advisor in a slate-indigo blazer holding a tablet"
          referrerPolicy="no-referrer"
          className="pointer-events-none relative z-10 mx-auto h-full w-auto max-w-[80%] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(13,21,36,0.14)]"
        />
      )}

      {showUi && (
        <>
          <div
            className={`absolute right-[2%] top-[20%] z-20 w-[44%] max-w-[210px] rounded-xl border border-[#e4e8ef] bg-white p-3.5 shadow-[0_14px_32px_rgba(13,21,36,0.12)] ${
              compact ? 'scale-[0.8] origin-top-right' : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-[#0d1524]">Fixed Quote</span>
              <span className="text-[10px] font-semibold text-[#4338ca]">AUD</span>
            </div>
            <div className="mt-2 space-y-1.5 text-[10px] text-[#4b5565]">
              <div className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[#4f46e5]" />
                <span>Written scope agreed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[#4f46e5]" />
                <span>No surprise billing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[#8b5cf6]" />
                <span>Optional care plan</span>
              </div>
            </div>
          </div>

          <div
            className={`absolute bottom-[8%] left-[4%] z-20 flex items-center gap-2.5 rounded-xl border border-[#e4e8ef] bg-white px-3 py-2 shadow-[0_14px_28px_rgba(13,21,36,0.12)] ${
              compact ? 'scale-[0.8] origin-bottom-left' : ''
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f3e8ff] text-[#6d28d9]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <div className="text-[11px] font-bold text-[#0d1524]">Optional Care Add-On</div>
              <div className="font-mono text-[10px] text-[#4b5565] tabular-nums">From $145/mo AUD</div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function RenderAssetVisual({
  assetId,
  ...props
}: { assetId: string } & LayerProps) {
  switch (assetId) {
    case 'hero-founder-composite':
      return <HeroFounderComposition {...props} />;
    case 'pricing-advisor-composite':
      return <PricingAdvisorComposition {...props} />;
    case 'man-on-phone':
      return <ManOnPhoneComposition {...props} />;
    case 'woman-payroll-sync':
      return <WomanPayrollComposition {...props} />;
    case 'organic-blob-portrait':
      return <OrganicBlobPortraitComposition {...props} />;
    case 'woman-tablet-enquiry':
      return <WomanTabletComposition {...props} />;
    case 'founder-on-call':
      return <FounderCallComposition {...props} />;
    case 'specialist-laptop-launch':
      return <SpecialistLaunchComposition {...props} />;
    case 'sydney-route-map':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.sydneyRouteMap }}
        />
      );
    case 'browser-mobile-preview':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.browserMobilePreview }}
        />
      );
    case 'leave-summary-widget':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.leaveSummaryWidget }}
        />
      );
    case 'contour-wave-tile':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.contourWaveTile }}
        />
      );
    case 'editorial-arrows':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.editorialArrows }}
        />
      );
    case 'dot-matrix-shapes':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.dotMatrixShapes }}
        />
      );
    case 'automation-handover-flow':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.automationHandoverFlow }}
        />
      );
    case 'organic-pebble-blob':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.organicPebbleBlob }}
        />
      );
    case 'ribbon-arch-shape':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.ribbonArchShape }}
        />
      );
    case 'layered-wave-blob':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.layeredWaveBlob }}
        />
      );
    case 'morph-pill-cluster':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.morphPillCluster }}
        />
      );
    case 'mesh-halftone-blob':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.meshHalftoneBlob }}
        />
      );
    case 'contour-wave-divider':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto [&_svg]:rounded-md"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.contourWaveDivider }}
        />
      );
    case 'angled-grid-divider':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto [&_svg]:rounded-md"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.angledGridDivider }}
        />
      );
    case 'curve-ribbon-divider':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.curveRibbonDivider }}
        />
      );
    case 'hairline-dot-separator':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.hairlineDotSeparator }}
        />
      );
    case 'stepped-corner-bracket':
      return (
        <div
          className="flex h-full w-full items-center justify-center p-3"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.steppedCornerBracket }}
        />
      );
    case 'dark-glow-hairline':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.darkGlowHairline }}
        />
      );
    case 'dark-dashed-circuit':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.darkDashedCircuit }}
        />
      );
    case 'dark-contour-crease':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.darkContourCrease }}
        />
      );
    case 'dark-bracket-notch':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.darkBracketNotch }}
        />
      );
    case 'dark-gradient-slashes':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-2 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: PURE_SVG_STRINGS.darkGradientSlashes }}
        />
      );
    default:
      return null;
  }
}
