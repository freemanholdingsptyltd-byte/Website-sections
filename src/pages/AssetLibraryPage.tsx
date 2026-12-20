import { useMemo, useState } from 'react';
import { Check, Copy, Download, Maximize2, Search } from 'lucide-react';
import {
  SVG_ASSETS,
  type AssetCategory,
  type PreviewBackdrop,
  type SvgAssetItem,
} from '../data/assets';
import { ContourBackdrop } from '../components/ContourBackdrop';
import { RenderAssetVisual } from '../components/AssetVisuals';
import { copyText, downloadFileUrl, downloadSvgString } from '../utils/exportAsset';

interface AssetLibraryPageProps {
  onSelectAsset: (asset: SvgAssetItem, backdrop: PreviewBackdrop) => void;
  onNavigateSections: () => void;
}

const CATEGORIES: { id: AssetCategory; label: string }[] = [
  { id: 'all', label: 'All Assets' },
  { id: 'people-ui', label: 'People & UI' },
  { id: 'vector-ui', label: 'Vector UI' },
  { id: 'design-elements', label: 'Design Elements' },
];

const BACKDROP_CLASS: Record<PreviewBackdrop, string> = {
  checker: 'checker-light',
  light: 'bg-white',
  dark: 'bg-[#1b2029]',
  indigo: 'bg-[#312e81]',
};

