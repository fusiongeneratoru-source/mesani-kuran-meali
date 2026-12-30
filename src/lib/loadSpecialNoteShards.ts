import fs from 'node:fs';
import path from 'node:path';
import type { TefsirSpecialCommentary } from '../types/corpus';
import {
  clearDynamicSpecialCommentaries,
  flattenSpecialCommentaryText,
  registerDynamicSpecialCommentaries,
} from './tefsirSpecialNotes';

const SURAH_SHARD_RE = /^(\d{3})\.json$/;

const BANNED_SCHOLAR_RE =
  /(?:İbn\s+Fâris|Râgıb|Taberî|Zemahşerî|İbn\s+Kesîr|Kurtubî|Elmalılı|Mekâyîs|Müfredât|Lisânü['’]?l-Arab)/u;
const BANNED_INTERNAL_RE = /\b(Faz\s+[123]|Konsey|audit_|SKILL\.md|deep_read_state)\b/i;

export interface SpecialNoteShardValidationResult {
  filesLoaded: number;
  entriesLoaded: number;
  errors: string[];
}

export function validateSpecialCommentaryEntry(
  ref: string,
  note: TefsirSpecialCommentary
): string[] {
  const errors: string[] = [];
  if (!/^\d+:\d+$/.test(ref)) {
    errors.push(`${ref}: Geçersiz ayet referansı (S:A bekleniyor)`);
  }
  if (!note || typeof note !== 'object') {
    return [`${ref}: Geçersiz açıklama nesnesi`];
  }
  if (!note.title?.trim()) errors.push(`${ref}: title boş olamaz`);
  if (!note.intro?.trim()) errors.push(`${ref}: intro boş olamaz`);
  if (!note.summary_note?.trim()) errors.push(`${ref}: summary_note boş olamaz`);
  if (!Array.isArray(note.key_points) || note.key_points.length < 3) {
    errors.push(`${ref}: key_points en az 3 madde içermeli`);
  }
  if (!Array.isArray(note.perspectives) || note.perspectives.length < 2) {
    errors.push(`${ref}: perspectives en az 2 dengeli görüş içermeli`);
  }

  const flat = flattenSpecialCommentaryText(note);
  if (flat.includes('`')) errors.push(`${ref}: Markdown ters tırnak (\`) yasaktır`);
  if (flat.includes('**')) errors.push(`${ref}: Ham Markdown kalın işareti (**) yasaktır`);
  const scholar = flat.match(BANNED_SCHOLAR_RE);
  if (scholar) errors.push(`${ref}: Âlim/sözlük adı geçiyor (${scholar[0]})`);
  const internal = flat.match(BANNED_INTERNAL_RE);
  if (internal) errors.push(`${ref}: İç teknik ifade geçiyor (${internal[0]})`);

  return errors;
}

export function loadSpecialNoteShards(
  rootDir = process.cwd(),
  options: { reset?: boolean } = {}
): SpecialNoteShardValidationResult {
  if (options.reset !== false) {
    clearDynamicSpecialCommentaries();
  }

  const notesDir = path.join(rootDir, 'data', 'special_notes');
  if (!fs.existsSync(notesDir)) {
    return { filesLoaded: 0, entriesLoaded: 0, errors: [] };
  }

  const files = fs
    .readdirSync(notesDir)
    .filter((f) => SURAH_SHARD_RE.test(f))
    .sort();

  let filesLoaded = 0;
  let entriesLoaded = 0;
  const errors: string[] = [];

  for (const file of files) {
    const expectedSurah = Number(file.match(SURAH_SHARD_RE)![1]);
    const filePath = path.join(notesDir, file);
    try {
      const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Record<
        string,
        TefsirSpecialCommentary
      >;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        errors.push(`${file}: Kök JSON nesne (ref -> açıklama) olmalıdır`);
        continue;
      }

      const validEntries: Record<string, TefsirSpecialCommentary> = {};
      for (const [ref, entry] of Object.entries(parsed)) {
        const refSurah = Number(ref.split(':')[0]);
        if (refSurah !== expectedSurah) {
          errors.push(
            `${file}: ${ref} bu sure dosyasına ait değil (beklenen sure ${expectedSurah})`
          );
          continue;
        }
        const entryErrors = validateSpecialCommentaryEntry(ref, entry);
        if (entryErrors.length > 0) {
          errors.push(...entryErrors.map((e) => `${file} -> ${e}`));
        }
        validEntries[ref] = entry;
      }

      entriesLoaded += registerDynamicSpecialCommentaries(validEntries);
      filesLoaded += 1;
    } catch (err) {
      errors.push(`${file}: JSON okunamadı (${(err as Error).message})`);
    }
  }

  return { filesLoaded, entriesLoaded, errors };
}
