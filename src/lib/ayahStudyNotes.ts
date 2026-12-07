export interface AyahStudyNoteSection {
  id: 'textual-history' | 'linguistic';
  heading: string;
  body: string;
}

export interface AyahStudyNote {
  ref: string;
  surah: number;
  ayah: number;
  badge: string;
  title: string;
  teaser: string;
  sections: AyahStudyNoteSection[];
}

export const AYAH_STUDY_NOTES: Record<string, AyahStudyNote> = {
  '9:128': {
    ref: '9:128',
    surah: 9,
    ayah: 128,
    badge: 'İnceleme Notu',
    title: 'Metin Tarihi ve Dil İnceliği (Tevbe 9:128)',
    teaser:
      'Derleme rivayeti, Mekkî–Medenî nüzûl tartışması ile raûf ve rahîm sıfatlarının elçi için kullanımı.',
    sections: [
      {
        id: 'textual-history',
        heading: 'Metin Tarihi ve Nüzûl Tartışması',
        body: 'Klasik rivayetlerde (Buhârî vb.) Zeyd b. Sâbit’in Tevbe Suresi’nin son iki ayetini (9:128–129) derleme sırasında yazılı olarak yalnızca Huzeyme el-Ensârî’de (ya da Ebû Huzeyme’de) bulduğu aktarılır. Klasik tefsirlerde surenin geri kalanı Medenî iken bu iki ayetin Mekkî mi yoksa en son inen Medenî ayetlerden mi olduğu da tartışılmıştır. Modern dönemde özellikle 19 sistemi merkezli çalışmalarda 9:128–129’un metin bütünlüğü üzerine itirazlar gündeme getirilmiş; buna karşılık erken dönem el yazmaları, kıraat geleneği ve surenin kapanış bütünlüğü üzerinden geleneksel metin savunulmuştur.',
      },
      {
        id: 'linguistic',
        heading: 'Dil ve Kök İnceliği',
        body: 'Kur’an’ın geri kalanında raûf (ر-أ-ف · çok ince kollayıcı) ve rahîm (ر-ح-م · sürekli koruyup esirgeyen) sıfatları birlikte yalnızca Allah için kullanılırken, 9:128’de doğrudan elçi (resûl) için geçer. Ayrıca anet (ع-ن-ت · ağır sıkıntıya düşmek) ve harîs (ح-ر-ص · alabildiğine düşkün olmak) kökleri, elçinin topluluğa duyduğu derin sorumluluk ve yakınlığı güçlü biçimde vurgular.',
      },
    ],
  },
  '9:129': {
    ref: '9:129',
    surah: 9,
    ayah: 129,
    badge: 'İnceleme Notu',
    title: 'Metin Tarihi ve Dil İnceliği (Tevbe 9:129)',
    teaser:
      '9:128 ile birlikte ele alınan derleme tartışması ve sureyi tevhid vurgusuyla mühürleyen kök yapısı.',
    sections: [
      {
        id: 'textual-history',
        heading: 'Metin Tarihi ve Sure Kapanışı',
        body: 'Tevbe Suresi’nin son ayeti olan 9:129, metin tarihi açısından 9:128 ile tek bir ikili olarak değerlendirilir: Huzeyme el-Ensârî derleme rivayeti, Mekkî–Medenî nüzûl tartışması ve modern dönem metin bütünlüğü tartışmaları bu iki ayeti birlikte kapsar. Başında besmele bulunmayan tek sure olan Tevbe’nin, 9:129’daki kesin tevhid ve güven bildirimiyle kapanması tefsir geleneğinde ayrıca öne çıkarılmıştır.',
      },
      {
        id: 'linguistic',
        heading: 'Dil ve Kök İnceliği',
        body: 'Hasb (ح-س-ب · yetmek), tevekkül (و-ك-ل · dayanıp güvenmek) ve arş-ı azîm (ع-ر-ش + ع-ظ-م · yüce yönetim katı) kökleri art arda gelerek bütün yüz çevirmelere karşı yalnızca Allah’a yaslanan sarsılmaz bir duruş kurar. Bu kapanış, 9:128’deki elçi tasvirini mutlak egemenliğin yalnız Allah’a ait olduğu vurgusuyla dengeler.',
      },
    ],
  },
};

export function getAyahStudyNote(ref: string): AyahStudyNote | null {
  return AYAH_STUDY_NOTES[ref] ?? null;
}

export function listAyahStudyNotesForSurah(surah: number): AyahStudyNote[] {
  return Object.values(AYAH_STUDY_NOTES)
    .filter((note) => note.surah === surah)
    .sort((a, b) => a.ayah - b.ayah);
}
