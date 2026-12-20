import { useState } from 'react';
import { ArrowDown, Check, Copy, Download } from 'lucide-react';
import { ContourBackdrop } from '../components/ContourBackdrop';
import {
  HeroFounderComposition,
  ManOnPhoneComposition,
  OrganicBlobPortraitComposition,
  PricingAdvisorComposition,
  SpecialistLaunchComposition,
  WomanPayrollComposition,
} from '../components/AssetVisuals';
import { copyText, downloadFileUrl } from '../utils/exportAsset';

type SectionFilter =
  | 'all'
  | 'home-hero'
  | 'pricing-hero'
  | 'testimonial'
  | 'integration'
  | 'journey'
  | 'process'
  | 'launch'
  | 'handover';
type CanvasMode = 'site' | 'checker';
type CarePlanId = 'none' | 'standard' | 'growth' | 'priority';

interface SectionAssetsPageProps {
  onNavigateLibrary: () => void;
}

const CARE_PLANS: {
  id: CarePlanId;
  name: string;
  price: string;
  summary: string;
  detail: string;
}[] = [
  {
    id: 'none',
    name: 'No ongoing plan',
    price: '$0 / mo',
    summary: 'Fixed-price build and full handover only.',
    detail: 'All accounts, domain, and code stay with your business.',
  },
  {
    id: 'standard',
    name: 'Standard Care',
    price: '$145 / mo',
    summary: '24/7 uptime, SSL, weekly backups & updates.',
    detail: 'Includes up to 30 mins/mo of minor text or image edits.',
  },
  {
    id: 'growth',
    name: 'Growth Care',
    price: '$320 / mo',
    summary: 'Daily backups, form checks & priority fixes.',
    detail: 'Includes up to 1.5 hrs/mo of updates and improvements.',
  },
  {
    id: 'priority',
    name: 'Priority Care',
    price: '$640 / mo',
    summary: 'Staging site, same-day response & log checks.',
    detail: 'Includes up to 3.5 hrs/mo for apps and critical workflows.',
  },
];

const SECTION_FILTERS: { id: SectionFilter; label: string }[] = [
  { id: 'all', label: 'All Sections' },
  { id: 'home-hero', label: 'Home Hero' },
  { id: 'pricing-hero', label: 'Pricing Hero' },
  { id: 'testimonial', label: 'Testimonial' },
  { id: 'integration', label: 'Integration' },
  { id: 'journey', label: 'Journey' },
  { id: 'process', label: 'Enquiry Flow' },
  { id: 'launch', label: 'Launch Review' },
  { id: 'handover', label: 'Handover' },
];

const SECTION_SNIPPETS: Record<Exclude<SectionFilter, 'all'>, string> = {
  'home-hero': `<HomeHeroSection
  eyebrow="Sydney · Serving Australia-wide"
  heading="Websites, automations and custom apps for small businesses"
  cutout="/assets/cutouts/aus-hero-founder.png"
  primaryCta="Start with a chat"
  secondaryCta="Get your free website audit"
/>`,
  'pricing-hero': `<PricingHeroSection
  eyebrow="How we price work"
  heading="Clear fixed-price quotes, with optional support after launch"
  cutout="/assets/cutouts/aus-pricing-advisor.png"
  fixedQuoteBenefits={['Written scope before build', 'Zero surprise hourly bills']}
  optionalCarePlans={['Standard $145/mo', 'Growth $320/mo', 'Priority $640/mo']}
/>`,
  testimonial: `<TestimonialBlobSection
  quote="Clear work without the agency fluff"
  author="Hamish Gallagher"
  role="Owner, Harbour Roast Co. · Balmain, NSW"
  portrait="/assets/cutouts/aus-owner-testimonial.jpg"
/>`,
  integration: `<PayrollIntegrationSplit
  heading="Benefits of Xero Payroll Integration"
  cutout="/assets/cutouts/aus-woman-glasses-phone.png"
  primaryCta="Book a free demo"
  secondaryCta="Get a price online"
/>`,
  journey: `<JourneyApprovalHero
  heading="Track visits and approve mileage from your phone"
  cutout="/assets/cutouts/aus-man-phone.png"
  route="Parramatta → Sydney CBD"
  amount="$94.60 AUD"
/>`,
  process: `<ThreeStepEnquiryFlow
  surface="dark"
  contourBackdrop={true}
  steps={['Find you', 'Trust you', 'Contact you']}
/>`,
  launch: `<LaunchReviewSplit
  heading="See it before launch. Know what happens after."
  domain="yourbusiness.com.au"
  cutout="/assets/cutouts/aus-woman-laptop.png"
/>`,
  handover: `<AutomationHandoverSection
  eyebrow="How we hand it over"
  heading="Automations your team can understand and check"
  steps={[
    { label: 'Trigger', text: 'New enquiry received' },
    { label: 'Action', text: 'Reply and notify the team' },
    { label: 'Check', text: 'Status visible to your team' },
  ]}
/>`,
};

