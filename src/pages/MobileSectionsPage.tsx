import { useState } from 'react';
import { ArrowDown, Check, Copy, Download } from 'lucide-react';
import { ContourBackdrop } from '../components/ContourBackdrop';
import { copyText, downloadFileUrl } from '../utils/exportAsset';

type MobileFilter =
  | 'all'
  | 'home-hero'
  | 'pricing-hero'
  | 'testimonial'
  | 'integration'
  | 'journey'
  | 'process'
  | 'launch'
  | 'handover';

type CareTier = 'none' | 'standard' | 'growth' | 'priority';

interface MobileSectionsPageProps {
  onNavigateDesktop: () => void;
  onNavigateLibrary: () => void;
}

const CARE_TIERS: { id: CareTier; name: string; price: string }[] = [
  { id: 'none', name: 'Quote only', price: '$0/mo' },
  { id: 'standard', name: 'Standard', price: '$145/mo' },
  { id: 'growth', name: 'Growth', price: '$320/mo' },
  { id: 'priority', name: 'Priority', price: '$640/mo' },
];

const FILTERS: { id: MobileFilter; label: string }[] = [
  { id: 'all', label: 'All (8)' },
  { id: 'home-hero', label: 'Home Hero' },
  { id: 'pricing-hero', label: 'Pricing' },
  { id: 'testimonial', label: 'Testimonial' },
  { id: 'integration', label: 'Integration' },
  { id: 'journey', label: 'Journey' },
  { id: 'process', label: 'Enquiry' },
  { id: 'launch', label: 'Launch' },
  { id: 'handover', label: 'Handover' },
];

const MOBILE_SNIPPETS: Record<Exclude<MobileFilter, 'all'>, string> = {
  'home-hero': `<MobileHomeHero
  heading="Websites & apps for small businesses"
  cutout="/assets/cutouts/aus-hero-founder.png"
  primaryCta="Start with a chat"
/>`,
  'pricing-hero': `<MobilePricingHero
  heading="Fixed-price quotes. Optional care."
  cutout="/assets/cutouts/aus-pricing-advisor.png"
  tiers={['Quote only $0', 'Standard $145', 'Growth $320', 'Priority $640']}
/>`,
  testimonial: `<MobileTestimonial
  author="Hamish Gallagher"
  role="Harbour Roast Co., Balmain"
  headline="No agency fluff"
/>`,
  integration: `<MobileIntegrationCard
  heading="Sync directly to Xero"
  cutout="/assets/cutouts/aus-woman-glasses-phone.png"
  highlight="3 days remaining · No conflicts"
/>`,
  journey: `<MobileJourneyApproval
  route="Parramatta → Sydney"
  total="$94.60 AUD"
  cutout="/assets/cutouts/aus-man-phone.png"
/>`,
  process: `<MobileEnquiryFlow
  surface="dark"
  steps={['Find you', 'Trust you', 'Contact you']}
/>`,
  launch: `<MobileLaunchReview
  domain="yourbusiness.com.au"
  cutout="/assets/cutouts/aus-woman-laptop.png"
/>`,
  handover: `<MobileHandoverStack
  heading="Automations you can check"
  cta="Talk through your workflow"
/>`,
};

