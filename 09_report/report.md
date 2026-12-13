<!-- Итоговый текст рапорта Forkcast. Из этого файла скрипт build_report.js собирает .docx и .pdf.
     Разметка: # — заголовок раздела, ## — подраздел, ### — малый заголовок; | — таблица; - — список; 1. — нумерованный список;
     [[PAGEBREAK]] — новая страница; [[ORGCHART]] — картинка оргсхемы; [[SMALL]] перед таблицей — мелкий шрифт. -->

This report describes **Forkcast**, the company our team created for the project "My firm", following the eight points of the project description. Large tables are placed in the Appendices; references follow APA style.

# 1. Introduction

## 1.1 Business idea

Forkcast is a Warsaw-based B2B software company (SaaS) that helps restaurants and food shops stop food waste *before* it happens. The platform connects to the client's point-of-sale (POS) system and combines its sales history with weather, day of the week, Polish public holidays and local events. Every morning it tells the manager how much of each item to prepare or order. Clients pay a monthly subscription. Many tools measure waste *after* it is thrown away; we focus on the earlier decision — how much to buy and cook — because food that is never over-ordered never becomes waste.

In the terms of the course, Forkcast is a **commercial organisation** that aims at an economic surplus (Koźmiński et al., 2026). Its profit, however, comes directly from reducing food waste, so the economic and the environmental goal point in the same direction.

## 1.2 The problem and why the idea can work

Poland generated about 4.5 million tonnes of food waste in 2022 (European Commission, n.d.). Since 2020 the Polish Act on Counteracting Food Waste has obliged larger food shops to donate unsold food and report what they waste (Ustawa, 2019), and in 2025 the EU set a binding target: by 2030 food waste per person in retail, restaurants and households must fall by 30% (European Commission, 2025a). Businesses will need tools that help them waste less, not only rules that punish them.

Demand forecasting already works: in a 2020–2022 pilot, two large US grocery retailers using AI ordering tools cut food waste by 14.8% per store on average, and profits more than covered the software (Pacific Coast Food Waste Commitment, 2022). The pilot was run with the software vendors, so we treat the figure as an indication, not a guarantee.

## 1.3 Uniqueness

Similar products abroad serve a different client. Winnow measures waste with a camera and scale in hotel kitchens of chains such as Marriott and Hilton (Business Traveller, 2024) and in 2026 added a forecasting tool developed with Hilton chefs (Hospitality Net, 2026); Afresh serves large supermarket chains such as Albertsons (Supermarket News, 2024). Small and mid-sized Polish businesses — an independent restaurant in Mokotów or a 300 m² neighbourhood supermarket — need something cheaper and simpler. Forkcast is built for them:

1. **No hardware and fast set-up** — only a connection to the POS system the client already uses.
2. **Built for Poland** — Polish holidays, *majówka*, school breaks, Warsaw events and the Polish language.
3. **Compliance Autopilot**, our signature feature — for shops covered by the Act, the platform predicts which products will remain unsold, offers them in time to food banks, records every donation and prepares the annual report and fee calculation. For restaurants, which the Act does not cover, it sends surplus portions to food-rescue apps.
4. **Risk-free start** — a free 30-day pilot with a measured waste baseline, so the client sees the saving in złoty before paying.

## 1.4 Conditions, constraints and specifics

- **Resources and processes.** The business runs mainly on intangible resources — models, data, software and knowledge (Koźmiński et al., 2026). It runs **information** and **knowledge creation processes**: it turns sales data into forecasts.
- **Data.** A new client has little history (*cold start*), so at first we use patterns from similar venues; at launch we integrate only with the most common POS systems.
- **Regulation.** The Act applies to shops over 250 m² where food is at least 50% of revenue. They must have a donation agreement with an NGO, run educational campaigns with it, report by 31 March and pay PLN 0.10 per kilogram of wasted food by 30 April, unless the fee would not exceed PLN 300 (Ustawa, 2019). We process business data, so we must comply with the GDPR (Regulation (EU) 2016/679).
- **Market.** In 2024, 69% of Polish SMEs reached at least a basic level of digital intensity, compared with 72.9% in the EU (European Commission, 2025b), and we assume small restaurants are price-sensitive. The offer must be cheap, simple and show savings quickly.
- **Environment and responsibility.** Our environment is **turbulent**: technology, law and guests' habits change fast (section 4). The system recommends; the manager decides, as the contract states.

**Assumptions.** We start in Warsaw, then other large Polish cities; the price is PLN 199–499 per location per month; the target for clients is 10–15% less waste in the first six months; we do not build a POS system or handle food logistics — food banks and partner apps collect the surplus.

# 2. Who will be your boss?

Forkcast's CEO must connect data science with the everyday reality of a kitchen or shop floor. In a start-up the CEO is both a **manager**, who plans, organises and controls (Fayol, 1916/1949), and a **leader**, who inspires people and challenges the status quo (Bennis, 1989). From Mintzberg's (1973) interpersonal, informational and decision-making roles, four matter most: **entrepreneur** (new segments and features), **liaison** (network of POS providers, food banks and associations), **spokesman and negotiator** (investors, clients, partners) and **resource allocator** (a small budget split between product and sales).

[[SMALL]]
| Area | What we expect | How we check it |
|---|---|---|
| **Knowledge** | Food-service or retail operations (ordering, stock, margins) | Structured interview with questions about real kitchen and store situations; references from the sector |
| | Basics of data and AI; food-waste law and GDPR | Data task: explain a forecast-error chart to a "client"; questions on the Act |
| **Skills** | B2B sales and negotiation | 10-minute sales role-play with a sceptical restaurant owner |
| | Planning with limited resources; decisions under uncertainty | Case study: split a fixed budget between development, sales and pilots; we observe the process, not only the answer |
| **Social competences** | Communication, empathy, building a small team | Questions about real situations from past work; reference checks with former team members |
| | Ethics and honesty | Dilemma: "a client asks you to hide wasted food in the annual report" |

