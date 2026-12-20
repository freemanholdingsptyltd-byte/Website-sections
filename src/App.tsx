import { useEffect, useState } from 'react';
import { AssetLibraryPage } from './pages/AssetLibraryPage';
import { SectionAssetsPage } from './pages/SectionAssetsPage';
import { MobileSectionsPage } from './pages/MobileSectionsPage';
import { AssetInspectorModal } from './components/AssetInspectorModal';
import { ExportKitDrawer } from './components/ExportKitDrawer';
import type { PreviewBackdrop, SvgAssetItem } from './data/assets';

type ActivePage = 'library' | 'sections' | 'mobile';

function parseHash(): ActivePage {
  if (typeof window === 'undefined') return 'library';
  if (window.location.hash === '#sections') return 'sections';
  if (window.location.hash === '#mobile') return 'mobile';
  return 'library';
}

export default function App() {
  const [page, setPage] = useState<ActivePage>(parseHash);
  const [selectedAsset, setSelectedAsset] = useState<SvgAssetItem | null>(null);
  const [selectedBackdrop, setSelectedBackdrop] = useState<PreviewBackdrop>('checker');
  const [exportOpen, setExportOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setPage(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (target: ActivePage) => {
    setPage(target);
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAsset = (asset: SvgAssetItem, backdrop: PreviewBackdrop) => {
    setSelectedBackdrop(backdrop);
    setSelectedAsset(asset);
  };

  const navItems: { id: ActivePage; label: string }[] = [
    { id: 'library', label: 'SVG Library' },
    { id: 'sections', label: 'Section Assets' },
    { id: 'mobile', label: 'Mobile Sections' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f9fb] text-[#0d1524]">
      {/* Clean 3-zone Top Bar Contract matching TechStack Sydney */}
      <header className="sticky top-0 z-40 border-b border-[#e4e8ef] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[64px] max-w-[1240px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigate('library')}
            className="font-heading text-[1rem] sm:text-[1.0625rem] font-bold tracking-[-0.03em] text-[#0d1524] transition-colors hover:text-[#4338ca] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sydney Asset Studio
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={page === item.id ? 'page' : undefined}
                className={`relative inline-flex h-[64px] items-center text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  page === item.id
                    ? 'text-[#6d28d9]'
                    : 'text-[#4b5565] hover:text-[#0d1524]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#6d28d9] transition-transform duration-150 origin-left ${
                    page === item.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="inline-flex items-center justify-center rounded-[10px] bg-[#4f46e5] px-3.5 sm:px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Export Kit
          </button>
        </div>

        {/* Compact single-line mobile nav row inside header (under 15% viewport height) */}
        <nav
          aria-label="Mobile navigation"
          className="grid grid-cols-3 border-t border-[#eef2f6] md:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={page === item.id ? 'page' : undefined}
              className={`relative flex h-10 items-center justify-center text-xs font-semibold whitespace-nowrap cursor-pointer ${
                page === item.id ? 'text-[#6d28d9]' : 'text-[#4b5565]'
              }`}
            >
              {item.id === 'library'
                ? 'SVGs'
                : item.id === 'sections'
                ? 'Sections'
                : 'Mobile'}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#6d28d9] transition-transform duration-150 ${
                  page === item.id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {page === 'library' && (
          <AssetLibraryPage
            onSelectAsset={handleSelectAsset}
            onNavigateSections={() => navigate('sections')}
          />
        )}
        {page === 'sections' && (
          <SectionAssetsPage onNavigateLibrary={() => navigate('library')} />
        )}
        {page === 'mobile' && (
          <MobileSectionsPage
            onNavigateDesktop={() => navigate('sections')}
            onNavigateLibrary={() => navigate('library')}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e4e8ef] bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#4b5565] sm:flex-row sm:items-center">
          <div>
            <span className="font-heading font-bold text-[#0d1524]">Sydney Asset Studio</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Transparent Australian website SVGs &amp; section layouts</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className="font-medium hover:text-[#4338ca] whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setExportOpen(true)}
              className="font-medium text-[#4338ca] hover:underline whitespace-nowrap cursor-pointer"
            >
              Export Kit
            </button>
          </div>
        </div>
      </footer>

      {/* Inspector Modal */}
      <AssetInspectorModal
        asset={selectedAsset}
        initialBackdrop={selectedBackdrop}
        onClose={() => setSelectedAsset(null)}
      />

      {/* Export Kit Drawer */}
      <ExportKitDrawer open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}
