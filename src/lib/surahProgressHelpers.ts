export type SurahProgressStatus = 'pending' | 'in_progress' | 'sealed';

export interface SurahProgressShard {
  surah: number;
  name?: string;
  status: SurahProgressStatus;
  sealed_ayah: number;
  total_ayahs: number;
  next_packet: string;
  updated_at: string;
  proposed_root_locks?: Record<string, string>;
  notes?: string[];
}

export interface AggregatedProgressSummary {
  completed_surahs: number[];
  in_progress_surahs: Array<{
    surah: number;
    sealed_ayah: number;
    total_ayahs: number;
    next_packet: string;
  }>;
  total_sealed_ayahs: number;
  contiguous_sealed_through: {
    surah: number;
    ayah: number;
    ref: string;
  };
  next_global_packet: string;
  proposed_root_locks_by_root: Record<
    string,
    Array<{ surah: number; decision: string }>
  >;
  root_lock_conflicts: Array<{
    root: string;
    proposals: Array<{ surah: number; decision: string }>;
  }>;
}

export function formatSurahShardFilename(surahNum: number): string {
  return `${String(surahNum).padStart(3, '0')}.json`;
}

export function computeSurahNextPacket(
  surahNum: number,
  sealedAyah: number,
  totalAyahs: number,
  packetSize = 5
): string {
  if (sealedAyah >= totalAyahs) return 'TAMAMLANDI';
  const start = Math.max(1, sealedAyah + 1);
  const end = Math.min(totalAyahs, start + Math.max(1, packetSize) - 1);
  return start === end ? `${surahNum}:${start}` : `${surahNum}:${start}-${end}`;
}

export function isRefInSealedProgress(
  surah: number,
  ayah: number,
  shardsBySurah: Map<number, SurahProgressShard>,
  fallbackContiguous?: { surah: number; ayah: number }
): boolean {
  const shard = shardsBySurah.get(surah);
  if (shard) {
    return ayah <= shard.sealed_ayah;
  }
  if (fallbackContiguous) {
    return (
      surah < fallbackContiguous.surah ||
      (surah === fallbackContiguous.surah && ayah <= fallbackContiguous.ayah)
    );
  }
  return false;
}

export function aggregateSurahProgress(
  shards: SurahProgressShard[],
  surahAyahCounts: Record<number, number>,
  packetSize = 5
): AggregatedProgressSummary {
  const bySurah = new Map<number, SurahProgressShard>();
  for (const s of shards) {
    bySurah.set(s.surah, s);
  }

  const completed_surahs: number[] = [];
  const in_progress_surahs: AggregatedProgressSummary['in_progress_surahs'] = [];
  let total_sealed_ayahs = 0;

  let contigSurah = 0;
  let contigAyah = 0;
  let contigBroken = false;
  let next_global_packet = 'TAMAMLANDI';

  for (let s = 1; s <= 114; s++) {
    const total = surahAyahCounts[s] ?? bySurah.get(s)?.total_ayahs ?? 0;
    const shard = bySurah.get(s);
    const sealed = shard ? Math.min(total, Math.max(0, shard.sealed_ayah)) : 0;

    if (sealed > 0) {
      total_sealed_ayahs += sealed;
    }

    if (total > 0 && sealed >= total) {
      completed_surahs.push(s);
      if (!contigBroken) {
        contigSurah = s;
        contigAyah = total;
      }
    } else {
      if (sealed > 0) {
        in_progress_surahs.push({
          surah: s,
          sealed_ayah: sealed,
          total_ayahs: total,
          next_packet: computeSurahNextPacket(s, sealed, total, packetSize),
        });
      }
      if (!contigBroken) {
        if (sealed > 0) {
          contigSurah = s;
          contigAyah = sealed;
        }
        next_global_packet = computeSurahNextPacket(s, sealed, total, packetSize);
        contigBroken = true;
      }
    }
  }

  const proposed_root_locks_by_root: Record<
    string,
    Array<{ surah: number; decision: string }>
  > = {};

  for (const s of [...bySurah.values()].sort((a, b) => a.surah - b.surah)) {
    if (!s.proposed_root_locks) continue;
    for (const [root, decision] of Object.entries(s.proposed_root_locks)) {
      const cleanRoot = root.trim();
      const cleanDecision = decision.trim();
      if (!cleanRoot || !cleanDecision) continue;
      if (!proposed_root_locks_by_root[cleanRoot]) {
        proposed_root_locks_by_root[cleanRoot] = [];
      }
      proposed_root_locks_by_root[cleanRoot].push({
        surah: s.surah,
        decision: cleanDecision,
      });
    }
  }

  const root_lock_conflicts: AggregatedProgressSummary['root_lock_conflicts'] = [];
  for (const [root, proposals] of Object.entries(proposed_root_locks_by_root)) {
    const distinct = new Set(proposals.map((p) => p.decision.toLocaleLowerCase('tr')));
    if (distinct.size > 1) {
      root_lock_conflicts.push({ root, proposals });
    }
  }

  return {
    completed_surahs,
    in_progress_surahs,
    total_sealed_ayahs,
    contiguous_sealed_through: {
      surah: contigSurah,
      ayah: contigAyah,
      ref: contigSurah > 0 ? `${contigSurah}:${contigAyah}` : '0:0',
    },
    next_global_packet,
    proposed_root_locks_by_root,
    root_lock_conflicts,
  };
}
