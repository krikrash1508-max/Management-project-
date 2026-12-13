# 6. Structure (2 points) — версия 2 (сверено со всеми материалами уроков)

> Объём: около 2,5 страниц. Требование: «Describe the structure of your company, the division of tasks and responsibilities… what will be formalized to a greater and lesser extent and how». Теория из PC_MAN_4: Chandler, Mintzberg (5 частей и конфигурации), line / staff / support units, Weber (Tasks = Authority = Responsibility), Fayol (unity of command, span of control), scope и rigor формализации. Оргсхема ниже в Mermaid; в итоговом рапорте заменим её картинкой.

## 6. Structure

In the course, structure is one of the company's intangible resources: the capacity to generate behaviours that help the organisation carry out its mission and tasks. It defines the rules for dividing tasks, authority, responsibility and information, and answers four questions: who is responsible for what, who reports to whom, who works with whom, and who knows what (Koźmiński et al., 2026). Following Chandler (1962), we design the structure *after* the strategy: Forkcast is a young start-up following a niche strategy, and it must learn fast, sell in Warsaw first and spend little money (sections 3 and 5). The structure therefore has to be small, flat and flexible, but with clear responsibility for the areas where mistakes are expensive: client data, legal reports and cash.

### 6.1 Type of structure

In year 1 Forkcast has ten people: four founders and six employees (section 3.5). Using Mintzberg's (1983) model, the company is a **simple structure** with elements of an **adhocracy**:

- **Simple structure** — key decisions are made by the four founders, there is no middle management and coordination happens through direct contact. This is fast and cheap, which suits a company that has to find its first clients.
- **Adhocracy elements** — new features and city launches are done by small cross-functional *launch teams* (for example, a developer, a customer success specialist and the Head of Partnerships for the Compliance Autopilot release). Such project teams are typical of technology firms that depend on innovation (Mintzberg, 1983).

Mintzberg (1983) shows each configuration as the result of a different "pull": the simple structure pulls towards **centralisation**, the adhocracy towards **collaboration**. Both pulls are what a start-up needs: one centre that sets the direction and close teamwork in product development.

Of the four basic types of structure from the course — functional, process (task), matrix and network — we choose the **functional structure**: each founder leads one area from the functional agendas in section 3.5. A matrix would give employees two bosses, which is too complicated for ten people, and a network structure would need many outside partners that we do not have yet. The structure is **flat** rather than tall: two levels only, so information is fast and costs are low; its weakness — a heavy workload for the founders — is addressed in 6.6. It is **mixed in centralisation**: strategic decisions are centralised in the founders' board, while daily decisions — what to code, how to help a client — are made by the people who do the work.

### 6.2 Organisational chart (year 1)

```mermaid
flowchart TB
    AB["Advisory board<br/>restaurant owner, retail manager, accelerator mentor<br/>(staff unit, advises only)"]
    FB["Founders' board<br/>4 founders, majority of 3 of 4;<br/>CEO decides only in a 2:2 tie"]
    CEO["CEO<br/>Barbara Łuć<br/>sales & marketing, investors, people"]
    CTO["CTO<br/>Aleksander Miłachowski<br/>product & technology"]
    COO["COO<br/>Kristina Kogay<br/>customer success & finance"]
    HPC["Head of Partnerships & Compliance<br/>Krzysztof Oles<br/>partners, law, GDPR"]
    S1["Sales representative<br/>(food-industry experience)"]
    T1["Data scientist"]
    T2["Developer 1"]
    T3["Developer 2"]
    C1["Customer success specialist"]
    C2["Accountant (part-time)"]
    EXT["External: lawyer / data-protection officer,<br/>cloud provider, POS partners"]
    AB -. advice .-> FB
    FB --> CEO & CTO & COO & HPC
    CEO --> S1
    CTO --> T1 & T2 & T3
    COO --> C1 & C2
    HPC -. coordinates .-> EXT
```

Using the types of units from the course:

