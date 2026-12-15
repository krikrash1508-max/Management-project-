<!-- Итоговый текст рапорта Forkcast. Из этого файла скрипт build/build_report.js собирает .docx, затем .doc и .pdf.
     Разметка: # — заголовок раздела, ## — подраздел, ### — малый заголовок; | — таблица; - — список; 1. — нумерованный список;
     [[PAGEBREAK]] — новая страница; [[ORGCHART]], [[PORTER]] — картинки; [[PESTEL]] — следующая таблица в стиле Excel-шаблона урока; [[LANDSCAPE]] — дальше альбомные страницы.
     Оформление по заданию: Times New Roman 12 pt, интервал 1,5 везде, включая таблицы. Всего не больше 20 страниц. -->

This report describes **Forkcast**, the company our team created for the project "My firm", following the eight points of the project description. The full PESTEL table and the competitor comparison are in the Appendices.

# 1. Introduction

## 1.1 Business idea

Forkcast is a Warsaw-based B2B software company (SaaS) that helps restaurants and food shops stop food waste *before* it happens. The platform connects to the client's point-of-sale (POS) system and combines its sales history with weather, day of the week, Polish public holidays and local events. Every morning it tells the manager how much of each item to prepare or order; clients pay a monthly subscription. Many tools measure waste *after* it is thrown away; we focus on the earlier decision, because food that is never over-ordered never becomes waste. In the terms of the course, Forkcast is a **commercial organisation** aiming at an economic surplus (Koźmiński et al., 2025), and its profit comes directly from reducing food waste.

## 1.2 The problem and why the idea can work

About 4.8 million tonnes of food are wasted in Poland every year (Eska, 2026a). Since 2020 the Polish Act on Counteracting Food Waste has obliged larger food shops to donate unsold food and report what they waste (Ustawa, 2019), and in 2025 the EU set a binding target: by 2030 food waste per person in retail, restaurants and households must fall by 30% (European Commission, 2025a). In a 2020–2022 pilot, two large US grocery retailers using AI ordering tools cut waste by 14.8% per store, and profits more than covered the software (Pacific Coast Food Waste Commitment, 2022). The pilot was run with the vendors, so we treat the figure as an indication, not a guarantee.

## 1.3 Uniqueness

Similar products serve a different client: Winnow measures waste with a camera and scale in hotel chains such as Marriott and Hilton (Business Traveller, 2024; Hospitality Net, 2026), and Afresh serves large supermarket chains (Supermarket News, 2023). An independent restaurant in Mokotów or a 300 m² neighbourhood supermarket needs something cheaper and simpler. Forkcast is built for them:

1. **No hardware** — only a connection to the POS system the client already uses.
2. **Built for Poland** — Polish holidays, *majówka*, school breaks, Warsaw events and the Polish language.
3. **Compliance Autopilot**, our signature feature — for shops covered by the Act, it predicts which products will remain unsold, offers them in time to food banks, records donations and prepares the annual report and fee; for restaurants it sends surplus portions to food-rescue apps.
4. **Risk-free start** — a free 30-day pilot with a measured waste baseline.

## 1.4 Conditions, constraints and specifics

- **Resources and processes.** The business runs on intangible resources — models, data, software and knowledge — and on **information** and **knowledge creation processes** (Koźmiński et al., 2025).
- **Data.** A new client has little history (*cold start*), so at first we use patterns from similar venues and integrate only with the most common POS systems.
- **Regulation.** The Act covers shops over 250 m² where food is at least 50% of revenue: they need a donation agreement with an NGO, run educational campaigns, report by 31 March and pay PLN 0.10 per kilogram of wasted food by 30 April unless the fee is below PLN 300 (Ustawa, 2019). We must also comply with the GDPR (Regulation (EU) 2016/679).
- **Market.** In 2024, 69% of Polish SMEs reached basic digital intensity, below the EU average (European Commission, 2025b); small restaurants are price-sensitive, so the offer must be cheap, simple and show savings quickly.
- **Environment.** Our environment is **turbulent** (section 4). The system recommends; the manager decides, as the contract states.

