# 1. Introduction (2 points) — версия 5 (сверено с материалами уроков)

> Черновик на английском, т. к. идёт прямо в рапорт.

## 1.1 Business idea

Forkcast is a Warsaw-based B2B software company (SaaS) that helps restaurants and food shops stop food waste *before* it happens. Our platform connects to the client's point-of-sale (POS) system and combines its sales history with outside data: weather, day of the week and season, Polish public holidays, local events and foot traffic. Every morning it tells the manager how much of each item to prepare or order. Clients pay a monthly subscription.

Many tools on the market measure waste *after* it is thrown away. We focus on the earlier decision — how much to buy and cook — because food that is never over-ordered never becomes waste.

In the terms of the course, Forkcast is a **commercial organisation**: a group of people using technology to fulfil a mission and achieve goals, which aims at an economic surplus (Koźmiński et al., 2025). Its profit, however, comes directly from reducing food waste, so the economic and the environmental goal point in the same direction.

## 1.2 The problem in Poland

Poland generated about 4.5 million tonnes of food waste in 2022 (European Commission, n.d.). Part of it comes from shops, restaurants and other food services — the place where food is ordered, prepared and sold every day, and where businesses can act on waste directly.

Pressure on businesses is growing. Since 2020, the Polish Act on Counteracting Food Waste has obliged larger food shops to donate unsold food and report what they waste (Ustawa, 2019). In 2025 the EU revised its Waste Framework Directive and set binding targets: by 2030 every Member State must cut food waste per person in retail, restaurants and households by 30% (European Commission, 2025a). Poland will therefore need tools that help businesses waste less, not only rules that punish them.

## 1.3 Why it can work

Demand forecasting already works in practice. In a 2020–2022 pilot of the Pacific Coast Food Waste Commitment, two large US grocery retailers used AI ordering tools and cut food waste by 14.8% per store on average, while profits more than covered the cost of the software (Pacific Coast Food Waste Commitment, 2022). The pilot was run together with the software vendors, so we treat the figure as an indication, not a guarantee.

## 1.4 Uniqueness

Similar products exist abroad, but they serve a different client. Winnow sells a camera-and-scale system that measures what is thrown away in hotel and commercial kitchens; it is used by large chains such as Marriott and Hilton (Business Traveller, 2024) and in September 2026 added a forecasting tool, Winnow Foresight, developed with Hilton chefs (Hospitality Net, 2026). Orbisk also uses a camera placed above the waste bin of professional kitchens (Wageningen University & Research, n.d.), and Afresh provides AI ordering for large supermarket chains, for example across more than 2,000 Albertsons stores in the USA (Supermarket News, 2024). These solutions are designed for international hotel groups and large retailers. Small and mid-sized Polish businesses — an independent restaurant in Mokotów or a 300 m² neighbourhood supermarket — need something cheaper and simpler. Forkcast is built for them:

1. **No hardware and fast set-up.** Only a connection to the POS system the client already uses; first recommendations within days.
2. **Built for Poland.** Polish holidays, long weekends (*majówka*), school breaks, Warsaw events and the Polish language are part of the model from day one.
3. **Compliance Autopilot — our signature feature.** For shops covered by the Act, the platform predicts which products will probably remain unsold, offers them in time to partner food banks and NGOs, records every donation and automatically prepares the annual waste report and fee calculation. For restaurants, which the Act does not cover, the same module sends surplus portions to food-rescue apps.
4. **Risk-free start.** A free 30-day pilot with a measured waste baseline, so the client sees the saving in złoty before paying.

## 1.5 Conditions, constraints and specifics of the business

