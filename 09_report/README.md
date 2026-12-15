# Итоговый рапорт

- `Łuć_Miłachowski_Kogay_Oles_Forkcast.doc` и `.pdf` — рапорт для сдачи (по заданию: форматы .doc и .pdf, имя «Фамилии_Компания»).
- `report.md` — текст рапорта. Править текст — здесь.
- `references.md` — список литературы (сортируется автоматически при сборке).
- `links_to_check.md` — что открыть и сверить перед сдачей (ссылки, инфляция, Hofstede).
- `build/` — скрипт сборки, логотип, оргсхема и схема Портера (`porter.html` → `porter.png`, рендер через Playwright).

Полные версии разделов остаются в `08_sections/` — это рабочие черновики, в рапорт идёт `report.md`.

## Объём и оформление
Всего 20 страниц: титул (1), основной текст с Conclusions и Use of AI (2–14), References (15–17), Appendix A — конкуренты (18), Appendix B — PESTEL в альбомной ориентации по Excel-шаблону урока (19–20).
Везде Times New Roman 12 pt, интервал 1,5 — и в тексте, и в таблицах, и в References (как в задании); поля 2,5 см.

## Как пересобрать (это делает Claude)
```bash
cd 09_report/build && node build_report.js
soffice --headless --convert-to 'doc:MS Word 97' --outdir .. "Łuć_Miłachowski_Kogay_Oles_Forkcast.docx"
soffice --headless --convert-to pdf --outdir .. "Łuć_Miłachowski_Kogay_Oles_Forkcast.docx"
```
