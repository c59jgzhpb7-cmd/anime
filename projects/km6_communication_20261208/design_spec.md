<!-- ppt-master-schema: design-spec/v1 -->
# КМ6 Басқарудағы коммуникация - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | km6_communication |
| Canvas Format | PPT 16:9 (1280×720) |
| Page Count | 18 |
| Primary Language | kk-KZ |
| Target Audience | КМ6 тобының студенттері мен оқытушы |
| Communication Intent | Басқарудағы коммуникация тақырыбын 5 бөлім бойынша толық түсіндіру |
| Desired Audience Outcome | Тыңдаушы ұғымдарды, жоспарлау кезеңдерін, аудитория сегменттеуін, стратегия мен хабарламаға қойылатын талаптарды және арна таңдауды ажырата алады |
| Core Message / Ask / Action | Коммуникация — басқарудың құралы: талдаудан бағалауға дейінгі жүйелі цикл |
| Delivery Context | Сабақта сөйлеу арқылы презентация ұсынылады, кейін оқуға да жарайды |
| Artifact Afterlife | Оқу материалы ретінде қайта қарауға жарайды |
| Reading Mode | balanced |
| Content Strategy | Balanced default: all source substance kept, no outside facts |
| Design Style | A. «Көк шеңбер»: navy and white, large circles and rings, curved navy blocks, icon medallions |
| AI Image Acquisition Path | not applicable (user chose free, no AI images; image source: none) |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | enabled — final Stage-2 proactive policy (default true) |
| Custom Animations | disabled — final Stage-2 proactive policy (default false) |
| Narration Audio | disabled — final Stage-2 proactive policy (default false) |
| Created Date | 2026-12-08 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 64 px |
| Content Area | x 64–1216, y 64–656 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode References**: instructional
- **Mode Behavior**: Teaching-led exposition: each topic opens with its concept, then decomposes into ordered parts (concept → purpose → types → forms; stages → organization → evaluation), sibling concepts get parallel structure, and facts and named models (Шеннон–Уивер, Лассуэлл, AIDA, 7C, Менделоу, RACI, Дафт–Ленгел) act as concrete anchors. Titles state what the page teaches.
- **Visual style**: custom
- **Visual Style References**: soft-rounded
- **Visual Style Behavior**: Reference-deck language: a deep navy field with large circle and curved blocks bleeding off the page edges, large navy and pale circles with rings and icon medallions in place of photos, numbered navy circle nodes, soft rounded pale cards on white, gentle shallow shadows, generous padding; Trebuchet MS titles, Calibri body; navy used confidently on covers and key fields, pale blue tints for card backing.
- **Theme**: Corporate-academic navy with circular motif (ring medallion, circle numerals, circle chapter marks) recurring on every page.
- **Tone**: Confident, clear, student-friendly.

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #FFFFFF | Page field |
| Secondary background | #E8EEF6 | Card backings, panels |
| Primary | #1F3A5F | Navy fields, titles, circle nodes |
| Accent | #9DB4D6 | Tints, rings, highlights on navy |
| Secondary accent | #3B5B8C | Mid-blue supporting shapes, secondary nodes |
| Body text | #1B2A41 | Body copy on light fields |
| Secondary text | #5B6B82 | Captions, annotations, footers |
| Divider | #C9D6E8 | Rules, borders, hairlines |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | Humanist geometric sans, bold | Trebuchet MS | Trebuchet MS | sans-serif |
| Body | Neutral humanist sans | Calibri | Calibri | sans-serif |

- **Title stack**: Trebuchet MS
- **Body stack**: Calibri

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 40 |
| Subtitle | 30 |
| Annotation | 18 |
| Footnote | 14 |
| Display | 64 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: Eye lands on the navy field or large circle, then the title, then parallel cards or numbered nodes.
- **Composition tendency**: Large navy shapes and circles bleed off an edge; content cards sit on white with pale tints; anchor pages are bold, dense pages use cards and numbered nodes.
- **Cross-page continuity**: Circle motif (large ring, icon medallion, numbered circle) recurs; navy corner shape varies position by page.
- **Spacing posture**: Variable by page rhythm; open on anchors, compact on dense pages.
- **Spacing anchors**: page margin 64, block gap 24, column gutter 24, corner radius 20, body leading 34.

## VI. Icon Usage Specification

- **Primary bundled library**: tabler-outline
- **Stroke Width**: 2

