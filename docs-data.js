// Defense AI Arena - Documentation Data Source
window.DOCS_DATA = {
  meta: {
    title: "Defense AI Arena – Master Plan & Strategy Hub",
    version: "2.0",
    date: "Červenec 2026",
    classification: "Interní / Důvěrné",
    status: "Aktivní strategický plán",
    organization: "AegisLabs"
  },
  
  metrics: {
    marketSize: "€12.6B",
    marketGrowth: "22% CAGR",
    natoInitiative: "$40B+",
    euEddiBudget: "~€6B",
    ukraineDeal: "€1B",
    runwayMonths: 12,
    teamSize: 5,
    readinessScanHours: 72,
    arenaScoreMax: 1000,
    targetWarmIntroRatio: 2.0,
    targetB2BShare: "80%"
  },

  macromilestones: [
    {
      title: "NATO Summit Ankara (7.7.2026)",
      program: "Iniciativa 'Drone Edge'",
      budget: "$40+ mld. / 5 let",
      focus: "Masivní akvizice dronů & C-UAS, standardizace výcviku a AI algoritmů"
    },
    {
      title: "EU Readiness Roadmap 2030",
      program: "Program 'EDDI' (Drone Wall)",
      budget: "~€6 mld.",
      focus: "Integrace protidronových kapacit na východní hranici EU"
    },
    {
      title: "EU-UA Drone Deal (5.5.2026)",
      program: "Ukraine Support Loan",
      budget: "€1 mld. alokace (+€90 mld. celkově)",
      focus: "Testování v reálném boji a podpora ukrajinských dronových kapacit"
    }
  ],

  scenarios: [
    {
      id: "swarm-dynamics",
      number: 1,
      title: "Swarm Dynamics & Failover",
      icon: "fa-cubes-stacked",
      desc: "Testování chování roje dronů při simulovaném výpadku nebo zničení 30 % jednotek.",
      type: "Attacker (UAV AI)",
      keyMetric: "Swarm Re-coordination Latency (< 1.2s)",
      difficulty: "Vysoká"
    },
    {
      id: "cqb-urban",
      number: 2,
      title: "CQB / Urban Navigation",
      icon: "fa-city",
      desc: "Autonomní let v městské zástavbě a uličkách bez GPS signálu s dynamickými překážkami.",
      type: "Attacker (UAV AI)",
      keyMetric: "Obstacle Avoidance Rate (> 99.4%)",
      difficulty: "Kritická"
    },
    {
      id: "encirclement-flanking",
      number: 3,
      title: "Encirclement & Flanking",
      icon: "fa-chess-knight",
      desc: "Taktické obcházení a obkličování mobilní protidronové obrany (C-UAS).",
      type: "Attacker vs Defender",
      keyMetric: "Tactical Engagement Success Rate",
      difficulty: "Vysoká"
    },
    {
      id: "degraded-environment",
      number: 4,
      title: "Degraded Environment",
      icon: "fa-cloud-showers-heavy",
      desc: "Navigace a detekce při nulové viditelnosti, husté mlze, dešti, namrzání a prachu.",
      type: "Dual-Track",
      keyMetric: "Sensor Fusion Accuracy Rate",
      difficulty: "Střední"
    },
    {
      id: "high-power-ew",
      number: 5,
      title: "High-Power EW Jamming",
      icon: "fa-tower-cell",
      desc: "Masivní adaptivní frekvenční rušení RF pásma a agresivní GPS spoofing.",
      type: "Dual-Track",
      keyMetric: "Visual-SLAM Navigation Fallback Time",
      difficulty: "Kritická"
    },
    {
      id: "sensor-saturation",
      number: 6,
      title: "Sensor Saturation & Decoys",
      icon: "fa-radar",
      desc: "Přetížení radarových a optických senzorů stovkami falešných odrazů a klamných cílů.",
      type: "Defender (C-UAS AI)",
      keyMetric: "False Positive Discrimination Rate",
      difficulty: "Vysoká"
    },
    {
      id: "adversarial-attacks",
      number: 7,
      title: "Adversarial AI Attacks",
      icon: "fa-bug-slash",
      desc: "Odolnost vůči otrávení trénovacích dat, vizuálním optickým klamům a injection útokům.",
      type: "Red-Teaming",
      keyMetric: "Model Robustness Score",
      difficulty: "Kritická"
    }
  ],

  pricingTiers: [
    {
      name: "Readiness Scan",
      price: "Zdarma / Symbolický poplatek",
      subtitle: "Entry Product & Credibility Bootstrap",
      duration: "72 hodin od předání API",
      features: [
        "1–2 základní scénáře (Loss of GPS + Light EW)",
        "Rychlý 72h Turnaround",
        "Základní Failure Log",
        "Zdarma výměnou za anonymizovanou Case Study",
        "Fix-Forward garance re-testu zdarma"
      ],
      recommended: false,
      cta: "Vyžádat Readiness Scan"
    },
    {
      name: "Full Benchmark Suite",
      price: "€15 000 – €75 000",
      subtitle: "Flagship Certifikační Audit",
      duration: "1–2 týdny",
      features: [
        "Kompletní audit v 7 bojových scénářích",
        "Oficiální Arena Score™ (0–1000)",
        "Failure Root-Cause Analysis report",
        "IHL (Humanitární právo) Compliance posudek",
        "Kryptograficky podepsaný certifikát + Badge",
        "Živý debriefing call + WebGL replay",
        "Field Summary 1-pager pro operátory"
      ],
      recommended: true,
      cta: "Spustit Full Benchmark"
    },
    {
      name: "Continuous CI/CD SaaS",
      price: "4 900 – 11 900 Kč / měsíc",
      subtitle: "Pro průběžné automatické testování",
      duration: "Měsíční subskripce",
      features: [
        "Automatické testování při každém git commitu / foldu",
        "Průběžná regresní matice",
        "API přístup k testovacímu jádru",
        "Integrace do GitHub Actions / GitLab CI",
        "Vyhrazená podpora inženýra"
      ],
      recommended: false,
      cta: "Předplatit CI/CD SaaS"
    },
    {
      name: "Enterprise Custom / Air-Gap",
      price: "€150 000+ / projekt",
      subtitle: "Pro utajované projekty & Armádní zakázky",
      duration: "Individuální harmonogram",
      features: [
        "Hardware Appliance Rental (AIR-GAP Bench)",
        "Instalace dedikovaného serveru v objektu klienta",
        "Vlastní taktické scénáře na míru",
        "Neomezený počet re-testů",
        "Privátní training data & Pentest Retainer"
      ],
      recommended: false,
      cta: "Kontaktovat Enterprise tým"
    }
  ],

  secondaryRevenue: [
    { name: "Self-Assessment Toolkit", price: "€200 – €500", desc: "Skripty, checklisty a framework pro interní samotestování vývojářů. Nulové mezináklady, lead magnet do plného Benchmarku.", icon: "fa-list-check" },
    { name: "Second-Opinion Red-Team Review", price: "€1 500 – €3 000", desc: "Firma má vlastní interní test/report – vy ho nezávisle přezkoumáte a okomentujete metodiku. Rychlejší než plný test.", icon: "fa-magnifying-glass-chart" },
    { name: "Scénář-Design Konzultace", price: "€2 000 – €5 000", desc: "Návrh zátěžových scénářů na míru (dokument, ne simulaci) pro interní QA. Využívá domain-fit kluků z UO.", icon: "fa-drafting-compass" },
    { name: "Certified Defense AI Evaluator", price: "€800 / certifikace", desc: "Certifikační program pro nezávislé auditory a procurement specialisty. Druhý revenue stream + distribuční síť certifikovaných ambasadorů.", icon: "fa-certificate" },
    { name: "Market Intelligence Reports", price: "€1 000 – €3 000", desc: "Placený 'State of European Defense AI' report pro VC fondy/analytiky – agregovaný výzkum trhu, citovatelný materiál pro novináře.", icon: "fa-chart-bar" },
    { name: "Founding Cohort Deposit", price: "€500 – €1 500 záloha", desc: "Nevratná záloha za garantované místo + zamčenou cenu navždy. Mění budoucí zájem na hotovost dnes.", icon: "fa-star" },
    { name: "Placené workshopy o metodice", price: "€500 – €2 000", desc: "Veřejné i uzavřené workshopy pro procurement týmy, výzkumné skupiny a obranné think-tanky. Buduje jméno i příjmy.", icon: "fa-chalkboard-user" },
    { name: "Sponzorské sloty na Arena Open", price: "Custom", desc: "Defense primes a tooling vendoři platí za viditelnost před vaším publikem na veřejných demo akcích.", icon: "fa-bullhorn" },
    { name: "Waitlist Skip-Fee", price: "€200 – €500", desc: "Kdo je na waitlistu, může zaplatit za přednostní zařazení – filtruje vážný zájem od lajků a přináší peníze ihned.", icon: "fa-forward-fast" }
  ],

  risks: [
    { title: "Credibility Bootstrap (Nula referencí)", level: "Vysoká", impact: "Kritický", mitigation: "72h Readiness Scan zdarma/za case study pro 1. lighthouse partnera. Credibility se bootstrap-uje první case study." },
    { title: "Kapacitní přetížení týmu (5 lidí)", level: "Střední", impact: "Vysoký", mitigation: "100% fokus výhradně na Arénu, striktní automatizace; týdenní audit hodinového vytížení každého člena." },
    { title: "Právní expozice u IHL certifikace", level: "Střední", impact: "Vysoký", mitigation: "Nutná skutečná vojensko-právní expertíza. Audit deklarován jako technický podklad, nikoli právní certifikát." },
    { title: "Moat z UA dat závislý na budoucí akumulaci", level: "Střední", impact: "Střední", mitigation: "Zpočátku stavíme na metodice, rychlosti a neutralitě. Dataset roste s každým provedeným testem." },
    { title: "Omezená Runway (12 měsíců bez záložní sítě)", level: "Vysoká", impact: "Kritický", mitigation: "Přísná cashflow disciplína, deposit předem pro každý kontrakt, brzké uzavření prvních B2B smluv s finanční zálohou." },
    { title: "Rychlá replikace konkurencí", level: "Střední", impact: "Střední", mitigation: "Kombinace UA dat, bug bounty na metodiku, kryptografické verifikace a komunity Certified Evaluatorů vytváří těžko kopírovatelný celek." }
  ],

  roadmap: [
    { month: "Měsíc 1", title: "Právní & Obchodní Příprava", desc: "Podpis písemných podmínek s lighthouse partnerem (dronová firma), schůzka s CzechInvest Defence Hub, nastavení sales pipeline." },
    { month: "Měsíce 2–3", title: "MVP Vývoj & Dual-Track Jádro", desc: "Dokončení MVP simulačního enginu pro 1–2 základní scénáře, implementace black-box API rozhraní pro testování." },
    { month: "Měsíce 3–4", title: "První Dodávka & Case Study", desc: "Realizace 72h Readiness Scanu pro lighthouse partnera, publikace první anonymizované Case Study a validace metodiky." },
    { month: "Měsíce 4–6", title: "Komerční Trakce & Full Benchmark", desc: "Uzavření prvního platícího Full Benchmark zákazníka, spuštění veřejného leaderboardu a Arena Score™." },
    { month: "Měsíce 6–9", title: "Škálování & Grantové Přihlášky", desc: "Dosazení 2–3 platících B2B klientů, podání přihlášek EUDIS / NATO DIANA s prokázanou komerční trakcí." },
    { month: "Měsíce 9–12", title: "Seed Kolo & Mezinárodní Expanze", desc: "Vyhodnocení tržeb a rozhodnutí o otevření VC Seed kola, příprava expanze do V4 a Pobaltí – National Chapters model." }
  ],

  priorityMatrix: {
    immediate: [
      { item: "Advisory Board (2–3 jména s váhou)", detail: "Bývalý vysoký důstojník, akademik z IHL, defense procurement expert – pár hodin měsíčně, ale na pitch decku dělají víc než vaše CV." },
      { item: "Formalizace partnerství s UO + rozšíření na SŠ", detail: "Mediální hook: '20letí zakladatelé učí gymnazisty o obranné AI' – nejlevnější talent pipeline o řád levnější než university fellows." },
      { item: "Veřejná metodika / Whitepaper", detail: "Rigor demonstrovaný na papíře přesvědčí skeptickou defense komunitu líp než jakýkoli slogan. Zveřejnit, zdarma, citovatelně." },
      { item: "Verification Badge / Link ke každému reportu", detail: "arena.eu/verify/xyz123 – klient si vloží do pitch decku, organická distribuce zdarma. Každé sdílení je free marketing." },
      { item: "Veřejná verifikační stránka", detail: "Kdokoli ověří pravost a datum vydání reportu bez přístupu k datům. Posiluje 'nezávislou pravdu' konkrétním technickým důkazem." }
    ],
    build3to6: [
      { item: "Grand Slam Nabídka (Risk Reversal)", detail: "'Najdeme slabinu, nebo Full Benchmark zdarma' + fix-forward re-test do 60 dnů. Pojišťovna jako institucionální ručitel garance." },
      { item: "Live Dashboard + Highlight Reel", detail: "WebGL vizualizace v reálném čase místo statického PDF. Automatický esport-style recapvideo nejdramatičtějších momentů testu." },
      { item: "Founding Cohort Pricing", detail: "Urgence pro prvních 10–15 klientů: doživotně fixní cena výměnou za case study + logo. Nevratná záloha €500–1 500 dnes." },
      { item: "CzechInvest Defence Hub vztah", detail: "Bezplatné konzultace k DIANA, EDF, NIF, SAFE úvěry a EDIP. Navigace granty s pomocí expertů." },
      { item: "Bug Bounty na vlastní metodiku", detail: "Zaplatit komukoli, kdo najde díru v metodice. Ukazuje sebevědomí a zároveň vylepšuje produkt zdarma." }
    ],
    northStar: [
      { item: "Flash Audit / Krizová reakce (NTSB model)", detail: "Rychlá 48–72h forenzní analýza po veřejném selhání AI systému. Stáváte se nejdůvěryhodnějším hlasem v oboru." },
      { item: "Fyzická Aréna jako místo", detail: "Místnost s obrazovkami a vizualizací – místo, kam pozvete procurement delegace. Fyzický prostor dělá abstraktní software hmatatelným." },
      { item: "Arena Cup – roční soutěž algoritmů", detail: "Výroční ocenění nejlepšího modelu roku s ceremonií. Vlastní mediální moment, na který se čeká celý rok." },
      { item: "Certified Defense AI Evaluator program", detail: "Jako CISSP v cybersecurity – certifikace lidí, ne jen systémů. Síť ambasadorů mluvících vaším jazykem napříč odvětvím." },
      { item: "Standard-setting v EU konzultacích", detail: "Defence Omnibus Simplification Proposal – i jako malý hráč získáte jméno v oficiálních dokumentech jako 'stakeholder'." }
    ]
  },

  moatPillars: [
    { title: "Vendor-Neutrality & No Success Fee", icon: "fa-scale-balanced", color: "blue", desc: "Na rozdíl od integrátorů nepobíráme provize z prodeje HW ani success-fee vázaný na výsledek tendru. Strukturálně chrání objektivitu každého auditu." },
    { title: "Veřejná metodika & Bug Bounty", icon: "fa-code-branch", color: "cyan", desc: "Transparentně publikujeme metodiku testování. Bug Bounty program – kdokoli kdo prokáže chybu dostane odměnu. Transparentnost je moat." },
    { title: "Kryptografická verifikace výstupů", icon: "fa-fingerprint", color: "emerald", desc: "Každý certifikát je digitálně podepsán a ověřitelný přes verify.defense-arena.eu. Cryptographic timestamping – report nelze zpětně upravit." },
    { title: "Ukrajinský Data-Pipeline", icon: "fa-satellite-dish", color: "amber", desc: "Kalibrace na reálných telemetrických datech z ukrajinské fronty. Konkurence bez tohoto přístupu simuluje teoretické podmínky, nikoli realitu 2026." },
    { title: "Rychlost (72h Turnaround)", icon: "fa-bolt", color: "purple", desc: "Zatímco tradiční certifikace trvají měsíce, náš 72h Scan vytváří jasný diferencátor v oboru, kde je normou měsíce trvající procurement." }
  ],

  engineExtensions: [
    { title: "Operátorský Tréninkový Simulátor", timeline: "Střednědobě", icon: "fa-gamepad", desc: "Stejný engine, jiný účel – prodávat armádám/akademiím jako výcvikové prostředí pro lidské operátory dronů. UO je přirozený první zákazník." },
    { title: "Continuous Red-Team Retainer", timeline: "Střednědobě", icon: "fa-repeat", desc: "Místo jednorázového reportu měsíční/kvartální adversarial stress testing při každém vydání nové verze firmware/software." },
    { title: "War-Gaming pro Procurement Komise", timeline: "Střednědobě", icon: "fa-chess", desc: "Pomáháte procurement agentuře simulovat konkrétní misi a porovnat více kandidátů vedle sebe. Prodáváte rozhodovací proces, ne jen certifikaci." },
    { title: "White-Label Licence pro Defense Primes", timeline: "Střednědobě", icon: "fa-building", desc: "Firmy jako Helsing, Auterion, Skapion si engine najmou interně na vlastní iterativní testování. Oni potřebují nezávislý důkaz pro NATO/ministerstva." },
    { title: "Licencování Syntetických Dat", timeline: "Dlouhodobě", icon: "fa-database", desc: "Radar/optická/RF datové streamy ze scénářů jako licencovaný produkt pro firmy stavějící vlastní modely. 'Bloomberg terminal pro defense AI'." },
    { title: "Flight Recorder Monitoring", timeline: "Dlouhodobě", icon: "fa-plane-circle-check", desc: "Kontinuální sledování driftu modelu v poli po nasazení – abonentní produkt navazující na jednorázový report." },
    { title: "Threat Intelligence Feed", timeline: "Dlouhodobě", icon: "fa-rss", desc: "Průběžné aktualizace scénářů podle vyvíjející se taktiky – nové jamming metody, nové swarm formace. Produkt který stárne s realitou." },
    { title: "Insurance Data Product", timeline: "Dlouhodobě", icon: "fa-shield-halved", desc: "Arena Score jako vstup pro pojišťovny/underwritery v defense-tech pojištění. Skóre ovlivňuje pojistné – jako crash-test rating u aut." },
    { title: "Hackathon 'Capture the Swarm'", timeline: "Dlouhodobě", icon: "fa-trophy", desc: "Veřejná soutěž na syntetických datech. PR + recruiting nástroj zároveň, propojený s Arena Open konceptem." },
    { title: "Sandbox pro Výzkumníky (free)", timeline: "Střednědobě", icon: "fa-flask", desc: "Omezený přístup k enginu zdarma pro akademiky a výzkumníky. Buduje komunitu a reputaci mezi lidmi, co jednou budou rozhodovat." },
    { title: "Akreditace v DIANA síti (200+ center)", timeline: "Dlouhodobě", icon: "fa-network-wired", desc: "Místo budování vlastní sítě od nuly – integrace jako akreditovaný testovací uzel v existující DIANA infrastruktuře." }
  ],

  communityAssets: [
    { title: "Veřejný Anonymizovaný Leaderboard", icon: "fa-ranking-star", desc: "Konkurenční FOMO mezi dodavateli – 'musíme porazit percentil firmy X'. Marketing který za vás dělají sami zákazníci." },
    { title: "Čtvrtletní State of European Defense AI Report", icon: "fa-newspaper", desc: "Agregovaná, anonymizovaná zjištění napříč testy – citovatelný materiál pro novináře a analytiky. Dostane vás do článků bez placení za PR." },
    { title: "Arena Open – Veřejná Demo Akce", icon: "fa-calendar-star", desc: "Živá ukázka na GLOBSEC a podobných konferencích, kde se model otestuje před publikem. Dramatické, zapamatovatelné, generuje vlastní pokrytí." },
    { title: "Arena Cup – Roční Soutěž", icon: "fa-trophy", desc: "Výroční ocenění nejlepšího modelu roku s ceremonií. Vlastní mediální moment jednou ročně, na který se čeká. Buduje tradici." },
    { title: "Newsletter / Podcast o Incidentech", icon: "fa-podcast", desc: "Levný na výrobu, buduje vás jako hlas v oboru dřív než máte desítky klientů. Lidi budou citovat vaše analýzy i bez placení za test." },
    { title: "Failure Library (Anonymizovaná)", icon: "fa-book-skull", desc: "Sbírka zajímavých anonymizovaných selhání napříč testy jako veřejně sdílený zdroj pro celý obor. Důvod se vracet i bez aktivního kontraktu." },
    { title: "Arena Fellows Program", icon: "fa-user-graduate", desc: "Studenti/mladí inženýři z UO a SŠ na reálných testech pár měsíců. Za pár let alumni síť v defense-tech firmách po celé Evropě, co vás doporučují zevnitř." },
    { title: "Pojmenované Signature Scenarios", icon: "fa-signature", desc: "Scénáře pojmenované jako taktické operace ('Operation Blackout', 'Swarm-Storm Alpha'). Vytváří vlastní terminologii odvětví, moat který nejde kopírovat zpětně." }
  ],

  vcStrategy: {
    core: "Cílit přímo na VC fondy v defense-tech, ne jen na startupy. Pokud přesvědčíte pár fondů, že 'projít Arénou' patří do jejich due diligence checklistu, začnou vám startupy chodit sami – fond to bude vyžadovat.",
    tactics: [
      { tactic: "Portfolio Health Check (Free)", detail: "Nabídněte fondům bezplatný Scan na 1–2 jejich existující investice výměnou za intro do zbytku portfolia. Prodáváte jednou firmě, ale prodej se násobí přes celé portfolio." },
      { tactic: "Equity-for-Service u raných startupů", detail: "Místo plné ceny nabídněte malým defense-tech startupům test výměnou za malý equity podíl. Za 5 let může být hodnotnější než hotovost dnes + portoflio referencí zdarma." },
      { tactic: "Retainer místo jednorázovek", detail: "Roční retainer s garantovaným počtem testů/re-testů – predictable revenue pro vás, jistota testovací kapacity pro zralé klienty." },
      { tactic: "Tech Due Diligence as a Service", detail: "Nabídněte fondům formalizovaný DD service pro portfolio firmy. Verifikace technických tvrzení zakladatelů před investicí." }
    ]
  },

  govEmbedding: [
    { title: "National Drone Security Coordinator", desc: "EU navrhla roli národního koordinátora dronové bezpečnosti pro každý členský stát. I neformální konzultační vztah s budoucím českým koordinátorem vás dostane do místnosti dřív, než se dělí rozpočty." },
    { title: "Pomoc při psaní tendrových příloh", desc: "Dobrovolně, jako expert input do veřejných konzultací. Pokud 'musí projít nezávislým benchmarkem' se dostane do textu tendru, stáváte se povinnou zastávkou, ne volitelnou." },
    { title: "Bezplatný Scan pro Koordinátory", desc: "Nabídněte bezplatný Readiness Scan přímo budoucím National Drone Security Coordinators. Dostanete se do místnosti dřív než se dělí rozpočty a oni si zvyknou na vás jako referenční bod." },
    { title: "EU AI Act Positioning", desc: "Vojenské AI systémy jsou dnes z EU AI Actu z velké části vyňaté – to se může změnit. Hotová publikovaná metodika = přirozený vzor, na který se zákon odkáže." },
    { title: "Defence Omnibus Stakeholder", desc: "Vstup do konzultací k Defence Omnibus Simplification Proposal. I jako malý hráč získáte jméno v oficiálních EU dokumentech jako 'stakeholder'." }
  ],

  kpis: [
    { metric: "Funnel Conversion Rate", formula: "Kontakt → Hovor → Scan nabídnut → Scan podepsán → Benchmark podepsán", cadence: "Týdenní review", target: "Pokles konverze mezi kroky = signál problému v dané fázi" },
    { metric: "Warm Intro Ratio", formula: "Nové kvalifikované kontakty získané od jednoho podepsaného klienta", cadence: "Per kontrakt", target: "≥ 2,0 warm intros / klient" },
    { metric: "Runway v měsících", formula: "Aktuální cash + příchozí zálohy / měsíční burn rate", cadence: "Týdenní", target: "Udržet > 6 měsíců vždy" },
    { metric: "B2B vs. B2G Ratio v Pipeline", formula: "Procento B2B příležitostí z celkové pipeline", cadence: "Měsíční", target: "Min. 80 % B2B / 20 % B2G v 1. roce" }
  ],

  uxDetails: [
    { title: "Live Interactive Dashboard", icon: "fa-desktop", desc: "Klient sleduje v reálném čase (WebGL vizualizace), jak jeho model bojuje v aréně – ne až za týden v mailu. Přesně to, co si vloží do pitch decku pro investory." },
    { title: "Automated Highlight Reel", icon: "fa-video", desc: "Krátké video – nejdramatičtější momenty (téměř-selhání, záchrany, kolapsy) ve stylu esport recapu. Extrémně sdílitelné na LinkedInu." },
    { title: "Verdikt jako Živý Call", icon: "fa-phone-volume", desc: "Výsledky oznamovány výhradně na živém callu – nikdy jen v e-mailu. Lidi si pamatují a vyprávějí zážitky, ne dokumenty." },
    { title: "Onboarding v Jednom Kroku", icon: "fa-key", desc: "Pošlou API klíč, hotovo. Kontrast vůči běžné defense byrokracii je sám o sobě remarkable." },
    { title: "Named Kontakt po Celý Test", icon: "fa-user-tie", desc: "Každý klient má konkrétního kontaktního inženýra po celou dobu testu – nikoli anonymní helpdesk. Ideálně jeden z UO expertů." },
    { title: "Multijazyčné Reporty", icon: "fa-language", desc: "Reporty dostupné v jazyce klienta: primárně EN, CZ, DE, PL, UA. Malý detail, obrovský rozdíl v evropském kontextu." },
    { title: "Field Summary 1-Pager", icon: "fa-file-lines", desc: "Speciálně formátovaný 1stránkový dokument pro vojenské operátory v poli: 'Kdy AI funguje a kdy je nutné přepnout na manuál'." },
    { title: "Fyzický Artefakt (Certifikát v Boxu)", icon: "fa-box-open", desc: "Vedle digitálního certifikátu zasíláme fyzický tištěný a pečetěný certifikát v prezentovatelném boxu pro investory a akvizitory." }
  ],

  conceptValidation: {
    pitch: "\"Prodáváme lopaty, ne kopáme zlato.\" Místo sázky na jednu dronovou firmu prodáváme infrastrukturu celému trhu – jako Nvidia v gold rush.",
    whyItWorks: [
      { title: "Mění emoční pozici klienta", desc: "Post-hoc certifikace je adversarial – firma riskuje, že veřejně 'propadne'. Pre-production validace je kolaborativní – pomáháte jim neutratit miliony za špatný směr. Lidi mnohem radši zaplatí za 'pomozte mi se nespálit' než za 'otestujte mě, jestli neselžu'." },
      { title: "Vstupujete do vztahu dřív", desc: "Místo abyste čekali na hotový model, jste s firmou od R&D fáze. Přirozeně rostete spolu přes další kola financování. Vyšší lifetime value, nižší churn." },
      { title: "Technicky lehčí na start", desc: "Validovat koncept ('funguje tato swarm koordinace fyzicky?') nepotřebuje plnou IHL mašinerii ani 7 bojových scénářů. Jednodušší verze enginu, rychlejší k postavení." },
      { title: "Otevírá nový zákaznický segment zdarma", desc: "VC fondy potřebují přesně tohle jako technical due diligence před investicí. Přímo navazuje na strategii 'prodávat fondům, ne jen startupům' – portfolia o stovkách firem." }
    ],
    conceptSprintProduct: {
      name: "Concept Validation Sprint",
      tagline: "Pre-production R&D validace – před výrobou, ne po ní",
      desc: "Samostatný, levnější a rychlejší produkt pro firmy v R&D fázi. Nahrazuje nebo doplňuje Readiness Scan jako vstupní bránu. Je to nejspíš i rychlejší cesta k první platbě – R&D fáze začíná dřív než finální produkt.",
      steps: [
        { step: "1. Concept Brief (1 den)", detail: "Firma popíše navrhovaný AI algoritmus, prostředí nasazení a klíčové předpoklady. Pošle API nebo technický dokument." },
        { step: "2. Simulační Zátěžový Test (2–5 dní)", detail: "Rychlá verze enginu otestuje fyzikální proveditelnost konceptu v klíčovém stresovém scénáři (GPS loss, light EW, swarm failover)." },
        { step: "3. Go/No-Go Report", detail: "Jednoznačný výstup: které předpoklady konceptu obstojí, co je fatální slabina, kde je potenciál. Firma ví, než utratí miliony na výrobu." }
      ],
      price: "€3 000 – €8 000",
      timeline: "3–7 dní",
      targetCustomer: "Defense-tech startupy v seed/Series A fázi, R&D týmy prime contractors, VC fondy před tech DD investice"
    },
    brandSeparation: {
      problem: "\"Pomáháme vám postavit lepší produkt\" a \"jsme nezávislý certifikátor bez konfliktu zájmů\" jsou v napětí. TÜV tohle řeší – dělá vývojové poradenství i certifikaci, ale s jasně oddělenými týmy a scope.",
      solution: [
        { brand: "Crucible Labs (R&D Divize)", role: "Konzultační, kolaborativní, pre-production. Pomáháme firmě validovat a vylepšit koncept. Placeno jako poradenství." },
        { brand: "Crucible Certified (Benchmark Divize)", role: "Nezávislý, adversarial, post-production. Certifikujeme hotový model. Výsledky jsou veřejně ověřitelné. Žádný přesah s Labs klienty." }
      ]
    }
  },

  picksAndShovels: [
    {
      name: "Placené Workshopy & Metodické Kurzy",
      icon: "fa-chalkboard-user",
      color: "cyan",
      priority: "Vysoká",
      timeline: "Ihned (0–3 měsíce)",
      desc: "Placené workshopy přímo o Arena metodice pro procurement týmy, R&D oddělení prime contractors a vojenské akademie. Nevyžadují hotový engine – jdou do prodeje od prvního dne. Budují jméno i příjmy zároveň. Odlišné od generického AI vzdělávání – jde o specifickou defense AI evaluační metodiku, kterou nikdo jiný nenabízí.",
      revenue: "€500–5 000 / workshop (10–30 účastníků)"
    },
    {
      name: "Eval-as-Code SDK",
      icon: "fa-code",
      color: "blue",
      priority: "Vysoká",
      timeline: "3–6 měsíců",
      desc: "Scoring engine jako vývojářský nástroj zapojitelný do vlastního CI/CD pipeline klienta. Kontinuální interní evaluace při každém commitu – ne jen před finální certifikací. Přesně tak fungují eval frameworky v civilním AI průmyslu. Potřebuje to každý defense-AI tým, bez ohledu na to, zda kdy přijdou na plnou certifikaci. Znovupoužívá scoring jádro z Crucible Certified.",
      revenue: "SaaS €400–2 000/měsíc/tým"
    },
    {
      name: "Compliance-as-a-Software",
      icon: "fa-file-shield",
      color: "emerald",
      priority: "Vysoká",
      timeline: "3–6 měsíců",
      desc: "Research, co jste dělali pro sebe (NDAA, EU AI Act obranná výjimka, IHL dokumentace), zabalený jako SaaS nástroj automaticky generující požadovanou compliance dokumentaci. Nízké mezináklady, opakovaný příjem, přirozený upsell ke Concept Validation Sprint. Relevantní pro každou firmu v oboru, ne jen ty, co si objednají test.",
      revenue: "SaaS €200–800/měsíc/firma"
    },
    {
      name: "Syntetická Trénovací Data",
      icon: "fa-database",
      color: "cyan",
      priority: "Vysoká",
      timeline: "6–9 měsíců",
      desc: "Stejný sim engine, jiný účel: generování trénovacích dat – radarové návraty, tepelné signatury, RF spektra. Reálná trénovací data jsou pro defense firmy drahá, těžko dostupná a často klasifikovaná. Prodáváte totéž jádro k jinému účelu. Firmy potřebují data k trénování modelu dřív, než mají co testovat – otevírá vztah ještě dřív než Concept Validation Sprint.",
      revenue: "Licence €5 000–50 000/datová sada"
    },
    {
      name: "Hackathon Platform – Capture the Swarm",
      icon: "fa-flag-checkered",
      color: "emerald",
      priority: "Střední",
      timeline: "6–12 měsíců",
      desc: "Veřejné soutěže na syntetických datech – týmy se pokoušejí překonat nebo obejít testovací scénáře. PR a recruiting nástroj zároveň. Sponzorované defense primesy platí za viditelnost, Academia přivádí talenty. Propojené s Arena Open konferencí jako výroční event. Generuje organický obsah a buduje komunitu kolem platformy.",
      revenue: "Startovné €200–500/tým + sponzoring €5 000–20 000/event"
    },
    {
      name: "Certified Defense AI Evaluator (CDAE)",
      icon: "fa-certificate",
      color: "amber",
      priority: "Střední",
      timeline: "9–15 měsíců",
      desc: "Individuální certifikace pro lidi, ne jen firmy – jako CISSP v cybersecurity. Kurz + zkouška + badge. Každý certifikovaný člověk se stává neplaceným ambasadorem vaší značky v jiné organizaci. Vytváří síť lidí mluvících vaším jazykem napříč celým odvětvím. Dlouhodobě nejsilnější moat, který se nedá rychle zkopírovat.",
      revenue: "€800–1 500 / certifikace + roční obnova €300"
    },
    {
      name: "Talent Marketplace",
      icon: "fa-people-arrows",
      color: "purple",
      priority: "Střední",
      timeline: "12–18 měsíců",
      desc: "Řešíte vlastní problém (nedostatek lidí co umí ROS2/Gazebo/defense simulace) a prodáváte řešení dál. Arena Fellows + Certified Defense AI Evaluator certifikace se promění ve vetovaný marketplace talentů. Firmy platí za přístup k lidem, co jste sami vycvičili a otestovali. Řešíte nedostatek, co má celý trh.",
      revenue: "Placement fee 15–20 % ročního platu"
    },
    {
      name: "Defense AI FICO Score (Insurance Engine)",
      icon: "fa-shield-halved",
      color: "amber",
      priority: "Střední",
      timeline: "18–24 měsíců",
      desc: "Celý risk-scoring engine licencovaný pojišťovnám vstupujícím do rodícího se defense-tech pojistného trhu. Pojišťovny s tím podnikají, vy inkasujete licenci bez ohledu na to, kdo z pojištěných firem uspěje. Stáváte se FICO score pro defense AI riziko – infrastruktura, ne hráč.",
      revenue: "Licence €50 000–200 000/rok/pojišťovna"
    },
    {
      name: "Scénář Marketplace (App Store for Testing)",
      icon: "fa-store",
      color: "rose",
      priority: "Dlouhodobě",
      timeline: "18–36 měsíců",
      desc: "Platforma, kde výzkumníci, akademici i konkurenční poradci publikují a prodávají vlastní scénář-packy přes vaši infrastrukturu. Nemusíte tvořit veškerý obsah sami – stáváte se App Storem pro testovací scénáře v defense AI. Vy berete podíl z každé transakce.",
      revenue: "Platform cut 20–30 % z každého prodeje"
    }
  ],
  techStack: [
    {
      category: "Simulační Jádro",
      icon: "fa-cubes",
      color: "blue",
      items: [
        { name: "Gazebo Harmonic / Ignition", desc: "Fyzikální simulátor pro přesnou dynamiku UAV/UGV letů." },
        { name: "ROS 2", desc: "Robot Operating System 2 – middleware pro komunikaci hardware a algoritmů." },
        { name: "PX4 / ArduPilot SITL", desc: "Software-In-The-Loop simulace letových kontrolérů (stejný kód jako na železe)." }
      ]
    },
    {
      category: "RF & Electronic Warfare",
      icon: "fa-satellite-dish",
      color: "emerald",
      items: [
        { name: "GNU Radio", desc: "Softwarově definované rádio pro simulaci kompletního RF spektra." },
        { name: "EW Pluginy", desc: "Vlastní modely pro GPS spoofing, GNSS rušení a C2 link loss simulaci." }
      ]
    },
    {
      category: "Eval-as-Code & Orchestrace",
      icon: "fa-server",
      color: "purple",
      items: [
        { name: "Kubernetes (K8s) & Docker", desc: "Izolované air-gapped kontejnery a orchestrace pro masivní paralelní Monte Carlo testy." },
        { name: "Python (FastAPI/gRPC)", desc: "Řídící API pro orchestraci scénářů a komunikaci." },
        { name: "GitLab CI / Github Actions", desc: "Automatizované spouštění evaluací s každým novým commitem klienta." }
      ]
    },
    {
      category: "Data, AI & Analytika",
      icon: "fa-chart-network",
      color: "cyan",
      items: [
        { name: "TimescaleDB", desc: "Časosběrná databáze pro uložení tisíců telemetrických bodů za sekundu." },
        { name: "PyTorch / TensorFlow", desc: "Interní stack pro analýzu zákaznických modelů a generování syntetických dat." },
        { name: "Grafana", desc: "Vizualizace a dashboarding chování dronu v čase." }
      ]
    },
    {
      category: "Klientský Portál & Security",
      icon: "fa-shield-halved",
      color: "amber",
      items: [
        { name: "Next.js & WebGL", desc: "Live 3D zobrazení dronu bojujícího v aréně přímo v prohlížeči." },
        { name: "Zero Trust Architecture", desc: "Schopnost deploynout celý engine na lokální servery ve SCIF." },
        { name: "Kryptografická Verifikace", desc: "Každý report má nezměnitelný digitální podpis a hash (PKI / blockchain)." }
      ]
    }
  ],
  featuresAndSpecs: {
    modules: [
      { id: "A", title: "Scenario Builder", desc: "Vizuální a deklarativní editor scénářů postavený nad MSDL standardem.", items: ["Knihovna entit", "Skládání scénářů z modulů", "Verzování scénářů", "Import/export v MSDL"] },
      { id: "B", title: "Multi-vrstvá AI hierarchie", desc: "Nezávisle testovatelné vrstvy od radaru po strategii.", items: ["Senzorová vrstva", "Entity-level AI", "Taktická/swarm AI", "Operační AI", "Strategická AI"] },
      { id: "C", title: "Fyzikální a Simulační jádro", desc: "Rigid body fyzika s determinismem a fixed timestep.", items: ["Letová dynamika (PX4)", "RF/EW propagační model", "Terénní model & GPS-denial", "Paralelní škálovatelnost"] },
      { id: "D", title: "Model Interface (Adapter)", desc: "Normalizace libovolného klientského modelu schématu na interní formát.", items: ["Universal API adapter", "Více úrovní abstrakce (pohyb vs. cíl)", "Latency decoupling"] },
      { id: "E", title: "Scoring & Compliance Engine", desc: "Naše klíčové IP. Deterministický, obhajitelný evaluační systém.", items: ["Taktický/strategický scoring", "IHL compliance modul", "Red team findings generátor"] },
      { id: "F", title: "Reporting Pipeline", desc: "Automatizované generování výstupů.", items: ["Kryptografické podepisování", "Video/replay generátor", "Executive, Tech & Field reporty"] },
      { id: "G", title: "Platform / Infrastructure", desc: "Orchestrace, izolace a on-prem architektura.", items: ["Kubernetes", "Time-series DB", "Zero-trust izolace", "On-prem/air-gapped varianta"] },
      { id: "H", title: "Standardizace & Interoperabilita", desc: "Kompatibilita s existující M&S komunitou a NATO.", items: ["MSDL kompatibilita", "C-BML (Battle Management)", "DIS/HLA (IEEE 1516)"] }
    ],
    priorities: [
      { feature: "Adversarial/spoofing robustness testing", type: "Must-have", desc: "Testování útoků (GPS spoofing, sensor jamming) na samotný model, nejen 'fér' bojové scénáře." },
      { feature: "Regression/verzovací diff mezi modely", type: "Must-have", desc: "Klienti se vracejí s novými verzemi. Nástroj na automatické srovnání v1.0 a v1.1." },
      { feature: "Sandbox self-test před platbou", type: "Must-have", desc: "Snižuje friction, standard v SaaS eval nástrojích. Neformální test před platbou." },
      { feature: "Clean-state reprodukovatelnost", type: "Must-have", desc: "Fresh sandbox pro každý běh zamezující environment driftu a zajišťující determinismus." },
      { feature: "Leaderboard s dataset+model verzováním", type: "Nice-to-have", desc: "Nutné pro fair cross-client srovnání a obhajitelnost v čase." },
      { feature: "Human/expert baseline", type: "Nice-to-have", desc: "Porovnání modelu s lidským operátorem dodává skóre kontext a obrovskou prodejní hodnotu." },
      { feature: "Explainability report", type: "Nice-to-have", desc: "Nejen 'neuspěl', ale 'proč'. Nutné pro IHL argumentaci i klientské zlepšení." },
      { feature: "CI/CD API integrace", type: "Rok 2", desc: "Enterprise retainer diferenciátor. Spouštění testu při každém novém modelu přes API." },
      { feature: "Ensemble/multi-model comparison", type: "Rok 2", desc: "Srovnání více kandidátních modelů najednou v rámci jednoho testovacího běhu." },
      { feature: "Scenario marketplace/plugin systém", type: "Dlouhodobě", desc: "Umožňuje třetím stranám a expertům tvořit a prodávat vlastní scénáře." }
    ]
  }
};