export function MobileSectionsPage({
  onNavigateDesktop,
  onNavigateLibrary,
}: MobileSectionsPageProps) {
  const [filter, setFilter] = useState<MobileFilter>('all');
  const [showGrid, setShowGrid] = useState(false);
  const [showFoldGuide, setShowFoldGuide] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [careTier, setCareTier] = useState<CareTier>('standard');
  const [claimStatus, setClaimStatus] = useState<'pending' | 'approved' | 'declined'>('pending');

  const handleCopy = async (id: Exclude<MobileFilter, 'all'>) => {
    const ok = await copyText(MOBILE_SNIPPETS[id]);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const visible = (id: Exclude<MobileFilter, 'all'>) => filter === 'all' || filter === id;
  const surfaceBg = showGrid ? 'checker-light' : 'bg-white';

  return (
    <div>
      {/* Compact Dark Contour Intro */}
      <section className="relative isolate overflow-hidden bg-[#1b2029] text-[#f3f5f8]">
        <div
          aria-hidden="true"
          className="techstack-glow-dark pointer-events-none absolute left-1/2 top-0 h-44 w-full max-w-[820px] -translate-x-1/2"
        />
        <ContourBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 py-12 sm:py-14">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#c4b5fd]">
                Page 3 · Mobile-First Section Assets
              </p>
              <h1 className="mt-2 font-heading text-[clamp(1.85rem,3.6vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.035em] [text-wrap:balance]">
                Stripped-back sections tuned for 390 px mobile screens
              </h1>
              <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[#c4cbd6]">
                Every section removes overlapping desktop clutter so the headline, core proof,
                transparent Australian cutout, and primary thumb-sized button land cleanly inside
                the first mobile screen.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={onNavigateDesktop}
                className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#c4b5fd] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
              >
                Desktop sections →
              </button>
              <button
                type="button"
                onClick={onNavigateLibrary}
                className="inline-flex min-h-[40px] items-center text-sm font-medium text-[#e2e8f0] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
              >
                SVG Library
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="mx-auto max-w-[1240px] px-6 pt-8">
        <div className="flex flex-col gap-3 border-b border-[#e4e8ef] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#eef2f6] p-1">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === item.id
                    ? 'bg-white text-[#0d1524] shadow-sm'
                    : 'text-[#4b5565] hover:text-[#0d1524]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFoldGuide((v) => !v)}
              className={`h-8 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                showFoldGuide
                  ? 'border-[#4f46e5] bg-[#eef2ff] text-[#4338ca]'
                  : 'border-[#e4e8ef] bg-white text-[#4b5565] hover:text-[#0d1524]'
              }`}
            >
              {showFoldGuide ? 'Hide fold line' : 'Show 600px fold'}
            </button>
            <button
              type="button"
              onClick={() => setShowGrid((v) => !v)}
              className={`h-8 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                showGrid
                  ? 'border-[#4f46e5] bg-[#eef2ff] text-[#4338ca]'
                  : 'border-[#e4e8ef] bg-white text-[#4b5565] hover:text-[#0d1524]'
              }`}
            >
              {showGrid ? 'Site canvas' : 'Transparent grid'}
            </button>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#4b5565]">
          Each frame previews a realistic mobile viewport width (max 390 px). Touch targets are
          sized at 44–48 px high with single-column flow and zero horizontal scrolling.
        </p>
      </div>

      {/* Responsive Mobile Preview Grid */}
      <div className="mx-auto max-w-[1240px] px-6 py-8 pb-16">
        <div
          className={`grid gap-8 ${
            filter === 'all' ? 'md:grid-cols-2 xl:grid-cols-3' : 'max-w-[440px] mx-auto'
          }`}
        >
          {/* 01. MOBILE HOME HERO */}
          {visible('home-hero') && (
            <MobileFrameCard
              index="01"
              title="Home / Hero"
              note="Stripped overlapping badges · Fold-ready"
              copied={copiedId === 'home-hero'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('home-hero')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-hero-founder.png',
                  'aus-hero-founder-transparent.png'
                )
              }
            >
              <div className={`relative flex flex-1 flex-col overflow-hidden ${surfaceBg}`}>
                {!showGrid && (
                  <div
                    aria-hidden="true"
                    className="techstack-glow-corner pointer-events-none absolute inset-0"
                  />
                )}
                <div className="relative z-10 px-5 pt-6 pb-3">
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#6d28d9]">
                    Sydney · Australia-wide
                  </p>
                  <h2 className="mt-2 font-heading text-[1.6rem] font-bold leading-[1.12] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                    <span className="bg-gradient-to-r from-[#9333ea] to-[#4f46e5] bg-clip-text text-transparent">
                      Websites
                    </span>{' '}
                    &amp; apps for small businesses
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4b5565]">
                    Built in Sydney for phones first, with clear scope before we start.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy('home-hero')}
                    className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-[#4f46e5] font-heading text-sm font-semibold text-white transition-colors hover:bg-[#4338ca] cursor-pointer"
                  >
                    Start with a chat
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadFileUrl(
                        '/assets/cutouts/aus-hero-founder.png',
                        'aus-hero-founder-transparent.png'
                      )
                    }
                    className="mt-2 flex h-10 w-full items-center justify-center text-xs font-semibold text-[#4338ca] hover:underline cursor-pointer"
                  >
                    Free website audit →
                  </button>
                </div>

                {/* Tightly cropped transparent cutout anchored directly at bottom */}
                <div className="relative mt-auto flex h-[230px] items-end justify-center overflow-hidden px-4">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 h-[190px] w-[260px] rounded-t-full bg-[#eef2ff]/80"
                  />
                  <img
                    src="/assets/cutouts/aus-hero-founder.png"
                    alt="Australian founder holding a laptop"
                    referrerPolicy="no-referrer"
                    className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(13,21,36,0.12)]"
                  />
                  <span className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-center gap-1.5 rounded-lg border border-[#465063] bg-[#1b2029]/95 px-3 py-1.5 text-[11px] font-medium text-[#f3f5f8]">
                    <Check className="h-3 w-3 text-[#c4b5fd]" strokeWidth={2.5} />
                    Written scope · Mobile-tested
                  </span>
                </div>
              </div>
            </MobileFrameCard>
          )}

          {/* 02. MOBILE PRICING HERO */}
          {visible('pricing-hero') && (
            <MobileFrameCard
              index="02"
              title="Pricing Hero"
              note="Fixed quote + 2×2 optional care selector"
              copied={copiedId === 'pricing-hero'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('pricing-hero')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-pricing-advisor.png',
                  'aus-pricing-advisor-transparent.png'
                )
              }
            >
              <div className={`relative flex flex-1 flex-col overflow-hidden ${surfaceBg}`}>
                <div className="px-5 pt-6">
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#6d28d9]">
                    How we price work
                  </p>
                  <h2 className="mt-1.5 font-heading text-[1.45rem] font-bold leading-[1.16] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                    Fixed-price quotes. Optional care.
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#4b5565]">
                    Know the exact AUD cost before build. Add ongoing support only if you want it.
                  </p>

                  {/* Compact Advisor Cutout Row */}
                  <div className="mt-4 flex items-end gap-3 rounded-xl border border-[#e4e8ef] bg-[#f8f9fb] px-3 pt-3 overflow-hidden">
                    <img
                      src="/assets/cutouts/aus-pricing-advisor.png"
                      alt="Australian pricing advisor holding a tablet"
                      referrerPolicy="no-referrer"
                      className="h-[118px] w-auto shrink-0 object-contain object-bottom"
                    />
                    <ul className="space-y-1.5 pb-3 text-[11.5px] leading-snug text-[#0d1524]">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4f46e5]" strokeWidth={2.5} />
                        <span>Agreed written scope</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4f46e5]" strokeWidth={2.5} />
                        <span>No surprise hourly bills</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8b5cf6]" strokeWidth={2.5} />
                        <span>Zero care lock-in</span>
                      </li>
                    </ul>
                  </div>

                  {/* Interactive 2x2 Optional Care Add-On Grid */}
                  <div className="mt-4">
                    <div className="mb-2 flex items-baseline justify-between text-[11px]">
                      <span className="font-semibold text-[#0d1524]">Optional care add-on</span>
                      <span className="font-mono font-semibold text-[#4338ca] tabular-nums">
                        {CARE_TIERS.find((t) => t.id === careTier)?.price}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {CARE_TIERS.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setCareTier(tier.id)}
                          className={`flex min-h-[52px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                            careTier === tier.id
                              ? 'border-[#4f46e5] bg-[#eef2ff]'
                              : 'border-[#e4e8ef] bg-white hover:bg-[#f8f9fb]'
                          }`}
                        >
                          <span className="font-heading text-xs font-bold text-[#0d1524]">
                            {tier.name}
                          </span>
                          <span className="font-mono text-[11px] text-[#4338ca] tabular-nums">
                            {tier.price}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto p-5 pt-4">
                  <button
                    type="button"
                    onClick={() => handleCopy('pricing-hero')}
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-[#4f46e5] font-heading text-sm font-semibold text-white hover:bg-[#4338ca] cursor-pointer"
                  >
                    Talk through your project
                  </button>
                </div>
              </div>
            </MobileFrameCard>
          )}

          {/* 03. MOBILE TESTIMONIAL */}
          {visible('testimonial') && (
            <MobileFrameCard
              index="03"
              title="Organic Testimonial"
              note="No oversized side blob · Quote above fold"
              copied={copiedId === 'testimonial'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('testimonial')}
              onDownload={() =>
                downloadFileUrl('/assets/cutouts/aus-owner-testimonial.jpg', 'aus-owner-testimonial.jpg')
              }
            >
              <div className={`flex flex-1 flex-col justify-center px-5 py-8 ${surfaceBg}`}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 34"
                  className="mb-3 h-6 w-8 text-[#4f46e5]"
                  fill="currentColor"
                >
                  <path d="M0 24 C0 10, 8 2, 20 0 L22 6 C14 8, 10 12, 9 18 H18 V34 H0 Z M26 24 C26 10, 34 2, 46 0 L48 6 C40 8, 36 12, 35 18 H44 V34 H26 Z" />
                </svg>
                <h2 className="font-heading text-[1.35rem] font-bold leading-tight tracking-[-0.025em] text-[#0d1524]">
                  Great value without the fluff
                </h2>
                <blockquote className="mt-3 text-[14px] italic leading-[1.65] text-[#334155]">
                  “The site works properly on a phone, enquiries land straight in our inbox, and I
                  can update our hours in under a minute.”
                </blockquote>

                {/* Compact Attribution + Soft Blob-Clipped Thumbnail */}
                <div className="mt-6 flex items-center gap-3.5 border-t border-[#eef2f6] pt-5">
                  <div className="relative h-16 w-16 shrink-0">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-1 rounded-[42%_58%_54%_46%/48%_44%_56%_52%] bg-[#e0e7ff]"
                    />
                    <img
                      src="/assets/cutouts/aus-owner-testimonial.jpg"
                      alt="Hamish Gallagher"
                      referrerPolicy="no-referrer"
                      className="relative h-16 w-16 rounded-[44%_56%_52%_48%/50%_46%_54%_50%] object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading text-sm font-bold text-[#4338ca]">
                      Hamish Gallagher
                    </div>
                    <div className="text-xs text-[#4b5565]">
                      Harbour Roast Co. · Balmain, NSW
                    </div>
                  </div>
                </div>
              </div>
            </MobileFrameCard>
          )}

          {/* 04. MOBILE PAYROLL INTEGRATION */}
          {visible('integration') && (
            <MobileFrameCard
              index="04"
              title="Integration Benefits"
              note="Single compact sync strip · Stacked CTAs"
              copied={copiedId === 'integration'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('integration')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-woman-glasses-phone.png',
                  'aus-woman-glasses-phone-transparent.png'
                )
              }
            >
              <div className={`flex flex-1 flex-col overflow-hidden ${surfaceBg}`}>
                <div className="px-5 pt-6">
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#6d28d9]">
                    Xero Integration
                  </p>
                  <h2 className="mt-1.5 font-heading text-[1.45rem] font-bold leading-[1.16] tracking-[-0.03em] text-[#0d1524]">
                    Sync payroll &amp; leave automatically
                  </h2>
                  <ul className="mt-3.5 space-y-2 text-[13px] text-[#0d1524]">
                    {[
                      'No duplicate staff data entry',
                      'Clean Australian STP & super records',
                      'Faster onboarding for new hires',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4f46e5]" strokeWidth={2.5} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stripped single visual row instead of 4 overlapping floating widgets */}
                <div className="relative mt-4 flex items-end gap-3 px-5">
                  <img
                    src="/assets/cutouts/aus-woman-glasses-phone.png"
                    alt="Australian woman with glasses checking her phone"
                    referrerPolicy="no-referrer"
                    className="h-[180px] w-auto shrink-0 object-contain object-bottom"
                  />
                  <div className="mb-4 flex-1 rounded-xl border border-[#e4e8ef] bg-white p-3 shadow-sm">
                    <div className="flex items-center gap-2">
                      <img
                        src="/assets/cutouts/avatar-tessa.jpg"
                        alt="Tessa"
                        referrerPolicy="no-referrer"
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      <div className="leading-tight">
                        <div className="text-[11px] font-bold text-[#0d1524]">3 days left</div>
                        <div className="text-[10px] text-[#4b5565]">20 annual</div>
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center gap-1 rounded-md bg-[#1b2029] px-2 py-1 text-[10px] font-medium text-[#f3f5f8]">
                      <Check className="h-2.5 w-2.5 text-[#c4b5fd]" />
                      No conflicts
                    </div>
                  </div>
                </div>

                <div className="mt-auto space-y-2 border-t border-[#eef2f6] bg-[#f8f9fb] p-4">
                  <button
                    type="button"
                    onClick={() => handleCopy('integration')}
                    className="flex h-12 w-full items-center justify-center rounded-xl bg-[#4f46e5] font-heading text-sm font-semibold text-white hover:bg-[#4338ca] cursor-pointer"
                  >
                    Book a free demo
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadFileUrl(
                        '/assets/cutouts/aus-woman-glasses-phone.png',
                        'aus-woman-glasses-phone-transparent.png'
                      )
                    }
                    className="flex h-10 w-full items-center justify-center rounded-xl border border-[#e4e8ef] bg-white font-heading text-xs font-semibold text-[#4338ca] cursor-pointer"
                  >
                    Get a price online
                  </button>
                </div>
              </div>
            </MobileFrameCard>
          )}

          {/* 05. MOBILE JOURNEY & APPROVAL */}
          {visible('journey') && (
            <MobileFrameCard
              index="05"
              title="Journey Approval"
              note="Thumb-sized Approve / Decline controls"
              copied={copiedId === 'journey'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('journey')}
              onDownload={() =>
                downloadFileUrl('/assets/cutouts/aus-man-phone.png', 'aus-man-phone-transparent.png')
              }
            >
              <div className={`flex flex-1 flex-col overflow-hidden ${surfaceBg}`}>
                <div className="flex items-end gap-3 bg-[#f8f9fb] px-5 pt-5 border-b border-[#e4e8ef]">
                  <div className="pb-4">
                    <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#6d28d9]">
                      Field Teams
                    </p>
                    <h2 className="mt-1 font-heading text-[1.25rem] font-bold leading-tight text-[#0d1524]">
                      Approve mileage in one tap
                    </h2>
                  </div>
                  <img
                    src="/assets/cutouts/aus-man-phone.png"
                    alt="Australian man on phone"
                    referrerPolicy="no-referrer"
                    className="h-[132px] w-auto shrink-0 object-contain object-bottom"
                  />
                </div>

                {/* Single Clean Mobile Claim Card */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="overflow-hidden rounded-xl border border-[#e4e8ef] bg-white">
                    <div className="relative h-[96px] bg-[#e8eff8]">
                      <svg viewBox="0 0 320 110" className="h-full w-full" fill="none" aria-hidden="true">
                        <path d="M0 36 C85 24, 130 68, 195 54 C248 42, 285 24, 320 30 L320 0 L0 0 Z" fill="#dbeafe" />
                        <path d="M0 72 L320 56" stroke="#ffffff" strokeWidth="4" opacity="0.85" />
                        <path d="M56 76 C115 58, 185 52, 260 32" stroke="#4f46e5" strokeWidth="4.5" strokeLinecap="round" />
                        <circle cx="56" cy="76" r="6" fill="#ffffff" stroke="#4f46e5" strokeWidth="3" />
                        <circle cx="260" cy="32" r="6.5" fill="#6d28d9" stroke="#ffffff" strokeWidth="2.5" />
                      </svg>
                      <span className="absolute left-3 bottom-2 text-[10px] font-medium text-[#334155]">
                        Parramatta
                      </span>
                      <span className="absolute right-3 top-2 text-[10px] font-medium text-[#334155]">
                        Sydney CBD
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="font-heading text-sm font-bold text-[#0d1524]">
                          Client visit · 24.2 km
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            claimStatus === 'approved'
                              ? 'text-emerald-700'
                              : claimStatus === 'declined'
                              ? 'text-rose-700'
                              : 'text-[#6d28d9]'
                          }`}
                        >
                          {claimStatus === 'approved'
                            ? 'Approved'
                            : claimStatus === 'declined'
                            ? 'Declined'
                            : 'Pending'}
                        </span>
                      </div>
                      <div className="mt-2 flex items-baseline justify-between border-t border-[#eef2f6] pt-2 text-xs text-[#4b5565]">
                        <span>Total incl. $8.60 GST</span>
                        <span className="font-mono text-sm font-semibold text-[#0d1524] tabular-nums">
                          $94.60 AUD
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setClaimStatus('declined')}
                      className="h-12 rounded-xl border border-[#e4e8ef] bg-white font-heading text-sm font-semibold text-[#4b5565] hover:bg-[#f8f9fb] cursor-pointer"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => setClaimStatus('approved')}
                      className="h-12 rounded-xl bg-[#4f46e5] font-heading text-sm font-semibold text-white hover:bg-[#4338ca] cursor-pointer"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              </div>
            </MobileFrameCard>
          )}

          {/* 06. MOBILE ENQUIRY FLOW (DARK) */}
          {visible('process') && (
            <MobileFrameCard
              index="06"
              title="Three-Step Enquiry Flow"
              note="Compact dark band · Vertical scan"
              copied={copiedId === 'process'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('process')}
            >
              <div className="relative isolate flex flex-1 flex-col justify-between overflow-hidden bg-[#1b2029] px-5 py-7 text-[#f3f5f8]">
                <div
                  aria-hidden="true"
                  className="techstack-glow-dark pointer-events-none absolute left-1/2 top-0 h-32 w-full -translate-x-1/2"
                />
                <ContourBackdrop variant="dark" />
                <div className="relative z-10">
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#c4b5fd]">
                    Simple flow
                  </p>
                  <h2 className="mt-1.5 font-heading text-[1.45rem] font-bold leading-[1.18] tracking-[-0.025em]">
                    From question to clear enquiry.
                  </h2>

                  <ol className="mt-6 divide-y divide-[#333c4d]">
                    {[
                      { num: '01', title: 'Find you', text: 'What you do and which suburbs you cover.' },
                      { num: '02', title: 'Trust you', text: 'Real business details and plain answers.' },
                      { num: '03', title: 'Contact you', text: 'One obvious next step on mobile.' },
                    ].map((item) => (
                      <li key={item.num} className="flex items-start gap-3.5 py-4">
                        <span className="font-mono text-xs font-semibold text-[#c4b5fd] tabular-nums mt-0.5">
                          {item.num}
                        </span>
                        <div>
                          <div className="font-heading text-sm font-bold text-[#f3f5f8]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs leading-relaxed text-[#c4cbd6]">
                            {item.text}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy('process')}
                  className="relative z-10 mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-[#a5b4fc] font-heading text-sm font-semibold text-[#151b2b] hover:bg-[#c4b5fd] cursor-pointer"
                >
                  Talk about your website
                </button>
              </div>
            </MobileFrameCard>
          )}

          {/* 07. MOBILE LAUNCH REVIEW */}
          {visible('launch') && (
            <MobileFrameCard
              index="07"
              title="Review & Launch"
              note="Compact .com.au bar + Australian cutout"
              copied={copiedId === 'launch'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('launch')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-woman-laptop.png',
                  'aus-woman-laptop-transparent.png'
                )
              }
            >
              <div className={`flex flex-1 flex-col overflow-hidden ${surfaceBg}`}>
                <div className="px-5 pt-6">
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#6d28d9]">
                    Review and ownership
                  </p>
                  <h2 className="mt-1.5 font-heading text-[1.4rem] font-bold leading-[1.16] tracking-[-0.025em] text-[#0d1524]">
                    See it before launch.
                  </h2>

                  {/* Stripped Mini Domain Preview */}
                  <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#e4e8ef] bg-[#eef2f6] px-3 py-2 text-xs text-[#4b5565]">
                    <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
                    <span className="h-2 w-2 rounded-full bg-[#cbd5e1]" />
                    <span className="ml-1 truncate font-mono text-[11px] text-[#0d1524]">
                      yourbusiness.com.au
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-[13px] text-[#0d1524]">
                    {[
                      'Private preview link on desktop & phone',
                      'Domain and hosting stay in your name',
                      'Simple editing walkthrough included',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4338ca]" strokeWidth={2.5} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-auto flex h-[196px] items-end justify-center pt-3">
                  <img
                    src="/assets/cutouts/aus-woman-laptop.png"
                    alt="Indigenous Australian specialist holding a laptop"
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(13,21,36,0.12)]"
                  />
                </div>
              </div>
            </MobileFrameCard>
          )}

          {/* 08. MOBILE HANDOVER */}
          {visible('handover') && (
            <MobileFrameCard
              index="08"
              title="How We Hand It Over"
              note="Last section above footer · Stacked flow"
              copied={copiedId === 'handover'}
              showFoldGuide={showFoldGuide}
              onCopy={() => handleCopy('handover')}
            >
              <div className={`flex flex-1 flex-col overflow-hidden ${surfaceBg}`}>
                <div className="px-5 pt-6 pb-5">
                  <p className="font-heading text-[11px] font-bold tracking-[0.08em] text-[#6d28d9]">
                    How we hand it over
                  </p>
                  <h2 className="mt-1.5 font-heading text-[1.35rem] font-bold leading-tight tracking-[-0.025em] text-[#0d1524]">
                    Automations you can check
                  </h2>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#4b5565]">
                    Agreed rules, tested examples, and a clear log your team can see.
                  </p>

                  <div className="mt-4 space-y-0">
                    {[
                      { num: '01', label: 'Trigger', text: 'New enquiry received', dark: false },
                      { num: '02', label: 'Action', text: 'Reply & notify team', dark: false },
                      { num: '03', label: 'Check', text: 'Status visible to all', dark: true },
                    ].map((row, idx) => (
                      <div key={row.num}>
                        <div
                          className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 ${
                            row.dark
                              ? 'border-[#465063] bg-[#1b2029] text-[#f3f5f8]'
                              : 'border-[#e4e8ef] bg-white text-[#0d1524]'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] font-semibold tabular-nums ${
                              row.dark ? 'text-[#c4b5fd]' : 'text-[#4338ca]'
                            }`}
                          >
                            {row.num}
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`text-[10px] font-bold ${
                                row.dark ? 'text-[#c4b5fd]' : 'text-[#6d28d9]'
                              }`}
                            >
                              {row.label}
                            </div>
                            <div className="font-heading text-xs font-bold leading-tight">
                              {row.text}
                            </div>
                          </div>
                        </div>
                        {idx < 2 && (
                          <div className="flex justify-center py-1 text-[#94a3b8]" aria-hidden="true">
                            <ArrowDown className="h-3.5 w-3.5" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Pre-Footer Sydney Strip */}
                <div className="mt-auto bg-[#1b2029] px-5 py-5 text-[#f3f5f8]">
                  <div className="text-[11px] font-bold text-[#c4b5fd]">
                    Clear systems, zero guesswork
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('handover')}
                    className="mt-3 flex h-11 w-full items-center justify-center rounded-xl bg-[#a5b4fc] font-heading text-xs font-semibold text-[#151b2b] hover:bg-[#c4b5fd] cursor-pointer"
                  >
                    Talk through your workflow
                  </button>
                </div>
              </div>
            </MobileFrameCard>
          )}
        </div>
      </div>
    </div>
  );
}

