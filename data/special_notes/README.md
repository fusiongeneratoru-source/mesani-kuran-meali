# Sure Bazlı Kur'an Açıklaması Parçaları (`data/special_notes/`)

Paralel sure çalışmasında ortak `src/lib/tefsirSpecialNotes.ts` dosyasında çakışma olmaması için yeni eklenen **Kur'an Açıklaması** kayıtları kendi sure numarasına ait JSON dosyasına yazılır:

- Örnek dosya adı: `data/special_notes/003.json` (Âl-i İmrân), `data/special_notes/004.json` (Nisâ), `data/special_notes/005.json` (Mâide)
- Dosya içindeki her anahtar (`"3:7"` gibi) yalnızca o sureye ait olmalıdır.
- Canlı sunucu, hazırlık betiği, tefsir bütünlük denetimi ve birim testleri bu klasördeki tüm `NNN.json` dosyalarını otomatik yükler ve kalite kapısından (sıfır ters tırnak, sıfır ham Markdown, sıfır âlim/sözlük adı, sıfır iç jargon, en az 3 `key_points` ve 2 `perspectives`) geçirir.

Örnek şema (`data/special_notes/003.json`):
```json
{
  "3:7": {
    "title": "...",
    "intro": "...",
    "key_points": [
      { "arabic": "...", "label": "...", "explanation": "..." },
      { "arabic": "...", "label": "...", "explanation": "..." },
      { "arabic": "...", "label": "...", "explanation": "..." }
    ],
    "perspectives": [
      { "heading": "...", "tone": "primary", "body": "..." },
      { "heading": "...", "tone": "secondary", "body": "..." }
    ],
    "summary_note": "..."
  }
}
```