**Assumptions.** We start in Warsaw; the price is PLN 199–499 per location per month; clients should waste 10–15% less in six months; we do not build POS systems or handle food logistics.

# 2. Who will be your boss?

Forkcast's CEO must connect data science with the reality of a kitchen or shop floor. In a start-up the CEO is both a **manager** who plans, organises and controls (Fayol, 1916/1949) and a **leader** who inspires and challenges the status quo (Bennis, 1989). Of Mintzberg's (1973) roles, four matter most: **entrepreneur**, **liaison** (POS providers, food banks, associations), **spokesman and negotiator** and **resource allocator**.

| Area | What we expect | How we check it |
|---|---|---|
| **Knowledge** | Food-service or retail operations; basics of data and AI; food-waste law and GDPR | Interview on real kitchen and store situations; explaining a forecast-error chart to a "client" |
| **Skills** | B2B sales and negotiation; planning and deciding under uncertainty | Sales role-play with a sceptical owner; case: split a fixed budget between product, sales and pilots |
| **Social competences** | Communication, team building, ethics | Questions about past situations; reference checks; dilemma: "a client asks you to hide waste in the report" |

The CEO should lead in a **transformational** way (Bass, 1985; Burns, 1978) — a clear purpose: less food in the bin, more money for clients. **Transactional** leadership suits only a stable environment; when people resist change, the CEO uses **adaptive** leadership (Heifetz, 1994). Following Vroom and Yetton (1973), product and strategy decisions are made with the team (C2, G2), while in a crisis — a POS integration failing on a Friday morning — the CEO decides alone (A2). Every founder who wanted the role went through the same assessment day, evaluated by the others and an accelerator mentor; we chose **Barbara Łuć**, and the founders review the decision after six months (10 paying clients, two food-bank partnerships, a positive 360-degree survey).

# 3. Strategy

Strategy is "the framework for guiding the organisation's long-term development and progress" (Koźmiński et al., 2025). We follow Obłój's (2014) model: vision and mission, domain, competitive advantage, objectives and functional agendas.

## 3.1 Vision, mission and domain

**Vision:** A Poland where no business throws away good food because it guessed wrong.
**Mission:** *Cook what sells. Order what sells. Save the rest.* Forkcast helps independent restaurants and neighbourhood food shops in Poland prepare and order exactly what their customers will buy, so that less food is wasted and more money stays in the business. The mission names our **key market**, our **contribution** and our **distinction**.

**Domain.** *Where:* Warsaw in 2027, then four more large cities (2028–2029), later Central and Eastern Europe. *Who:* restaurants, cafés and bakeries with 1–10 locations and shops of 250–1,000 m² covered by the Act — not national chains. *How:* a cloud platform sold directly, through POS providers and through associations, in three plans (our assumptions): **Start** (PLN 199, daily forecast for cafés and bakeries), **Pro** (PLN 349, forecast, ordering list and surplus routing for restaurants) and **Retail Compliance** (PLN 499, Pro plus Compliance Autopilot for shops under the Act).

## 3.2 Competitive advantage

Following Porter (1985), Forkcast uses a **focus strategy based on differentiation**. Of the course's sources of advantage (Koźmiński et al., 2025) we rely on **innovation** (Compliance Autopilot, Polish conditions in the model), **association with another product** (we work inside the client's POS), **distribution** (POS and association partners) and **marketing** (a free pilot with savings in złoty). Data from more venues makes our models better and is hard to copy.

## 3.3 Objectives and functional agendas

| Horizon | Objective and measure |
|---|---|
| First 6 months | Prove the product: 10 paying clients; at least 10% less waste in pilots; 2 food-bank partnerships |
| End of year 1 | 60 paying locations in Warsaw; churn below 3% per month; 1 POS partnership |
| End of year 2 | 250 locations in 5 cities; revenue about PLN 85,000 per month |
| End of year 3 | 600 locations; break-even; pilot in one CEE country; 1,000 tonnes of waste avoided per year |

