import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Compass,
  Maximize2,
  Minimize2,
  Search,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { computeConceptMapLayout } from '../lib/studyHelpers';
import { FormattedText } from './FormattedText';
import { TermHint } from './TermHint';
import type { ConceptGraphData, ConceptGraphNode, RootSummary } from '../types/corpus';

interface ConceptMapPanelProps {
  initialSlug?: string;
  onSelectRoot: (slug: string) => void;
  onComparePair: (leftSlug: string, rightSlug: string) => void;
}

const QUICK_CENTERS = [
  { slug: 'kufr_kfr', label: 'ك-ف-ر Küfür' },
  { slug: 'salat_slw', label: 'ص-ل-و Salât' },
  { slug: 'iman_amn', label: 'أ-م-ن İman' },
  { slug: 'sucud_sjd', label: 'س-ج-د Sücûd' },
  { slug: 'hak_hakikat_hqq', label: 'ح-ق-ق Hak' },
  { slug: 'akl_akletme_bag_kurma_frenleme_eql', label: 'ع-ق-ل Akıl' },
];

const RELATION_META: Record<
  ConceptGraphNode['relation'],
  { label: string; stroke: string; badgeText: string; dotColor: string }
> = {
  center: {
    label: 'Odak Kavram',
    stroke: '#1C1917',
    badgeText: 'text-stone-900 dark:text-stone-100',
    dotColor: '#1C1917',
  },
  mesani: {
    label: 'Mesânî Zıt Kutbu',
    stroke: '#854D0E',
    badgeText: 'text-[#854D0E] dark:text-[#F59E0B]',
    dotColor: '#854D0E',
  },
  furuk: {
    label: 'Aynı Ayet İçi Furûk',
    stroke: '#1E3A8A',
    badgeText: 'text-[#1E3A8A] dark:text-[#7AA2F7]',
    dotColor: '#1E3A8A',
  },
  cooccurrence: {
    label: 'Ortak Ayet Komşusu',
    stroke: '#78716C',
    badgeText: 'text-stone-600 dark:text-stone-400',
    dotColor: '#78716C',
  },
};

