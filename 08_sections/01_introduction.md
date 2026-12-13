# 1. Introduction (2 points) — версия 2

> Черновик на английском, т. к. идёт прямо в рапорт. Пометки **[VERIFY]** — факты, которые нужно сверить с первоисточником до сдачи.
> Название компании пока заглушка: **[NAME]**.

## 1.1 Business idea

[NAME] is a Warsaw-based B2B software company (SaaS) that helps restaurants and food shops stop food waste *before* it happens. Our platform connects to the client's point-of-sale (POS) system and combines its sales history with outside data: weather, day of the week and season, Polish public holidays, local events and foot traffic. Every morning it tells the manager how much of each item to prepare or order. Clients pay a monthly subscription.

Most tools on the market measure waste *after* it is thrown away. We focus on the earlier decision — how much to buy and cook — because food that is never over-ordered never becomes waste.

## 1.2 The problem in Poland

Poland generated about 4.5 million tonnes of food waste in 2022 (European Commission, n.d.). Retail and distribution, together with restaurants and food services, produce roughly 0.7 million tonnes a year **[VERIFY: 2022 sector figures in Eurostat table env_wasfw; the EU hub gives 2020 values of 320 thousand t for retail and 190 thousand t for food services]**. This is the part of the problem that our clients control directly.

Pressure on businesses is growing. Since 2020, the Polish Act on Counteracting Food Waste has obliged larger food shops to donate unsold food and report what they waste (Ustawa, 2019). In 2025 the EU revised its Waste Framework Directive and set binding targets: by 2030 every Member State must cut food waste per person in retail, restaurants and households by 30% (European Commission, 2025). Poland will therefore need tools that help businesses waste less, not only rules that punish them.

## 1.3 Why it can work

Demand forecasting already works in practice. In a 2020–2022 pilot of the Pacific Coast Food Waste Commitment, two large US grocery retailers used AI ordering tools and cut food waste by 14.8% per store on average, while profits more than covered the cost of the software (Pacific Coast Food Waste Commitment, 2022). The pilot was run together with the software vendors, so we treat the figure as an indication, not a guarantee.

## 1.4 Uniqueness

Similar products exist abroad, but they serve a different client. Winnow and Orbisk sell camera-and-scale systems that measure waste in large professional kitchens, and Afresh works with big supermarket chains. Small and mid-sized Polish businesses — an independent restaurant in Mokotów or a 300 m² neighbourhood supermarket — cannot afford hardware projects or long implementations. [NAME] is built for them:

1. **No hardware and fast set-up.** Only a connection to the POS system the client already uses; first recommendations within days.
2. **Built for Poland.** Polish holidays, long weekends (*majówka*), school breaks, Warsaw events and the Polish language are part of the model from day one.
3. **Compliance Autopilot — our signature feature.** For shops covered by the Act, the platform predicts which products will probably remain unsold, offers them in time to partner food banks and NGOs, records every donation and automatically prepares the annual waste report and fee calculation. For restaurants, which the Act does not cover, the same module sends surplus portions to food-rescue apps.
4. **Risk-free start.** A free 30-day pilot with a measured waste baseline, so the client sees the saving in złoty before paying.

## 1.5 Conditions, constraints and specifics of the business

- **Resources.** The business runs mainly on intangible resources (Koźmiński et al., 2026): forecasting models, data, software and the knowledge of a small team of data scientists and food-sector specialists. Physical assets are limited to an office and cloud services.
- **Data and technology.** Forecast quality depends on data. A new client has little history (the *cold-start* problem), so at the beginning we use patterns from similar venues. The platform depends on POS integrations and outside data providers; Polish small businesses use many different POS systems, so we start with the most popular ones.
- **Regulation.** The Act on Counteracting Food Waste applies to shops of more than 250 m² where food makes up at least 50% of revenue. They must have a donation agreement with an NGO, submit an annual report by 31 March and pay PLN 0.10 for each kilogram of wasted food by 30 April; the fee is not paid if it would not exceed PLN 300 (Ustawa, 2019). Our software also processes business data, so it must comply with GDPR.
- **Market specifics.** Restaurants have low margins and are price-sensitive; many small owners are not used to digital tools. Our offer must therefore be cheap, simple and show savings quickly. Demand in food service is seasonal and changes fast, which is exactly where forecasting adds value, but it also means our models must be updated constantly.
- **Responsibility.** The system recommends; the manager decides. If a forecast is wrong, the client — not the software — makes the final order, which we state clearly in the contract.

## 1.6 Assumptions

- Launch market: Warsaw, then other large Polish cities.
- Subscription price: about PLN 199–499 per location per month, depending on size **[ASSUMPTION — уточним в разделе Strategy]**.
- Target result for clients: at least 10–15% less food waste in the first six months, measured against the pilot baseline.
- The team does not build its own POS system and does not handle physical food logistics: food banks and partner apps collect the surplus.

## Sources used in this section
- European Commission. (n.d.). *EU Food Loss and Waste Prevention Hub — Poland.* https://ec.europa.eu/food/safety/food_waste/eu-food-loss-waste-prevention-hub/eu-member-state-page/show/PL
- European Commission. (2025). *Food waste reduction targets.* https://food.ec.europa.eu/food-safety/food-waste/eu-food-waste-relevant-legislation/food-waste-reduction-targets_en
- Koźmiński, A. K., Jemielniak, D., Latusek-Jurczak, D., & Pikos, A. (2026). *Management: A European perspective.* Routledge.
- Pacific Coast Food Waste Commitment. (2022). *Using artificial intelligence to reduce food waste in grocery retail* [Case study]. https://pacificcoastcollaborative.org/wp-content/uploads/2022/12/PCFWC-Case-Study_AI_Final.pdf
- Ustawa z dnia 19 lipca 2019 r. o przeciwdziałaniu marnowaniu żywności. Dz.U. 2019 poz. 1680. https://eli.gov.pl/eli/DU/2019/1680/ogl/pol/pdf

## Что изменено по сравнению с черновиком команды
1. Раздел разбит на подразделы (idea → problem → why it works → uniqueness → conditions → assumptions), как в требованиях к пункту 1.
2. **Исправлено противоречие**: в черновике retail = 10,4%, а ниже «5–10%». Убрали вторую цифру.
3. **Цифры по секторам за 2022 г. не подтвердились** при проверке (на сайте ЕС есть только 2020 г.). Помечено [VERIFY]. Если у вас есть ссылка, откуда цифры 475/265 тыс. т, пришлите её.
4. **Пилот 14,8% не был независимым**: его проводили вместе с поставщиками ПО (Afresh, Shelf Engine). Слово «independent» убрано, добавлен честный комментарий и точный источник.
5. **Закон уточнён**: отчёт до 31 марта, оплата до 30 апреля, порог 300 PLN. Добавлено, что **рестораны под закон не подпадают**. В черновике Compliance Autopilot выглядел полезным для всех клиентов.
6. Убрана непроверенная оценка Federacji Banków Żywności (100 000 т, 2 млн человек). Её можно вернуть, если найдём первоисточник.
7. Добавлен новый сильный аргумент: **цели ЕС по сокращению отходов на 30% к 2030 году**.
8. Добавлены ограничения, которых не было: cold-start, разнообразие POS-систем, GDPR, низкая цифровизация малого бизнеса, ответственность за ошибку прогноза.
9. Добавлены assumptions (цена, целевой результат, чего мы не делаем). Требования прямо советуют их указывать.
10. Уникальность усилена: нет оборудования, «сделано для Польши», бесплатный пилот, Compliance Autopilot с вариантом для ресторанов.