Each competence is checked in more than one way. The CEO should lead in a **transformational** way (Bass, 1985; Burns, 1978): give a clear purpose — less food in the bin, more money for clients — raise morale and develop people. **Transactional** "something for something" leadership works only in a stable environment, and ours changes fast. When people resist change, the CEO uses **adaptive** leadership (Heifetz, 1994) — "the rod, not the fish". This matches McGregor's (1960) **Theory Y**. The decision style follows Vroom and Yetton (1973): product and strategy decisions, where quality matters and the team has the information, are made after consulting the team (C2) or together with it (G2); in a crisis, such as a POS integration failing on a Friday morning, the CEO collects facts and decides alone (A2).

**How we confirm the choice.** Every founder who wants the role goes through the same assessment day, evaluated by the other founders and an accelerator mentor; in this way we chose **Barbara Łuć** as CEO. After a six-month trial (10 paying clients, two food-bank partnerships, a positive 360-degree survey) the founders review the decision.

# 3. Strategy

We define strategy as "the framework for guiding the organisation's long-term development and progress" (Koźmiński et al., 2026) and follow Obłój's (2014) model: vision and mission, domain, competitive advantage, objectives and functional agendas.

## 3.1 Vision, mission and domain

**Vision:** A Poland where no business throws away good food because it guessed wrong.
**Mission:** *Cook what sells. Order what sells. Save the rest.* Forkcast helps independent restaurants and neighbourhood food shops in Poland prepare and order exactly what their customers will buy, so that less food is wasted and more money stays in the business.

It names the course's **key market**, our **contribution** (a daily recommendation, donations and reporting) and our **distinction** (no hardware, built for Poland, compliance included).

**Domain.** *Where:* Warsaw in 2027, then Kraków, Wrocław, Gdańsk and Poznań (2028–2029), later Central and Eastern Europe. *Who:* restaurants, cafés and bakeries with 1–10 locations, and shops of about 250–1,000 m² covered by the Act — not hotel groups or national chains. *How:* a cloud platform connected to the POS, sold directly, through POS providers and through restaurant and retail associations, in three plans (our assumptions):

| Plan | For whom | Included | Price / month |
|---|---|---|---|
| **Start** | Small cafés and bakeries | Daily forecast and preparation list | PLN 199 |
| **Pro** | Restaurants | Forecast, ordering list, surplus routing to food-rescue apps | PLN 349 |
| **Retail Compliance** | Shops covered by the Act | Pro + Compliance Autopilot (donations, report, fee) | PLN 499 |

## 3.2 Competitive advantage

Following Porter (1985), Forkcast uses a **focus (niche) strategy based on differentiation**: we choose clients that large international platforms do not serve well and adapt the product to them. From the course's sources of competitive advantage (Koźmiński et al., 2026) we rely on **innovation** (Compliance Autopilot and Polish conditions in the model), **association with another product** (Forkcast works inside the client's POS), **distribution** (POS and association partnerships) and **marketing** (free pilot with savings in złoty). Brand is not our advantage yet (W1), but data from more venues makes our models better and is hard to copy.

## 3.3 Objectives and functional agendas

| Horizon | Objective | Measure |
|---|---|---|
| First 6 months (2027) | Prove that the product works | 10 paying clients; at least 10% less waste in pilots; 2 food-bank partnerships |
| End of year 1 | Build the base in Warsaw | 60 paying locations; churn below 3% per month; 1 POS partnership |
| End of year 2 | Grow in Poland | 250 locations in 5 cities; revenue about PLN 85,000 per month |
| End of year 3 | Break-even, prepare international growth | 600 locations; revenue above costs; pilot in one CEE country; 1,000 tonnes of waste avoided per year |

The functional agendas give each founder one area: **product and technology** — model, two POS integrations, Compliance Autopilot before the March deadline (CTO, Aleksander Miłachowski); **sales and marketing** — direct sales in Warsaw, pilots, case studies (CEO, Barbara Łuć); **operations and customer success** — onboarding in under a week, monthly savings reports (COO, Kristina Kogay); **partnerships and compliance** — food banks, food-rescue apps, POS providers, law and GDPR (Head of Partnerships & Compliance, Krzysztof Oles); **people** — six hires in year 1 (CEO with COO); **finance** — pre-seed funding of about PLN 2.7 million from an accelerator, business angels or a grant (COO).

## 3.4 Is it profitable?

**For the client.** A mid-sized Warsaw restaurant buys about PLN 50,000 of food per month. If 8% is wasted, the loss is PLN 4,000. A 10–15% reduction saves PLN 400–600 per month — more than the PLN 349 Pro plan.

**For Forkcast.** With 30% Start, 45% Pro and 25% Retail Compliance, the average price is about PLN 340. Monthly costs in year 2 with ten people (our assumptions; salaries based on GUS, 2026):

| Cost item | PLN / month |
|---|---|
| Founders (4), salary close to the national average of about PLN 9,300 gross | 37,200 |
| Employees (6): data scientist, two developers, two sales / customer success, part-time accountant | 68,000 |
| Employer social security (about 20%) | 21,000 |
| Cloud services and data | 6,000 |
| Marketing and events | 10,000 |
| Office and other (coworking, tools, travel) | 10,000 |
| Benefits and development (section 7) | 4,500 |
| **Total** | **about 157,000** |

