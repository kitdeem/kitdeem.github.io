import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Geometry, sceneFor, useMorph } from './geometry.jsx'

const copy = {
  ru: {
    write: 'Написать',
    mail: 'Почта',
    langLabel: 'Язык',
    ghost: 'ГРАФ',
    eyebrow: 'Data & Knowledge Architect',
    eyebrowSub: 'Ontologies · Domain Models · Probabilistic Reasoning',
    name: ['Дмитрий', 'Волокитин'],
    lede: 'Семь лет описываю предметные области формально: онтологии, математические и вероятностные модели, на которых держатся данные, сервисы и решения предприятия.',
    alt: 'Дмитрий Волокитин',
    factsLabel: 'Коротко',
    facts: [
      ['Сейчас', 'Директор по развитию'],
      ['Компания', 'Time & Space'],
      ['Город', 'Москва'],
      ['Формат', 'Релокация и удалёнка'],
    ],
    aboutKicker: 'О себе',
    aboutTitle: 'Чем занимаюсь',
    aboutLead: 'Архитектор моделей данных и знаний. Онтология задаёт понятия и связи предметной области, математическая модель задаёт её ограничения и цели, вероятностная модель показывает, насколько мы уверены в выводе. Вокруг этой модели строю архитектуру системы. Язык реализации для меня не принципиален: логика живёт в модели, а Python, TypeScript или SQL её только исполняют.',
    aboutPoints: [
      'Онтологии и графы знаний: ядро онтологии OSA, модель ИТ-ландшафта атомного холдинга от процессов до инфраструктуры, глоссарий оператора пространственных данных на 2640 документов, прототип онтологии распределительных сетей.',
      'Математические модели: MILP и CP-SAT для планирования производства с теневыми ценами ресурсов, байесовская оценка риска и пользы с неопределённостью для модели подбора.',
      'Данные и закономерности: метаданные, НСИ и классификаторы, интеграция записей разных систем в единый источник истины, извлечение фактов и утверждений из текста.',
      'Системная архитектура: модель в центре, сервисы, интеграции и LLM вокруг неё. Решения фиксирую в ADR, термины в глоссарии, чтобы модель читалась одинаково бизнесом и разработкой.',
      'Преподаю MBSE и онтологическое моделирование: больше 100 человек, среди них студенты старших курсов ведущих вузов РФ.',
    ],
    workKicker: 'Работа',
    workTitle: 'Опыт',
    workLead: 'Нажмите плитку, чтобы раскрыть, что именно делал в этой роли.',
    roles: [
      {
        id: 'director',
        index: '01',
        kicker: 'с ноября 2025',
        title: 'Директор по развитию',
        span: 'Time & Space',
        summary: 'Вывод OSA из внутреннего R&D в коммерческий B2B-продукт.',
        points: [
          'Перевожу внутреннюю R&D-платформу OSA в коммерческий продукт: стратегия выхода, профиль клиента, карты пути заказчика.',
          'Провожу интервью и воркшопы с бизнесом и ИТ заказчиков, по итогам веду бэклог инициатив.',
          'Дорожная карта онтологических активов для инфраструктуры и энергетики, приоритеты по эффекту, охвату и сложности.',
          'Бизнес-кейсы с расчётом эффекта и технические кейсы для enterprise-продаж.',
        ],
      },
      {
        id: 'ecoport',
        index: '02',
        kicker: 'сейчас',
        title: 'Технический директор',
        span: 'Ecoport / Rusecolog',
        summary: 'Архитектура цифрового контура: витрина, CMS, CRM и модель каталога.',
        points: [
          'Спроектировал цифровой контур направления с нуля: витрина, CMS на Strapi и CRM на Twenty связаны между собой. Обе системы поднял и поддерживаю.',
          'Модель каталога добавок и их сочетаний, на которой стоит витрина.',
          'Позиционирование направления и коммерческое предложение back-office для производителя добавок.',
        ],
      },
      {
        id: 'engineer',
        index: '03',
        kicker: '2020 - ноябрь 2025',
        title: 'Системный и knowledge-инженер',
        span: 'Time & Space',
        summary: 'Ядро онтологии OSA, модели данных заказчиков, архитектура интеграций, MBSE.',
        points: [
          'Системный и knowledge-инженер OSA: ядро онтологии, метамодели нотаций и сервисная архитектура для интеграции данных крупных заказчиков.',
          'Строил онтологические и информационные модели предметных областей заказчиков: ИТ-ландшафт, пространственные данные, распределительные сети.',
          'Модели данных в ERD и UML, контракты REST API в OpenAPI, обмен между сервисами через RabbitMQ, ролевая модель доступа.',
          'Собирал требования с заказчиками, писал спецификации и ТЗ, проверял реализацию. Онбордил новых аналитиков и ревьюил их модели.',
          'MVP графа знаний «Атлас образования»: граф понятий курса, собранный из учебного текста.',
          'Преподаю MBSE и онтологическое моделирование разным организациям. Обучил больше 100 человек, в том числе студентов старших курсов ведущих вузов РФ.',
          'Контур поставки: CI/CD на GitLab CI с приватными раннерами, корпоративный сайт компании.',
        ],
      },
    ],
    projectsKicker: 'Проекты',
    projectsTitle: 'Основные и актуальные проекты',
    projectsLead: 'В плитке короткая суть. Внутри модель, задача и стек.',
    projects: [
      {
        id: 'hub',
        index: '01',
        kicker: '2025-2026',
        title: 'OntoGraph Hub',
        summary: 'Графы знаний с LLM: импакт-анализ и поддержка решений.',
        body: [
          'Реестр графов знаний, просмотр графа и онтологии, импакт-анализ по связям и поддержка решений. LLM отвечает только по триплетам графа, а изменения графа, которые она предлагает, проходят проверку на сервере.',
          'Спроектировал архитектуру: граф остаётся источником истины, модель подключается как серверная, как своя модель пользователя через OpenAI-совместимый API или не подключается вовсе.',
        ],
        chips: ['граф знаний', 'онтология', 'RDF', 'GraphRAG', 'импакт-анализ', 'LLM'],
      },
      {
        id: 'osa',
        index: '02',
        kicker: 'с 2022',
        title: 'OSA',
        summary: 'LCNC-платформа, где предприятие описывает предметную область одной моделью. Реестр российского ПО №7147.',
        body: [
          'Занимаюсь ядром онтологии, метамоделями нотаций, семантической структурой данных, интеграцией графа знаний и архитектурой поставки.',
        ],
        chips: ['RDF / OWL', 'метамодели', 'граф знаний', 'MBSE', 'PostgreSQL'],
      },
      {
        id: 'matcher',
        index: '03',
        kicker: '2026',
        title: 'Вероятностная модель подбора',
        summary: 'Байесовская оценка риска и пользы с неопределённостью.',
        body: [
          'Модель подбора БАД и велнес-услуг. Риск и польза хранятся как бета-распределения: экспертное знание задаёт априорную оценку, уровень доказательности задаёт её вес в наблюдениях, исходы покупателей её обновляют.',
          'С порогом сравнивается верхняя граница риска, а не среднее, поэтому малоизученный вариант не проходит, пока не накопятся данные. Независимые причины риска сводятся через noisy-OR, доверие к признакам асимметрично в пользу осторожности. LLM только предлагает цели, а решение детерминировано и воспроизводимо по версии модели.',
          'Предметная область описана глоссарием и 13 ADR.',
        ],
        chips: ['байесовское обновление', 'Beta-распределение', 'noisy-OR', 'Монте-Карло', 'ADR', 'Python'],
      },
      {
        id: 'optiplan',
        index: '04',
        kicker: '2026',
        title: 'Планирование проката',
        summary: 'MILP и CP-SAT для производителя плоского проката.',
        body: [
          'Два уровня планирования за одним API. S&OP на месяцы: MILP решает, что, на каком стане и когда катать, с кампаниями, переналадками, лимитами слябов, складом и упущенными продажами. Затем LP решается заново, чтобы получить теневые цены: сколько стоит ещё один час стана или тонна слябов.',
          'Графикование на часы: CP-SAT строит последовательность заказов с переналадками, которые зависят от порядка. Каждая модель сравнивается с ручной эвристикой, а план проверяет независимый от модели оценщик. Сценарии: рост спроса, простой стана, дефицит слябов.',
        ],
        chips: ['MILP', 'LP и двойственность', 'CP-SAT', 'Pyomo', 'HiGHS', 'OR-Tools'],
      },
      {
        id: 'atlas',
        index: '05',
        kicker: 'MVP',
        title: 'Атлас образования',
        summary: 'Граф курса и понятий для методолога.',
        body: [
          'Из учебного текста собирается карта: понятия, фрагменты, связи термин-термин. Методолог правит граф, видит покрытие и получает рекомендации, где в курсе не хватает материала.',
          'Правки методолога лежат отдельным слоем поверх сырого выхода модели, поэтому граф можно пересобрать без потери ручной работы.',
        ],
        chips: ['граф понятий', 'извлечение терминов', 'анализ покрытия', 'Cytoscape.js'],
      },
      {
        id: 'msu',
        index: '06',
        kicker: '2025-2026',
        title: 'Образовательные продукты с вузами',
        summary: 'Совместные программы MBSE, программной и онтологической инженерии на OSA.',
        body: [
          'Вместе с ведущими вузами РФ подготовили программы цифровых навыков по модельно-ориентированной системной, программной и онтологической инженерии.',
          'Три продукта на OSA: методические основы MBSE, методические основы программной инженерии по SWEBOK V4, менеджмент риска кибербезопасности. В учебном году 2025/2026 вёл занятия у студентов старших курсов.',
          'Публикация на сайте Time & Space.',
        ],
        chips: ['MBSE', 'OSA', 'онтологии', 'вузы РФ'],
      },
      {
        id: 'claims',
        index: '07',
        kicker: 'R&D',
        title: 'Live Claim Validator',
        summary: 'Проверка сказанного по ходу разговора.',
        body: [
          'Живая речь режется на высказывания, из них достаются проверяемые утверждения. Фактические сверяются с источниками и возвращаются с цитатами. Выводные проверяются структурно, через разбор и NLI.',
          'Сессия показывает флаги и журнал событий пайплайна.',
        ],
        chips: ['NLP', 'извлечение утверждений', 'NLI', 'spaCy', 'проверка по источникам'],
      },
      {
        id: 'sem',
        index: '08',
        kicker: 'свой контур',
        title: 'sem-tools',
        summary: 'Контур управления семантикой и автоматизацией.',
        body: [
          'Control plane над Semantica и self-hosted n8n. Онтология, граф контекста, политики и решения, которые можно проследить. Шаги автоматизации пишут проверки политик обратно в граф.',
          'CLI, API и интерфейс со схемой графа и причинной цепочкой.',
        ],
        chips: ['онтология', 'граф контекста', 'политики', 'прослеживаемость', 'n8n'],
      },
    ],
    casesKicker: 'Внедрения',
    casesTitle: 'Внедрения',
    casesLead: 'Цифры из рабочих кейсов для поставок и продаж.',
    cases: [
      {
        id: 'rosatom',
        index: '01',
        kicker: 'Инфраструктура',
        title: 'ИТ-архитектура атомного холдинга',
        summary: 'Многослойная модель ландшафта на OSA для крупнейшего атомного холдинга. Поиск быстрее до 40%.',
        body: 'На OSA автоматизирован процесс управления ИТ-архитектурой и интеграцией для отраслевого ландшафта крупнейшего атомного холдинга. Модель идёт от бизнес-процессов до физической инфраструктуры: метамодель нотации, экземпляры, согласование целевой архитектуры, хранилище документации, справочники и аутентификация.',
        points: [
          'Поиск по ландшафту быстрее до 40%.',
          'Затраты на моделирование и на создание компонент за счёт переиспользования ниже до 10%.',
          'Единый источник по компонентам архитектуры. Решение сертифицировано ФСТЭК и работает в контурах с повышенными требованиями к безопасности.',
        ],
      },
      {
        id: 'spd',
        index: '02',
        kicker: 'Пространственные данные',
        title: 'База знаний СПД',
        summary: 'Глоссарий оператора пространственных данных: около 2640 документов.',
        body: 'Методология и глоссарий для оператора национальной системы пространственных данных. Документы, модели, сервисы и классификаторы опираются на один понятийный аппарат. В базе порядка 2640 документов, из них в 2025 году создано около 450 и актуализировано около 200.',
        points: [
          'Актуализация терминов под новые редакции НПА и стандартов, разделы по ГИС, метаданным, сервисам и онтологиям.',
          'Связи термина с документами, процессами, классификаторами и моделями данных.',
          'Основа онтологического ядра: термин связан с сущностью цифрового продукта.',
        ],
      },
      {
        id: 'energy',
        index: '03',
        kicker: 'Энергетика',
        title: 'Сети и подготовка инженеров',
        summary: 'MBSE для 60+ инженеров и модель распределительных сетей.',
        body: 'Программа MBSE, которую я спроектировал и провёл, для 60+ инженеров. Рядом отраслевой трек по моделированию распределительных сетей вместе с отраслевым университетом и производителем электрооборудования: два набора, больше 400 заявок, около 150 выпускников. Компетенции передавались в вуз и в орган государственной экспертизы.',
        points: [
          'Трек от курса по цифровому моделированию сетей до отраслевой практики.',
          'НИОКР для крупной гидрогенерирующей компании: прототип онтологической модели распределительных сетей и объектов локальной энергетики, со стыковкой к ТОиР, СК-11, ГИС и телеметрии.',
        ],
      },
    ],
    skillsKicker: 'Навыки',
    skillsTitle: 'Мои умения',
    skills: [
      {
        id: 'owl',
        index: '01',
        title: 'Онтологии и семантика',
        summary: 'RDF, OWL, Semantic Web, метамодели.',
        body: 'Онтологическое моделирование предметных областей: классы, свойства, ограничения, правила согласованности. RDF и OWL, Turtle, rdflib, Semantic Web. Метамодели нотаций и онтологическое ядро платформы, на котором заказчики строят свои модели.',
      },
      {
        id: 'kg',
        index: '02',
        title: 'Графы знаний',
        summary: 'Схема графа, импакт-анализ, связи доменов.',
        body: 'Проектирование схемы графа и его наполнение из документов и систем. Связи термина с документами, процессами, классификаторами и моделями данных. Импакт-анализ по связям, граф контекста и прослеживаемость решений, визуализация графа.',
      },
      {
        id: 'domain',
        index: '03',
        title: 'Модели предметных областей',
        summary: 'Концептуальные и логические модели, MBSE, DDD.',
        body: 'Формальное описание предметной области от понятий до ограничений. Концептуальные и логические модели данных, ERD, UML, SysML, MBSE. Единый язык с бизнесом через глоссарий, архитектурные решения в ADR. Модели ИТ-ландшафта, пространственных данных, энергосетей, производства и ритейла.',
      },
      {
        id: 'prob',
        index: '04',
        title: 'Вероятностные модели',
        summary: 'Байесовское обновление, неопределённость, решения по порогу.',
        body: 'Байесовские модели: априорная оценка из экспертного знания, обновление по наблюдениям, бета-биномиальная модель. Интервалы неопределённости через Монте-Карло, комбинация причин через noisy-OR, решения по верхней границе риска. Воспроизводимый расчёт по версии модели.',
      },
      {
        id: 'opt',
        index: '05',
        title: 'Математическая оптимизация',
        summary: 'MILP, LP, CP-SAT, теневые цены.',
        body: 'Постановка задачи как модели: переменные, ограничения, целевая функция. MILP и LP, двойственность и теневые цены ресурсов, программирование в ограничениях на CP-SAT. Pyomo, HiGHS, OR-Tools. Сравнение с эвристикой, независимая оценка плана, сценарии и стресс-тесты.',
      },
      {
        id: 'data',
        index: '06',
        title: 'Данные и закономерности',
        summary: 'Метаданные, НСИ, интеграция, извлечение фактов.',
        body: 'Метаданные и каталоги: бизнес-глоссарии, НСИ, классификаторы. Интеграция записей разных систем в единый источник истины. SQL и PostgreSQL. Извлечение понятий, фактов и утверждений из текста: NLP-пайплайны, spaCy, NLI, проверка по источникам.',
      },
      {
        id: 'arch',
        index: '07',
        title: 'Системная архитектура',
        summary: 'Модель в центре, язык реализации вторичен.',
        body: 'Строю систему вокруг модели: сервисы, интеграции и интерфейсы её исполняют, а не дублируют. Контракты REST API в OpenAPI, обмен через RabbitMQ, ролевая модель доступа, требования и спецификации, Docker и CI/CD. Язык не принципиален: работал на Python, TypeScript и SQL, остальное беру под задачу.',
      },
      {
        id: 'nn',
        index: '08',
        title: 'LLM поверх модели',
        summary: 'GraphRAG, ответы со ссылкой на факт.',
        body: 'LLM-ассистенты и агенты, которые опираются на граф знаний: RAG и GraphRAG, сборка контекста из онтологии, проверка ответа по источнику. Модель остаётся источником решения, LLM предлагает и объясняет. Политики и рабочие процессы на n8n.',
      },
      {
        id: 'product',
        index: '09',
        title: 'Продукт',
        summary: 'Discovery, дорожная карта, бизнес-кейсы.',
        body: 'Вывод R&D в B2B: интервью и воркшопы, профиль клиента, путь заказчика, дорожная карта и бэклог. Пилоты и PoC до внедрения, бизнес-кейсы с расчётом эффекта.',
      },
    ],
    eduKicker: 'Образование',
    eduTitle: 'МИСИС',
    eduDegree: 'Бакалавр, материаловедение и технологии материалов',
    eduPlace: 'Национальный исследовательский технологический университет, Москва, 2017-2021',
    eduLang: 'Русский родной. Английский C1+. Китайский A1.',
    webKicker: 'Связи',
    webTitle: 'Связи между умениями',
    webLead: 'Нить соединяет навыки, которые работают в одной задаче. Наверху модели, внизу то, чем они исполняются. Наведите на узел, чтобы увидеть его связи.',
    closeTitle: 'Связаться со мной',
    closeLead: 'Москва. Открыт к релокации и удалённой работе.',
    title: 'Дмитрий Волокитин, архитектор моделей данных и знаний',
  },
  en: {
    write: 'Contact',
    mail: 'Email',
    langLabel: 'Language',
    ghost: 'GRAPH',
    eyebrow: 'Data & Knowledge Architect',
    eyebrowSub: 'Ontologies · Domain Models · Probabilistic Reasoning',
    name: ['Dmitrii', 'Volokitin'],
    lede: 'For seven years I have been describing domains formally: ontologies, mathematical and probabilistic models that an enterprise\'s data, services, and decisions rest on.',
    alt: 'Dmitrii Volokitin',
    factsLabel: 'In short',
    facts: [
      ['Now', 'Development Director'],
      ['Company', 'Time & Space'],
      ['City', 'Moscow'],
      ['Format', 'Relocation and remote'],
    ],
    aboutKicker: 'About',
    aboutTitle: 'What I do',
    aboutLead: 'Architect of data and knowledge models. The ontology sets the concepts and links of a domain, the mathematical model sets its constraints and goals, and the probabilistic model shows how sure we are of a conclusion. I build the system architecture around that model. The implementation language does not matter much to me: the logic lives in the model, and Python, TypeScript, or SQL only run it.',
    aboutPoints: [
      'Ontologies and knowledge graphs: the OSA ontology core, an IT landscape model for a nuclear holding from processes down to infrastructure, a 2,640-document glossary for a spatial data operator, and a prototype ontology of distribution networks.',
      'Mathematical models: MILP and CP-SAT for production planning with shadow prices of resources, and Bayesian estimates of risk and benefit with uncertainty for a recommendation model.',
      'Data and patterns: metadata, reference data, and classifiers, records from different systems joined into one source of truth, and facts and claims pulled from text.',
      'Systems architecture: the model in the center, with services, integrations, and LLMs around it. I record decisions in ADRs and terms in a glossary, so business and engineering read the model the same way.',
      'I teach MBSE and ontology modeling: more than 100 people, including senior students at leading Russian universities.',
    ],
    workKicker: 'Work',
    workTitle: 'Experience',
    workLead: 'Open a tile to see what the role actually included.',
    roles: [
      {
        id: 'director',
        index: '01',
        kicker: 'since November 2025',
        title: 'Development Director',
        span: 'Time & Space',
        summary: 'Turned OSA from an internal R&D asset into a commercial B2B product.',
        points: [
          'Moving the internal OSA platform into a commercial product: go-to-market, client profile, and customer journey maps.',
          'I run interviews and workshops with client business and IT teams and keep the initiative backlog from them.',
          'Roadmap of ontology assets for infrastructure and energy, prioritized by impact, reach, and effort.',
          'Business cases with the expected effect, and technical cases for enterprise sales.',
        ],
      },
      {
        id: 'ecoport',
        index: '02',
        kicker: 'now',
        title: 'Technical Director',
        span: 'Ecoport / Rusecolog',
        summary: 'Architecture of the digital stack: storefront, CMS, CRM, and the catalog model.',
        points: [
          'Designed the digital stack of this line from scratch: the storefront, a Strapi CMS, and a Twenty CRM are connected. I set both systems up and I maintain them.',
          'The model of the supplement catalog and its combinations that the storefront runs on.',
          'Positioning of the line and a back-office proposal for a supplement maker.',
        ],
      },
      {
        id: 'engineer',
        index: '03',
        kicker: '2020 - November 2025',
        title: 'Systems and knowledge engineer',
        span: 'Time & Space',
        summary: 'The OSA ontology core, client data models, integration architecture, and MBSE.',
        points: [
          'Systems and knowledge engineer on OSA: the ontology core, notation metamodels, and the service architecture used to integrate data for large clients.',
          'Built ontology and information models of client domains: IT landscape, spatial data, and distribution networks.',
          'Data models in ERD and UML, REST API contracts in OpenAPI, service exchange over RabbitMQ, and the access role model.',
          'Gathered requirements with clients, wrote specifications, and checked the result. Onboarded new analysts and reviewed their models.',
          'The Education Atlas knowledge-graph MVP: a concept graph of a course built from the teaching text.',
          'I teach MBSE and ontology modeling for different organizations. More than 100 people, including senior students at leading Russian universities.',
          'Delivery: CI/CD on GitLab CI with private runners, and the company site.',
        ],
      },
    ],
    projectsKicker: 'Projects',
    projectsTitle: 'Main and current projects',
    projectsLead: 'The tile keeps the point. Inside are the model, the job, and the stack.',
    projects: [
      {
        id: 'hub',
        index: '01',
        kicker: '2025-2026',
        title: 'OntoGraph Hub',
        summary: 'Knowledge graphs with LLMs: impact analysis and decision support.',
        body: [
          'A registry of knowledge graphs, a graph and ontology viewer, impact analysis along the links, and decision support. The LLM answers only from the graph triples, and the graph changes it suggests are checked on the server.',
          'I designed the architecture: the graph stays the source of truth, and the model plugs in as a server model, the user\'s own model over an OpenAI-compatible API, or not at all.',
        ],
        chips: ['knowledge graph', 'ontology', 'RDF', 'GraphRAG', 'impact analysis', 'LLM'],
      },
      {
        id: 'osa',
        index: '02',
        kicker: 'since 2022',
        title: 'OSA',
        summary: 'An LCNC platform where a company describes its domain as one model. Listed in the Russian software registry, no. 7147.',
        body: [
          'I work on the ontology core, notation metamodels, the semantic data structure, knowledge-graph integration, and delivery architecture.',
        ],
        chips: ['RDF / OWL', 'metamodels', 'knowledge graph', 'MBSE', 'PostgreSQL'],
      },
      {
        id: 'matcher',
        index: '03',
        kicker: '2026',
        title: 'Probabilistic recommendation model',
        summary: 'Bayesian estimates of risk and benefit with uncertainty.',
        body: [
          'A model that recommends supplements and wellness services. Risk and benefit are stored as beta distributions: expert knowledge sets the prior, the level of evidence sets how many observations it is worth, and customer outcomes update it.',
          'The threshold is compared with the upper bound of risk, not the mean, so a little-studied option does not pass until data builds up. Independent causes of risk combine through noisy-OR, and trust in a signal is asymmetric, leaning toward caution. The LLM only suggests goals; the decision is deterministic and reproducible from the model version.',
          'The domain is described by a glossary and 13 ADRs.',
        ],
        chips: ['Bayesian updating', 'Beta distribution', 'noisy-OR', 'Monte Carlo', 'ADR', 'Python'],
      },
      {
        id: 'optiplan',
        index: '04',
        kicker: '2026',
        title: 'Rolling mill planning',
        summary: 'MILP and CP-SAT for a flat-rolled steel maker.',
        body: [
          'Two planning levels behind one API. S&OP over months: a MILP decides what to roll, on which mill, and when, with campaigns, changeovers, slab limits, stock, and lost sales. Then the LP is solved again to get shadow prices: what one more mill hour or one more tonne of slabs is worth.',
          'Scheduling over hours: CP-SAT builds the order sequence with changeovers that depend on the order. Each model is compared with a manual heuristic, and a model-independent evaluator checks the plan. Scenarios: demand growth, a mill outage, a slab shortage.',
        ],
        chips: ['MILP', 'LP and duality', 'CP-SAT', 'Pyomo', 'HiGHS', 'OR-Tools'],
      },
      {
        id: 'atlas',
        index: '05',
        kicker: 'MVP',
        title: 'Education Atlas',
        summary: 'A course and concept graph for an instructional designer.',
        body: [
          'A teaching text becomes a map: concepts, fragments, term-to-term links. The designer edits the graph, sees coverage, and gets recommendations where the course is thin.',
          'Designer edits sit in a separate layer on top of the raw model output, so the graph can be rebuilt without losing manual work.',
        ],
        chips: ['concept graph', 'term extraction', 'coverage analysis', 'Cytoscape.js'],
      },
      {
        id: 'msu',
        index: '06',
        kicker: '2025-2026',
        title: 'Educational products with universities',
        summary: 'Joint programs in MBSE, software engineering, and ontology engineering on OSA.',
        body: [
          'With leading Russian universities we prepared digital-skill programs in model-based systems, software, and ontology engineering.',
          'Three products on OSA: methodological foundations of MBSE, methodological foundations of software engineering from SWEBOK V4, and cybersecurity risk management. In the 2025/2026 academic year I taught senior students.',
          'Publication on the Time & Space site.',
        ],
        chips: ['MBSE', 'OSA', 'ontologies', 'Russian universities'],
      },
      {
        id: 'claims',
        index: '07',
        kicker: 'R&D',
        title: 'Live Claim Validator',
        summary: 'Checking what is said while the conversation is still going.',
        body: [
          'Live speech is split into utterances, and checkable claims are pulled out of them. Factual claims are checked against sources and returned with citations. Inferential claims are checked structurally, through parsing and NLI.',
          'The session shows flags and a log of pipeline events.',
        ],
        chips: ['NLP', 'claim extraction', 'NLI', 'spaCy', 'source checking'],
      },
      {
        id: 'sem',
        index: '08',
        kicker: 'own loop',
        title: 'sem-tools',
        summary: 'A control loop for semantics and automation.',
        body: [
          'A control plane over Semantica and self-hosted n8n. Ontology, context graph, policies, and decisions that can be traced. Automation steps write policy checks back into the graph.',
          'CLI, API, and an interface with the graph and the causal chain.',
        ],
        chips: ['ontology', 'context graph', 'policies', 'traceability', 'n8n'],
      },
    ],
    casesKicker: 'Deployments',
    casesTitle: 'Deployments',
    casesLead: 'Figures from working cases prepared for delivery and sales.',
    cases: [
      {
        id: 'rosatom',
        index: '01',
        kicker: 'Infrastructure',
        title: 'IT architecture of a nuclear holding',
        summary: 'A layered landscape model on OSA for the largest nuclear holding. Search up to 40% faster.',
        body: 'OSA automated IT architecture and integration management for the industry landscape of the largest nuclear holding. The model runs from business processes to physical infrastructure: notation metamodel, instances, approval of the target architecture, document storage, directories, and authentication.',
        points: [
          'Search across the landscape is up to 40% faster.',
          'The cost of modeling and of building components through reuse is up to 10% lower.',
          'One source for architecture components. The solution is certified and runs in environments with raised security requirements.',
        ],
      },
      {
        id: 'spd',
        index: '02',
        kicker: 'Spatial data',
        title: 'Spatial data knowledge base',
        summary: 'A glossary for a spatial-data operator: about 2,640 documents.',
        body: 'Methodology and a glossary for the operator of a national spatial data system. Documents, models, services, and classifiers rest on one vocabulary. The base holds about 2,640 documents. In 2025 about 450 were created and about 200 were updated.',
        points: [
          'Terms updated to new regulations and standards, with sections for GIS, metadata, services, and ontologies.',
          'Links from a term to documents, processes, classifiers, and data models.',
          'The core of the ontology: a term is tied to the entity of a digital product.',
        ],
      },
      {
        id: 'energy',
        index: '03',
        kicker: 'Energy',
        title: 'Networks and engineer training',
        summary: 'MBSE for 60+ engineers and a model of distribution networks.',
        body: 'An MBSE program I designed and taught, for 60+ engineers. Beside it, an industry track on modeling distribution networks, with an industry university and an electrical-equipment maker: two cohorts, more than 400 applications, about 150 graduates. The practice was passed on to a university and to a state expert review body.',
        points: [
          'A track from a course on digital network modeling to industry practice.',
          'R&D for a major hydropower company: a prototype ontology of distribution networks and local energy assets, joined to maintenance, SCADA, GIS, and telemetry.',
        ],
      },
    ],
    skillsKicker: 'Skills',
    skillsTitle: 'My skills',
    skills: [
      {
        id: 'owl',
        index: '01',
        title: 'Ontologies and semantics',
        summary: 'RDF, OWL, the Semantic Web, metamodels.',
        body: 'Ontology modeling of domains: classes, properties, restrictions, and consistency rules. RDF and OWL, Turtle, rdflib, the Semantic Web. Notation metamodels and the ontology core of a platform that clients build their own models on.',
      },
      {
        id: 'kg',
        index: '02',
        title: 'Knowledge graphs',
        summary: 'Graph schema, impact analysis, links across domains.',
        body: 'Designing the graph schema and filling it from documents and systems. Links from a term to documents, processes, classifiers, and data models. Impact analysis along the links, context graphs and traceable decisions, graph visualization.',
      },
      {
        id: 'domain',
        index: '03',
        title: 'Domain models',
        summary: 'Conceptual and logical models, MBSE, DDD.',
        body: 'A formal description of a domain from concepts to constraints. Conceptual and logical data models, ERD, UML, SysML, MBSE. One language with the business through a glossary, architecture decisions in ADRs. Models of IT landscapes, spatial data, power networks, manufacturing, and retail.',
      },
      {
        id: 'prob',
        index: '04',
        title: 'Probabilistic models',
        summary: 'Bayesian updating, uncertainty, threshold decisions.',
        body: 'Bayesian models: a prior from expert knowledge, updates from observations, the beta-binomial model. Uncertainty intervals through Monte Carlo, causes combined through noisy-OR, decisions on the upper bound of risk. Reproducible results from a model version.',
      },
      {
        id: 'opt',
        index: '05',
        title: 'Mathematical optimization',
        summary: 'MILP, LP, CP-SAT, shadow prices.',
        body: 'Stating a problem as a model: variables, constraints, and an objective. MILP and LP, duality and shadow prices of resources, constraint programming with CP-SAT. Pyomo, HiGHS, OR-Tools. Comparison with a heuristic, independent plan evaluation, scenarios, and stress tests.',
      },
      {
        id: 'data',
        index: '06',
        title: 'Data and patterns',
        summary: 'Metadata, reference data, integration, fact extraction.',
        body: 'Metadata and catalogs: business glossaries, reference data, classifiers. Records from different systems joined into one source of truth. SQL and PostgreSQL. Concepts, facts, and claims pulled from text: NLP pipelines, spaCy, NLI, checking against sources.',
      },
      {
        id: 'arch',
        index: '07',
        title: 'Systems architecture',
        summary: 'The model in the center, the language second.',
        body: 'I build the system around the model: services, integrations, and interfaces run it rather than duplicate it. REST API contracts in OpenAPI, exchange over RabbitMQ, access role models, requirements and specifications, Docker and CI/CD. The language is not the point: I have worked in Python, TypeScript, and SQL, and I pick up others for the job.',
      },
      {
        id: 'nn',
        index: '08',
        title: 'LLMs on top of the model',
        summary: 'GraphRAG, answers that point to the fact.',
        body: 'LLM assistants and agents grounded in a knowledge graph: RAG and GraphRAG, context assembled from the ontology, answers checked against the source. The model stays the source of the decision; the LLM suggests and explains. Policies and n8n workflows.',
      },
      {
        id: 'product',
        index: '09',
        title: 'Product',
        summary: 'Discovery, roadmap, business cases.',
        body: 'Taking R&D into B2B: interviews and workshops, client profile, customer journey, roadmap, and backlog. Pilots and PoCs through to rollout, business cases with the expected effect.',
      },
    ],
    eduKicker: 'Education',
    eduTitle: 'MISIS',
    eduDegree: 'B.Sc., Materials Science and Materials Technology',
    eduPlace: 'National University of Science and Technology, Moscow, 2017-2021',
    eduLang: 'Russian, native. English, C1+. Chinese, A1.',
    webKicker: 'Links',
    webTitle: 'How the skills connect',
    webLead: 'A thread joins skills that work on the same job. Models sit at the top, and what runs them sits at the bottom. Hover a node to see its links.',
    closeTitle: 'Contact me',
    closeLead: 'Moscow. Open to relocation and remote work.',
    title: 'Dmitrii Volokitin, data and knowledge architect',
  },
}