interface MobileFrameCardProps {
  index: string;
  title: string;
  note: string;
  copied: boolean;
  showFoldGuide: boolean;
  onCopy: () => void;
  onDownload?: () => void;
  children: React.ReactNode;
}

function MobileFrameCard({
  index,
  title,
  note,
  copied,
  showFoldGuide,
  onCopy,
  onDownload,
  children,
}: MobileFrameCardProps) {
  return (
    <article className="flex flex-col">
      {/* Frame Meta Header */}
      <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
        <div className="min-w-0">
          <div className="font-heading text-sm font-bold text-[#0d1524] truncate">
            {index}. {title}
          </div>
          <div className="text-[11px] text-[#4b5565] truncate">{note}</div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[#e4e8ef] bg-white px-2 text-[11px] font-medium text-[#0d1524] hover:bg-[#eef2f6] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                JSX
              </>
            )}
          </button>
          {onDownload && (
            <button
              type="button"
              onClick={onDownload}
              aria-label={`Download cutout for ${title}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#e4e8ef] bg-white text-[#4b5565] hover:text-[#0d1524] cursor-pointer"
            >
              <Download className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Realistic 390px-proportioned Mobile Device Frame */}
      <div className="relative flex min-h-[540px] flex-1 flex-col overflow-hidden rounded-[28px] border-[6px] border-[#1b2029] bg-white shadow-[0_18px_40px_rgba(13,21,36,0.12)]">
        {/* Minimal top phone speaker bar */}
        <div className="flex h-6 shrink-0 items-center justify-center border-b border-[#eef2f6] bg-[#f8f9fb]">
          <span className="h-1 w-12 rounded-full bg-[#cbd5e1]" />
        </div>

        {/* Section Content */}
        <div className="relative flex flex-1 flex-col">
          {children}

          {/* Optional Above-the-Fold 600px Guide Line */}
          {showFoldGuide && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[460px] z-30 flex items-center border-t border-dashed border-[#ef4444]/80"
            >
              <span className="ml-auto mr-2 -translate-y-1/2 rounded bg-[#ef4444] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
                Mobile fold
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