Each founder leads one functional agenda: **product and technology** — model, POS integrations, Compliance Autopilot (CTO, Aleksander Miłachowski); **sales and marketing** (CEO, Barbara Łuć); **operations, customer success and finance** — onboarding in under a week, savings reports, pre-seed funding of about PLN 2.7 million (COO, Kristina Kogay); **partnerships and compliance** — food banks, POS providers, law and GDPR (Head of Partnerships & Compliance, Krzysztof Oles). People and hiring are led by the CEO with the COO.

## 3.4 Is it profitable?

**For the client.** A mid-sized Warsaw restaurant buys about PLN 50,000 of food per month; at 8% waste it loses PLN 4,000. A 10–15% reduction saves PLN 400–600 — more than the Pro plan.

**For Forkcast.** With a mix of 30% Start, 45% Pro and 25% Retail Compliance, the average price is about PLN 340. Monthly costs in year 2 with ten people are about **PLN 157,000** (our assumptions): founders' salaries close to the national average of about PLN 9,300 gross (GUS, 2026) — PLN 37,200; six employees — PLN 68,000; social security — PLN 21,000; cloud and data — PLN 6,000; marketing — PLN 10,000; office and other — PLN 10,000; benefits and development (section 7) — PLN 4,500. Forkcast therefore needs about **460 paying locations** to break even, reached in year 3. The losses of the first two years, about PLN 2.5 million, are financed by the pre-seed of PLN 2.7 million. The main limitation: if clients save less than expected, they cancel — so every pilot measures savings before the client pays.

## 3.5 Risks and the content of the strategy

Against the three reasons why strategies fail — **wrong forecasts**, **lack of resources** and **lack of involvement** (Koźmiński et al., 2025) — we watch weak signals such as draft laws, keep fixed costs low and show everyone the "food saved" number. The strategy also contains the elements the course requires: financing (3.4), market forecasts (4, 5), structure (6) and an information system — a CRM, knowledge base and weekly numbers.

# 4. Analyses

We analyse the **macro-environment** with PESTEL and the **micro-environment** with a stakeholder analysis, Porter's (1979) five forces and a competitor analysis, repeated every year.

## 4.1 Stakeholder analysis

The course divides stakeholders into customers, suppliers, unions, partners, competitors and special interests (Koźmiński et al., 2025); we have no trade unions at the start.

| Stakeholder (group) | What they expect | How we work with them |
|---|---|---|
| **Clients** (customers) | Less waste, savings, a simple tool | Free pilot, monthly savings report |
| **Investors** (special interests) | Growth and return | Monthly KPI report |
| **POS providers**, e.g., UpMenu (suppliers, partners) | New features, revenue share | Integration partnerships |
| **Employees** | Meaningful work, fair pay | Incentive system (section 7) |
| **Food banks, food-rescue apps** (partners) | More surplus, documented donations | Donation agreements, surplus routing |
| **Forecasting competitors** | Our clients | Competitor analysis (4.4) |
| **Regulators, guests, media** (special interests) | Correct reports, GDPR, less waste | Legal report format, data protection, case studies |

Our future depends most on **clients** and **investors** (managed by the CEO) and **POS providers** (Head of Partnerships & Compliance).

## 4.2 PESTEL analysis

For each of 18 factors (three per category) we described, as in the course template, its impact, time horizon, character and trend, and scored relevance and probability (1–10); their product is the expected value (EV); the full table is in **Appendix B**. The strongest factors are opportunities: the Polish food-waste Act (L1, EV 90), the EU 2030 target (P1, 81) and proven AI forecasting (T1, 81). The main threats are low digital intensity of SMEs (S2, 64) and rising wages (E2, 63); our answer is a very simple product, cost control and fast growth in the Polish niche.

## 4.3 Porter's five forces

The industry is demand-forecasting and food-waste software for small and mid-sized food businesses in Poland (Porter, 1979). For each force we chose three factors and rated it low, medium or high (Figure 1).