| Type of unit | At Forkcast | Role |
|---|---|---|
| **Line units** — fulfil the mission directly | Product & technology (CTO team), sales (CEO), customer success (COO) | Build the forecast, sell it and make sure clients save food and money |
| **Staff units** — analyse and advise | Advisory board; Head of Partnerships & Compliance in legal matters | Bring industry experience (weakness W6) and check that the product follows the law |
| **Support units** — provide resources | Finance and accounting (COO, part-time accountant), external lawyer, cloud provider | Money, contracts, servers, legal services |

In Mintzberg's terms, the founders' board is the **strategic apex**; developers, the data scientist, the sales representative and the customer success specialist form the **operating core**. There is no **middle line** yet. The **technostructure** is very small (the COO plans the budget and measures results), and most **support staff** are external, which keeps fixed costs low (section 3.7).

### 6.3 Tasks, authority and responsibility

We follow Weber's rule that **tasks, authority and responsibility must match**: whoever is responsible for a result also has the power to decide about it. From Fayol's (1949) principles we apply in particular:

- **Division of work** — each person specialises in one function;
- **Unity of command** — every employee has exactly one boss;
- **Unity of direction** — one plan for the whole company (the objectives in section 3.4), agreed by the founders' board;
- **Scalar chain and span of control** — only two levels; each founder manages one to three people, so founders still have time for their own work;
- **Fayol's bridge** — people from different teams contact each other directly, without going through their bosses, and inform their boss afterwards;
- **Centralisation** — Fayol recommends decisions as high as possible; we keep this for strategic decisions only (see the table below), because a start-up cannot wait for every small decision.

Fayol's five functions of management are divided as follows: the founders' board **plans** and **controls** (weekly meeting, monthly numbers), and each founder **organises**, **commands** and **coordinates** the work in his or her own area.

| Role | Main tasks | Decides alone | Responsible for (measure) |
|---|---|---|---|
| **CEO** — Barbara Łuć | Sales and marketing, investors, hiring, running the founders' board | Discounts for clients up to 20%; marketing spending within budget; casting vote only in a 2:2 tie on the founders' board | New paying locations; funding; team satisfaction |
| **CTO** — Aleksander Miłachowski | Forecasting model, POS integrations, Compliance Autopilot, data security | Technology choices; order of work in the product plan; release dates | Forecast accuracy; system working 99.5% of the time; releases on time |
| **COO** — Kristina Kogay | Onboarding and support, savings reports, budget, cash, accounting | Payments within budget; onboarding and support procedures | Onboarding in under one week; client churn below 3% per month; 12 months of cash |
| **Head of Partnerships & Compliance** — Krzysztof Oles | Food banks, food-rescue apps, POS partners; food-waste law; GDPR | Partnership terms within limits agreed by the board; **can stop a release** that breaks the law or GDPR; this stop cannot be overruled by the CEO or by a board vote | Number of active partnerships; correct and on-time legal reports for clients; no data incidents |
| **Employees** | Coding, data models, sales meetings, client support | How to do their own tasks | Goals agreed every quarter with their boss |

Some decisions are too important for one person. They are made by the **founders' board**, which meets every week:

| Decision | Who decides |
|---|---|
| Spending up to PLN 5,000 within one's own budget | The responsible founder |
| Spending of PLN 5,000–20,000; new hires; price changes | Founders' board |
| Spending above PLN 20,000; entering a new city or country; raising funding | Founders' board after consulting the advisory board (section 5.2, WT) |

**How the founders' board votes.** Each founder has one vote, and a decision needs a **majority of three out of four**. Only if the votes are split **2:2** does the CEO's vote decide, so that the company is not blocked; the CEO is then personally responsible for the result, in line with Weber's rule above. There is one exception: when the Head of Partnerships & Compliance stops a release because it breaks the food-waste law or GDPR, neither the CEO nor a board vote can overrule this stop. The release goes ahead only after the problem is fixed and the Head of Partnerships & Compliance confirms it. Client data and the law are our high-rigor areas (6.5), and a legal error would destroy our main advantage, Compliance Autopilot (S1). These rules, and the founders' shares, are written in a **founders' agreement** signed at the start.

**Information flow.** Every Monday the whole team meets for 30 minutes and sees the main numbers: paying locations, churn and kilograms of food saved. Client information is kept in one shared CRM, and procedures and technical knowledge are kept in a shared knowledge base, so that the company does not depend on one person (weakness W4). Investors receive a short monthly report, and the advisory board meets every quarter.