- **Resources.** The business runs mainly on intangible resources (Koźmiński et al., 2025): forecasting models, data, software and the knowledge of a small team of data scientists and food-sector specialists. Physical assets are limited to an office and cloud services. Using the course's types of processes, Forkcast runs **information** and **knowledge creation processes**: it turns sales data into forecasts that help clients understand and predict demand.
- **Data and technology.** Forecast quality depends on data. A new client has little history (the *cold-start* problem), so at the beginning we use patterns from similar venues. The platform depends on POS integrations and outside data providers, so at launch we will integrate only with the POS systems most common among our first clients.
- **Regulation.** The Act on Counteracting Food Waste applies to shops of more than 250 m² where food makes up at least 50% of revenue. They must have a donation agreement with an NGO, run educational campaigns for consumers together with it, submit an annual report by 31 March and pay PLN 0.10 for each kilogram of wasted food by 30 April; the fee is not paid if it would not exceed PLN 300 (Ustawa, 2019). Our software also processes business data, so it must comply with the GDPR (Regulation (EU) 2016/679).
- **Market specifics.** Polish small businesses are still catching up digitally: in 2024, 69% of Polish SMEs reached at least a basic level of digital intensity, compared with 72.9% in the EU (European Commission, 2025b). We also assume that small restaurants are price-sensitive. Our offer must therefore be cheap, simple and show savings quickly. Demand in food service is seasonal and changes fast, which is exactly where forecasting adds value, but it also means our models must be updated constantly.
- **Environment.** Following the course's division into stable and turbulent environments, ours is **turbulent**: technology changes fast, the rules change (EU targets, the AI Act) and guests' habits change from week to week. This is why we analyse the environment in detail in section 4.
- **Responsibility.** The system recommends; the manager decides. If a forecast is wrong, the client — not the software — makes the final order, which we state clearly in the contract.

## 1.6 Assumptions

- Launch market: Warsaw, then other large Polish cities.
- Subscription price: PLN 199–499 per location per month, depending on the plan (see section 3).
- Target result for clients: at least 10–15% less food waste in the first six months, measured against the pilot baseline.
- The team does not build its own POS system and does not handle physical food logistics: food banks and partner apps collect the surplus.

## Sources used in this section
- Business Traveller. (2024, October 3). *Marriott Hotels UK launches Winnow AI food waste reduction technology.* https://www.businesstraveller.com/business-travel/2024/10/03/marriott-hotels-uk-launches-winnow-ai-food-waste-reduction-technology/
- European Commission. (n.d.). *EU Food Loss and Waste Prevention Hub — Poland.* https://ec.europa.eu/food/safety/food_waste/eu-food-loss-waste-prevention-hub/eu-member-state-page/show/PL
- European Commission. (2025a). *Food waste reduction targets.* https://food.ec.europa.eu/food-safety/food-waste/eu-food-waste-relevant-legislation/food-waste-reduction-targets_en
- European Commission. (2025b). *Poland 2025 Digital Decade country report.* https://digital-strategy.ec.europa.eu/en/factpages/poland-2025-digital-decade-country-report
- Hospitality Net. (2026). *Winnow announces Winnow Foresight, a mobile-first AI-powered forecasting tool designed to predict kitchen demand and prevent food waste, developed with Hilton chefs.* https://www.hospitalitynet.org/news/4134632/winnow-announces-winnow-foresight-a-mobile-first-ai-powered-forecasting-tool-designed-to-predict-kitchen-demand-and-prevent-food-waste-developed-with-hilton-chefs
- Koźmiński, A. K., Jemielniak, D., Latusek-Jurczak, D., & Pikos, A. (2025). *Management: A European perspective.* Routledge.
- Pacific Coast Food Waste Commitment. (2022). *Using artificial intelligence to reduce food waste in grocery retail* [Case study]. https://pacificcoastcollaborative.org/wp-content/uploads/2022/12/PCFWC-Case-Study_AI_Final.pdf
- Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (General Data Protection Regulation). https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Supermarket News. (2024). *Albertsons wraps up chainwide deployment of fresh food management platform.* https://supermarketnews.com/independents-regional-grocers/albertsons-wraps-up-chainwide-deployment-of-fresh-food-management-platform
- Ustawa z dnia 19 lipca 2019 r. o przeciwdziałaniu marnowaniu żywności. Dz.U. 2019 poz. 1680. https://eli.gov.pl/eli/DU/2019/1680/ogl/pol/pdf
- Wageningen University & Research. (n.d.). *How to make sustainable food systems with AI.* https://www.wur.nl/en/article/how-to-make-sustainable-food-systems-with-ai.htm

