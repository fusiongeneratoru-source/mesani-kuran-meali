import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Download,
  Edit3,
  HardDrive,
  NotebookPen,
  Play,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ReadingPieChart } from './ReadingProgressPanel';
import { SURAH_NAMES } from '../lib/corpusParser';
import {
  filterStudyNotes,
  formatShortTurkishDate,
  parseFlexibleAyahRef,
  type OverallReadingStats,
  type ReadingProgressState,
  type StudyNote,
} from '../lib/studyNotes';

interface NotesViewProps {
  notes: StudyNote[];
  readingProgress: ReadingProgressState;
  overallStats: OverallReadingStats;
  lastSavedAt: string | null;
  onCreateNote: (input: {
    title: string;
    content: string;
    ayahRef?: string | null;
    tags?: string;
  }) => void;
  onUpdateNote: (
    id: string,
    patch: {
      title: string;
      content: string;
      ayahRef?: string | null;
      tags?: string;
    }
  ) => void;
  onDeleteNote: (id: string) => void;
  onExportJson: (includeReadingProgress: boolean) => void;
  onImportJson: (
    rawJson: string,
    mode: 'merge' | 'replace'
  ) => { ok: boolean; message: string };
  onJumpToAyah: (surah: number, ayah?: number | null) => void;
  onResumeLastRead: () => void;
}