const chrome = {
  ru: {
    roleA: 'Архитектор',
    roleB: 'моделей',
    cardBio: 'Семь лет описываю предметные области формально: онтологии, математические и вероятностные модели.',
    stats: [
      ['+7', 'лет', 'моделей'],
      ['8', 'основных', 'проектов'],
      ['3', 'рабочих', 'внедрения'],
    ],
    tileA: 'Онтологии, графы знаний, MBSE',
    tileB: 'MILP, Bayes, LLM, Python',
    nav: [
      ['top', 'Главная'],
      ['about', 'О себе'],
      ['projects', 'Проекты'],
      ['work', 'Опыт'],
      ['skills', 'Умения'],
      ['contact', 'Контакт'],
    ],
    slides: [
      ['top', 'Главная'],
      ['about', 'О себе'],
      ['projects', 'Проекты'],
      ['work', 'Опыт'],
      ['cases', 'Внедрения'],
      ['skills', 'Умения'],
      ['edu', 'Образование'],
      ['contact', 'Контакт'],
    ],
    prev: 'Назад',
    next: 'Дальше',
    aboutA: 'О себе',
    aboutB: 'подробнее',
    projectsA: 'Основные',
    projectsB: 'проекты',
    workA: 'Опыт',
    workB: 'работы',
    casesA: 'Рабочие',
    casesB: 'внедрения',
    skillsA: 'Мои',
    skillsB: 'умения',
    eduA: 'Образование',
    eduB: 'и языки',
    closeA: 'Давайте',
    closeB: 'работать вместе',
    more: 'Открыть',
    less: 'Скрыть',
    closeDetail: 'Закрыть',
    mailLabel: 'Почта',
    phoneLabel: 'Telegram',
    placeLabel: 'Город',
    linkedinLabel: 'LinkedIn',
    roleLabel: 'Сейчас',
    eduLabel: 'Образование',
    langSkillLabel: 'Языки',
    write: 'Написать',
    homeLabel: 'На главную',
  },
  en: {
    roleA: 'Data',
    roleB: 'architect',
    cardBio: 'For seven years I have been describing domains formally: ontologies, mathematical and probabilistic models.',
    stats: [
      ['+7', 'years of', 'models'],
      ['8', 'main', 'projects'],
      ['3', 'working', 'deployments'],
    ],
    tileA: 'Ontologies, knowledge graphs, MBSE',
    tileB: 'MILP, Bayes, LLM, Python',
    nav: [
      ['top', 'Home'],
      ['about', 'About'],
      ['projects', 'Projects'],
      ['work', 'Experience'],
      ['skills', 'Skills'],
      ['contact', 'Contact'],
    ],
    slides: [
      ['top', 'Home'],
      ['about', 'About'],
      ['projects', 'Projects'],
      ['work', 'Experience'],
      ['cases', 'Deployments'],
      ['skills', 'Skills'],
      ['edu', 'Education'],
      ['contact', 'Contact'],
    ],
    prev: 'Back',
    next: 'Next',
    aboutA: 'About',
    aboutB: 'the work',
    projectsA: 'Main',
    projectsB: 'projects',
    workA: 'Work',
    workB: 'experience',
    casesA: 'Working',
    casesB: 'deployments',
    skillsA: 'My',
    skillsB: 'skills',
    eduA: 'Education',
    eduB: 'and languages',
    closeA: "Let's",
    closeB: 'work together',
    more: 'Open',
    less: 'Hide',
    closeDetail: 'Close',
    mailLabel: 'Email',
    phoneLabel: 'Telegram',
    placeLabel: 'City',
    linkedinLabel: 'LinkedIn',
    roleLabel: 'Now',
    eduLabel: 'Education',
    langSkillLabel: 'Languages',
    write: 'Write',
    homeLabel: 'Home',
  },
}