[[PORTER]]

**Threat of new entrants.** The threat of new entrants can be considered **medium to high**. Software needs little capital, and POS providers, who control the channel to clients, could add a simple forecast to their systems. However, newcomers lack our data, POS integrations and legal module, which take time to copy.

**Bargaining power of suppliers.** The bargaining power of suppliers can be considered **medium**. POS providers own the sales data we need, so we partner with several of them. Cloud and weather data have many suppliers (low power), but data scientists are scarce and wages are rising (E2).

**Bargaining power of buyers.** Bargaining power of buyers is **medium to high**. Thousands of small clients have little leverage alone, but they can cancel a monthly plan at any time. Restaurants with low margins are price-sensitive; shops covered by the Act need compliance and care less about price.

**Threat of substitute products.** The general need of our clients is to prepare the right amount of food. The manager's experience, Excel and POS reports are free, surplus apps deal with waste only after over-production, and large chains build their own systems (Eska, 2026a). The threat of substitutes can be considered **high**.

**Rivalry among existing competitors.** Few companies offer forecasting for small Polish venues; foreign players serve chains, canteens or other markets (section 4.4), and the market of about 32,500 restaurants is growing (BOŚ Bank, 2026). Taken altogether, rivalry can be considered **medium**.

**Conclusions.** Substitutes and buyers are the biggest pressures, so every pilot must prove savings in złoty, the morning list must become a daily routine, and forecast history and compliance records stay in our system. Against new entrants we build speed: POS partnerships and a data advantage in Poland.

## 4.4 Competitor analysis

The comparison of nine competitors is in **Appendix A**. Foreign forecasting tools are built either for chains (Winnow, Afresh, Apicbase) or for other markets (Delicious Data, Prognolite, Tenzo), and no competitor combines (1) forecasting for **small and mid-sized** businesses without hardware, (2) **Polish** conditions and (3) **legal compliance** with donation routing. Our price (about EUR 47–117) is below Apicbase (Capterra, n.d.-a) and close to Tenzo (Capterra, n.d.-b). Surplus apps such as Too Good To Go and Foodsi are also partners: we reduce over-production first and send what is left to them.

# 5. SWOT analysis

SWOT combines internal strengths and weaknesses, each linked to an area of activity (Thompson & Strickland, 1987), with the external opportunities and threats from section 4.

| **Strengths** | **Weaknesses** |
|---|---|
| **S1** Compliance Autopilot (R&D) | **W1** Unknown brand, no references (sales) |
| **S2** No hardware, set-up in days (technology) | **W2** Little data at the start (technology) |
| **S3** Built for Poland (knowledge) | **W3** Limited funds; break-even at 460 locations (finance) |
| **S4** Free pilot with measured baseline (sales) | **W4** Small team, few key people (HR) |
| **S5** Affordable price (finance) | **W5** Dependence on POS providers (technology) |
| **S6** Founders cover key functions (management) | **W6** No management experience (management) |
| **Opportunities** | **Threats** |
| **O1** Polish food-waste Act (L1) | **T1** Strong substitutes |
| **O2** EU −30% target (P1) | **T2** Large foreign competitors (T3) |
| **O3** Cloud POS and KSeF data (T2, L3) | **T3** POS providers' own forecasts |
| **O4** Growing number of restaurants (E3) | **T4** Low digital intensity (S2) |
| **O5** Rising costs push owners to save (E1, E2) | **T5** Clients can cancel any time |
| **O6** Food banks and surplus apps (S1, S3) | **T6** Rising IT salaries, AI rules (E2, L2) |

Our key strengths fit our key opportunities: Compliance Autopilot (S1) answers the Act and the EU target (O1, O2), and the cloud product (S2) uses cloud POS and KSeF (O3). The most serious weaknesses are limited funds (W3) and lack of experience (W6).

## 5.1 Strategy options and the chosen strategy