| Icon Path | Suitable Scenarios |
| --- | --- |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Image pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

## IX. Content Outline

### Part 0: Opening

#### Slide 01 - Cover

- **Audience move**: unaware → ready to follow a five-part tour of communication management
- **Relationships**: none
- **Composition**: Reference: large navy field on the left with a big ring and a circle medallion carrying «КМ6» bleeding off the edge, title block on the right.
- **Cover impact**: binding hook — «Басқарудағы коммуникация» with КМ6 · Бейсенбі tag; big circular medallion with «КМ6» as the cover motif.
- **Title**: Басқарудағы коммуникация
- **Core message**: Коммуникация — басқарудың жүйелі құралы
- **Content**: subtitle «Компания коммуникациясы: ұғым, жоспарлау, аудитория, стратегия және арналар» · tag «КМ6 · Бейсенбі»

#### Slide 02 - Жоспар

- **Audience move**: no map → knows the five topics and their order
- **Relationships**: order — topics 1→5
- **Composition**: Reference: navy panel with title, five numbered circle rows.
- **Title**: Жоспар
- **Core message**: Бес тақырып ұғымнан арна таңдауға дейін жүйелі өтеді
- **Content**: 01 Коммуникация ұғымы, мәні, мақсаты, міндеттері, түрлері, нысандары · 02 Кампанияны жоспарлау кезеңдері, процесті ұйымдастыру · 03 Мақсатты аудитория және сегменттеу · 04 Стратегия, хабарлама, талаптар · 05 Арналарды таңдау

### Part 1: Коммуникация ұғымы

#### Slide 03 - Коммуникация ұғымы және мәні

- **Audience move**: vague idea → can define communication and trace its model
- **Relationships**: order — Жіберуші → Кодтау → Арна → Декодтау → Алушы; contrast — шу/кері байланыс acts on the chain
- **Composition**: Reference: definition left, navy fact card right, five-node model strip across the bottom.
- **Title**: Коммуникация ұғымы және мәні
- **Core message**: Коммуникация — ақпарат, идея, эмоция алмасу процесі, ұйымның «жүйке жүйесі»
- **Content**: communicare — «ортақ ету, байланыстыру» · басқаруда барлық деңгейді біріктіреді · шешім, мотивация, үйлестіру, мәдениет · fact: басшылар уақытының 70–80%-ға дейін коммуникацияға жұмсайды · Шеннон–Уивер моделі (1948) with шу мен кері байланыс

#### Slide 04 - Мақсаты мен міндеттері

- **Audience move**: knows the term → knows what it is for and what it must do
- **Relationships**: parent — мақсат over міндеттер; membership — функциялар belong to мақсат
- **Composition**: Reference: navy goal card with a ring medallion and target icon, light card with five tasks.
- **Title**: Мақсаты мен міндеттері
- **Core message**: Мақсат — стратегияға жету; міндеттер оны бес бағытта жүзеге асырады
- **Content**: мақсат: стратегиялық мақсатқа жету үшін ішкі және сыртқы аудиториямен жүйелі ақпарат алмасу · функциялар: ақпараттық / ынталандырушы / бақылау / эмоцияны білдіру · міндеттер: хабардар ету / миссияны түсіндіру / үйлестіру / бедел қалыптастыру / кері байланыс және дағдарыс тәуекелі

#### Slide 05 - Коммуникация түрлері

- **Audience move**: one type in mind → four classification axes
- **Relationships**: contrast — within each axis the two poles
- **Composition**: Reference: 2×2 cards with icons.
- **Title**: Коммуникация түрлері
- **Core message**: Түрлер төрт белгі бойынша ажыратылады
- **Content**: ішкі/сыртқы · тік/көлденең · ресми/бейресми («жүзімдік» grapevine — жылдам) · вербалды/бейвербалды (дене тілі, ым-ишара, интонация)

#### Slide 06 - Коммуникация нысандары

- **Audience move**: knows types → can name eight forms and how to choose
- **Relationships**: membership — eight forms are parallel members
- **Composition**: Reference: 4×2 tile grid, navy rule line below.
- **Title**: Коммуникация нысандары
- **Core message**: Нысан хабарламаның күрделілігі мен аудитория көлеміне сай таңдалады
- **Content**: жиналыс / келіссөз / іскерлік хат / презентация / сұхбат / баспасөз релизі / интранет / іс-шара, тренинг · rule: күрделі мәселе — бетпе-бет, жалпы ақпарат — жаппай хабарландыру