function Icon({ name }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'arrow') {
    return <svg {...common}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
  }
  if (name === 'go') {
    return <svg {...common} width="16" height="16"><path d="M7 17 17 7" /><path d="M9 7h8v8" /></svg>
  }
  return null
}

function Logo() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <rect className="logo-a" x="1.5" y="7" width="16.5" height="16.5" />
      <circle className="logo-b" cx="25.2" cy="12.2" r="8.2" />
      <polygon className="logo-c" points="7.2,34.2 21.4,17.6 33.4,34.2" />
    </svg>
  )
}

function clipFromRect(board, rect) {
  return `inset(${rect.top - board.top}px ${board.right - rect.right}px ${board.bottom - rect.bottom}px ${rect.left - board.left}px)`
}

function layoutRect(el) {
  const prev = el.style.transform
  el.style.transform = 'none'
  const rect = el.getBoundingClientRect()
  el.style.transform = prev
  return rect
}

function textShift(fromEl, toEl) {
  if (!fromEl || !toEl) return null
  const from = fromEl.getBoundingClientRect()
  const to = layoutRect(toEl)
  const fromSize = parseFloat(getComputedStyle(fromEl).fontSize)
  const toSize = parseFloat(getComputedStyle(toEl).fontSize)
  return {
    dx: from.left - to.left,
    dy: from.top - to.top,
    scale: toSize ? fromSize / toSize : 1,
  }
}