| | **Opportunities** | **Threats** |
|---|---|---|
| **Strengths** | **SO — aggressive, "Compliance first":** Retail Compliance for shops before the 31 March deadline (S1+O1); set-up in days with KSeF and POS data (S2+O3); four more cities (S3+O4) | **ST — conservative:** monthly savings report against the baseline (S4 vs T1, T5); several POS integrations (S2 vs T3) |
| **Weaknesses** | **WO — competitive:** accelerator and grants (O7→W3); partners bring clients and credibility (O3→W1, W5); advisory board of a restaurant owner and a retail manager (→W6) | **WT — defensive:** low fixed costs; hiring after revenue milestones; if pilots show less than 10% reduction, focus only on Retail Compliance |

We choose the **aggressive SO strategy**, because the law creates a recurring need no competitor in Poland covers and shops that must report are less price-sensitive. Because our weaknesses are serious, we add **WO actions in year 1**, **ST actions from the first client** and keep **WT as a contingency plan**. The founders review the SWOT every quarter.

# 6. Structure

Structure divides tasks, authority, responsibility and information (Koźmiński et al., 2025). Structure follows strategy (Chandler, 1962): a young niche start-up must learn fast and spend little, so its structure is small, flat and flexible, but strict where mistakes are expensive — client data, legal reports and cash.

## 6.1 Type of structure

In year 1 Forkcast has ten people. In Mintzberg's (1983) terms it is a **simple structure** — no middle management, direct coordination — with elements of an **adhocracy**: new features and city launches are done by small cross-functional *launch teams*. It is **functional** (each founder leads one area), **flat** (two levels) and **mixed in centralisation**: strategy is decided centrally, daily work by those who do it.

[[ORGCHART]]

The founders' board is the **strategic apex** and employees the **operating core**; there is no **middle line** yet. Product, sales and customer success are **line units**, the advisory board a **staff unit**, and finance, the lawyer and the cloud provider **support units**.

## 6.2 Tasks, authority and responsibility

Following Weber (1922/1978), **tasks, authority and responsibility must match**, and following Fayol (1916/1949) we keep **unity of command**, a short scalar chain and **Fayol's bridge** — people contact other teams directly and inform their boss afterwards. Each founder is measured in their area: the CEO by new paying locations and funding, the CTO by forecast accuracy and 99.5% availability, the COO by onboarding in under a week, churn below 3% and 12 months of cash, and the Head of Partnerships & Compliance by correct legal reports and no data incidents — they **can stop a release** that breaks the law or GDPR, and nobody can overrule this.

Each founder spends up to PLN 5,000 within their budget alone; PLN 5,000–20,000, hires and price changes are decided by the **founders' board**; above PLN 20,000, a new city or funding, the board first consults the advisory board. The board decides by a **majority of three out of four**; in a **2:2** tie the CEO's vote decides. These rules are written in a **founders' agreement**. Information flows through a Monday meeting, a shared CRM and a knowledge base.

## 6.3 Formalization

Formalization brings standardisation and predictability; too much leads to *red tape*, too little to chaos. It has two dimensions, **scope** and **rigor** (Koźmiński et al., 2025). Because founders own shares and employees receive options, goals are shared and the general level is **low**:

| Area | Scope / rigor | How |
|---|---|---|
| **Client data, GDPR** | High / high | Data agreements; access only when needed; incident procedure |
| **Legal reports** | High / high | Law changes checked; a second person checks each report |
| **Money, code releases** | High / medium | Budgets and decision limits; review and tests before release |
| **Onboarding, sales, hiring** | Medium | Checklists, standard pilot report and contract |
| **Working time, ideas** | Low | Hybrid work, core hours 10:00–15:00 |

The four areas every organisation formalizes — duties, authority, information and procedures — are covered above. We also follow the textbook's **seven tips** on formalization (Koźmiński et al., 2025, pp. 205–206): small autonomous units; efficiency that includes legal compliance; **culture instead of rules** (section 8); **tolerance of errors** — only negligence, hiding a problem or repeating a mistake is sanctioned; qualified people; a **quarterly review of rules**; and information systems that support people.