Forkcast needs about **460 paying locations** to break even (157,000 / 340). With 250 locations at the end of year 2, revenue covers about half of the costs; with 600 at the end of year 3 it is higher than costs. The losses of the first two years, about PLN 2.5 million, are financed by the pre-seed of about PLN 2.7 million, leaving a reserve of PLN 0.2 million. The main limitation: if clients save less than expected, they cancel — so we measure savings in every pilot before the client pays.

## 3.5 Risks and the content of the strategy

Against the three reasons why strategies fail (Koźmiński et al., 2026) — **wrong forecasts**, **lack of resources** and **lack of involvement** — we watch weak signals such as draft laws, keep fixed costs low and show everyone the "food saved" number. The strategy also contains the elements the course requires, from income projections and financing (3.4) and market forecasts (4, 5) to structure (6) and an information system — a CRM, knowledge base and weekly numbers (6.2).

# 4. Analyses

We analyse the **macro-environment** with PESTEL and the **micro (task) environment** with a stakeholder analysis and Porter's (1979) five forces, followed by a competitor analysis. Because our environment is turbulent, we repeat them every year.

## 4.1 Stakeholder analysis

Stakeholders are the groups Forkcast is linked with and that influence its results; the course divides them into customers, suppliers, unions, partners, competitors and special interests (Koźmiński et al., 2026). We have no trade unions at the start.

[[SMALL]]
| Stakeholder | Group | What they expect | How we work with them |
|---|---|---|---|
| **Clients** — restaurants, cafés, bakeries, shops | Customers | Less waste, savings, a simple tool | Free pilot, monthly savings report |
| **Investors** — accelerator, business angels | Special interests | Growth and return on the pre-seed | Monthly KPI report |
| **POS providers** (e.g., UpMenu, POSbistro) | Suppliers, partners | New features, revenue share | Integration partnerships |
| **Founders and employees** | Employees | Meaningful work, fair pay, development | Open goals, incentive system (7) |
| **Food banks and NGOs** | Partners | More, well-documented donations | Donation agreements, surplus notices |
| **Food-rescue apps** (Too Good To Go, Foodsi) | Partners, competitors | More surplus in their apps | Surplus routing from restaurants |
| **Forecasting competitors** | Competitors | Our clients | Competitor analysis (4.4) |
| **Regulators** (Ministry of Climate, inspectorates, UODO) | Special interests | Correct reports, GDPR | Legal report format, data protection by design |
| **Guests, associations, media** | Special interests | Fresh food, less waste, good news | "We fight food waste" label, case studies |

Our future depends most on **clients**, **investors** (both managed by the CEO) and **POS providers** (Head of Partnerships & Compliance).

## 4.2 PESTEL analysis

PESTEL covers trends in the whole industry. For each factor we score relevance and probability (1–10); their product is the expected value (EV). The full table with 18 factors and sources is in **Appendix A**; the most important factors are:

[[SMALL]]
| Factor | Impact on Forkcast | +/– | EV |
|---|---|---|---|
| **L1** Polish Act: shops over 250 m² must donate, report and pay PLN 0.10/kg (Ustawa, 2019) | Direct need for Compliance Autopilot | + | **90** |
| **P1** EU target: −30% food waste per person by 2030 (European Commission, 2025a) | More pressure on businesses, more demand | + | **81** |
| **T1** AI forecasting proven: −14.8% waste per store (Pacific Coast Food Waste Commitment, 2022) | Our core technology works | + | **81** |
| **T2** Spread of cloud POS systems in Polish food service (UpMenu, 2026) | Data available without hardware | + | **72** |
| **L3** Mandatory e-invoicing (KSeF) from 2026 (Ministerstwo Finansów, n.d.) | Purchase data can be imported automatically | + | **70** |
| **S2** Lower digital intensity of Polish SMEs (European Commission, 2025b) | Slower adoption | – | 64 |
| **T3** Large competitors move into forecasting (Hospitality Net, 2026) | Stronger competition | – | 48 |

**Conclusions.** The strongest factors are opportunities: the market is pushed towards our solution by law (L1, P1) and made possible by technology (T1, T2, L3). The main threats are low digital intensity (S2), rising wages (E2) and large foreign competitors (T3). Our response: a very simple product, careful cost control and fast growth in the Polish niche before large players arrive.

## 4.3 Porter's five forces

We analyse the industry of demand-forecasting and food-waste software for small and mid-sized food businesses in Poland (Porter, 1979), using the course's determinants of each force.

[[SMALL]]
| Force | Level | Main determinants |
|---|---|---|
| **Rivalry** | Medium | *Product differences:* few tools for small Polish venues; *diversity of competitors:* surplus apps compete for the same "anti-waste budget"; *industry growth:* about 32,500 restaurants and 27,500 bars, more each year (BOŚ Bank, 2026) |
| **New entrants** | Medium–High | *Capital requirements* are low; *access to distribution:* POS providers could add a simple forecast; barriers: our *learning curve* from data and the legal module |
| **Suppliers** | Medium | *Concentration:* POS providers control sales data, so we partner with several; cloud and weather data have many substitutes; data scientists are scarce and wages rise (E2) |
| **Buyers** | Medium–High | Thousands of small clients, each with little power, but low *switching costs* (monthly subscription); restaurants are price-sensitive, shops under the Act less so |
| **Substitutes** | High | The manager's experience, Excel and POS reports cost nothing; surplus apps act after the mistake; large chains build their own systems, e.g., Lidl (Eska, 2025) |