### 6.4 Critical resources and who is responsible for them

The course task asks whether the company can allocate the resources it needs and who is responsible for them. Using the division into tangible and intangible resources (Koźmiński et al., 2026), our critical resources are:

| Resource | Type | Responsible |
|---|---|---|
| Cash from pre-seed funding (about PLN 2.7 million, section 3.6) | Tangible | COO |
| Cloud servers and software | Tangible (rented) | CTO |
| Forecasting model, code and client sales data | Intangible — knowledge, information | CTO |
| Client relationships and contracts | Intangible — contacts | CEO (sales), COO (after onboarding) |
| Partnerships with food banks and POS providers | Intangible — contacts | Head of Partnerships & Compliance |
| Knowledge of food-waste law | Intangible — knowledge | Head of Partnerships & Compliance |
| Brand and team | Intangible — brand, human resources | CEO |

Each resource has one owner, which follows Weber's rule above. As the course stresses, the intangible resources matter more: most of our value is in data, knowledge and relationships, so the strictest rules in 6.5 protect exactly these.

### 6.5 Formalization: what we regulate more and less

Formalization means the principles, rules and norms that are binding and regulate how the organisation works; it answers the need for standardisation, repeatability and predictability. Too much of it leads to *red tape*, and too little leads to chaos (Koźmiński et al., 2026). Formalization has two dimensions: **scope** — how many matters are regulated by formal rules — and **rigor** — how closely the rules are controlled and how strict the penalties are. We follow the course's advice: we formalize only where spontaneous behaviour could harm the mission, and less where the goals of the company and its people are the same. Because all founders own shares and employees receive options (section 7), we expect goals to be shared, so the general level of formalization is **low**. It is **high only in four risky areas**. In the table, "High / medium" means scope / rigor:

| Area | Level (scope / rigor) | Why | How |
|---|---|---|---|
| **Client data and GDPR** | High / high | We process sales data of our clients; a data leak would end their trust | Data-processing agreement with every client; access only for people who need it; written procedure for data incidents; yearly check by the external data-protection officer |
| **Legal reports (Compliance Autopilot)** | High / high | A wrong report means a fine for the client and loss of our main advantage (S1) | Every change in the law is checked by the Head of Partnerships & Compliance; a second person checks each report before the deadline of 31 March |
| **Money** | High / medium | Cash is our biggest weakness (W3) | Budget for each founder; spending limits from 6.3; monthly cash review by the COO |
| **Code releases** | High / medium | An error in the forecast immediately costs clients money | Every change is reviewed by a second developer and tested before release |
| **Onboarding and pilots** | Medium | Every client must get the same quality and a measured baseline | One-week onboarding checklist; standard pilot report in złoty |
| **Sales process** | Medium | Clients need to hear the same offer and prices | Price list, standard contract, simple stages in the CRM |
| **Hiring** | Medium | Bad hires are expensive in a team of ten | Role profile and structured interview (as in section 2) |
| **Working time and place** | Low | Results matter more than hours | Hybrid work; core hours 10:00–15:00 for meetings |
| **Internal communication and ideas** | Low | We need speed and new ideas | Anyone can talk to anyone, including the CEO; ideas are discussed at the Monday meeting |

The course names four areas that every organisation must formalize. At Forkcast they are covered as follows:

| Necessary area | How it is formalized at Forkcast |
|---|---|
| Scope of duties and responsibilities | Role table and measures in 6.3; quarterly goals for each employee |
| Range of authority (power and hierarchy) | Organisational chart (6.2) and decision limits (6.3); founders' agreement |
| Circulation of documents and information | Shared CRM and knowledge base; Monday meeting; monthly report to investors |
| Procedures | Data-incident, report-checking, code-review and onboarding procedures (table above) |

From Weber's ideal bureaucracy we take clear responsibilities and promotion based on skills and results, not on connections, but not its many levels and rules. We also accept that a small team will have an **informal structure** — friendships and lunch groups — which the human relations school sees as a source of motivation (Koźmiński et al., 2026); we do not try to replace it with rules.

