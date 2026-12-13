# Итоговый рапорт

- `Luc_Milachowski_Kogay_Oles_Forkcast.docx` и `.pdf` — рапорт для сдачи (титул, 8 разделов, выводы, AI, References, Appendices A–D).
- `report.md` — текст рапорта (сокращённая версия разделов из `08_sections/`). Править текст — здесь.
- `references.md` — общий список литературы (сортируется автоматически при сборке).
- `links_to_check.md` — список ссылок, которые нужно открыть и сверить перед сдачей.
- `build/` — скрипт сборки, логотип и оргсхема.

Полные версии разделов остаются в `08_sections/` — это рабочие черновики, в рапорт идёт `report.md`.

## Объём
Основной текст (разделы 1–8 и Conclusions) — 15 страниц (стр. 2–16). Use of AI, References и Appendices идут после.
Times New Roman 12 pt, интервал 1,5, поля 2,5 см; таблицы 9,5–10,5 pt.

## Как пересобрать (это делает Claude)
```bash
cd 09_report/build && node build_report.js && cd .. && soffice --headless --convert-to pdf Luc_Milachowski_Kogay_Oles_Forkcast.docx
```