**Conclusions.** The industry is attractive but not easy; substitutes and buyers are the biggest pressures. We must prove savings in złoty in every pilot, make the morning preparation list part of the daily routine and raise switching costs fairly — forecast history, compliance documents and donation records stay with the client in our system.

## 4.4 Competitor analysis

The detailed comparison of ten competitors — offer, clients, prices, strengths and weaknesses — is in **Appendix B**. It shows that foreign forecasting tools are built either for chains (Winnow, Afresh, Apicbase) or for other markets (Delicious Data, Prognolite, Tenzo), and that no competitor combines (1) forecasting for **small and mid-sized** businesses without hardware, (2) adaptation to **Polish** conditions and (3) **legal compliance** with donation routing. Our price (about EUR 47–117) is below Apicbase (Capterra, n.d.-a) and close to Tenzo (Capterra, n.d.-b). Surplus apps such as Too Good To Go and Foodsi are also partners: Forkcast reduces over-production first and sends what is left to them or to food banks.

# 5. SWOT analysis

SWOT combines internal strengths and weaknesses with the external opportunities and threats from section 4; an opportunity is always *outside* the company. We link each strength and weakness to an area of activity from the course (Thompson & Strickland, 1987) and turn the results into four strategy options.

[[SMALL]]
| **Strengths** | **Weaknesses** |
|---|---|
| **S1** Compliance Autopilot — forecasting linked with donations and the legal report (R&D) | **W1** Unknown brand, no references yet (sales and service) |
| **S2** No hardware, cloud-based, set-up in days (technology) | **W2** Little data at the start — cold start (technology) |
| **S3** Built for Poland — holidays, language, law (knowledge and HR) | **W3** Limited funds — break-even at about 460 locations; pre-seed of PLN 2.7 million needed (finance) |
| **S4** Free 30-day pilot with a measured baseline (sales and service) | **W4** Small team, dependent on a few people (knowledge and HR) |
| **S5** Affordable price, PLN 199–499 (finance) | **W5** Dependence on POS providers (technology) |
| **S6** Four founders covering the key functions, clear mission (management) | **W6** No management or industry experience in the team (management) |
| **Opportunities** | **Threats** |
| **O1** Polish food-waste Act (L1) | **T1** Strong substitutes — experience, Excel, surplus apps |
| **O2** EU −30% target by 2030 (P1) | **T2** Large foreign competitors move into forecasting (T3) |
| **O3** Cloud POS and KSeF make data easy to get (T2, L3) | **T3** POS providers may build their own forecasts |
| **O4** Growing number of restaurants and bars (E3) | **T4** Low digital intensity of small firms (S2) |
| **O5** Rising food and wage costs push owners to save (E1, E2) | **T5** Price-sensitive clients who can cancel any time |
| **O6** Food banks need food; surplus apps are popular (S1, S3) | **T6** Rising IT salaries and new AI rules (E2, L2) |
| **O7** Public funding for green and digital start-ups (P3) | |

**Result.** Our key strengths fit our key opportunities: Compliance Autopilot (S1) answers the Act (O1) and the EU target (O2), and the cloud product (S2) uses cloud POS and KSeF (O3). The two most serious weaknesses are limited funds (W3) and the team's lack of experience (W6): a good product can still fail if it is sold, financed and managed badly.

## 5.1 Strategy options and the chosen strategy

| | **Opportunities** | **Threats** |
|---|---|---|
| **Strengths** | **SO — aggressive:** *"Compliance first."* Offer Retail Compliance to shops of 250–1,000 m² before the 31 March deadline (S1+O1); import KSeF and POS data for set-up in days (S2+O3); after Warsaw, enter four more cities (S3+O4) | **ST — conservative:** *"Make Forkcast hard to replace."* Monthly savings report against the baseline (S4 vs T1, T5); morning list on a phone (S3 vs T4); several POS integrations (S2 vs T3); cooperate with surplus apps (S1 vs T1) |
| **Weaknesses** | **WO — competitive:** *"Borrow strength from partners."* Accelerator and grants (O7→W3); POS and association partners bring clients and credibility (O3→W1, W5); advisory board of a restaurant owner and a retail manager, paid only with a small share of options, plus a sales person with industry experience (O6, O7→W6) | **WT — defensive:** *"Grow only as fast as cash allows."* Low fixed costs; hiring after revenue milestones; 12 months of cash; decisions above PLN 20,000 discussed with the advisory board; stop rule — if pilots show less than 10% reduction, focus only on Retail Compliance |

Forkcast follows the **aggressive SO strategy** — "Compliance first" in Warsaw and then in other large cities — because the law creates a recurring need that no competitor in Poland covers, and shops that must report are less price-sensitive. Because our weaknesses are serious, we combine it with **WO actions in year 1** (money, experience, brand), **ST actions from the first client** (measured savings, daily use) and **WT as a contingency plan**. As the course stresses, SWOT is not a one-off exercise: the founders review it every quarter together with the PESTEL factors.

# 6. Structure

Structure divides tasks, authority, responsibility and information, and answers who is responsible for what, who reports to whom, who works with whom and who knows what (Koźmiński et al., 2026). Following Chandler (1962), structure follows strategy: a young niche start-up must learn fast and spend little, so its structure must be small, flat and flexible, but strict where mistakes are expensive — client data, legal reports and cash.

## 6.1 Type of structure

In year 1 Forkcast has ten people. In Mintzberg's (1983) terms it is a **simple structure** — the founders decide, there is no middle management, coordination is direct — with elements of an **adhocracy**: new features and city launches are done by small cross-functional *launch teams*. Of the course's types (functional, process, matrix, network) we choose a **functional** structure: each founder leads one area. It is **flat** (two levels) and **mixed in centralisation**: strategy is decided centrally, daily work by the people who do it.