**Seven practical tips.** The textbook treats formalization as a "necessary evil", to be used only where it is really needed and with strict moderation, and gives seven practical tips to avoid its pitfalls (Koźmiński et al., 2026, pp. 205–206). This is how Forkcast follows them:

| Tip from the textbook | At Forkcast |
|---|---|
| 1. Avoid large, monolithic organisations; prefer small units with autonomy and clear goals | Small launch teams with their own goals (6.1); later each city and country team is a small unit with its own targets (6.6) |
| 2. Orientation towards efficiency, including compliance with external laws and norms | Every role has measures of results and cost (6.3); the strict rules are kept for the food-waste law and GDPR, which we must follow |
| 3. Build organisational culture and ethical norms instead of adding rules | General formalization stays low; behaviour is guided mainly by our values and culture (section 8) |
| 4. Tolerate errors: punish negligence, inaction or repeated errors, not the mistake itself; analyse causes together with the people involved | After every serious mistake (for example, a wrong forecast or a late report) the team looks for the cause together with the people involved and changes the process. Sanctions are only for negligence, for hiding a problem or for repeating the same mistake — including in the high-rigor areas of client data and the law |
| 5. Hire highly qualified people and help them develop; this allows de-formalization | We hire experienced specialists with a structured interview (section 2) and support their development (section 7), so that they need few rules |
| 6. Review formal rules continuously and remove unnecessary ones, with the people who apply them and those affected | Each quarter the founders check, together with the employees who use each rule, whether it has become *red tape*, and remove or simplify it |
| 7. Information systems contain many rules; they should support people, not add formalization | Our CRM, knowledge base and release checks contain only the steps we really need and are reviewed together with the rules in tip 6. The same applies to our product: Compliance Autopilot does the formal reporting for clients, so their staff do not need extra paperwork |

This also answers the course question whether people should be punished for mistakes: no — mistakes are a chance to learn, and only negligence or repeated errors are sanctioned (tip 4).

### 6.6 How the structure will change

Chandler (1962) reminds us that structure should follow the plan and not the other way round. As Forkcast grows, the structure will change in three steps:

- **Year 1–2 (Warsaw, up to 250 locations):** simple structure as above; new people are hired only after revenue milestones (section 5.2, WT).
- **Year 3 (five cities, about 600 locations):** the first **middle line** — a head of sales and a head of customer success — so that founders can focus on strategy; one sales and support person in each new city. The structure becomes **functional with regional teams**.
- **After year 3 (another CEE country):** a separate country team with its own sales and support, using the same product and rules — the first step towards a **divisional structure** (Mintzberg, 1983).

The main risk of a simple structure is that it depends on a few people: as Mintzberg (1983) warns, "one heart attack can wipe out" its coordination. We reduce this risk by keeping procedures in the knowledge base, naming a deputy for each founder (CEO ↔ COO, CTO ↔ data scientist, Head of Partnerships ↔ CEO), and setting the founders' agreement and advisory board described above.

### Sources
- Chandler, A. D. (1962). *Strategy and structure: Chapters in the history of the American industrial enterprise.* MIT Press.
- Fayol, H. (1949). *General and industrial management* (C. Storrs, Trans.). Pitman. (Original work published 1916)
- Koźmiński, A. K., Jemielniak, D., Latusek-Jurczak, D., & Pikos, A. (2026). *Management: A European perspective.* Routledge.
- Mintzberg, H. (1983). *Structure in fives: Designing effective organizations.* Prentice-Hall.
- Weber, M. (1978). *Economy and society* (G. Roth & C. Wittich, Eds.). University of California Press. (Original work published 1922)

## Связь с материалами курса (для нас, в рапорт не идёт)

Каждый шаг раздела привязан к слайду. Сверено со всеми файлами в `02_lecture_materials/` (L_MAN_1–4, PC_MAN_2–8).