export const NotesView: React.FC<NotesViewProps> = ({
  notes,
  readingProgress,
  overallStats,
  lastSavedAt,
  onCreateNote,
  onUpdateNote,
  onDeleteNote,
  onExportJson,
  onImportJson,
  onJumpToAyah,
  onResumeLastRead,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [ayahRefInput, setAyahRefInput] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [content, setContent] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | 'ayah' | 'general'>('all');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [includeReadingInExport, setIncludeReadingInExport] = useState(true);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [ioMessage, setIoMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const n of notes) {
      for (const t of n.tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'tr'))
      .slice(0, 12);
  }, [notes]);

  const filteredNotes = useMemo(
    () =>
      filterStudyNotes(notes, {
        query,
        scope,
        tagFilter: activeTag,
      }),
    [notes, query, scope, activeTag]
  );

  const ayahLinkedCount = useMemo(() => notes.filter((n) => Boolean(n.ayahRef)).length, [notes]);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setAyahRefInput('');
    setTagsInput('');
    setContent('');
    setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormNotice(null);

    if (!content.trim() && !title.trim()) {
      setFormError('Lütfen en azından bir başlık veya not metni yazın.');
      return;
    }

    if (ayahRefInput.trim() && !parseFlexibleAyahRef(ayahRefInput)) {
      setFormError(
        'Geçersiz sure/ayet referansı. Örn. 2:255 (sure:ayet) veya 36 (sadece sure no) yazın.'
      );
      return;
    }

    if (editingId) {
      onUpdateNote(editingId, {
        title,
        content,
        ayahRef: ayahRefInput.trim() || null,
        tags: tagsInput,
      });
      setFormNotice('Not güncellendi ve tarayıcı hafızasına kaydedildi.');
      resetForm();
    } else {
      onCreateNote({
        title,
        content,
        ayahRef: ayahRefInput.trim() || null,
        tags: tagsInput,
      });
      setFormNotice('Yeni not eklendi ve tarayıcı hafızasına kaydedildi.');
      resetForm();
    }
  };

  const handleStartEdit = (note: StudyNote) => {
    setEditingId(note.id);
    setTitle(note.title);
    setAyahRefInput(note.ayahRef ?? '');
    setTagsInput(note.tags.join(', '));
    setContent(note.content);
    setFormError(null);
    setFormNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportJson(text, importMode);
      setIoMessage({ ok: result.ok, text: result.message });
    };
    reader.onerror = () => {
      setIoMessage({ ok: false, text: 'Dosya okunurken bir hata oluştu.' });
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <header className="pb-8 border-b border-stone-200 dark:border-stone-800">
        <p className="text-xs font-medium tracking-widest uppercase text-stone-500 dark:text-stone-400">
          Kişisel Çalışma Defteri · Tarayıcı &amp; JSON Yedekleme
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 sm:text-4xl">
          Notlar ve Okuma Takibi
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          Ayet meallerine veya genel kavram çalışmalarına dair notlarınızı alın. Tüm notlarınız ve
          okundu işaretleriniz anında tarayıcınızda saklanır; dilediğiniz zaman JSON formatında
          dışa aktarabilir veya başka bir cihazda içe aktarabilirsiniz.
        </p>

        {/* Reading Progress Summary + Browser & JSON Backup Bar */}
        <div className="mt-6 grid grid-cols-1 gap-5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 lg:border-r lg:border-stone-200/80 lg:dark:border-stone-800/80 lg:pr-6">
            <ReadingPieChart
              testId="notes-reading-pie"
              title="Genel Meal Okuma İlerlemesi"
              subtitle={`${overallStats.completedSurahs} / ${overallStats.totalSurahs} sure bitti · ${notes.length} not`}
              stats={overallStats}
              accentColor="lapis"
            />
            {readingProgress.lastRead && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 dark:border-stone-800/80 pt-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300">
                  <Bookmark className="h-3.5 w-3.5 text-[#1E3A8A] dark:text-[#7AA2F7]" />
                  Kaldığın yer:{' '}
                  <strong className="font-mono text-[#1E3A8A] dark:text-[#7AA2F7]">
                    {readingProgress.lastRead.ref}
                  </strong>{' '}
                  ({readingProgress.lastRead.surahName})
                </span>
                <button
                  type="button"
                  data-testid="notes-resume-last-read-btn"
                  onClick={onResumeLastRead}
                  className="inline-flex items-center gap-1 rounded bg-[#1E3A8A] dark:bg-[#3B68D4] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#172D6B] transition-colors whitespace-nowrap"
                >
                  <Play className="h-3 w-3" />
                  Devam Et
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-stone-900 dark:text-stone-100">
                <HardDrive className="h-4 w-4 text-[#854D0E] dark:text-[#F59E0B]" />
                <span>Tarayıcı Hafızası ve JSON İçe / Dışa Aktarma</span>
              </div>
              <span className="text-[11px] text-stone-500 dark:text-stone-400">
                {lastSavedAt
                  ? `Tarayıcıda güncel · ${formatShortTurkishDate(lastSavedAt)}`
                  : 'Otomatik tarayıcı kaydı etkin'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                data-testid="notes-export-json-btn"
                onClick={() => {
                  onExportJson(includeReadingInExport);
                  setIoMessage({
                    ok: true,
                    text: includeReadingInExport
                      ? 'Notlar ve okuma takibi JSON dosyası olarak indirildi.'
                      : 'Notlar JSON dosyası olarak indirildi.',
                  });
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 dark:bg-stone-100 px-3.5 py-2 text-xs font-semibold text-[#F9F7F2] dark:text-stone-950 hover:bg-[#1E3A8A] dark:hover:bg-[#7AA2F7] transition-colors whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" />
                JSON Dışa Aktar
              </button>

              <button
                type="button"
                data-testid="notes-import-json-btn"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3.5 py-2 text-xs font-semibold text-stone-900 dark:text-stone-100 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7] transition-colors whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" />
                JSON İçe Aktar
              </button>

              <input
                ref={fileInputRef}
                data-testid="notes-import-file-input"
                type="file"
                accept="application/json,.json"
                onChange={handleFileImport}
                className="hidden"
              />

              <div
                role="group"
                aria-label="İçe aktarma biçimi"
                className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-0.5 text-[11px]"
              >
                <button
                  type="button"
                  onClick={() => setImportMode('merge')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${
                    importMode === 'merge'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Birleştir
                </button>
                <button
                  type="button"
                  onClick={() => setImportMode('replace')}
                  className={`rounded px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${
                    importMode === 'replace'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Üzerine Yaz
                </button>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeReadingInExport}
                onChange={(e) => setIncludeReadingInExport(e.target.checked)}
                className="rounded border-stone-300 dark:border-stone-600 accent-[#1E3A8A]"
              />
              <span>Dışa aktarırken okundu tiklerini ve kaldığım yeri de JSON&apos;a dahil et</span>
            </label>

            {ioMessage && (
              <p
                role="status"
                data-testid="notes-io-status"
                className={`text-xs font-medium ${
                  ioMessage.ok
                    ? 'text-[#1E3A8A] dark:text-[#7AA2F7]'
                    : 'text-red-700 dark:text-red-400'
                }`}
              >
                {ioMessage.text}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Main 2-Column Workspace */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Note Composer */}
        <section
          aria-label={editingId ? 'Notu düzenle' : 'Yeni not ekle'}
          className="lg:col-span-5"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-6 space-y-4 lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between gap-2 border-b border-stone-100 dark:border-stone-800 pb-3">
              <h2 className="inline-flex items-center gap-2 font-serif text-lg font-semibold text-stone-950 dark:text-stone-50">
                <NotebookPen className="h-4 w-4 text-[#1E3A8A] dark:text-[#7AA2F7]" />
                {editingId ? 'Notu Düzenle' : 'Yeni Not Ekle'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-medium text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
                >
                  Vazgeç
                </button>
              )}
            </div>

            <div>
              <label
                htmlFor="note-title-input"
                className="block text-xs font-medium text-stone-700 dark:text-stone-300"
              >
                Başlık
              </label>
              <input
                id="note-title-input"
                data-testid="note-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Örn. Bakara 2:3 — Paylaşım ve Gayb İlişkisi"
                className="mt-1.5 w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-2 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="note-ref-input"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Sure / Ayet Referansı (Opsiyonel)
                </label>
                <input
                  id="note-ref-input"
                  data-testid="note-ref-input"
                  type="text"
                  value={ayahRefInput}
                  onChange={(e) => setAyahRefInput(e.target.value)}
                  placeholder="Örn. 2:255 veya 36"
                  className="mt-1.5 w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-2 font-mono text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="note-tags-input"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Etiketler (Virgülle ayırın)
                </label>
                <input
                  id="note-tags-input"
                  data-testid="note-tags-input"
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Örn. kök, mesânî, dua"
                  className="mt-1.5 w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="note-content-input"
                className="block text-xs font-medium text-stone-700 dark:text-stone-300"
              >
                Not İçeriği
              </label>
              <textarea
                id="note-content-input"
                data-testid="note-content-input"
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Ayet meali, kök bağlantısı veya kişisel çıkarımlarınızı yazın..."
                className="mt-1.5 w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-3 py-2 text-sm leading-relaxed text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-red-700 dark:text-red-400">
                {formError}
              </p>
            )}
            {formNotice && (
              <p role="status" className="text-xs font-medium text-[#1E3A8A] dark:text-[#7AA2F7]">
                {formNotice}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-stone-400"
              >
                Temizle
              </button>
              <button
                type="submit"
                data-testid="note-save-btn"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A8A] dark:bg-[#3B68D4] px-4 py-2 text-xs font-semibold text-white hover:bg-[#172D6B] dark:hover:bg-[#2F59BD] transition-colors"
              >
                {editingId ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                {editingId ? 'Değişiklikleri Kaydet' : 'Notu Kaydet'}
              </button>
            </div>
          </form>
        </section>

        {/* Right: Saved Notes Archive */}
        <section aria-label="Kayıtlı notlar" className="lg:col-span-7 space-y-5">
          {/* Search & Scope Filter Bar */}
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-4 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <label htmlFor="notes-search-input" className="sr-only">
                  Notlar içinde ara
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                />
                <input
                  id="notes-search-input"
                  data-testid="notes-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Başlık, metin, ayet (örn. 1:1) veya etiket ara..."
                  className="w-full rounded-md border border-stone-300 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] py-2 pl-9 pr-8 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-[#1E3A8A] dark:focus:border-[#7AA2F7] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Aramayı temizle"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Not kapsam filtresi"
                className="inline-flex items-center rounded-md border border-stone-200 dark:border-stone-800 bg-[#F2EFE8] dark:bg-[#24211D] p-1 shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'all'}
                  onClick={() => setScope('all')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                    scope === 'all'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Tümü ({notes.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'ayah'}
                  onClick={() => setScope('ayah')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                    scope === 'ayah'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Ayet ({ayahLinkedCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={scope === 'general'}
                  onClick={() => setScope('general')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                    scope === 'general'
                      ? 'bg-white dark:bg-[#1C1A17] text-stone-950 dark:text-stone-50 shadow-xs'
                      : 'text-stone-600 dark:text-stone-400'
                  }`}
                >
                  Genel ({notes.length - ayahLinkedCount})
                </button>
              </div>
            </div>

            {allTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 dark:border-stone-800/80 pt-2.5 text-xs">
                <span className="text-stone-500 dark:text-stone-400">Etiketler:</span>
                {activeTag && (
                  <button
                    type="button"
                    onClick={() => setActiveTag(null)}
                    className="font-medium text-[#854D0E] dark:text-[#F59E0B] hover:underline"
                  >
                    Tümü
                  </button>
                )}
                {allTags.map(([tag, count]) => {
                  const selected = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(selected ? null : tag)}
                      className={`rounded px-2 py-0.5 text-xs transition-colors ${
                        selected
                          ? 'bg-[#1E3A8A] dark:bg-[#3B68D4] text-white'
                          : 'bg-[#F2EFE8] dark:bg-[#24211D] text-stone-700 dark:text-stone-300 hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]'
                      }`}
                    >
                      #{tag} ({count})
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Notes List */}
          {filteredNotes.length === 0 ? (
            <div
              data-testid="notes-empty-state"
              className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-10 text-center space-y-2"
            >
              <p className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
                {notes.length === 0
                  ? 'Henüz kayıtlı bir notunuz yok'
                  : 'Filtreyle eşleşen not bulunamadı'}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mx-auto">
                {notes.length === 0
                  ? 'Sol taraftaki formdan ilk notunuzu oluşturabilir, Türkçe Çeviri ekranında herhangi bir ayetin üzerinden doğrudan ayete bağlı not ekleyebilir veya mevcut bir JSON yedeğini içe aktarabilirsiniz.'
                  : 'Arama metnini veya etiket filtresini temizleyerek tüm notlarınızı görüntüleyebilirsiniz.'}
              </p>
            </div>
          ) : (
            <div data-testid="notes-list" className="space-y-4">
              {filteredNotes.map((note) => {
                const surahName = note.surah ? SURAH_NAMES[note.surah] : null;
                return (
                  <article
                    key={note.id}
                    data-testid={`note-card-${note.id}`}
                    className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1C1A17] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 dark:border-stone-800/80 pb-3">
                      <div className="min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-stone-950 dark:text-stone-50">
                          {note.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                          <span>{formatShortTurkishDate(note.updatedAt)}</span>
                          {note.ayahRef && note.surah && (
                            <>
                              <span aria-hidden="true">·</span>
                              <button
                                type="button"
                                data-testid={`note-jump-${note.ayahRef}`}
                                onClick={() => onJumpToAyah(note.surah!, note.ayah)}
                                className="inline-flex items-center gap-1 font-mono font-semibold text-[#1E3A8A] dark:text-[#7AA2F7] hover:underline"
                              >
                                {note.ayahRef}
                                {surahName ? ` (${surahName})` : ''}
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            </>
                          )}
                          {note.tags.length > 0 && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{note.tags.map((t) => `#${t}`).join('  ')}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEdit(note)}
                          aria-label={`"${note.title}" notunu düzenle`}
                          className="inline-flex items-center gap-1 rounded border border-stone-200 dark:border-stone-700 bg-[#F9F7F2] dark:bg-[#181613] px-2.5 py-1 text-xs font-medium text-stone-700 dark:text-stone-300 hover:border-[#1E3A8A] dark:hover:border-[#7AA2F7] hover:text-[#1E3A8A] dark:hover:text-[#7AA2F7]"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Düzenle
                        </button>
                        {confirmDeleteId === note.id ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteNote(note.id);
                                setConfirmDeleteId(null);
                                if (editingId === note.id) resetForm();
                              }}
                              className="rounded bg-red-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-800"
                            >
                              Sil
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded border border-stone-300 dark:border-stone-700 px-2 py-1 text-xs text-stone-600 dark:text-stone-300"
                            >
                              İptal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(note.id)}
                            aria-label={`"${note.title}" notunu sil`}
                            className="rounded border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1C1A17] p-1.5 text-stone-500 dark:text-stone-400 hover:border-red-300 hover:text-red-700 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {note.content && (
                      <p className="whitespace-pre-wrap text-sm leading-relaxed text-stone-800 dark:text-stone-200">
                        {note.content}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