### Part 2: Кампанияны жоспарлау

#### Slide 07 - Жоспарлау кезеңдері

- **Audience move**: no sequence → can recite six stages as a cycle
- **Relationships**: order — six stages 1→6; link — бағалау feeds next талдау
- **Composition**: Reference: chain of six numbered circles with the icon medallion anchoring the corner.
- **Title**: Жоспарлау кезеңдері
- **Core message**: Жоспарлау — талдаудан бағалауға дейінгі циклдік процесс
- **Content**: Талдау (SWOT, зерттеу) · Мақсат қою (SMART, KPI) · Аудитория (сегменттеу) · Стратегия (негізгі хабарлама) · Арналар мен бюджет · Іске асыру және бағалау

#### Slide 08 - Процесті ұйымдастыру

- **Audience move**: knows stages → knows who/when/how much, and the RACI roles
- **Relationships**: membership — four organization elements; parent — RACI belongs to рөлдер
- **Composition**: Reference: numbered list left, RACI card right with four letter circles.
- **Title**: Процесті ұйымдастыру
- **Core message**: Рөл, мерзім, ресурс және стандарт нақты бекітілсе, процесс басқарылады
- **Content**: рөлдер мен жауапкершілік · күнтізбелік жоспар · бюджет пен ресурс · бірыңғай стандарт · RACI: Responsible орындаушы / Accountable жауапты / Consulted кеңес беруші / Informed хабардар етілетін

#### Slide 09 - Тиімділікті бағалау

- **Audience move**: "did it work?" unanswered → three-level measurement
- **Relationships**: order — Output → Outcome → Impact, rising difficulty
- **Composition**: Reference: three ascending cards, navy darkest at the end.
- **Title**: Тиімділікті бағалау
- **Core message**: Тиімділік шығыстан әсерге дейін үш деңгейде өлшенеді
- **Content**: Шығыс (қамту, ашылу, қатысу) · Нәтиже (түсіну, көзқарас; сауалнама, фокус-топ, eNPS) · Әсер (мінез-құлық, бизнес көрсеткіші: сату, ұстап қалу, бедел)

### Part 3: Мақсатты аудитория және сегменттеу

#### Slide 10 - Мақсатты аудитория

- **Audience move**: "everyone" → internal vs external audiences and the stakeholder idea
- **Relationships**: contrast — ішкі vs сыртқы; membership — groups under each
- **Composition**: Reference: navy internal column, pale external column, ring medallion with users icon, fact bar.
- **Title**: Мақсатты аудитория
- **Core message**: Аудитория ішкі және сыртқы топтардан тұрады
- **Content**: ішкі: қызметкерлер / менеджмент / акционерлер / кәсіподақ · сыртқы: клиенттер / серіктестер / БАҚ және қоғам / мемлекеттік органдар, инвесторлар · fact: «стейкхолдер» ұғымы — Р. Фримен, 1984

#### Slide 11 - Сегменттеу белгілері

- **Audience move**: knows groups → can slice audience by four attributes
- **Relationships**: membership — four parallel attributes
- **Composition**: Reference: definition line then four icon cards.
- **Title**: Аудиторияны сегменттеу белгілері
- **Core message**: Сегменттеу ортақ қажеттілігі бар топқа жеке хабарлама дайындауға мүмкіндік береді
- **Content**: географиялық (аймақ, қала, филиал) · демографиялық (жасы, жынысы, білімі, лауазымы, стажы) · психографиялық (құндылық, өмір салты, мотивация) · мінез-құлықтық (ақпарат тұтыну әдеті, белсенділік, адалдық)

#### Slide 12 - Ықпал мен қызығушылық матрицасы

- **Audience move**: equal treatment → four stakeholder strategies
- **Relationships**: membership — four quadrants by ықпал × қызығушылық
- **Composition**: Reference: 2×2 matrix with axis labels and how-to list.
- **Title**: Ықпал мен қызығушылық матрицасы
- **Core message**: Стейкхолдердің орны жұмыс тәсілін анықтайды
- **Content**: жоғары/төмен → қанағаттандыру (реттеушілер) · жоғары/жоғары → тығыз жұмыс (басшылық, негізгі клиенттер) · төмен/төмен → бақылау · төмен/жоғары → хабардар ету (қызметкерлер, қоғамдастық) · А. Менделоу, 1991

### Part 4: Стратегия және хабарлама

#### Slide 13 - Коммуникациялық стратегия

