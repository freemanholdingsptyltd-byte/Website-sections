import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { PreviewBackdrop, SvgAssetItem } from '../data/assets';
import {
  copyText,
  downloadFileUrl,
  downloadSvgAsTransparentPng,
  downloadSvgString,
} from '../utils/exportAsset';
import { RenderAssetVisual } from './AssetVisuals';

interface AssetInspectorModalProps {
  asset: SvgAssetItem | null;
  initialBackdrop: PreviewBackdrop;
  onClose: () => void;
}

const BACKDROP_CLASS: Record<PreviewBackdrop, string> = {
  checker: 'checker-light',
  light: 'bg-white',
  dark: 'bg-[#1b2029]',
  indigo: 'bg-[#312e81]',
};

export function AssetInspectorModal({
  asset,
  initialBackdrop,
  onClose,
}: AssetInspectorModalProps) {
  const [backdrop, setBackdrop] = useState<PreviewBackdrop>(initialBackdrop);
  const [showBackdrop, setShowBackdrop] = useState(true);
  const [showUi, setShowUi] = useState(true);
  const [showPerson, setShowPerson] = useState(true);
  const [codeTab, setCodeTab] = useState<'svg' | 'jsx'>('jsx');
  const [copied, setCopied] = useState(false);
  const [expenseStatus, setExpenseStatus] = useState<'pending' | 'approved' | 'declined'>('pending');

  useEffect(() => {
    setBackdrop(initialBackdrop);
    setShowBackdrop(true);
    setShowUi(true);
    setShowPerson(true);
    setCopied(false);
    setExpenseStatus('pending');
  }, [asset, initialBackdrop]);

  useEffect(() => {
    if (!asset) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [asset, onClose]);

  if (!asset) return null;

  const isDark = backdrop === 'dark' || backdrop === 'indigo';
  const activeSnippet = codeTab === 'svg' ? asset.svgCode : asset.jsxSnippet;

  const handleCopy = async () => {
    const ok = await copyText(activeSnippet);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadPng = () => {
    if (asset.cutoutPath && asset.cutoutFilename) {
      downloadFileUrl(asset.cutoutPath, asset.cutoutFilename);
    } else {
      downloadSvgAsTransparentPng(asset.svgCode, `${asset.id}.png`, 1200, 800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d1524]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={asset.title}
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#e4e8ef] bg-white shadow-[0_24px_60px_rgba(13,21,36,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#e4e8ef] px-6 py-4">
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-bold tracking-tight text-[#0d1524] truncate">
              {asset.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#4b5565]">
              {asset.categoryLabel} · {asset.dimensions} px · {asset.formatNote}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e4e8ef] text-[#4b5565] transition-colors hover:bg-[#f8f9fb] hover:text-[#0d1524] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,1fr)]">
          {/* Preview Canvas */}
          <div className="flex flex-col border-b border-[#e4e8ef] lg:border-b-0 lg:border-r">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef2f6] bg-[#f8f9fb] px-5 py-2.5">
              <span className="text-xs font-medium text-[#4b5565]">Preview background</span>
              <div className="flex items-center gap-1 rounded-lg bg-[#eef2f6] p-1">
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

            <div
              className={`relative flex min-h-[340px] flex-1 items-center justify-center p-6 sm:p-8 ${BACKDROP_CLASS[backdrop]}`}
            >
              <RenderAssetVisual
                assetId={asset.id}
                showBackdrop={showBackdrop}
                showUi={showUi}
                showPerson={showPerson}
                darkSurface={isDark}
                interactiveStatus={expenseStatus}
                onApprove={() => setExpenseStatus('approved')}
                onDecline={() => setExpenseStatus('declined')}
              />
            </div>
          </div>

          {/* Inspector Controls & Code */}
          <div className="flex flex-col gap-5 p-6">
            <div>
              <h3 className="font-heading text-xs font-semibold text-[#0d1524]">About this asset</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4b5565]">{asset.description}</p>
            </div>

            {asset.supportsLayers && asset.layerLabels && (
              <div>
                <h3 className="font-heading text-xs font-semibold text-[#0d1524]">Toggle layers</h3>
                <div className="mt-2.5 space-y-2">
                  {[
                    {
                      label: asset.layerLabels.person,
                      checked: showPerson,
                      toggle: () => setShowPerson((v) => !v),
                    },
                    {
                      label: asset.layerLabels.ui,
                      checked: showUi,
                      toggle: () => setShowUi((v) => !v),
                    },
                    {
                      label: asset.layerLabels.backdrop,
                      checked: showBackdrop,
                      toggle: () => setShowBackdrop((v) => !v),
                    },
                  ].map((layer) => (
                    <label
                      key={layer.label}
                      className="flex cursor-pointer items-center justify-between rounded-lg border border-[#e4e8ef] px-3 py-2 text-xs font-medium text-[#0d1524] transition-colors hover:bg-[#f8f9fb]"
                    >
                      <span>{layer.label}</span>
                      <input
                        type="checkbox"
                        checked={layer.checked}
                        onChange={layer.toggle}
                        className="h-4 w-4 accent-[#4f46e5] cursor-pointer"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Download Actions */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => downloadSvgString(asset.svgCode, `${asset.id}.svg`)}
                className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#4f46e5] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#4338ca] whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download SVG
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#e4e8ef] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0d1524] transition-colors hover:bg-[#f8f9fb] whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {asset.hasCutout ? 'Cutout PNG' : 'Transparent PNG'}
              </button>
            </div>

            {/* Code Preview */}
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1 rounded-lg bg-[#eef2f6] p-1">
                  <button
                    type="button"
                    onClick={() => setCodeTab('jsx')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      codeTab === 'jsx' ? 'bg-white text-[#0d1524] shadow-sm' : 'text-[#4b5565]'
                    }`}
                  >
                    React JSX
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeTab('svg')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      codeTab === 'svg' ? 'bg-white text-[#0d1524] shadow-sm' : 'text-[#4b5565]'
                    }`}
                  >
                    SVG Markup
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#e4e8ef] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0d1524] transition-colors hover:bg-[#f8f9fb] whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-48 overflow-auto rounded-xl border border-[#e4e8ef] bg-[#1b2029] p-3.5 font-mono text-[11px] leading-relaxed text-[#e2e8f0]">
                <code>{activeSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