[[ORGCHART]]

The founders' board is the **strategic apex**, employees the **operating core**; there is no **middle line** yet. Product, sales and customer success are **line units**, the advisory board a **staff unit**, and finance, the lawyer and the cloud provider **support units**.

## 6.2 Tasks, authority and responsibility

We follow Weber's (1922/1978) rule that **tasks, authority and responsibility must match**, and Fayol's (1916/1949) principles of division of work, **unity of command** (one boss for each person), unity of direction, a short scalar chain with a span of control of one to three people, and **Fayol's bridge** — people contact other teams directly and inform their boss afterwards. The roles of each founder, what they decide alone and how they are measured are listed in **Appendix C**; for example, the COO is measured by onboarding in under a week, churn below 3% and 12 months of cash, and the Head of Partnerships & Compliance **can stop a release** that breaks the law or GDPR.

Decisions above one person's area follow three levels:

| Decision | Who decides |
|---|---|
| Spending up to PLN 5,000 within one's own budget; client discounts up to 20% (CEO) | The responsible founder |
| Spending of PLN 5,000–20,000; new hires; price changes | Founders' board |
| Spending above PLN 20,000; a new city or country; raising funding | Founders' board after consulting the advisory board |

The founders' board decides by a **majority of three out of four**; only in a **2:2** tie does the CEO's vote decide, and the CEO is then responsible for the result. A compliance stop of a release **cannot be overruled** by the CEO or by a vote: the release goes ahead only after the problem is fixed. These rules and the founders' shares are written in a **founders' agreement**. Information flows through a 30-minute Monday meeting, a shared CRM and a knowledge base (W4). Every critical resource has one owner: cash — COO; model, code and client data — CTO; clients — CEO and COO; partnerships and legal knowledge — Head of Partnerships & Compliance.

## 6.3 Formalization

Formalization means binding rules that bring standardisation and predictability; too much leads to *red tape*, too little to chaos. It has two dimensions: **scope** (how much is regulated) and **rigor** (how strictly) (Koźmiński et al., 2026). We formalize only where spontaneous behaviour could harm the mission; because founders own shares and employees receive options, goals are shared and the general level is **low**:

[[SMALL]]
| Area | Scope / rigor | How |
|---|---|---|
| **Client data and GDPR** | High / high | Data-processing agreements; access only when needed; incident procedure; yearly external check |
| **Legal reports** | High / high | Every change in the law checked; a second person checks each report before 31 March |
| **Money** | High / medium | Budgets, the decision limits above, monthly cash review |
| **Code releases** | High / medium | Review by a second developer and tests before release |
| **Onboarding, sales, hiring** | Medium | Onboarding checklist, standard pilot report, price list and contract, structured interview |
| **Working time, communication, ideas** | Low | Hybrid work, core hours 10:00–15:00; anyone can talk to anyone |

The four areas every organisation must formalize — duties, authority, information and procedures — are covered by the role table, the decision limits, the CRM and the procedures above. We follow the textbook's **seven practical tips** on formalization (Koźmiński et al., 2026, pp. 205–206): small autonomous units; efficiency that includes compliance with the law; **culture and ethics instead of rules** (section 8); **tolerance of errors** — only negligence, hiding a problem or repeating a mistake is sanctioned; qualified, developing people (sections 2, 7); a **quarterly review of rules** with those who use them; and information systems that support people rather than add paperwork.

## 6.4 How the structure will change

In years 1–2 the structure stays simple, with hires after revenue milestones. In year 3 (five cities) a head of sales and a head of customer success form the first **middle line**; a team in another CEE country is then the first step towards a **divisional** structure. Because a simple structure depends on a few people — "one heart attack can wipe out" its coordination (Mintzberg, 1983) — each founder has a deputy.

# 7. Incentive system

**Motivation** is a psychological force that drives people towards goals; **motivating** is influencing people, one of the functions of human resources management next to diagnosing, recruiting, dismissing, planning and monitoring careers and development (Koźmiński et al., 2026). Our advantage depends on a few **key human resources** with knowledge that is hard to replace, and a start-up cannot win on salary alone.

## 7.1 Our employees and our approach

Besides the four founders, our employees are a **technology team** (data scientist, two developers — specialists the market wants), a **sales representative** with food-industry experience, a **customer success specialist** (possibly a junior), a **part-time accountant** and an unpaid **advisory board**. Their **professional situation** — tasks, contract, pay, conditions — differs, so we avoid stereotypes such as "money is the most important thing for everyone": in the first week each person tells their boss what matters to them.

We manage by **Theory Y** (McGregor, 1960): our people want responsibility, and Theory X would mean micromanagement and less innovation. Strict control remains only in the high-rigor areas from 6.3, as a rule for risky tasks, not a sign of distrust. **Maslow's** (1943) hierarchy shows what a workplace must offer — fair wages, security, team contact, recognition, development — but **Alderfer's** (1972) ERG fits our people better: with *existence* covered by fair pay, *relatedness* and *growth* matter most, and one need can compensate for another — growth and a share in success compensate for a start-up's lower security. As the Hawthorne studies showed, people work better when managers take an interest in them (Mayo, 1933). The base of the system is **Herzberg's** (1966) two-factor theory: hygiene factors only prevent dissatisfaction, while motivators create satisfaction and performance.

## 7.2 Satisfactors and motivators