function shiftTransform(shift) {
  if (!shift) return 'translate(0px, 0px) scale(1)'
  return `translate(${shift.dx}px, ${shift.dy}px) scale(${shift.scale})`
}

function ExpandBoard({ items, openId, onOpen, onClose, reduce, closeLabel, className, itemClass, panelClass, renderItem, renderDetail }) {
  const boardRef = useRef(null)
  const panelRef = useRef(null)
  const originRef = useRef(null)
  const originElRef = useRef(null)
  const animRef = useRef(null)
  const textAnimsRef = useRef([])
  const closingRef = useRef(false)
  const [closing, setClosing] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const openItem = items.find((item) => item.id === openId)

  const playClip = (fromClip, toClip, done) => {
    const panel = panelRef.current
    if (!panel || reduce) {
      done?.()
      return
    }
    animRef.current?.cancel()
    panel.style.clipPath = fromClip
    const anim = panel.animate(
      [{ clipPath: fromClip }, { clipPath: toClip }],
      { duration: 480, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'forwards' },
    )
    animRef.current = anim
    anim.onfinish = () => {
      panel.style.clipPath = toClip
      anim.cancel()
      animRef.current = null
      done?.()
    }
  }

  const playShifts = (pairs) => {
    if (reduce) return
    textAnimsRef.current.forEach((anim) => {
      const el = anim.effect?.target
      if (el) el.style.transform = getComputedStyle(el).transform
      anim.cancel()
    })
    textAnimsRef.current = []
    pairs.forEach(({ el, from, to }) => {
      el.style.transformOrigin = '0 0'
      el.style.transform = from
      const anim = el.animate(
        [{ transform: from }, { transform: to }],
        { duration: 480, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'forwards' },
      )
      textAnimsRef.current.push(anim)
      anim.onfinish = () => {
        el.style.transform = to
        anim.cancel()
        textAnimsRef.current = textAnimsRef.current.filter((item) => item !== anim)
      }
    })
  }

  const openShifts = () => {
    const origin = originElRef.current
    const panel = panelRef.current
    const title = textShift(origin?.querySelector('strong'), panel?.querySelector('h3'))
    const summary = textShift(origin?.querySelector('em'), panel?.querySelector('.project-summary'))
    const pairs = []
    if (title) pairs.push({ el: panel.querySelector('h3'), from: shiftTransform(title), to: 'translate(0px, 0px) scale(1)' })
    if (summary) pairs.push({ el: panel.querySelector('.project-summary'), from: shiftTransform(summary), to: 'translate(0px, 0px) scale(1)' })
    playShifts(pairs)
  }

  const closeShifts = () => {
    const origin = originElRef.current
    const panel = panelRef.current
    const titleEl = panel?.querySelector('h3')
    const summaryEl = panel?.querySelector('.project-summary')
    const title = textShift(origin?.querySelector('strong'), titleEl)
    const summary = textShift(origin?.querySelector('em'), summaryEl)
    const pairs = []
    if (title && titleEl) {
      const current = getComputedStyle(titleEl).transform
      pairs.push({ el: titleEl, from: current === 'none' ? 'translate(0px, 0px) scale(1)' : current, to: shiftTransform(title) })
    }
    if (summary && summaryEl) {
      const current = getComputedStyle(summaryEl).transform
      pairs.push({ el: summaryEl, from: current === 'none' ? 'translate(0px, 0px) scale(1)' : current, to: shiftTransform(summary) })
    }
    playShifts(pairs)
  }

  useLayoutEffect(() => {
    if (!openId || closingRef.current || !panelRef.current || !originRef.current || !boardRef.current) return undefined
    const board = boardRef.current.getBoundingClientRect()
    playClip(clipFromRect(board, originRef.current), 'inset(0px)')
    openShifts()
    setRevealed(false)
    const frame = requestAnimationFrame(() => setRevealed(true))
    return () => cancelAnimationFrame(frame)
  }, [openId, reduce])

  const close = () => {
    if (closingRef.current) return
    if (!panelRef.current || !originRef.current || !boardRef.current || reduce) {
      onClose()
      return
    }
    closingRef.current = true
    setClosing(true)
    setRevealed(false)
    const board = boardRef.current.getBoundingClientRect()
    const current = getComputedStyle(panelRef.current).clipPath
    playClip(!current || current === 'none' ? 'inset(0px)' : current, clipFromRect(board, originRef.current), () => {
      closingRef.current = false
      setClosing(false)
      onClose()
    })
    closeShifts()
  }

  useEffect(() => {
    if (!openId) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div ref={boardRef} className={`expand-board${openId ? ' is-open' : ''}${closing ? ' is-closing' : ''}${revealed ? ' is-revealed' : ''}${className ? ` ${className}` : ''}`}>
      <div className="expand-grid">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={itemClass(item)}
            aria-expanded={openId === item.id}
            onClick={(event) => {
              originRef.current = event.currentTarget.getBoundingClientRect()
              originElRef.current = event.currentTarget
              onOpen(item.id)
            }}
          >
            {renderItem(item)}
          </button>
        ))}
      </div>
      {openItem ? (
        <article
          ref={panelRef}
          className={`expand-panel ${panelClass ? panelClass(openItem) : ''}`}
          role="button"
          tabIndex={0}
          aria-label={closeLabel}
          onClick={close}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              close()
            }
          }}
        >
          <div className="expand-panel-body">
            {renderDetail(openItem)}
          </div>
        </article>
      ) : null}
    </div>
  )
}

