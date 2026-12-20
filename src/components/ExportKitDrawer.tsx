import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CUTOUT_FILES, PURE_SVG_STRINGS } from '../data/assets';
import { downloadFileUrl, downloadSvgString } from '../utils/exportAsset';

interface ExportKitDrawerProps {
  open: boolean;
  onClose: () => void;
}

const PURE_SVG_DOWNLOADS = [
  { id: 'sydney-route-map', label: 'Sydney Route & Mileage Map', code: PURE_SVG_STRINGS.sydneyRouteMap },
  { id: 'browser-mobile-preview', label: 'Browser & Mobile Launch Preview', code: PURE_SVG_STRINGS.browserMobilePreview },
  { id: 'leave-summary-widget', label: 'Leave Summary & Roster Card', code: PURE_SVG_STRINGS.leaveSummaryWidget },
  { id: 'contour-wave-tile', label: 'Contour Wave Backdrop Tile', code: PURE_SVG_STRINGS.contourWaveTile },
  { id: 'editorial-arrows', label: 'Loop Arrows & Quote Marks', code: PURE_SVG_STRINGS.editorialArrows },
  { id: 'dot-matrix-shapes', label: 'Organic Blob & Dot Matrix Pack', code: PURE_SVG_STRINGS.dotMatrixShapes },
  { id: 'automation-handover-flow', label: 'Automation Handover Sequence', code: PURE_SVG_STRINGS.automationHandoverFlow },
  { id: 'organic-pebble-blob', label: 'Layered Pebble Blob Mask', code: PURE_SVG_STRINGS.organicPebbleBlob },
  { id: 'ribbon-arch-shape', label: 'Gradient Ribbon Arch', code: PURE_SVG_STRINGS.ribbonArchShape },
  { id: 'layered-wave-blob', label: 'Stacked Contour Blob', code: PURE_SVG_STRINGS.layeredWaveBlob },
  { id: 'morph-pill-cluster', label: 'Geometric Pill & Blob Cluster', code: PURE_SVG_STRINGS.morphPillCluster },
  { id: 'mesh-halftone-blob', label: 'Halftone & Halo Blob', code: PURE_SVG_STRINGS.meshHalftoneBlob },
  { id: 'contour-wave-divider', label: 'Layered Contour Wave Divider', code: PURE_SVG_STRINGS.contourWaveDivider },
  { id: 'angled-grid-divider', label: 'Asymmetric Angle & Micro-Grid Divider', code: PURE_SVG_STRINGS.angledGridDivider },
  { id: 'curve-ribbon-divider', label: 'Swooping Ribbon & Node Divider', code: PURE_SVG_STRINGS.curveRibbonDivider },
  { id: 'hairline-dot-separator', label: 'Editorial Rule & Accent Node Bar', code: PURE_SVG_STRINGS.hairlineDotSeparator },
  { id: 'stepped-corner-bracket', label: 'Architectural Corner Frame & Ticks', code: PURE_SVG_STRINGS.steppedCornerBracket },
  { id: 'dark-glow-hairline', label: 'Dark Mode Luminous Horizon Line', code: PURE_SVG_STRINGS.darkGlowHairline },
  { id: 'dark-dashed-circuit', label: 'Dark Mode Dashed Circuit Rule', code: PURE_SVG_STRINGS.darkDashedCircuit },
  { id: 'dark-contour-crease', label: 'Dark Mode Soft Contour Wave Seam', code: PURE_SVG_STRINGS.darkContourCrease },
  { id: 'dark-bracket-notch', label: 'Dark Mode Center Notch Divider', code: PURE_SVG_STRINGS.darkBracketNotch },
  { id: 'dark-gradient-slashes', label: 'Dark Mode Angled Tick Band', code: PURE_SVG_STRINGS.darkGradientSlashes },
];

export function ExportKitDrawer({ open, onClose }: ExportKitDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0d1524]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Export asset kit"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#e4e8ef] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e4e8ef] px-6 py-4">
          <div>
            <h2 className="font-heading text-base font-bold text-[#0d1524]">Export Asset Kit</h2>
            <p className="mt-0.5 text-xs text-[#4b5565]">
              Transparent PNG cutouts and standalone SVGs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export drawer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e8ef] text-[#4b5565] hover:bg-[#f8f9fb] hover:text-[#0d1524] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-7">
          <section>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-heading text-sm font-bold text-[#0d1524]">
                Australian Portrait Cutouts
              </h3>
              <span className="text-xs text-[#4b5565] tabular-nums">{CUTOUT_FILES.length} PNGs</span>
            </div>
            <div className="divide-y divide-[#eef2f6] rounded-xl border border-[#e4e8ef]">
              {CUTOUT_FILES.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3">
                  <div className="checker-light h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#e4e8ef]">
                    <img
                      src={item.path}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain object-bottom"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#0d1524] truncate">{item.name}</div>
                    <div className="text-[11px] text-[#4b5565] truncate">{item.detail}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => downloadFileUrl(item.path, item.filename)}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#e4e8ef] bg-white px-2.5 text-xs font-medium text-[#0d1524] transition-colors hover:bg-[#f8f9fb] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    PNG
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-heading text-sm font-bold text-[#0d1524]">
                Standalone Vector SVGs
              </h3>
              <span className="text-xs text-[#4b5565] tabular-nums">
                {PURE_SVG_DOWNLOADS.length} SVGs
              </span>
            </div>
            <div className="divide-y divide-[#eef2f6] rounded-xl border border-[#e4e8ef]">
              {PURE_SVG_DOWNLOADS.map((svg) => (
                <div key={svg.id} className="flex items-center justify-between gap-3 px-3.5 py-3">
                  <span className="text-xs font-medium text-[#0d1524] truncate">{svg.label}</span>
                  <button
                    type="button"
                    onClick={() => downloadSvgString(svg.code, `${svg.id}.svg`)}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#e4e8ef] bg-white px-2.5 text-xs font-medium text-[#4338ca] transition-colors hover:bg-[#eef2ff] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    SVG
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="border-t border-[#e4e8ef] bg-[#f8f9fb] px-6 py-4 text-xs text-[#4b5565]">
          All cutouts preserve genuine alpha transparency for placing cleanly over light, dark, or
          gradient website sections.
        </div>
      </aside>
    </div>
  );
}
