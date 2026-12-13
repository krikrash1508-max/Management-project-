# 6. Structure (2 points) — версия 1

> Объём: около 2,5 страниц. Требование: «Describe the structure of your company, the division of tasks and responsibilities… what will be formalized to a greater and lesser extent and how». Теория из PC_MAN_4: Chandler, Mintzberg (5 частей и конфигурации), line / staff / support units, Weber (Tasks = Authority = Responsibility), Fayol (unity of command, span of control), scope и rigor формализации. Оргсхема ниже в Mermaid; в итоговом рапорте заменим её картинкой.

## 6. Structure

Structure defines how tasks, authority, responsibility and information are divided in a company: who is responsible for what, who reports to whom and who knows what (Koźmiński et al., 2026). Following Chandler (1962), we design the structure *after* the strategy: Forkcast is a young start-up following a niche strategy, and it must learn fast, sell in Warsaw first and spend little money (sections 3 and 5). The structure therefore has to be small, flat and flexible, but with clear responsibility for the areas where mistakes are expensive: client data, legal reports and cash.

### 6.1 Type of structure

In year 1 Forkcast has ten people: four founders and six employees (section 3.5). Using Mintzberg's (1983) model, the company is a **simple structure** with elements of an **adhocracy**:

- **Simple structure** — key decisions are made by the four founders, there is no middle management and coordination happens through direct contact. This is fast and cheap, which suits a company that has to find its first clients.
- **Adhocracy elements** — new features and city launches are done by small cross-functional *launch teams* (for example, a developer, a customer success specialist and the Head of Partnerships for the Compliance Autopilot release). Such project teams are typical of technology firms that depend on innovation (Mintzberg, 1983).

Within this, the company is organised **by function**: each founder leads one area from the functional agendas in section 3.5. The structure is **flat** (two levels only) and **mixed in centralisation**: strategic decisions are centralised in the founders' board, while daily decisions — what to code, how to help a client — are made by the people who do the work.

### 6.2 Organisational chart (year 1)

```mermaid
flowchart TB
    AB["Advisory board<br/>restaurant owner, retail manager, accelerator mentor<br/>(staff unit, advises only)"]
    FB["Founders' board<br/>4 founders, CEO has the final say"]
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

We follow Weber's rule that **tasks, authority and responsibility must match**: whoever is responsible for a result also has the power to decide about it. Following Fayol's **unity of command**, every employee has exactly one boss. The span of control is small (one to three people per founder), so founders still have time for their own work.

| Role | Main tasks | Decides alone | Responsible for (measure) |
|---|---|---|---|
| **CEO** — Barbara Łuć | Sales and marketing, investors, hiring, running the founders' board | Discounts for clients up to 20%; marketing spending within budget; final say if the founders' board is split | New paying locations; funding; team satisfaction |
| **CTO** — Aleksander Miłachowski | Forecasting model, POS integrations, Compliance Autopilot, data security | Technology choices; order of work in the product plan; release dates | Forecast accuracy; system working 99.5% of the time; releases on time |
| **COO** — Kristina Kogay | Onboarding and support, savings reports, budget, cash, accounting | Payments within budget; onboarding and support procedures | Onboarding in under one week; client churn below 3% per month; 12 months of cash |
| **Head of Partnerships & Compliance** — Krzysztof Oles | Food banks, food-rescue apps, POS partners; food-waste law; GDPR | Partnership terms within limits agreed by the board; **can stop a release** that breaks the law or GDPR | Number of active partnerships; correct and on-time legal reports for clients; no data incidents |
| **Employees** | Coding, data models, sales meetings, client support | How to do their own tasks | Goals agreed every quarter with their boss |

Some decisions are too important for one person. They are made by the **founders' board**, which meets every week:

| Decision | Who decides |
|---|---|
| Spending up to PLN 5,000 within one's own budget | The responsible founder |
| Spending of PLN 5,000–20,000; new hires; price changes | Founders' board |
| Spending above PLN 20,000; entering a new city or country; raising funding | Founders' board after consulting the advisory board (section 5.2, WT) |

The CEO's final say is used only when the board cannot agree, so that decisions are not blocked. The rules for this, and for the founders' shares, are written in a **founders' agreement** signed at the start.

**Information flow.** Every Monday the whole team meets for 30 minutes and sees the main numbers: paying locations, churn and kilograms of food saved. Client information is kept in one shared CRM, and procedures and technical knowledge are kept in a shared knowledge base, so that the company does not depend on one person (weakness W4). Investors receive a short monthly report, and the advisory board meets every quarter.

### 6.4 Formalization: what we regulate more and less

Formalization means the rules and norms that make work standard, repeatable and predictable. Too much of it leads to *red tape*, and too little leads to chaos (Koźmiński et al., 2026). We follow the course's advice: we formalize only where spontaneous behaviour could harm the mission, and less where the goals of the company and its people are the same. Because all founders own shares and employees receive options (section 7), we expect goals to be shared, so the general level of formalization is **low**. It is **high only in four risky areas**:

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

Mistakes are treated as a chance to learn, not as a reason for punishment — except for breaking the rules on client data and the law, where the rules are strict. Each quarter the founders check whether a rule has become *red tape* and remove it if it has.

### 6.5 How the structure will change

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
- PC_MAN_4: определение структуры и её вопросы (кто за что отвечает, кто кому подчиняется, кто что знает) → вступление и 6.3.
- PC_MAN_4: line / staff / support units → таблица в 6.2; 5 частей Mintzberg и конфигурации (simple structure, adhocracy, divisional) → 6.1, 6.2, 6.5; цитата «one heart attack» → 6.5.
- PC_MAN_4: Weber (Tasks = Authority = Responsibility), Fayol (unity of command, span of control, centralization) → 6.3.
- PC_MAN_4: формализация — scope и rigor, red tape vs chaos, 4 обязательные области (duties, authority, documents/information, procedures), «формализовать только там, где спонтанность мешает миссии», «наказывать ли за ошибки?» → 6.4.
- Chandler «structure follows strategy» → вступление и 6.5.
- Связи с другими разделами: 10 человек и функции — из 3.5; консультативный совет, лимит 20 000 PLN, найм по вехам, W3/W4/W6 — из 5.2; профиль и интервью — из раздела 2; опционы сотрудникам — нужно будет раскрыть в разделе 7.
- Образец Sand Capital: у них каждая роль описана отдельно и указан уровень формализации — у нас то же, но таблицей, плюс полномочия и показатели.

## Решить командой
- В 6.2 я разделил «двух sales / customer success» из 3.5 на одного продавца (подчиняется CEO) и одного специалиста по поддержке (подчиняется COO). Согласны?
- Лимиты в 6.3 (скидка до 20%, расходы до 5 000 / 20 000 PLN) и решающий голос CEO — наши допущения, их можно поменять.
- В 6.4 упомянуты опционы для сотрудников: тогда их нужно включить в систему мотивации в разделе 7.