| Satisfactors (hygiene factors) | Motivators |
|---|---|
| **Fair salary** above the national average for specialists, paid on time, reviewed yearly with wage growth; the same pay range for the same role | **Meaningful work:** every Monday the team sees the kilograms of food and złoty our clients saved |
| **Security:** employment contracts; everyone sees how many months of cash we have | **Recognition:** successes named at the Monday meeting; client thank-yous shared; founders can reward good work within their budget |
| **Clear rules:** clear tasks and measures, one boss, few rules, promotion based on results | **Responsibility and autonomy:** people decide how to do their tasks and can lead a launch team |
| **Conditions:** good equipment, coworking office, hybrid work | **Development:** PLN 3,000 per employee per year for courses and conferences; mentoring by the advisory board |
| **Health and balance:** private medical care, sports card, no messages after hours | **Career path:** the first heads of sales and customer success in year 3 are chosen from our own people |
| **Relations:** one-to-one talk every two weeks, monthly team lunch | **Ownership:** employee options |

The package costs about **PLN 4,500 per month** (3% of costs, included in 3.4). Packages for each role, in the format of the course exercise, are in **Appendix D**. The **sales representative** receives a commission of PLN 150 for each new location that stays for three paid months: it is paid from that location's revenue and rewards clients who stay, not only quick contracts. Other employees share success through options rather than cash bonuses, because money is our biggest weakness (W3); a team bonus is planned after break-even.

**Employee options.** An option pool of **10% of shares**, written in the founders' agreement, is shared by employees and the advisory board. Options vest over **four years**, the first part after one year; a person who leaves earlier keeps only what is already earned. Options link people's goals with the company's, which allows low formalization, and help us keep key people. Like salary they are material, and the course notes that a factor can be both hygiene and motivator; we treat them as a motivator because their value depends on what the team achieves together.

## 7.3 Evaluation, rewards and punishments

Quarterly goals are agreed with the boss and results discussed in a dialogue that helps people improve and plan their career; founders also practise "management by wandering around". People repeat behaviours that bring positive results (Koźmiński et al., 2026), so we reward quickly and clearly; punishment is used only for negligence, hiding a problem or repeating a mistake (6.3). Does a happy person work better? Not always — so our rewards are linked to behaviours that serve the mission: clients who save food and stay with us.

## 7.4 Hybrid work and work–life balance

Hybrid work motivates developers but can isolate people who value the team; for most it is a **hygiene factor**. Our policy: **Tuesday and Thursday are team days** in the office, other days are flexible, with core hours 10:00–15:00. Work–life balance means policies that let people do their job and meet family obligations; people who only work risk burnout (Koźmiński et al., 2026). Our risk is the March reporting peak: the founders help with client support, no other projects run at that time, and the team gets extra days off in April.

# 8. Organisational culture

The course describes culture as "the soul of the organisation": shared values, beliefs and behaviours that guide how people work, decide and communicate. It is an **intangible resource** and is shaped mostly by founders and managers (Koźmiński et al., 2026), so our four founders can shape it now, before it forms by itself. We use **Schein's (1985)** iceberg model: visible **artefacts**, **espoused values** below them, and **basic underlying assumptions** at the bottom.

## 8.1 Basic assumptions, values and norms

Our basic assumptions are: food waste is not fate but a problem that data can solve; people want to do good work (Theory Y); the client's success is our success; mistakes are part of learning; and the law is an opportunity, not a burden. From them come our espoused **values** and the **norms** — established ways of acting in specific situations — that make them real:

| Value | Norms — how we act |
|---|---|
| **Every kilogram counts** | We measure food saved for every client and report it honestly; our events produce no food waste — leftovers go to a food bank or home with the team |
| **Client first** | We answer every client within one working day; a complaint is a reason to find the cause; everyone spends one day each quarter in a client's kitchen or shop |
| **Honest numbers** | We promise only savings measured in a pilot; we never hide waste in a legal report; anyone may stop a release that breaks the law |
| **Learn, don't blame** | Mistakes are reported at once and their causes are found together |
| **Ownership and trust** | Goals, not hours; everyone sees the key numbers every Monday |
| **Keep it simple** | Onboarding in under a week for clients; few rules and short meetings inside |

## 8.2 Artefacts

The course divides artefacts into **physical** (what we see), **behavioural** (what we do) and **linguistic** (what we hear); the textbook adds that they can be functional or symbolic, as an executive's chair says something about hierarchy.

- **Physical:** a screen with the **"kilogram counter"** of food saved by all clients; no private offices — the CEO sits at the same desk as everyone; lunch from surplus-food apps and reusable lunch boxes; a Forkcast apron after one's first day in a client's kitchen; a simple green logo with a fork.
- **Behavioural:** the **Monday meeting** with the "win of the week"; **Kitchen Day** each quarter, founders included; monthly **"Fail and learn"**, where someone tells a mistake and its lesson; **Report Day** celebration after the 31 March deadline; team days and monthly team lunch.
- **Linguistic:** the slogan **"Every kilo counts"**; "kilos saved" and "clients' kitchens" instead of "users" and "accounts"; first names for everyone; our own jargon — "baseline", "pilot", "zero-waste release".

## 8.3 Cultural principles

1. **Every kilo counts** — we exist to reduce food waste, and we measure it.
2. **The client wins first** — we earn only when our clients save.
3. **Honest numbers, honest reports** — data, law and promises are never bent.
4. **Learn, don't blame** — say a mistake early, fix the cause, share the lesson.
5. **Own it, keep it simple** — take responsibility and remove what is not needed.

## 8.4 National culture: Hofstede and Hall