function slideFromHash() {
  const id = window.location.hash.replace('#', '')
  return id || 'top'
}

function Page({ text, lang, setLang }) {
  const ui = chrome[lang]
  const ids = ui.slides.map(([id]) => id)
  const [slide, setSlide] = useState(() => (typeof window === 'undefined' ? 'top' : slideFromHash()))
  const [openId, setOpenId] = useState(null)
  const [menu, setMenu] = useState(false)
  const [reduce, setReduce] = useState(false)
  const wheelLock = useRef(0)
  const touchX = useRef(null)
  const sceneKey = openId ? `${slide}:${openId}` : slide
  const scene = useMorph(sceneKey, sceneFor(slide, openId), reduce)
  const index = Math.max(0, ids.indexOf(slide))

  const go = (next) => {
    if (!ids.includes(next) || next === slide) return
    setSlide(next)
    setMenu(false)
    setOpenId(null)
    const hash = next === 'top' ? '' : `#${next}`
    const url = `/${lang}${hash}`
    if (`${window.location.pathname}${window.location.hash}` !== url) {
      window.history.pushState(null, '', url)
    }
  }

  const step = (dir) => {
    const next = ids[index + dir]
    if (next) go(next)
  }

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduce(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const onPop = () => setSlide(slideFromHash())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault()
        step(1)
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        step(-1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    const onWheel = (event) => {
      const body = event.target.closest?.('.slide-body')
      if (body && body.scrollHeight > body.clientHeight + 4) {
        const atTop = body.scrollTop <= 0
        const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 2
        if ((event.deltaY > 0 && !atBottom) || (event.deltaY < 0 && !atTop)) return
      }
      event.preventDefault()
      const now = Date.now()
      if (now - wheelLock.current < 640) return
      if (Math.abs(event.deltaY) < 18) return
      wheelLock.current = now
      step(event.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  })

  return (
    <div className="page">
      <div className="stage">
        <header className={`top${menu ? ' is-open' : ''}`}>
          <button type="button" className="brand" aria-label={ui.homeLabel} onClick={() => go('top')}>
            <Logo />
          </button>
          <nav className="nav" aria-label={text.langLabel}>
            {ui.nav.map(([id, label], i) => (
              <span key={id} className="nav-item">
                {i > 0 ? <span className="sep"><Icon name="arrow" /></span> : null}
                <button type="button" className={slide === id ? 'is-active' : ''} onClick={() => go(id)}>{label}</button>
              </span>
            ))}
            <span className="nav-item nav-write">
              <button type="button" className="pill" onClick={() => go('contact')}>{ui.write}</button>
            </span>
          </nav>
          <div className="top-actions">
            <button type="button" className="pill" onClick={() => go('contact')}>{ui.write}</button>
            <div className="lang" role="group" aria-label={text.langLabel}>
              {['ru', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="burger"
              aria-expanded={menu}
              aria-label={lang === 'ru' ? 'Меню' : 'Menu'}
              onClick={() => setMenu((open) => !open)}
            >
              <span /><span /><span />
            </button>
          </div>
        </header>

        <div
          className={`deck deck-${slide}`}
          onTouchStart={(event) => { touchX.current = event.changedTouches[0].clientX }}
          onTouchEnd={(event) => {
            if (touchX.current == null) return
            const dx = event.changedTouches[0].clientX - touchX.current
            touchX.current = null
            if (Math.abs(dx) < 48) return
            step(dx < 0 ? 1 : -1)
          }}
        >
          <div className="scene">
            <Geometry scene={scene} />
          </div>

          {slide === 'top' ? (
            <section className="slide slide-home" key="top">
              <h1>
                <span>{text.name[0]}</span>
                <span>{text.name[1]}</span>
              </h1>
              <div className="avatar">
                <img src="/avatar.png" alt={text.alt} />
              </div>
              <p className="lede">{text.lede}</p>
            </section>
          ) : null}

          {slide === 'about' ? (
            <section className="slide slide-about" key="about">
              <h2>{ui.aboutA}</h2>
              <div className="slide-body">
                <p className="about-lead">{text.aboutLead}</p>
                <div className="about-points">
                  {text.aboutPoints.map((point) => <p key={point}>{point}</p>)}
                </div>
              </div>
            </section>
          ) : null}

          {slide === 'projects' ? (
            <section className="slide slide-projects" key="projects">
              <h2>{text.projectsTitle}</h2>
              <div className="slide-body slide-body-projects">
                <ExpandBoard
                  items={text.projects}
                  openId={openId}
                  onOpen={setOpenId}
                  onClose={() => setOpenId(null)}
                  reduce={reduce}
                  closeLabel={ui.closeDetail}
                  className="tiles"
                  panelClass={(item) => `tile-${{
                    hub: 'orange',
                    osa: 'ink',
                    matcher: 'green',
                    optiplan: 'white',
                    atlas: 'blue',
                    msu: 'orange',
                    claims: 'white',
                    sem: 'ink',
                  }[item.id]}`}
                  itemClass={(item) => `tile tile-${item.id} tile-${{
                    hub: 'orange',
                    osa: 'ink',
                    matcher: 'green',
                    optiplan: 'white',
                    atlas: 'blue',
                    msu: 'orange',
                    claims: 'white',
                    sem: 'ink',
                  }[item.id]}`}
                  renderItem={(item) => (
                    <>
                      <strong>{item.title}</strong>
                      <em>{item.summary}</em>
                    </>
                  )}
                  renderDetail={(item) => (
                    <>
                      <h3>{item.title}</h3>
                      <p className="row-meta">{item.kicker}</p>
                      <p className="project-summary">{item.summary}</p>
                      <div className="expand-copy">
                        {item.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      </div>
                      <div className="chips">{item.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
                    </>
                  )}
                />
              </div>
            </section>
          ) : null}

          {slide === 'work' ? (
            <section className="slide slide-expand" key="work">
              <h2>{text.workTitle}</h2>
              <div className="slide-body slide-body-expand">
                <ExpandBoard
                  items={text.roles}
                  openId={openId}
                  onOpen={setOpenId}
                  onClose={() => setOpenId(null)}
                  reduce={reduce}
                  closeLabel={ui.closeDetail}
                  className="rows"
                  itemClass={() => 'row-hit'}
                  renderItem={(item) => (
                    <>
                      <span className="row-copy">
                        <strong>{item.title}</strong>
                        <em>{item.summary || item.span}</em>
                      </span>
                      <span className="row-arrow"><Icon name="go" /></span>
                    </>
                  )}
                  renderDetail={(item) => (
                    <>
                      <h3>{item.title}</h3>
                      <p className="row-meta">{item.kicker}{item.span ? ` · ${item.span}` : ''}</p>
                      <p className="project-summary">{item.summary}</p>
                      <ul className="expand-copy">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    </>
                  )}
                />
              </div>
            </section>
          ) : null}

          {slide === 'cases' ? (
            <section className="slide slide-expand" key="cases">
              <h2>{text.casesTitle}</h2>
              <div className="slide-body slide-body-expand">
                <ExpandBoard
                  items={text.cases}
                  openId={openId}
                  onOpen={setOpenId}
                  onClose={() => setOpenId(null)}
                  reduce={reduce}
                  closeLabel={ui.closeDetail}
                  className="rows"
                  itemClass={() => 'row-hit'}
                  renderItem={(item) => (
                    <>
                      <span className="row-copy">
                        <strong>{item.title}</strong>
                        <em>{item.summary}</em>
                      </span>
                      <span className="row-arrow"><Icon name="go" /></span>
                    </>
                  )}
                  renderDetail={(item) => (
                    <>
                      <h3>{item.title}</h3>
                      <p className="row-meta">{item.kicker}</p>
                      <p className="project-summary">{item.summary}</p>
                      <div className="expand-copy">
                        <p>{item.body}</p>
                        <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                      </div>
                    </>
                  )}
                />
              </div>
            </section>
          ) : null}

          {slide === 'skills' ? (
            <section className="slide slide-expand" key="skills">
              <h2>{text.skillsTitle}</h2>
              <div className="slide-body slide-body-expand">
                <ExpandBoard
                  items={text.skills}
                  openId={openId}
                  onOpen={setOpenId}
                  onClose={() => setOpenId(null)}
                  reduce={reduce}
                  closeLabel={ui.closeDetail}
                  className="skills"
                  itemClass={() => 'skill'}
                  renderItem={(item) => (
                    <>
                      <strong>{item.title}</strong>
                      <em>{item.summary}</em>
                    </>
                  )}
                  renderDetail={(item) => (
                    <>
                      <h3>{item.title}</h3>
                      <p className="project-summary">{item.summary}</p>
                      <div className="expand-copy"><p>{item.body}</p></div>
                    </>
                  )}
                />
              </div>
            </section>
          ) : null}

          {slide === 'edu' ? (
            <section className="slide slide-edu" key="edu">
              <h2>{text.eduTitle}</h2>
              <div className="slide-body edu">
                <p>{text.eduDegree}</p>
                <p>{text.eduPlace}</p>
                <p>{text.eduLang}</p>
              </div>
            </section>
          ) : null}

          {slide === 'contact' ? (
            <section className="slide slide-contact" key="contact">
              <h2>{text.closeTitle}</h2>
              <div className="slide-body slide-body-contact">
                <div className="contact-hero">
                  <div className="avatar avatar-contact">
                    <img src="/avatar.png" alt={text.alt} />
                  </div>
                  <div className="contact-intro">
                    <p className="contact-name">{text.name[0]} {text.name[1]}</p>
                    <p className="contact-role">{text.eyebrow}</p>
                    <p>{text.lede}</p>
                  </div>
                </div>
                <div className="contact-links">
                  <a href="mailto:kitdeem@gmail.com">
                    <small>{ui.mailLabel}</small>
                    <strong>kitdeem@gmail.com</strong>
                  </a>
                  <a href="https://t.me/kitdim" rel="noopener">
                    <small>{ui.phoneLabel}</small>
                    <strong>@kitdim</strong>
                  </a>
                  <a href="https://www.linkedin.com/in/dmitrii-volokitin-006390444/" rel="noopener">
                    <small>{ui.linkedinLabel}</small>
                    <strong>linkedin.com/in/dmitrii-volokitin</strong>
                  </a>
                </div>
                <div className="contact-facts">
                  {text.facts.map(([label, value]) => (
                    <p key={label}>
                      <small>{label}</small>
                      <strong>{value}</strong>
                    </p>
                  ))}
                  <p>
                    <small>{ui.eduLabel}</small>
                    <strong>{text.eduTitle}</strong>
                  </p>
                  <p>
                    <small>{ui.langSkillLabel}</small>
                    <strong>{text.eduLang}</strong>
                  </p>
                </div>
                <a className="pill" href="mailto:kitdeem@gmail.com">{ui.write}</a>
              </div>
            </section>
          ) : null}

          <div className="pager">
            <button type="button" onClick={() => step(-1)} disabled={index === 0}>{ui.prev}</button>
            <span>{String(index + 1).padStart(2, '0')} / {String(ids.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => step(1)} disabled={index === ids.length - 1}>{ui.next}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function pathLang() {
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/en') return 'en'
  if (path === '/ru') return 'ru'
  return null
}

export default function App() {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return 'ru'
    return pathLang() || (window.localStorage.getItem('resume-lang') === 'en' ? 'en' : 'ru')
  })
  const text = copy[lang]

  const setLang = (next) => {
    setLangState(next)
    const url = `/${next}${window.location.hash}`
    if (`${window.location.pathname}${window.location.hash}` !== url) {
      window.history.pushState(null, '', url)
    }
  }

  useEffect(() => {
    const onPop = () => {
      const next = pathLang()
      if (next) setLangState(next)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = text.title
    window.localStorage.setItem('resume-lang', lang)
    const url = `/${lang}${window.location.hash}`
    if (`${window.location.pathname}${window.location.hash}` !== url) {
      window.history.replaceState(null, '', url)
    }
  }, [lang, text.title])

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  return <Page text={text} lang={lang} setLang={setLang} />
}