## Проверка: каждое утверждение → источник
| Утверждение | Источник |
|---|---|
| 4,5 млн т отходов в Польше в 2022 | European Commission (n.d.) |
| Закон 2019/2020: пожертвования, отчёт, 0,10 PLN/кг, 31.03, 30.04, порог 300 PLN, 250 м², 50% | Ustawa (2019) |
| Цель ЕС −30% к 2030 | European Commission (2025a) |
| Пилот −14,8%, прибыль покрыла стоимость, проводили с поставщиками | PCFWC (2022) |
| Winnow: камера + весы, Marriott | Business Traveller (2024) |
| Winnow Foresight (сент. 2026), Hilton | Hospitality Net (2026) |
| Orbisk: камера над мусорным баком | WUR (n.d.) |
| Afresh: >2000 магазинов Albertsons | Supermarket News (2024) |
| Цифровизация МСП: Польша 69% vs ЕС 72,9% | European Commission (2025b) |
| GDPR | Regulation (EU) 2016/679 |
| Intangible resources | Koźmiński et al. (2025) |
| Цена, целевой результат, чувствительность к цене | Наши допущения (так и написано в тексте) |

## Что изменено по сравнению с черновиком команды
1. Раздел разбит на подразделы (idea → problem → why it works → uniqueness → conditions → assumptions), как в требованиях к пункту 1.
2. **Исправлено противоречие**: в черновике retail = 10,4%, а ниже «5–10%». Убрали вторую цифру.
3. **Цифры по секторам (475/265 тыс. т) убраны**: источник не найден. Оставлена только проверенная общая цифра 4,5 млн т.
4. **Пилот 14,8% не был независимым**: его проводили вместе с поставщиками ПО (Afresh, Shelf Engine). Слово «independent» убрано, добавлен честный комментарий и точный источник.
5. **Закон уточнён**: отчёт до 31 марта, оплата до 30 апреля, порог 300 PLN. Добавлено, что **рестораны под закон не подпадают**. В черновике Compliance Autopilot выглядел полезным для всех клиентов.
6. Убрана непроверенная оценка Federacji Banków Żywności (100 000 т, 2 млн человек). Её можно вернуть, если найдём первоисточник.
7. Добавлен новый сильный аргумент: **цели ЕС по сокращению отходов на 30% к 2030 году**.
8. Добавлены ограничения, которых не было: cold-start, разнообразие POS-систем, GDPR, низкая цифровизация малого бизнеса, ответственность за ошибку прогноза.
9. Добавлены assumptions (цена, целевой результат, чего мы не делаем). Требования прямо советуют их указывать.
10. Уникальность усилена: нет оборудования, «сделано для Польши», бесплатный пилот, Compliance Autopilot с вариантом для ресторанов.
11. **v4:** добавлены источники для конкурентов (Winnow, Orbisk, Afresh), цифровизации МСП и GDPR. Убраны утверждения без источника («many different POS systems», «low margins»), остальное сформулировано как допущение.
12. **Новость о конкуренте:** в сентябре 2026 Winnow запустил прогнозный инструмент Foresight (вместе с Hilton). Честно упомянуто в тексте. Мы отличаемся сегментом (польский малый и средний бизнес, а не сети отелей) и Compliance Autopilot.

## Связь с материалами курса (для нас, в рапорт не идёт)
| Шаг в разделе | Материал урока |
|---|---|
| Структура раздела: идея, уникальность, условия, ограничения, специфика | PoM_project_description, пункт 1 |
| Forkcast — commercial organization (вместе с целью по отходам) (1.1) | L_MAN_1, PC_MAN_2: слайд «Organization» (commercial / non-commercial / mixed) |
| Закон о пищевых отходах: 250 м², 50% выручки, передача НКО, 0,10 PLN/кг, образовательные кампании (1.5) | L_MAN_3, слайд «Regulations on Food Waste in Poland» |
| Tangible vs intangible resources (1.5) | L_MAN_3, PC_MAN_6 |
| Information и knowledge creation processes (1.5) | L_MAN_3, слайд «Processes» |
| Stable vs turbulent environment (1.5) | L_MAN_3, слайд «Environment change» |
| Assumptions и ограничения (1.6) | PoM_project_description: «add specific assumptions… aware of the limitations» |