Every organisation is influenced by the national culture around it. Using Hofstede's dimensions (Hofstede, 1991; scores from Hofstede et al., 2010), Poland has very high **uncertainty avoidance** (93): clients value clear rules, which Compliance Autopilot and measured pilots provide. **Power distance** is fairly high (68): our flatter culture is explained during onboarding, and a founder joins important client meetings because owners expect "the boss". Fairly high **individualism** (60) and **masculinity** (64) call for personal recognition balanced with team goals; low **long-term orientation** (38) means clients want quick results — hence the 30-day pilot; low **indulgence** (29) is why rituals like Report Day matter. Following **Hall** (1976), we communicate inside in a **low-context** way — direct, written in the knowledge base — while with restaurant owners we act in a more **high-context** way: personal visits and trust before the contract.

## 8.5 Building and protecting the culture

Newcomers learn culture through **acculturation**, often more from colleagues than bosses (Koźmiński et al., 2026), so we support it: values questions in the interview, a "buddy", a day in a client's kitchen and a talk with a founder. **Founders are role models** at Kitchen Days and "Fail and learn". Professional **subcultures** — developers, sales, compliance — meet in mixed launch teams. Culture makes behaviour predictable and so replaces many rules (6.3); it is eco-friendly by mission, measured in kilograms rather than slogans. A **strong culture** is hard to change, so as new city and country teams bring their local culture, we keep the five principles, adapt the artefacts and review the culture yearly.

# Conclusions

Polish and EU law push food businesses to waste less, and AI forecasting has been shown to cut waste, but existing tools serve hotel chains and large retailers. Our niche — small and mid-sized Polish restaurants and shops, without hardware and with compliance included — is not covered by any competitor we analysed. The analyses point to an aggressive "Compliance first" strategy, supported by partnerships and strict cost control because funds and experience are our main weaknesses; clients gain from the first month, and Forkcast can break even with about 460 locations in year 3. The organisation matches this strategy: a simple, flat structure with strict rules only for data, law, money and releases; incentives built on Theory Y, ERG and Herzberg; and a culture whose principles replace many formal rules. Our figures are assumptions — if pilots show smaller savings, break-even moves further away — so every step starts with measuring real results before we grow.

[[PAGEBREAK]]

# Use of AI tools

In line with the Kozminski University guide to the responsible use of generative AI, we report how we used AI. We used Claude (Anthropic) as an assistant for brainstorming, for checking our sections against the course materials, for structuring and editing the English text, for checking that numbers were consistent between sections and for shortening the report to the page limit. AI did not replace our analyses: the business idea, the scores in the PESTEL analysis, the choice of strategy, the decision rules, the incentive system and the cultural principles were discussed and decided by the team. Every source in the References was opened and checked by team members, and each member checked the part of the report they are responsible for.

[[PAGEBREAK]]

# References

[[REFERENCES]]

[[PAGEBREAK]]

# Appendices

## Appendix A. PESTEL analysis — full table

Relevance and probability are scored 1–10 by the team; EV = relevance × probability.