## 6.4 How the structure will change

In years 1–2 the structure stays simple. In year 3 a head of sales and a head of customer success form the first **middle line**, and a team in another CEE country is the first step towards a **divisional** structure. Because a simple structure depends on a few people (Mintzberg, 1983), each founder has a deputy.

# 7. Incentive system

**Motivating** is one of the functions of human resources management (Koźmiński et al., 2025). Our advantage depends on a few **key human resources**, and a start-up cannot win on salary alone.

## 7.1 Our employees and our approach

Besides the four founders, our employees are a **data scientist and two developers**, a **sales representative** with food-industry experience, a **customer success specialist**, a **part-time accountant** and an unpaid **advisory board**. Their **professional situation** differs, so in the first week each person tells their boss what matters to them.

We manage by **Theory Y** (McGregor, 1960): our people want responsibility; strict control stays only in the high-rigor areas of 6.3. **Maslow's** (1943) hierarchy shows what a workplace must offer, but **Alderfer's** (1972) ERG fits better: with *existence* covered by fair pay, *relatedness* and *growth* matter most, and growth and a share in success compensate for a start-up's lower security. The Hawthorne studies remind us that people work better when managers take an interest in them (Mayo, 1933). The base of the system is **Herzberg's** (1966) two-factor theory.

## 7.2 Satisfactors and motivators

| Satisfactors (hygiene factors) | Motivators |
|---|---|
| **Fair salary** above the average for specialists, reviewed yearly | **Meaningful work:** every Monday we see the food our clients saved |
| **Security:** employment contracts; everyone sees our months of cash | **Recognition:** successes named at the Monday meeting |
| **Clear rules:** clear tasks, one boss, promotion by results | **Autonomy:** people decide how to do their tasks and lead launch teams |
| **Conditions:** good equipment, coworking office, hybrid work | **Development:** PLN 3,000 per person per year; mentoring |
| **Health:** private medical care, sports card | **Career path:** first heads of teams chosen from our people |
| **Relations:** one-to-one talks, monthly team lunch | **Ownership:** employee options |

The package costs about **PLN 4,500 per month** (included in 3.4) and differs by role: developers value hard problems and the conference budget, the **sales representative** receives PLN 150 for each new location that stays for three paid months, and the customer success specialist gets close support from the COO. An **option pool of 10%** of shares vests over four years, the first part after one year; options link people's goals with the company's and help keep key people. A team bonus is planned after break-even, because money is our biggest weakness (W3).

## 7.3 Evaluation, rewards, hybrid work and balance

Quarterly goals are agreed with the boss and discussed in a dialogue about improvement and career; founders practise "management by wandering around". People repeat behaviours that bring positive results (Koźmiński et al., 2025), so we reward quickly; punishment is used only for negligence, hiding a problem or repeating a mistake. Hybrid work is mostly a **hygiene factor**: **Tuesday and Thursday are team days** in the office. To protect **work–life balance** during the March reporting peak, founders help with client support and the team gets extra days off in April.

# 8. Organisational culture

Culture is "the soul of the organisation" — shared values, beliefs and behaviours — and is shaped mostly by founders (Koźmiński et al., 2025), so we can shape it now. We use **Schein's (1985)** model: **artefacts**, **espoused values** and **basic underlying assumptions**.

## 8.1 Basic assumptions, values and norms

Our basic assumptions: food waste is a problem data can solve; people want to do good work; the client's success is our success; mistakes are part of learning; the law is an opportunity. From them come our **values** and the **norms** that make them real:

| Value | Norms — how we act |
|---|---|
| **Every kilogram counts** | We measure and honestly report food saved; our events produce no waste |
| **Client first** | We answer every client within one working day; everyone spends a day each quarter in a client's kitchen |
| **Honest numbers** | We promise only measured savings; we never hide waste in a report |
| **Learn, don't blame** | Mistakes are reported at once; causes are found together |
| **Ownership and trust** | Goals, not hours; everyone sees the key numbers |
| **Keep it simple** | Onboarding in under a week; few rules, short meetings |