- **Audience move**: knows audiences → can assemble a strategy from six components
- **Relationships**: membership — six components; link — Лассуэлл five questions map them
- **Composition**: Reference: definition, 3×2 component tiles, navy formula strip.
- **Title**: Коммуникациялық стратегия
- **Core message**: Стратегия кімге, не, қандай арна арқылы, қалай айтылатынын анықтайды
- **Content**: мақсат / аудитория / негізгі хабарлама / арналар мен құралдар / ресурс және мерзім / KPI мен бағалау · Лассуэлл (1948): Кім? Не айтады? Қандай арна арқылы? Кімге? Қандай әсермен?

#### Slide 14 - Хабарламаны әзірлеу: AIDA моделі

- **Audience move**: message by gut → four-step persuasion funnel
- **Relationships**: order — A → I → D → A narrowing funnel
- **Composition**: Reference: four narrowing bars with a meaning column.
- **Title**: Хабарламаны әзірлеу: AIDA моделі
- **Core message**: Хабарлама назардан әрекетке дейін төрт қадаммен құрылады
- **Content**: Назар (күшті бастама) / Қызығушылық (пайда, дәлел) / Қалау (эмоция, мысал) / Әрекет (нақты келесі қадам) · Э. Льюис, 1898

#### Slide 15 - Хабарламаға қойылатын талаптар

- **Audience move**: knows how to build → knows seven quality checks
- **Relationships**: membership — seven parallel requirements under the 7C rule
- **Composition**: Reference: navy rule tile plus seven requirement tiles.
- **Title**: Хабарламаға қойылатын талаптар
- **Core message**: 7C ережесі тиімді хабарламаның жеті талабын береді
- **Content**: сенімділік / мазмұн / анықтық / контекст / үздіксіздік / арна / аудитория мүмкіндігі (Каттлип, Сентер)

### Part 5: Арналарды таңдау

#### Slide 16 - Коммуникация арналарының түрлері

- **Audience move**: knows message → knows four channel families
- **Relationships**: membership — channels under four families
- **Composition**: Reference: four tall cards with icons.
- **Title**: Коммуникация арналарының түрлері
- **Core message**: Арналар жеке, ұйымдық, бұқаралық және цифрлық болып бөлінеді
- **Content**: жеке (кездесу, телефон, бейне) · ұйымдық (жиналыс, хабарландыру тақтасы, интранет) · бұқаралық (теледидар, радио, баспасөз, онлайн-БАҚ) · цифрлық (сайт, әлеуметтік желі, e-mail, мессенджер)

#### Slide 17 - Арнаны таңдау өлшемдері

- **Audience move**: choose by habit → six criteria and the richness ladder
- **Relationships**: order — арна байлығы бай → тар; membership — six criteria
- **Composition**: Reference: criteria list left, ladder of five bars right.
- **Title**: Арнаны таңдау өлшемдері
- **Core message**: Күрделі хабарлама бай арнамен жеткізіледі
- **Content**: аудитория арнасы / қамту / жылдамдық / құн / кері байланыс / күрделілік · Дафт, Ленгел 1986: бетпе-бет → бейне қоңырау → телефон → жеке хат, e-mail → жаппай хабарландыру

### Part 6: Closing

#### Slide 18 - Қорытынды

- **Audience move**: five topics → five takeaways and an open Q&A
- **Relationships**: order — takeaways 1→5
- **Composition**: Reference: navy page, five numbered takeaways, large pale circle carrying the thanks.
- **Closing impact**: binding takeaway — коммуникация басқарудың жүйелі циклі; ends with «Назарларыңызға рахмет!» and «Сұрақтарыңыз бар ма?»
- **Title**: Қорытынды
- **Core message**: Коммуникация — басқарудың негізгі құралы
- **Content**: 1 негізгі құрал / 2 талдаудан бағалауға цикл / 3 сегменттеу мен ықпал / 4 нақты, шынайы, бірізді хабарлама / 5 арнаны аудиторияға сай таңдау

## X. Speaker Notes Requirements

- **Generation**: enabled
- **Filename**: match each SVG filename under `notes/`
- **Content**: Kazakh speaking notes per slide that explain the slide with the analogy, signpost the next slide; facts only from the source file
- **Total duration**: about 25 minutes
- **Notes style**: conversational, educational
- **Presentation purpose**: Басқарудағы коммуникация тақырыбын 5 бөлім бойынша толық түсіндіру