export const ConceptMapPanel: React.FC<ConceptMapPanelProps> = ({
  initialSlug = 'kufr_kfr',
  onSelectRoot,
  onComparePair,
}) => {
  const [centerSlug, setCenterSlug] = useState(initialSlug);
  const [graph, setGraph] = useState<ConceptGraphData | null>(null);
  const [selectedNode, setSelectedNode] = useState<ConceptGraphNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<RootSummary[]>([]);
  const [mapZoom, setMapZoom] = useState(100);
  const [expandedCanvas, setExpandedCanvas] = useState(false);

  useEffect(() => {
    if (initialSlug) setCenterSlug(initialSlug);
  }, [initialSlug]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch(`/api/roots/${encodeURIComponent(centerSlug)}/graph`)
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || 'Kavram haritası yüklenemedi.');
        return json as ConceptGraphData;
      })
      .then((json) => {
        if (!cancelled) {
          setGraph(json);
          setSelectedNode(json.nodes[0] ?? json.center);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Bağlantı hatası.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [centerSlug]);

  useEffect(() => {
    if (!searchOpen) return;
    let cancelled = false;
    const t = window.setTimeout(() => {
      fetch(`/api/roots?q=${encodeURIComponent(searchQuery)}&limit=8&sort=rank`)
        .then((r) => (r.ok ? r.json() : null))
        .then((json) => {
          if (!cancelled && json && Array.isArray(json.items)) {
            setSearchResults(json.items as RootSummary[]);
          }
        })
        .catch(() => {});
    }, 150);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [searchQuery, searchOpen]);

  const mesaniNodes = graph?.nodes.filter((n) => n.relation === 'mesani') ?? [];
  const otherNodes = graph?.nodes.filter((n) => n.relation !== 'mesani') ?? [];
  const layout = computeConceptMapLayout(mesaniNodes.length, otherNodes.length, 760, 440);

  return (
    <div className="space-y-6">
      {/* Center root selector */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-sm">
          <label htmlFor="concept-map-search" className="sr-only">
            Kavram haritası için merkez kök seç
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500"
          />
          <input
            id="concept-map-search"
            type="text"
            value={searchQuery}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => window.setTimeout(() => setSearchOpen(false), 180)}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Merkez kök ara (örn. rahmet, şükür, hidayet)..."
            className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] py-2 pl-9 pr-3 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
          />
          {searchOpen && searchResults.length > 0 && (
            <ul className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-md border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] shadow-lg divide-y divide-stone-100 dark:divide-stone-800/70">
              {searchResults.map((r) => (
                <li key={r.slug}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setCenterSlug(r.slug);
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    className="flex w-full items-center justify-between gap-3 px-3.5 py-2 text-left text-sm hover:bg-[#F9F7F2] dark:hover:bg-[#24211D]"
                  >
                    <span className="truncate font-medium text-stone-900 dark:text-stone-100">
                      {r.concept_name.split('(')[0].trim()}
                    </span>
                    <span dir="rtl" lang="ar" className="font-arabic text-lg font-bold text-stone-950 dark:text-stone-50">
                      {r.root}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-stone-500 dark:text-stone-400">Hızlı odak:</span>
          {QUICK_CENTERS.map((qc) => (
            <button
              key={qc.slug}
              type="button"
              onClick={() => setCenterSlug(qc.slug)}
              className={`rounded border px-2.5 py-1 transition-colors ${
                centerSlug === qc.slug
                  ? 'border-[#1E3A8A] dark:border-[#7AA2F7] bg-[#1E3A8A]/8 dark:bg-[#7AA2F7]/15 font-medium text-[#1E3A8A] dark:text-[#7AA2F7]'
                  : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
              }`}
            >
              {qc.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-md border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/50 p-4 text-sm text-red-800 dark:text-red-300">
          {error}
        </div>
      )}

      {loading && !graph ? (
        <div className="h-96 rounded-lg bg-stone-200/50 dark:bg-stone-800/60" />
      ) : graph ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive SVG Radial Concept Map */}
          <div
            className={`${
              expandedCanvas ? 'lg:col-span-12' : 'lg:col-span-8'
            } rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 sm:p-6`}
          >
            {/* Legend & Map Zoom/Expand Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 dark:border-stone-800/80 pb-3 text-xs text-stone-600 dark:text-stone-400">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#854D0E] dark:bg-[#B45309]" />
                  <TermHint termKey="mesani" label="Mesânî Zıtları (Sol)" />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1E3A8A] dark:bg-[#3B68D4]" />
                  <TermHint termKey="furuk" label="Furûk Yakın Kavramlar (Sağ)" />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-stone-500" />
                  Ortak Ayet Komşuları
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="inline-flex items-center rounded border border-stone-200 dark:border-stone-800 bg-[#F9F7F2] dark:bg-[#181613] p-0.5">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(80, z - 20))}
                    disabled={mapZoom <= 80}
                    aria-label="Haritayı uzaklaştır"
                    className="rounded p-1 text-stone-600 dark:text-stone-400 hover:bg-white dark:hover:bg-[#24211D] disabled:opacity-35"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom(100)}
                    aria-label="Harita yakınlaştırmasını sıfırla"
                    className="px-1.5 font-mono text-[11px] font-medium text-stone-700 dark:text-stone-300 tabular-nums"
                  >
                    %{mapZoom}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(160, z + 20))}
                    disabled={mapZoom >= 160}
                    aria-label="Haritayı yakınlaştır"
                    className="rounded p-1 text-stone-600 dark:text-stone-400 hover:bg-white dark:hover:bg-[#24211D] disabled:opacity-35"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedCanvas((v) => !v)}
                  aria-pressed={expandedCanvas}
                  className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] px-2.5 py-1 text-[11px] font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                >
                  {expandedCanvas ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5" />
                      Daralt
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      Genişlet
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 w-full overflow-auto">
              <div
                className={
                  mapZoom === 80
                    ? 'w-[80%] min-w-[480px] mx-auto'
                    : mapZoom === 120
                      ? 'w-[120%] min-w-[680px]'
                      : mapZoom === 140
                        ? 'w-[140%] min-w-[800px]'
                        : mapZoom === 160
                          ? 'w-[160%] min-w-[920px]'
                          : 'w-full min-w-[560px]'
                }
              >
                <svg
                  viewBox="0 0 760 440"
                  role="img"
                  aria-label={`${graph.center.concept_name} kökünün Mesânî ve Furûk kavram haritası`}
                  className="w-full h-auto"
                >
                {/* Soft quadrant guide circle */}
                <circle
                  cx={layout.center.x}
                  cy={layout.center.y}
                  r={185}
                  fill="none"
                  className="stroke-stone-200 dark:stroke-stone-700"
                  strokeDasharray="4 6"
                />

                {/* Edges: Mesânî (left) */}
                {mesaniNodes.map((node, i) => {
                  const pt = layout.mesaniPoints[i];
                  if (!pt) return null;
                  const active = selectedNode?.slug === node.slug;
                  return (
                    <line
                      key={`edge-m-${node.slug}`}
                      x1={layout.center.x}
                      y1={layout.center.y}
                      x2={pt.x}
                      y2={pt.y}
                      className="stroke-[#854D0E] dark:stroke-[#F59E0B]"
                      strokeWidth={active ? 2.5 : 1.5}
                      strokeDasharray="6 4"
                      opacity={active ? 1 : 0.65}
                    />
                  );
                })}

                {/* Edges: Furûk & Co-occurrences (right) */}
                {otherNodes.map((node, i) => {
                  const pt = layout.otherPoints[i];
                  if (!pt) return null;
                  const active = selectedNode?.slug === node.slug;
                  const strokeClass =
                    node.relation === 'furuk'
                      ? 'stroke-[#1E3A8A] dark:stroke-[#7AA2F7]'
                      : 'stroke-stone-500 dark:stroke-stone-500';
                  return (
                    <line
                      key={`edge-o-${node.slug}`}
                      x1={layout.center.x}
                      y1={layout.center.y}
                      x2={pt.x}
                      y2={pt.y}
                      className={strokeClass}
                      strokeWidth={active ? 2.5 : 1.5}
                      opacity={active ? 1 : 0.6}
                    />
                  );
                })}

                {/* Center Node */}
                <g
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedNode(graph.center)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedNode(graph.center);
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={layout.center.x}
                    cy={layout.center.y}
                    r={54}
                    className={`fill-stone-900 dark:fill-stone-100 ${
                      selectedNode?.slug === graph.center.slug
                        ? 'stroke-[#1E3A8A] dark:stroke-[#7AA2F7]'
                        : 'stroke-stone-900 dark:stroke-stone-100'
                    }`}
                    strokeWidth={3}
                  />
                  <text
                    x={layout.center.x}
                    y={layout.center.y - 4}
                    textAnchor="middle"
                    className="fill-white dark:fill-stone-950"
                    style={{ fontFamily: "'Amiri', serif", fontSize: '24px', fontWeight: 700 }}
                  >
                    {graph.center.root}
                  </text>
                  <text
                    x={layout.center.x}
                    y={layout.center.y + 18}
                    textAnchor="middle"
                    className="fill-stone-200 dark:fill-stone-700"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 600 }}
                  >
                    {graph.center.concept_name.split('(')[0].trim().slice(0, 14)}
                  </text>
                </g>

                {/* Mesânî Nodes (Left) */}
                {mesaniNodes.map((node, i) => {
                  const pt = layout.mesaniPoints[i];
                  if (!pt) return null;
                  const active = selectedNode?.slug === node.slug;
                  return (
                    <g
                      key={`node-m-${node.slug}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedNode(node)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedNode(node);
                      }}
                      className="cursor-pointer"
                    >
                      <rect
                        x={pt.x - 74}
                        y={pt.y - 30}
                        width={148}
                        height={60}
                        rx={8}
                        className={`stroke-[#854D0E] dark:stroke-[#F59E0B] ${
                          active
                            ? 'fill-[#FEF3C7] dark:fill-[#3B2912]'
                            : 'fill-white dark:fill-[#1C1A17]'
                        }`}
                        strokeWidth={active ? 2.2 : 1.2}
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 4}
                        textAnchor="middle"
                        className="fill-stone-950 dark:fill-stone-50"
                        style={{ fontFamily: "'Amiri', serif", fontSize: '20px', fontWeight: 700 }}
                      >
                        {node.root}
                      </text>
                      <text
                        x={pt.x}
                        y={pt.y + 16}
                        textAnchor="middle"
                        className="fill-[#854D0E] dark:fill-[#F59E0B]"
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 600 }}
                      >
                        {node.concept_name.split('(')[0].trim().slice(0, 18)}
                      </text>
                    </g>
                  );
                })}

                {/* Furûk & Co-occurring Nodes (Right) */}
                {otherNodes.map((node, i) => {
                  const pt = layout.otherPoints[i];
                  if (!pt) return null;
                  const active = selectedNode?.slug === node.slug;
                  const isFuruk = node.relation === 'furuk';
                  const strokeClass = isFuruk
                    ? 'stroke-[#1E3A8A] dark:stroke-[#7AA2F7]'
                    : 'stroke-stone-500 dark:stroke-stone-500';
                  const labelFillClass = isFuruk
                    ? 'fill-[#1E3A8A] dark:fill-[#7AA2F7]'
                    : 'fill-stone-600 dark:fill-stone-400';
                  const boxFillClass = active
                    ? isFuruk
                      ? 'fill-[#EFF6FF] dark:fill-[#1C2840]'
                      : 'fill-stone-100 dark:fill-[#26231F]'
                    : 'fill-white dark:fill-[#1C1A17]';
                  return (
                    <g
                      key={`node-o-${node.slug}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedNode(node)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setSelectedNode(node);
                      }}
                      className="cursor-pointer"
                    >
                      <rect
                        x={pt.x - 74}
                        y={pt.y - 30}
                        width={148}
                        height={60}
                        rx={8}
                        className={`${boxFillClass} ${strokeClass}`}
                        strokeWidth={active ? 2.2 : 1.2}
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 4}
                        textAnchor="middle"
                        className="fill-stone-950 dark:fill-stone-50"
                        style={{ fontFamily: "'Amiri', serif", fontSize: '20px', fontWeight: 700 }}
                      >
                        {node.root}
                      </text>
                      <text
                        x={pt.x}
                        y={pt.y + 16}
                        textAnchor="middle"
                        className={labelFillClass}
                        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', fontWeight: 600 }}
                      >
                        {node.concept_name.split('(')[0].trim().slice(0, 18)}
                      </text>
                    </g>
                  );
                })}
              </svg>
              </div>
            </div>
          </div>

          {/* Selected Node Detail Card */}
          <aside
            className={`${
              expandedCanvas ? 'lg:col-span-12' : 'lg:col-span-4'
            } rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6`}
          >
            {selectedNode ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-stone-200 dark:border-stone-800 pb-4">
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        RELATION_META[selectedNode.relation].badgeText
                      }`}
                    >
                      {RELATION_META[selectedNode.relation].label}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-semibold text-stone-950 dark:text-stone-50">
                      {selectedNode.concept_name}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                      {selectedNode.root_latin} · {selectedNode.total_occurrences} geçiş
                    </p>
                  </div>
                  <span dir="rtl" lang="ar" className="font-arabic text-4xl font-bold text-stone-950 dark:text-stone-50 shrink-0">
                    {selectedNode.root}
                  </span>
                </div>

                {selectedNode.relation_note && selectedNode.relation !== 'center' && (
                  <div className="text-xs leading-relaxed text-stone-600 dark:text-stone-400 bg-[#F9F7F2] dark:bg-[#181613] rounded-md p-3 border border-stone-200/80 dark:border-stone-800/80">
                    <span className="font-semibold text-stone-800 dark:text-stone-200">Bağlantı Notu: </span>
                    <FormattedText text={selectedNode.relation_note} />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  <FormattedText text={selectedNode.unified_core_mechanism} />
                </p>

                <div className="flex flex-wrap items-center gap-2 border-t border-stone-200 dark:border-stone-800 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectRoot(selectedNode.slug)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 dark:bg-stone-100 px-3.5 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#3B68D4] dark:hover:text-white transition-colors"
                  >
                    Dosyayı Aç
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {selectedNode.slug !== graph.center.slug && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCenterSlug(selectedNode.slug)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                      >
                        <Compass className="h-3.5 w-3.5" />
                        Merkeze Al
                      </button>
                      <button
                        type="button"
                        onClick={() => onComparePair(graph.center.slug, selectedNode.slug)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3 py-2 text-xs font-medium text-stone-800 dark:text-stone-200 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                        Karşılaştır
                      </button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-stone-500 dark:text-stone-400">İncelemek için haritada bir düğüme tıklayın.</p>
            )}
          </aside>
        </div>
      ) : null}
    </div>
  );
};