[[SMALL]]
| Factor | Impact on Forkcast | Horizon | +/– | Trend | Rel. | Prob. | EV |
|---|---|---|---|---|---|---|---|
| **P1** EU target: −30% food waste per person by 2030 (European Commission, 2025a) | States must push businesses to waste less → more demand | Long | + | ↑ | 9 | 9 | **81** |
| **P2** Possible extension of the donation duty to more businesses | Larger market for Compliance Autopilot | Medium | + | → | 8 | 4 | 32 |
| **P3** Public money for green and digital start-ups | Easier pre-seed funding | Short–medium | + | → | 6 | 6 | 36 |
| **E1** Inflation of 3.1% in November 2026, within the central bank's target range (Eska, 2026) | Food prices still rise; owners look for savings but cut spending | Short | +/– | ↓ | 7 | 8 | 56 |
| **E2** Average gross wage PLN 9,405 in October 2026, +6.1% y/y (TVP Info, 2026) | Clients seek efficiency; our salary costs rise | Short–medium | +/– | ↑ | 7 | 9 | 63 |
| **E3** About 32,500 restaurants and 27,500 bars at the end of 2025 (estimate; BOŚ Bank, 2026) | Larger market | Medium | + | ↑ | 8 | 7 | 56 |
| **S1** Too Good To Go has over 8,200 partners in Poland (Too Good To Go, n.d.); Żabka joined in December 2026 (Spider's Web, 2026) | Anti-waste is becoming normal and good for image | Medium | + | ↑ | 7 | 8 | 56 |
| **S2** Digital intensity of SMEs: 69% in Poland vs 72.9% in the EU (European Commission, 2025b) | Slower adoption; very simple product needed | Medium | – | ↑ | 8 | 8 | 64 |
| **S3** Retail donations to food banks fell by 4% in 2024 to 16,545 tonnes; only 274 restaurants donated (Federacja Polskich Banków Żywności, 2025) | Surplus routing helps NGOs → partnerships | Medium | + | ↓ | 6 | 8 | 48 |
| **T1** AI forecasting: −14.8% waste per store in a US pilot (Pacific Coast Food Waste Commitment, 2022) | Core technology works and is affordable | Long | + | ↑ | 9 | 9 | **81** |
| **T2** Spread of cloud POS systems in Polish food service (UpMenu, 2026) | Data available without hardware | Medium | + | ↑ | 9 | 8 | **72** |
| **T3** Winnow Foresight, a forecasting tool from September 2026 (Hospitality Net, 2026) | Stronger competition | Medium | – | ↑ | 8 | 6 | 48 |
| **En1** Food loss and waste cause about 8–10% of global greenhouse-gas emissions (UNEP, 2024) | Climate argument for clients and investors | Long | + | ↑ | 6 | 9 | 54 |
| **En2** About 4.5 million tonnes of food wasted in Poland in 2022 (European Commission, n.d.) | Large potential impact | Long | + | → | 7 | 9 | 63 |
| **En3** More extreme weather changes demand from day to day | Harder to forecast, forecasting more valuable | Long | +/– | ↑ | 6 | 7 | 42 |
| **L1** Act on Counteracting Food Waste (Ustawa, 2019) | Direct need for Compliance Autopilot | Ongoing | + | → | 9 | 10 | **90** |
| **L2** EU AI Act; high-risk obligations moved to December 2027 (European Parliament, 2026) | Not a high-risk use, but transparency and AI-literacy rules | Medium | – | ↑ | 5 | 9 | 45 |
| **L3** Mandatory e-invoicing (KSeF) since February / April 2026; till receipts excluded (Ministerstwo Finansów, n.d.) | Purchase invoices can be imported automatically | Short | + | ↑ | 7 | 10 | **70** |

## Appendix B. Competitor analysis

[[SMALL]]
| Competitor | Offer | Main clients | Price | Strengths | Weaknesses vs our niche |
|---|---|---|---|---|---|
| **Winnow** (UK) | Camera and scale over the bin; Winnow Foresight forecasting since 2026 (Business Traveller, 2024; Hospitality Net, 2026) | Hotel chains, large kitchens | On request | Strong brand, large data set | Hardware; built for chains; no Polish compliance |
| **Orbisk** (Netherlands) | Camera above the waste bin (Wageningen University & Research, n.d.) | Professional kitchens | On request | Accurate measurement | Measures waste after it happens; hardware |
| **Afresh** (USA) | AI ordering for fresh food (Supermarket News, 2024) | Large supermarket chains | On request | Proven at scale | Not in Poland; not for small shops |
| **Delicious Data** (Germany) | AI forecasting with weather and calendar data (EIT Food, n.d.) | Canteens, caterers, bakeries | On request | Close technology; EU-based | Focus on DACH canteens; no Polish compliance |
| **Prognolite** (Switzerland) | AI sales forecasting; claims up to 50% less waste (CORDIS, n.d.) | Restaurants, catering | On request | Restaurant focus | Not in Poland; no donation module |
| **Tenzo** (UK) | Restaurant analytics with forecasting | Restaurant groups | About USD 50 per module per month + set-up (Capterra, n.d.-b) | Many integrations | English-language, for groups |
| **Apicbase** (Belgium) | Back-office platform; forecasting in the Professional plan | Brands with 5+ venues | From about EUR 249 per month (Capterra, n.d.-a) | Full kitchen management | Expensive, complex for one venue |
| **Too Good To Go** (Denmark) | App for selling surplus food (Too Good To Go, n.d.) | Shops, bakeries, restaurants | Commission | 8,200+ partners in Poland | Acts after over-production; potential partner |
| **Foodsi** (Poland) | Polish surplus-food app (XYZ, 2025) | Venues in large cities | Commission | Local brand | Same as above; potential partner |
| **In-house systems** (e.g., Lidl) | Automatic ordering from sales data (Eska, 2025) | Only the owner chain | — | Built for own stores | Not available to independent businesses |

## Appendix C. Roles, authority and measures

[[SMALL]]
| Role | Main tasks | Decides alone | Measures |
|---|---|---|---|
| **CEO** — Barbara Łuć | Sales and marketing, investors, hiring, running the founders' board | Client discounts up to 20%; marketing within budget; casting vote in a 2:2 tie | New paying locations; funding; team satisfaction |
| **CTO** — Aleksander Miłachowski | Forecasting model, POS integrations, Compliance Autopilot, data security | Technology choices; order of work; release dates | Forecast accuracy; 99.5% availability; releases on time |
| **COO** — Kristina Kogay | Onboarding and support, savings reports, budget, cash, accounting | Payments within budget; onboarding and support procedures | Onboarding under one week; churn below 3% per month; 12 months of cash |
| **Head of Partnerships & Compliance** — Krzysztof Oles | Food banks, food-rescue apps, POS partners; food-waste law; GDPR | Partnership terms within agreed limits; stopping a release that breaks the law or GDPR (cannot be overruled) | Active partnerships; correct, on-time legal reports; no data incidents |
| **Employees** | Coding, data models, sales, client support | How to do their own tasks | Quarterly goals agreed with their boss |

## Appendix D. Motivation packages by role

[[SMALL]]
| Role | Main needs | 2 hygiene factors | 2 motivators | Approach | Hybrid work |
|---|---|---|---|---|---|
| **Data scientist, developers** | Growth: mastery, interesting problems, autonomy | Competitive salary; good equipment and quiet time | Hard problems; conference budget and options | Theory Y — goals, not hours | Mostly remote; office on team days |
| **Sales representative** | Existence and esteem: money, clear goals, recognition | Clear sales area and price list; travel costs covered | Commission per location; recognition and a path to head of sales | Theory Y with clear quarterly targets | Mostly at clients; office on team days |
| **Customer success specialist** | Relatedness and esteem; guidance if junior | Onboarding checklist and training; planned workload before 31 March | Frequent feedback from the COO; clients' thank-yous and kilograms saved | Theory Y with close support | Office on team days |
| **Accountant (part-time)** | Existence and safety: stability | Stable contract and pay on time; flexible hours | Trust and responsibility for monthly figures; recognition | Theory Y | Mostly remote |
| **Founders** | Growth and esteem | Equal salaries; founders' agreement | Ownership of shares; building their own company | Theory Y among partners | As the team |