export function AssetLibraryPage({
  onSelectAsset,
  onNavigateSections,
}: AssetLibraryPageProps) {
  const [category, setCategory] = useState<AssetCategory>('all');
  const [backdrop, setBackdrop] = useState<PreviewBackdrop>('checker');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredAssets = useMemo(() => {
    const term = query.trim().toLowerCase();
    return SVG_ASSETS.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      if (!matchesCat) return false;
      if (!term) return true;
      return (
        item.title.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.categoryLabel.toLowerCase().includes(term)
      );
    });
  }, [category, query]);

  const handleCopySvg = async (asset: SvgAssetItem) => {
    const ok = await copyText(asset.svgCode);
    if (ok) {
      setCopiedId(asset.id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const handleQuickDownload = (asset: SvgAssetItem) => {
    if (asset.cutoutPath && asset.cutoutFilename) {
      downloadFileUrl(asset.cutoutPath, asset.cutoutFilename);
    } else {
      downloadSvgString(asset.svgCode, `${asset.id}.svg`);
    }
  };

  return (
    <div>
      {/* TechStack Sydney Dark Contour Intro Band */}
      <section className="relative isolate overflow-hidden bg-[#1b2029] text-[#f3f5f8]">
        <div
          aria-hidden="true"
          className="techstack-glow-dark pointer-events-none absolute left-1/2 top-0 h-52 w-full max-w-[860px] -translate-x-1/2"
        />
        <ContourBackdrop variant="dark" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 py-14 sm:py-18">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
            <div className="max-w-xl">
              <p className="font-heading text-xs font-bold tracking-[0.12em] text-[#c4b5fd]">
                Page 1 · Website SVG Asset Library
              </p>
              <h1 className="mt-3 font-heading text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.035em] [text-wrap:balance]">
                Transparent SVG components &amp; Australian cutouts
              </h1>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#c4cbd6] sm:text-base">
                Ready-to-place website illustrations featuring everyday Australians with genuine
                transparent backgrounds, paired with subtle contour waves, route maps, and floating
                UI cards styled to match TechStack Sydney.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="#asset-grid"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#a5b4fc] px-5 py-2.5 font-heading text-sm font-semibold text-[#151b2b] transition-colors hover:bg-[#c4b5fd] whitespace-nowrap"
                >
                  Browse {SVG_ASSETS.length} assets
                </a>
                <button
                  type="button"
                  onClick={onNavigateSections}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#c4b5fd] underline-offset-4 hover:underline whitespace-nowrap cursor-pointer"
                >
                  View full section assets <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            {/* Focal hero preview: Man on phone transparent cutout floating directly over dark contour band */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="w-full max-w-[460px]">
                <RenderAssetVisual assetId="man-on-phone" darkSurface compact />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Preview Surface Bar */}
      <section id="asset-grid" className="mx-auto max-w-[1240px] px-6 py-10 sm:py-12">
        <div className="flex flex-col gap-4 border-b border-[#e4e8ef] pb-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Segmented Control */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#eef2f6] p-1">
            {CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === item.id
                    ? 'bg-white text-[#0d1524] shadow-sm'
                    : 'text-[#4b5565] hover:text-[#0d1524]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Search + Transparency Backdrop Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#64748b]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter assets..."
                aria-label="Filter SVG assets"
                className="h-9 w-48 rounded-lg border border-[#e4e8ef] bg-white pl-8 pr-3 text-xs text-[#0d1524] placeholder:text-[#64748b] focus:border-[#4f46e5] focus:outline-none sm:w-56"
              />
            </label>

            <div className="flex items-center gap-1 rounded-lg bg-[#eef2f6] p-1" role="group" aria-label="Canvas background">
              {(['checker', 'light', 'dark', 'indigo'] as PreviewBackdrop[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setBackdrop(mode)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    backdrop === mode
                      ? 'bg-white text-[#0d1524] shadow-sm'
                      : 'text-[#4b5565] hover:text-[#0d1524]'
                  }`}
                >
                  {mode === 'checker'
                    ? 'Transparent'
                    : mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-[#4b5565]">
          <span className="tabular-nums">
            Showing {filteredAssets.length} of {SVG_ASSETS.length} assets
          </span>
          <span>Click any preview to inspect layers, copy JSX, or export transparent PNG/SVG</span>
        </div>

        {/* Asset Grid */}
        {filteredAssets.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#e4e8ef] bg-white px-6 py-16 text-center">
            <h2 className="font-heading text-base font-bold text-[#0d1524]">No matching assets</h2>
            <p className="mt-1.5 text-sm text-[#4b5565]">
              Try clearing your search or switching back to all asset categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-5 inline-flex items-center rounded-[10px] bg-[#4f46e5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4338ca] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredAssets.map((asset) => {
              const isDark = backdrop === 'dark' || backdrop === 'indigo';
              return (
                <article
                  key={asset.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(13,21,36,0.08)]"
                >
                  {/* Visual Canvas */}
                  <div
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${asset.title}`}
                    onClick={() => onSelectAsset(asset, backdrop)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectAsset(asset, backdrop);
                      }
                    }}
                    className={`relative flex h-[288px] w-full items-center justify-center overflow-hidden border-b border-[#e4e8ef] p-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4f46e5] ${BACKDROP_CLASS[backdrop]}`}
                  >
                    <div className="flex h-full w-full items-center justify-center transition-transform duration-200 group-hover:scale-[1.02]">
                      <RenderAssetVisual assetId={asset.id} darkSurface={isDark} compact />
                    </div>
                    <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e4e8ef] bg-white/95 text-[#0d1524] opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Card Details — Zero-pill clean metadata */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="text-xs text-[#4b5565]">
                      <span>{asset.categoryLabel}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="tabular-nums">{asset.dimensions}</span>
                    </div>
                    <h2 className="mt-1.5 font-heading text-[15px] font-bold tracking-tight text-[#0d1524]">
                      {asset.title}
                    </h2>
                    <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#4b5565]">
                      {asset.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 border-t border-[#eef2f6] pt-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectAsset(asset, backdrop)}
                        className="inline-flex h-8 flex-1 items-center justify-center rounded-lg bg-[#4f46e5] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopySvg(asset)}
                        className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-[#e4e8ef] bg-white px-2.5 text-xs font-medium text-[#0d1524] transition-colors hover:bg-[#f8f9fb] whitespace-nowrap cursor-pointer"
                      >
                        {copiedId === asset.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            SVG
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickDownload(asset)}
                        aria-label={`Download ${asset.title}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#e4e8ef] bg-white text-[#4b5565] transition-colors hover:bg-[#f8f9fb] hover:text-[#0d1524] cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