export function SectionAssetsPage({ onNavigateLibrary }: SectionAssetsPageProps) {
  const [filter, setFilter] = useState<SectionFilter>('all');
  const [canvasMode, setCanvasMode] = useState<CanvasMode>('site');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expenseStatus, setExpenseStatus] = useState<'pending' | 'approved' | 'declined'>('pending');
  const [selectedCare, setSelectedCare] = useState<CarePlanId>('standard');

  const handleCopy = async (key: Exclude<SectionFilter, 'all'>) => {
    const ok = await copyText(SECTION_SNIPPETS[key]);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    }
  };

  const show = (key: Exclude<SectionFilter, 'all'>) => filter === 'all' || filter === key;

  const lightCanvasClass =
    canvasMode === 'checker' ? 'checker-light' : 'bg-white';

  return (
    <div>
      {/* Compact Page 2 Header Band */}
      <section className="relative isolate overflow-hidden bg-[#1b2029] text-[#f3f5f8]">
        <div
          aria-hidden="true"
          className="techstack-glow-dark pointer-events-none absolute left-1/2 top-0 h-48 w-full max-w-[860px] -translate-x-1/2"
        />
        <ContourBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 py-12 sm:py-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#c4b5fd]">
                Page 2 · Full-Width Section Assets
              </p>
              <h1 className="mt-2.5 font-heading text-[clamp(2rem,3.8vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.035em] [text-wrap:balance]">
                Complete website sections with transparent Australian assets
              </h1>
              <p className="mt-3.5 max-w-[60ch] text-[15px] leading-relaxed text-[#c4cbd6]">
                Full-width testimonial, integration, journey, enquiry, and launch review sections
                layered with subtle contour waves, dot-matrix textures, and hairline borders
                matching TechStack Sydney.
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateLibrary}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[#c4b5fd] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer lg:self-end"
            >
              ← Back to SVG Library
            </button>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="mx-auto max-w-[1240px] px-6 pt-8">
        <div className="flex flex-col gap-3 border-b border-[#e4e8ef] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#eef2f6] p-1">
            {SECTION_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === item.id
                    ? 'bg-white text-[#0d1524] shadow-sm'
                    : 'text-[#4b5565] hover:text-[#0d1524]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto">
            <span className="text-xs font-medium text-[#4b5565]">Section canvas</span>
            <div className="flex items-center gap-1 rounded-lg bg-[#eef2f6] p-1">
              <button
                type="button"
                onClick={() => setCanvasMode('site')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  canvasMode === 'site'
                    ? 'bg-white text-[#0d1524] shadow-sm'
                    : 'text-[#4b5565] hover:text-[#0d1524]'
                }`}
              >
                Site Canvas
              </button>
              <button
                type="button"
                onClick={() => setCanvasMode('checker')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  canvasMode === 'checker'
                    ? 'bg-white text-[#0d1524] shadow-sm'
                    : 'text-[#4b5565] hover:text-[#0d1524]'
                }`}
              >
                Transparent Grid
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sections Stack */}
      <div className="mx-auto max-w-[1240px] space-y-12 px-6 py-10">
        {/* SECTION 01: Home / Hero Section (Reference: techstacksydney.com/) */}
        {show('home-hero') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="01"
              title="Home / Hero Section"
              meta="Reference: techstacksydney.com · New Australian founder cutout · Contour glow"
              copied={copiedKey === 'home-hero'}
              onCopy={() => handleCopy('home-hero')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-hero-founder.png?v=3',
                  'aus-hero-founder-transparent.png'
                )
              }
              downloadLabel="Cutout PNG"
            />
            <div className={`relative isolate overflow-hidden px-6 py-12 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              {canvasMode === 'site' && (
                <>
                  <div
                    aria-hidden="true"
                    className="techstack-glow-corner pointer-events-none absolute inset-0"
                  />
                  <ContourBackdrop variant="light" className="opacity-70" />
                </>
              )}
              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.96fr)]">
                <div className="max-w-xl">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#6d28d9]">
                    Sydney · Serving Australia-wide
                  </p>
                  <h2 className="mt-3 font-heading text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.035em] text-[#0d1524] [text-wrap:balance]">
                    <span className="bg-gradient-to-r from-[#9333ea] via-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">
                      Websites
                    </span>
                    , automations and custom apps for small businesses
                  </h2>
                  <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#4b5565] sm:text-base">
                    Based in Sydney, we help owners across Australia build and improve the websites
                    and tools their business relies on — clear scope, built for mobile, and easy to
                    manage after launch.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleCopy('home-hero')}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#4f46e5] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
                    >
                      Start with a chat
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadFileUrl(
                          '/assets/cutouts/aus-hero-founder.png?v=3',
                          'aus-hero-founder-transparent.png'
                        )
                      }
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#4338ca] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Get your free website audit <span aria-hidden="true">→</span>
                    </button>
                  </div>

                  <div className="mt-9 grid gap-4 border-t border-[#e4e8ef] pt-6 sm:grid-cols-3">
                    {[
                      { title: 'Clear written scope', detail: 'Agreed before work begins' },
                      { title: 'Built for mobile', detail: 'Tested on real phones' },
                      { title: 'Direct ownership', detail: 'Domains stay in your name' },
                    ].map((point) => (
                      <div key={point.title}>
                        <div className="font-heading text-xs font-bold text-[#0d1524]">
                          {point.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[#4b5565]">{point.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <HeroFounderComposition showBackdrop showUi showPerson />
              </div>
            </div>
          </section>
        )}

        {/* SECTION 02: Pricing Hero Section (Reference: techstacksydney.com/pricing/) */}
        {show('pricing-hero') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="02"
              title="Pricing Hero — Fixed Quote + Optional Support"
              meta="Reference: techstacksydney.com/pricing · New Australian advisor cutout · Care add-ons"
              copied={copiedKey === 'pricing-hero'}
              onCopy={() => handleCopy('pricing-hero')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-pricing-advisor.png?v=3',
                  'aus-pricing-advisor-transparent.png'
                )
              }
              downloadLabel="Cutout PNG"
            />
            <div className={`relative isolate overflow-hidden px-6 py-12 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              {canvasMode === 'site' && <ContourBackdrop variant="light" className="opacity-55" />}
              <div className="relative z-10">
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.95fr)]">
                  <div className="max-w-xl">
                    <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#6d28d9]">
                      How we price work
                    </p>
                    <h2 className="mt-2.5 font-heading text-[clamp(1.85rem,3.2vw,2.65rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                      Clear fixed-price quotes, with optional support after launch
                    </h2>
                    <p className="mt-4 max-w-[56ch] text-[15px] leading-relaxed text-[#4b5565]">
                      We quote websites, apps, and automations against a written scope we agree
                      together. You know the exact cost upfront — and ongoing care plans are an
                      optional addition whenever you want us looking after updates.
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {[
                        'Fixed AUD price tied to an agreed written scope — no surprise hourly bills',
                        'Review deliverables, timeline, and limits clearly before committing',
                        'Support & care plans are completely optional additions after launch',
                        'Switch, upgrade, or step down care tiers at any point with zero lock-in',
                      ].map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0d1524]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4f46e5]" strokeWidth={2.5} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopy('pricing-hero')}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#4f46e5] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
                      >
                        Talk through your project
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCare((prev) => (prev === 'none' ? 'growth' : 'none'))}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[#e4e8ef] bg-white px-5 py-2.5 font-heading text-sm font-semibold text-[#0d1524] transition-colors hover:bg-[#f8f9fb] whitespace-nowrap cursor-pointer"
                      >
                        {selectedCare === 'none' ? 'Preview with Care add-on' : 'Preview fixed-quote only'}
                      </button>
                    </div>
                  </div>

                  <PricingAdvisorComposition showBackdrop showUi showPerson />
                </div>

                {/* 3-Step Quote Rhythm matching pricing/ */}
                <div className="mt-10 grid gap-6 border-t border-[#e4e8ef] pt-8 md:grid-cols-3">
                  {[
                    {
                      num: '01',
                      title: 'Start with a conversation',
                      text: 'Tell us what you need and what tools your business already uses.',
                    },
                    {
                      num: '02',
                      title: 'Agree the fixed scope',
                      text: 'We confirm features, limits, and exactly what is included in writing.',
                    },
                    {
                      num: '03',
                      title: 'Choose optional care later',
                      text: 'Launch with full ownership, or add a monthly care plan when ready.',
                    },
                  ].map((step) => (
                    <div key={step.num} className="border-t-2 border-[#4f46e5]/80 pt-3">
                      <span className="font-mono text-xs font-semibold text-[#6d28d9] tabular-nums">
                        {step.num}
                      </span>
                      <h3 className="mt-1.5 font-heading text-sm font-bold text-[#0d1524]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">{step.text}</p>
                    </div>
                  ))}
                </div>

                {/* Interactive Optional Care Plan Add-On Strip */}
                <div className="mt-8 rounded-2xl border border-[#e4e8ef] bg-[#f8f9fb] p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-heading text-sm font-bold text-[#0d1524]">
                        Fixed-Price Build + Optional Care Plan Add-On
                      </h3>
                      <p className="text-xs text-[#4b5565]">
                        Select an optional post-launch plan to preview how it pairs with a fixed project quote.
                      </p>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#4338ca] tabular-nums">
                      Add-on: {CARE_PLANS.find((p) => p.id === selectedCare)?.price} AUD
                    </span>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {CARE_PLANS.map((plan) => {
                      const active = selectedCare === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedCare(plan.id)}
                          className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#4f46e5] bg-white shadow-[0_8px_20px_rgba(79,70,229,0.08)]'
                              : 'border-[#e4e8ef] bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-heading text-xs font-bold text-[#0d1524]">
                              {plan.name}
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-sm font-semibold text-[#4338ca] tabular-nums">
                            {plan.price}
                          </div>
                          <p className="mt-1.5 text-[11px] leading-snug text-[#4b5565]">
                            {plan.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-3 text-xs text-[#4b5565]">
                    Selected:{' '}
                    <span className="font-medium text-[#0d1524]">
                      Fixed written quote + {CARE_PLANS.find((p) => p.id === selectedCare)?.name}
                    </span>{' '}
                    — {CARE_PLANS.find((p) => p.id === selectedCare)?.detail}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 03: Organic Blob Testimonial (Matches Attached Image 2) */}
        {show('testimonial') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="03"
              title="Organic Testimonial Spotlight"
              meta="Blob clip-path · Curved dot matrix · Loop arrow · Australian business owner"
              copied={copiedKey === 'testimonial'}
              onCopy={() => handleCopy('testimonial')}
              onDownload={() =>
                downloadFileUrl('/assets/cutouts/aus-owner-testimonial.jpg', 'aus-owner-testimonial.jpg')
              }
              downloadLabel="Portrait JPG"
            />
            <div className={`relative overflow-hidden px-6 py-14 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              {/* Subtle top-right 5-dot accent (echoing attached image 2) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-8 top-6 flex items-center gap-2.5"
              >
                {[0.85, 0.7, 0.55, 0.4, 0.25].map((op, i) => (
                  <span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-[#4f46e5]"
                    style={{ opacity: op }}
                  />
                ))}
              </div>

              <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                <OrganicBlobPortraitComposition showBackdrop showUi showPerson />

                <div className="max-w-lg">
                  {/* Clean quote mark SVG */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 34"
                    className="mb-4 h-7 w-9 text-[#4f46e5]"
                    fill="currentColor"
                  >
                    <path d="M0 24 C0 10, 8 2, 20 0 L22 6 C14 8, 10 12, 9 18 H18 V34 H0 Z M26 24 C26 10, 34 2, 46 0 L48 6 C40 8, 36 12, 35 18 H44 V34 H26 Z" />
                  </svg>
                  <h2 className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#0d1524] [text-wrap:balance]">
                    Great value proposition without the fluff
                  </h2>
                  <blockquote className="mt-4 text-[15px] italic leading-[1.7] text-[#334155]">
                    “Working with a local Sydney team changed how quickly customers reach us. The
                    site works properly on a phone, enquiries land cleanly in our inbox, and I can
                    update our cafe hours in under a minute without chasing a developer.”
                  </blockquote>
                  <div className="mt-6">
                    <div className="font-heading text-sm font-bold text-[#4338ca]">
                      Hamish Gallagher
                    </div>
                    <div className="mt-0.5 text-sm text-[#4b5565]">
                      Owner, Harbour Roast Co. · Balmain, NSW
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 04: Integration Benefits Split (Matches Attached Image 3) */}
        {show('integration') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="04"
              title="Payroll & Integration Benefits Split"
              meta="Transparent Australian cutout · Floating UI cluster · Dual CTA"
              copied={copiedKey === 'integration'}
              onCopy={() => handleCopy('integration')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-woman-glasses-phone.png?v=3',
                  'aus-woman-glasses-phone-transparent.png'
                )
              }
              downloadLabel="Cutout PNG"
            />
            <div className={`relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              {canvasMode === 'site' && <ContourBackdrop variant="light" className="opacity-70" />}
              <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
                <div className="max-w-lg">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#6d28d9]">
                    Connected Workflows
                  </p>
                  <h2 className="mt-2.5 font-heading text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold leading-[1.2] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                    Benefits of Xero Payroll Integration
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-[#4b5565]">
                    Connect your website forms and staff records directly with Xero so Australian
                    payroll, super, and leave balances stay in sync automatically.
                  </p>

                  <ul className="mt-6 space-y-3">
                    {[
                      'Eliminates duplicate data entry across systems',
                      'Reduces manual errors in timesheets and pay runs',
                      'Keeps employee records aligned for STP reporting',
                      'Speeds up onboarding for new NSW and interstate hires',
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-[14px] text-[#0d1524]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4f46e5]" strokeWidth={2.5} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy('integration')}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#4f46e5] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
                    >
                      Book a free demo
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadFileUrl(
                          '/assets/cutouts/aus-woman-glasses-phone.png?v=3',
                          'aus-woman-glasses-phone-transparent.png'
                        )
                      }
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[#4f46e5] bg-white px-5 py-2.5 font-heading text-sm font-semibold text-[#4338ca] transition-colors hover:bg-[#eef2ff] whitespace-nowrap cursor-pointer"
                    >
                      Get a price online
                    </button>
                  </div>
                </div>

                <WomanPayrollComposition showBackdrop showUi showPerson />
              </div>
            </div>
          </section>
        )}

        {/* SECTION 05: Journey & Approval Hero Split (Expanded from Attached Image 1) */}
        {show('journey') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="05"
              title="Journey & Expense Approval Split"
              meta="Transparent Australian cutout · Sydney route map · Interactive approve/decline"
              copied={copiedKey === 'journey'}
              onCopy={() => handleCopy('journey')}
              onDownload={() =>
                downloadFileUrl('/assets/cutouts/aus-man-phone.png?v=3', 'aus-man-phone-transparent.png')
              }
              downloadLabel="Cutout PNG"
            />
            <div className={`relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.08fr)]">
                <div className="max-w-lg">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#6d28d9]">
                    Field Team Workflows
                  </p>
                  <h2 className="mt-2.5 font-heading text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                    Approve job visits and mileage straight from a phone
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#4b5565]">
                    Built for Sydney trades and local service teams on the road. Click approve or
                    decline inside the preview card to test the live state.
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="border-t-2 border-[#4f46e5] pt-3">
                      <h3 className="font-heading text-sm font-bold text-[#0d1524]">
                        Clear AUD totals
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">
                        GST calculated automatically on every client visit logged between sites.
                      </p>
                    </div>
                    <div className="border-t-2 border-[#8b5cf6] pt-3">
                      <h3 className="font-heading text-sm font-bold text-[#0d1524]">
                        Mobile-first review
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b5565]">
                        Simple buttons sized for thumb approvals on site without squinting.
                      </p>
                    </div>
                  </div>
                </div>

                <ManOnPhoneComposition
                  showBackdrop
                  showUi
                  showPerson
                  interactiveStatus={expenseStatus}
                  onApprove={() => setExpenseStatus('approved')}
                  onDecline={() => setExpenseStatus('declined')}
                />
              </div>
            </div>
          </section>
        )}

        {/* SECTION 06: TechStack Sydney Signature Dark Enquiry Flow */}
        {show('process') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="06"
              title="Three-Step Enquiry Flow (Dark Band)"
              meta="Contour wave canvas · Editorial numbering · TechStack Sydney dark surface"
              copied={copiedKey === 'process'}
              onCopy={() => handleCopy('process')}
            />
            <div className="relative isolate overflow-hidden bg-[#1b2029] px-6 py-14 text-[#f3f5f8] sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="techstack-glow-dark pointer-events-none absolute left-1/2 top-0 h-44 w-full max-w-[780px] -translate-x-1/2"
              />
              <ContourBackdrop variant="dark" />
              <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center">
                <div className="max-w-md">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#c4b5fd]">
                    A practical example
                  </p>
                  <h2 className="mt-3 font-heading text-[clamp(1.65rem,2.8vw,2.25rem)] font-bold leading-[1.18] tracking-[-0.03em] [text-wrap:balance]">
                    A customer should move cleanly from question to enquiry.
                  </h2>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#c4cbd6]">
                    For a local Sydney service business, every landing page follows three quiet
                    steps with zero clutter.
                  </p>
                </div>

                <ol className="grid gap-6 sm:grid-cols-3">
                  {[
                    {
                      step: '01',
                      title: 'Find you',
                      body: 'Who you help, what you offer, and which Sydney suburbs you cover.',
                    },
                    {
                      step: '02',
                      title: 'Trust you',
                      body: 'Clear service scope, real local business details, and plain answers.',
                    },
                    {
                      step: '03',
                      title: 'Contact you',
                      body: 'An obvious next step asking only for the details you actually need.',
                    },
                  ].map((item) => (
                    <li key={item.step} className="border-t border-[#465063] pt-4">
                      <span className="font-mono text-xs font-medium text-[#c4b5fd] tabular-nums">
                        {item.step}
                      </span>
                      <h3 className="mt-2 font-heading text-base font-bold text-[#f3f5f8]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#c4cbd6]">{item.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 07: Review & Ownership Launch Split */}
        {show('launch') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="07"
              title="Review & Ownership Launch Split"
              meta="Browser preview · Transparent Australian specialist cutout · Checklist"
              copied={copiedKey === 'launch'}
              onCopy={() => handleCopy('launch')}
              onDownload={() =>
                downloadFileUrl(
                  '/assets/cutouts/aus-woman-laptop.png?v=4',
                  'aus-woman-laptop-transparent.png'
                )
              }
              downloadLabel="Cutout PNG"
            />
            <div className={`relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)]">
                <div className="max-w-lg">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#6d28d9]">
                    Review and ownership
                  </p>
                  <h2 className="mt-2.5 font-heading text-[clamp(1.7rem,2.9vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                    See it before launch. Know what happens after.
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-[#4b5565]">
                    You check the real site on desktop and phone before anything goes live, and
                    keep clear ownership of every account.
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {[
                      'A private review link to inspect pages, wording, and enquiry forms before launch.',
                      'Plain walkthrough of your .com.au domain, hosting, and billing accounts.',
                      'Hands-on handover showing how editing works and who handles future updates.',
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0d1524]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4338ca]" strokeWidth={2.5} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <SpecialistLaunchComposition showBackdrop showUi showPerson />
              </div>
            </div>
          </section>
        )}

        {/* SECTION 08: How We Hand It Over (Last section above footer — Reference: business-automations/) */}
        {show('handover') && (
          <section className="overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_6px_24px_rgba(13,21,36,0.04)]">
            <SectionFrameBar
              index="08"
              title="How We Hand It Over"
              meta="Reference: techstacksydney.com/business-automations · Last section above footer"
              copied={copiedKey === 'handover'}
              onCopy={() => handleCopy('handover')}
            />
            <div className={`relative isolate overflow-hidden px-6 py-12 sm:px-12 sm:py-16 ${lightCanvasClass}`}>
              {canvasMode === 'site' && <ContourBackdrop variant="light" className="opacity-60" />}
              <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                <div className="max-w-xl">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#6d28d9]">
                    How we hand it over
                  </p>
                  <h2 className="mt-2.5 font-heading text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#0d1524] [text-wrap:balance]">
                    Automations your team can understand and check
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-[#4b5565]">
                    We agree the rules together, test the situations that matter, and give you an
                    easy way to see what has run.
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {[
                      'Before building, we agree what starts it, what it sends or updates, and who handles anything unusual.',
                      'We connect the tools you already use, where they allow it, and test with realistic examples.',
                      'We write down what runs, where to check it, and how your team hears about a problem.',
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0d1524]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4f46e5]" strokeWidth={2.5} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => handleCopy('handover')}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#4f46e5] px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
                    >
                      Talk through your workflow
                    </button>
                  </div>
                </div>

                {/* Vertical Trigger -> Action -> Check Handover Stack */}
                <div className="relative mx-auto w-full max-w-md space-y-0">
                  {[
                    {
                      num: '01',
                      label: 'Trigger',
                      title: 'New enquiry received',
                      detail: 'Website form submission or missed inbound call.',
                      dark: false,
                    },
                    {
                      num: '02',
                      label: 'Action',
                      title: 'Reply and notify the team',
                      detail: 'Short reply sent immediately with summary to inbox.',
                      dark: false,
                    },
                    {
                      num: '03',
                      label: 'Check',
                      title: 'Status visible to your team',
                      detail: 'Plain log entry and alert rule if anything stalls.',
                      dark: true,
                    },
                  ].map((item, idx) => (
                    <div key={item.num}>
                      <div
                        className={`flex items-center gap-4 rounded-xl border p-4 shadow-[0_8px_20px_rgba(13,21,36,0.05)] ${
                          item.dark
                            ? 'border-[#465063] bg-[#1b2029] text-[#f3f5f8]'
                            : 'border-[#e4e8ef] bg-white text-[#0d1524]'
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums ${
                            item.dark
                              ? 'bg-[#312e81] text-[#c4b5fd]'
                              : 'bg-[#eef2ff] text-[#4338ca]'
                          }`}
                        >
                          {item.num}
                        </span>
                        <div className="min-w-0">
                          <div
                            className={`text-[11px] font-bold ${
                              item.dark ? 'text-[#c4b5fd]' : 'text-[#6d28d9]'
                            }`}
                          >
                            {item.label}
                          </div>
                          <div className="font-heading text-sm font-bold leading-snug">
                            {item.title}
                          </div>
                          <div
                            className={`mt-0.5 text-xs ${
                              item.dark ? 'text-[#c4cbd6]' : 'text-[#4b5565]'
                            }`}
                          >
                            {item.detail}
                          </div>
                        </div>
                      </div>
                      {idx < 2 && (
                        <div className="flex justify-center py-1.5 text-[#94a3b8]" aria-hidden="true">
                          <ArrowDown className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Subtle Pre-Footer Sydney Handover Strip matching business-automations/ */}
            <div className="relative isolate overflow-hidden border-t border-[#2a3240] bg-[#1b2029] px-6 py-10 text-[#f3f5f8] sm:px-12">
              <div
                aria-hidden="true"
                className="techstack-glow-dark pointer-events-none absolute left-1/2 top-0 h-32 w-full max-w-[680px] -translate-x-1/2"
              />
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="max-w-lg">
                  <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#c4b5fd]">
                    Sydney · Serving Australia-wide
                  </p>
                  <h3 className="mt-1.5 font-heading text-xl font-bold tracking-[-0.02em]">
                    Clear systems, zero guesswork
                  </h3>
                  <p className="mt-1 text-sm text-[#c4cbd6]">
                    Practical websites, software, and automations built around how your business works.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy('handover')}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] bg-[#a5b4fc] px-4 py-2 font-heading text-xs font-semibold text-[#151b2b] transition-colors hover:bg-[#c4b5fd] whitespace-nowrap cursor-pointer"
                  >
                    Book a 10-minute chat
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('pricing-hero')}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-[#465063] px-4 py-2 font-heading text-xs font-semibold text-[#f3f5f8] transition-colors hover:bg-[#2a3240] whitespace-nowrap cursor-pointer"
                  >
                    View pricing
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

interface SectionFrameBarProps {
  index: string;
  title: string;
  meta: string;
  copied: boolean;
  onCopy: () => void;
  onDownload?: () => void;
  downloadLabel?: string;
}

function SectionFrameBar({
  index,
  title,
  meta,
  copied,
  onCopy,
  onDownload,
  downloadLabel,
}: SectionFrameBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e8ef] bg-[#f8f9fb] px-5 py-3.5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-heading text-sm font-bold text-[#0d1524]">
            {index}. {title}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-[#4b5565] truncate">{meta}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#e4e8ef] bg-white px-3 text-xs font-medium text-[#0d1524] transition-colors hover:bg-[#eef2f6] whitespace-nowrap cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Copied JSX
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy JSX
            </>
          )}
        </button>
        {onDownload && downloadLabel && (
          <button
            type="button"
            onClick={onDownload}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#4f46e5] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {downloadLabel}
          </button>
        )}
      </div>
    </div>
  );
}