## 8.2 Artefacts

- **Physical:** a screen with the **"kilogram counter"** of food saved by all clients; no private offices; lunch from surplus-food apps; a Forkcast apron after one's first day in a client's kitchen.
- **Behavioural:** the **Monday meeting** with the "win of the week"; quarterly **Kitchen Day**; monthly **"Fail and learn"**; **Report Day** celebration after 31 March.
- **Linguistic:** the slogan **"Every kilo counts"**; "kilos saved" and "clients' kitchens" instead of "users"; first names for everyone.

## 8.3 Cultural principles

1. **Every kilo counts** — we exist to reduce food waste, and we measure it.
2. **The client wins first** — we earn only when our clients save.
3. **Honest numbers, honest reports** — data, law and promises are never bent.
4. **Learn, don't blame** — say a mistake early, fix the cause, share the lesson.
5. **Own it, keep it simple** — take responsibility and remove what is not needed.

## 8.4 National culture and building the culture

Using Hofstede's dimensions (Hofstede, 1991; scores from The Culture Factor, n.d.), Poland has very high **uncertainty avoidance** (93), so clients value clear rules — which Compliance Autopilot and measured pilots provide. Fairly high **power distance** (68) means owners expect "the boss", so a founder joins important client meetings; **long-term orientation** is intermediate (49): owners accept a long-term subscription but want proof first — hence the 30-day pilot. Following **Hall** (1976), we communicate in a **low-context** way inside and a more **high-context** way with restaurant owners: personal visits and trust before the contract.

Newcomers learn culture through **acculturation**, often from colleagues (Koźmiński et al., 2025), so each gets a "buddy" and a day in a client's kitchen; **founders are role models**; professional **subcultures** meet in mixed launch teams. A **strong culture** is hard to change, so as new city teams appear we keep the five principles, adapt the artefacts and review the culture yearly.

# Conclusions

Polish and EU law push food businesses to waste less, and AI forecasting has been shown to cut waste, but existing tools serve hotel chains and large retailers. Our niche — small and mid-sized Polish restaurants and shops, without hardware and with compliance included — is not covered by any competitor we analysed. The analyses point to an aggressive "Compliance first" strategy supported by partnerships and strict cost control, because funds and experience are our main weaknesses; Forkcast can break even with about 460 locations in year 3. The organisation matches this strategy: a simple, flat structure with strict rules only for data, law, money and releases; incentives built on Theory Y, ERG and Herzberg; and a culture whose principles replace many formal rules. Our figures are assumptions, so every step starts with measuring real results before we grow.

# Use of AI tools

In line with the Kozminski University guide to the responsible use of generative AI, we report how we used AI. We used Claude (Anthropic) as an assistant for brainstorming, for checking our sections against the course materials, for editing the English text, for checking that numbers were consistent and for shortening the report. AI did not replace our analyses: the business idea, the PESTEL scores, the choice of strategy, the decision rules, the incentive system and the cultural principles were discussed and decided by the team. Every source in the References was opened and checked by team members.

[[PAGEBREAK]]

# References

[[REFERENCES]]

# Appendices

## Appendix A. Competitor analysis

| Competitor | Offer and clients | Price | Weakness vs our niche |
|---|---|---|---|
| **Winnow** (UK) | Camera and scale; forecasting since 2026; hotel chains | On request | Hardware; built for chains |
| **Afresh** (USA) | AI ordering for large supermarkets | On request | Not in Poland; not for small shops |
| **Delicious Data** (DE) | Forecasting for canteens and bakeries (EIT Food, n.d.) | On request | DACH focus; no Polish compliance |
| **Prognolite** (CH) | Sales forecasting for restaurants (CORDIS, n.d.) | On request | Not in Poland; no donations |
| **Tenzo** (UK) | Analytics for restaurant groups (Capterra, n.d.-b) | From USD 600 / year | English-language, for groups |
| **Apicbase** (BE) | Back-office platform for 5+ venues (Capterra, n.d.-a) | From EUR 249 per feature / month | Expensive, complex |
| **Too Good To Go** (DK) | Surplus-food app | Commission | Acts after over-production; partner |
| **Foodsi** (PL) | Polish surplus-food app (XYZ, 2025) | Commission | Same; potential partner |
| **In-house systems** (e.g., Lidl) | Ordering from sales data (Eska, 2026a) | — | Only for the owner chain |