| Шаг в разделе | Материал урока |
|---|---|
| Структура — нематериальный ресурс, «capacity to generate behaviors…» (вступление) | L_MAN_3 (ресурсы), PC_MAN_6 (tangible / intangible: Structure) |
| Определение структуры и её вопросы (вступление) | PC_MAN_4, слайд «Structure» |
| Chandler «structure follows strategy» (вступление, 6.6) | PC_MAN_4, слайд Chandler (1962) |
| Simple structure, adhocracy, divisional; «pull» к централизации / сотрудничеству / автономии (6.1, 6.6) | PC_MAN_4, слайды Mintzberg (1983) Powerplay и описания конфигураций |
| Functional / process / matrix / network; flat vs tall; centralized vs decentralized (6.1) | PC_MAN_4, слайд «Types of structures» |
| Line / staff / support units (6.2) | PC_MAN_4, слайд «Types of organizational units» |
| Strategic apex, middle line, operating core, technostructure, support staff (6.2) | PC_MAN_4, слайды Mintzberg (5 частей) |
| Tasks = Authority = Responsibility (6.3, 6.4) | PC_MAN_4, слайд Weber |
| Принципы Fayol: division of work, unity of command / direction, scalar chain, span of control, Fayol's bridge, centralization (6.3) | L_MAN_2 (14 принципов), PC_MAN_4 (Fayol + «span of control, Fayol's bridge») |
| 5 функций менеджмента Fayol (6.3) | L_MAN_2, PC_MAN_2 |
| Критические ресурсы и кто за них отвечает (6.4) | PC_MAN_4: «Are you able to allocate the resources…?», «list potential critical resources»; L_MAN_3 / PC_MAN_6: tangible vs intangible, intangible важнее |
| Формализация: определение, red tape vs chaos, scope и rigor (6.5) | PC_MAN_4, слайды «Formalization», «Important elements» |
| 4 обязательные области формализации (6.5) | PC_MAN_4, «Necessary areas of formalization» |
| Формализовать только там, где спонтанность мешает миссии; меньше, если цели совпадают (6.5) | PC_MAN_4, «How can a satisfactory level of formalization be guaranteed?» |
| Что берём из бюрократии Weber (6.5) | PC_MAN_4, слайды Weber (ideal bureaucracy, promotion based on merits) |
| Неформальная структура (6.5) | L_MAN_2, Human relations movement |
| «Наказывать ли за ошибки?» (6.5) | PC_MAN_4, вопрос на слайде; ответ — по совету 4 из учебника |
| 7 советов по формализации (6.5) | Учебник, гл. 9 «How to make use of Formalisation», с. 205–206; PC_MAN_4 (вопросы к экзамену называют эти 7 советов) |
| Риск simple structure «one heart attack» (6.6) | PC_MAN_4, описание simple structure |

**7 советов по формализации** взяты из учебника (гл. 9, с. 205–206), который прислала Kristina. Совет 4 изменил прежний ответ про наказания: теперь санкции только за небрежность, сокрытие проблемы и повтор ошибки, а не за саму ошибку, и это касается и строгих областей (данные, закон).

**Связи с другими разделами:** 10 человек и функции — из 3.5; консультативный совет, лимит 20 000 PLN, найм по вехам, W3 / W4 / W6 — из 5.2; профиль и интервью — из раздела 2; опционы сотрудникам — нужно раскрыть в разделе 7.

## Решения команды
- ✅ Разделение «sales / customer success» из 3.5 на продавца (подчиняется CEO) и специалиста поддержки (подчиняется COO) — согласовано.
- ✅ 7 советов по формализации добавлены в 6.5.
- ✅ Лимиты решений в 6.3 остаются: до 5 000 PLN — основатель сам, 5 000–20 000 PLN — совет, больше 20 000 PLN — совет после консультативного совета; скидка до 20% — CEO.
- ✅ Совет основателей решает большинством 3 из 4; голос CEO решающий только при 2:2.
- ✅ Остановку релиза по закону или GDPR (Head of Partnerships & Compliance) не может отменить ни CEO, ни голосование совета.

## Решить командой
- В 6.5 упомянуты опционы и развитие сотрудников: их нужно включить в систему мотивации в разделе 7.
- Объём: раздел вырос примерно до 3,5 страниц. На этапе сборки рапорта (лимит 15 страниц) таблицы 6.4, «4 обязательные области» и «7 советов» можно перенести в Appendices.