[[LANDSCAPE]]

## Appendix B. PESTEL analysis — full table

Course template (PESTEL in an Excel sheet); relevance and probability scored by the team (1–10); expected value = relevance × probability.

[[PESTEL]]
| Group of factor | Factor | Potential impact on Forkcast | Time horizon | Positive or negative | Trend | Relevance | Probability | Expected value |
|---|---|---|---|---|---|---|---|---|
| Political | **P1** EU −30% food-waste target by 2030 (European Commission, 2025a) | More demand for our tools | Long | Positive | Growing | 9 | 9 | **81** |
|  | **P2** Donation duty may cover more businesses | Larger market for compliance | Medium | Positive | Stable | 8 | 4 | 32 |
|  | **P3** Public money for green and digital start-ups | Easier funding | Short–medium | Positive | Stable | 6 | 6 | 36 |
| Economic | **E1** Inflation 3.1% in November 2026 (Eska, 2026b) | Owners save, but spend less | Short | Both | Declining | 7 | 8 | 56 |
|  | **E2** Average wage PLN 9,405, +6.1% y/y (TVP Info, 2026) | Efficiency matters; our costs rise | Short–medium | Both | Growing | 7 | 9 | 63 |
|  | **E3** About 32,500 restaurants, 27,500 bars (BOŚ Bank, 2026) | Larger market | Medium | Positive | Growing | 8 | 7 | 56 |
| Social | **S1** Żabka rolled out Too Good To Go to all its stores (Spider's Web, 2026) | Anti-waste is becoming normal | Medium | Positive | Growing | 7 | 8 | 56 |
|  | **S2** Digital intensity of SMEs only 69% (European Commission, 2025b) | Slower adoption | Medium | Negative | Growing | 8 | 8 | 64 |
|  | **S3** Retail donations −4% in 2024 (Federacja Polskich Banków Żywności, 2025) | Partnerships with NGOs | Medium | Positive | Declining | 6 | 8 | 48 |
| Technological | **T1** AI ordering cut waste by 14.8% (Pacific Coast Food Waste Commitment, 2022) | Core technology works | Long | Positive | Growing | 9 | 9 | **81** |
|  | **T2** Cloud POS in Polish food service (UpMenu, 2026) | Data without hardware | Medium | Positive | Growing | 9 | 8 | **72** |
|  | **T3** Winnow Foresight launched in 2026 (Hospitality Net, 2026) | Stronger competition | Medium | Negative | Growing | 8 | 6 | 48 |
| Environmental | **En1** Food waste: 8–10% of global emissions (UNEP, 2024) | Climate argument | Long | Positive | Growing | 6 | 9 | 54 |
|  | **En2** 4.8 million t of food wasted in Poland a year (Eska, 2026a) | Large potential impact | Long | Positive | Stable | 7 | 9 | 63 |
|  | **En3** More extreme weather | Forecasts harder but more valuable | Long | Both | Growing | 6 | 7 | 42 |
| Legal | **L1** Act on Counteracting Food Waste (Ustawa, 2019) | Demand for our compliance module | Ongoing | Positive | Stable | 9 | 10 | **90** |
|  | **L2** EU AI Act, obligations from 2027 (European Parliament, 2026) | Transparency rules | Medium | Negative | Growing | 5 | 9 | 45 |
|  | **L3** KSeF e-invoicing from 2026 (Ministerstwo Finansów, n.d.) | Automatic purchase data | Short | Positive | Growing | 7 | 10 | **70** |
