Feature Specifikace — Co musí software umět
A. Scenario Builder (jádro "nekonečné tvořitelnosti")
Vizuální/deklarativní editor scénářů — postavený nad MSDL standardem, umožňuje komukoliv (i bez programování) definovat: terén, počasí, jednotky, jejich pozice, cíle, pravidla zapojení

Knihovna entit — drony, protidronové systémy, řízené střely, radary, pozemní jednotky — každá s parametrizovatelnými vlastnostmi (dosah senzoru, rychlost, výzbroj, EW odolnost)

Skládání scénářů z modulů — swarm attack + urban terrain + noční podmínky + jamming = kombinovatelné vrstvy, ne psaní scénáře od nuly pro každou kombinaci

Verzování scénářů — každá verze scénáře má hash/timestamp, aby report zůstal obhajitelný i po roce proti přesné konfiguraci testu

Import/export v MSDL formátu — umožňuje budoucí interoperabilitu s NATO/DIANA sítí a jinými M&S systémy

B. Multi-vrstvá AI hierarchie (od radaru po strategii)
Vrstva	Co dělá	Co musí umět
Senzorová vrstva	Radar, LiDAR, RF detekce, kamery	Simulace fyzikální detekce (radar equation, RCS), false positive/negative rate, degradace v čase/počasí
Entity-level AI	Jednotlivý dron/raketa rozhoduje	Real-time rozhodování pod API testovaného modelu — přijímá senzorický vstup, vrací akci
Taktická/swarm AI	Koordinace skupiny jednotek	Multi-agent komunikace, rozdělení rolí, kolektivní rozhodování při ztrátě jednotek
Operační AI	Velí více swarm skupinám	Alokace zdrojů, prioritizace cílů, reakce na měnící se battlefield
Strategická AI	Rozhoduje o celé "válce" scénáře	Game-theoretic rozhodování (OpenSpiel-based), dlouhodobé plánování, escalation/de-escalation
Klíčový technický požadavek: každá vrstva musí být nezávisle testovatelná — klient může poslat model jen pro entity-level rozhodování, nebo jen pro strategickou vrstvu, a benchmark musí umět izolovaně vyhodnotit každou úroveň zvlášť.

C. Fyzikální/simulační jádro
Rigid body fyzika s determinismem (fixed timestep, žádný multithreaded nedeterminismus)

Letová dynamika (PX4/ArduPilot integrace) pro drony a rakety

RF/EW propagační model — vlastní implementace veřejně známých fyzikálních rovnic (Friis transmission, radar equation), ne black-box

Terénní/environmentální model — počasí, viditelnost, GPS-denial zóny, elektromagnetické rušení

Škálovatelnost na desítky až stovky agentů paralelně bez degradace determinismu

D. Model Interface / Adapter vrstva
Universal API adapter — normalizace libovolného klientského modelu schématu na interní formát (jak jste navrhli dřív)

Podpora více úrovní abstrakce — klient může posílat nízkoúrovňové akce (pohyb, palba) nebo vysokoúrovňové rozkazy (cíl, priorita) podle toho, na jaké vrstvě hierarchie testuje

Latency decoupling — oddělení simulačního času od wall-clock API response time

E. Scoring & Compliance Engine (vaše klíčové IP)
Tohle je nejkritičtější a nejméně řešitelná koupí hotového produktu — musí zahrnovat:

Taktický scoring — úspěšnost mise, přežití jednotek, efektivita rozhodnutí

Strategický scoring — dlouhodobý výsledek "války" v rámci scénáře

IHL compliance modul — automatizované hodnocení principu distinkce (civilista vs. combatant) a proporcionality. Existuje už akademický precedens — framework pro computational control udržující AI v mezích IHL při cílení, a nedávný výzkum na multi-modal knowledge graph reasoning pro real-time IHL compliance assessment. Tohle je oblast, kde byste měli sledovat aktuální výzkum a případně licencovat/spolupracovat, ne budovat čistě od nuly

Deterministický, pravidly řízený scoring (ne black-box ML) — kvůli obhajitelnosti před klientem i právně

Red team findings generátor — automatická identifikace bodů selhání s vysvětlením příčiny

F. Reporting Pipeline
Automatizovaný generátor reportů ve třech úrovních (executive summary, technický detail, field/operational summary)

Kryptografické podepisování a timestamping pro nezměnitelnost

Video/replay generátor z telemetrických dat pro visual evidence

Vícejazyčná lokalizace

G. Platform/Infrastructure vrstva (z předchozích dokumentů, zůstává platná)
Kubernetes orchestrace pro paralelní běh scénářů

Time-series DB pro telemetrii, Object storage pro replay data

Zero-trust multi-tenant izolace (konkurenti testují vedle sebe)

EU data residency, GDPR compliance

On-prem/air-gapped varianta pro nejcitlivější klienty

H. Standardizace a interoperabilita (dlouhodobá výhoda)
MSDL kompatibilita — umožní import/export scénářů s existující NATO M&S komunitou, čímž se vaše aréna stane kompatibilní s ekosystémem, který armáda už používá desítky let

C-BML (Coalition Battle Management Language) — pro budoucí propojení s reálnými C2 systémy, pokud budete chtít napojení na živá cvičení

DIS/HLA (IEEE 1516) pro napojení na DIANA síť 200+ center, jak jsme řešili dřív

Prioritizace — co stavět první, co později
Musí být hotové pro MVP:

Scenario builder (i jednodušší verze bez plné MSDL kompatibility)

Entity-level a taktická AI vrstva (nejběžnější klientský use-case — testují jednotlivý model, ne celou strategickou AI)

Fyzikální jádro (Isaac Sim + Pegasus, jak jsme řešili)

Základní scoring (taktický úspěch, ne ještě plná IHL compliance)

Reporting pipeline (executive summary verze)

Rok 2 rozšíření:

Strategická AI vrstva (OpenSpiel-based) — méně klientů to potřebuje hned, ale je to diferenciátor

Plný IHL compliance modul — komplexní, vyžaduje právní expertízu na retainer

MSDL/C-BML plná interoperabilita — otevírá dveře k NATO/DIANA síti

On-prem/air-gapped tier

Klíčová poznámka k realismu: Strategická vrstva "AI, která strategizuje celou válku" je aktuálně nejméně vyřešená oblast i akademicky — nejnovější práce ukazují LLM-based frameworky pro automatizaci wargames jako "Snow Globe", ale jde o čerstvý výzkum, ne zavedenou praxi. Tuto vrstvu byste měli plánovat jako Rok 2+ diferenciátor, ne MVP požadavek — první platící zákazníci budou primárně testovat entity-level a taktickou AI (jednotlivé drony, swarm koordinaci), ne celou "AI generálů".

Adversarial robustness testing proti vlastnímu modelu, ne jen proti scénáři. Existuje zavedený standard RobustBench pro standardizované testování odolnosti modelů proti adversarial útokům — u vás to znamená testovat, jak se AI chová, když je senzoricky napadena (GPS spoofing, sensor spoofing, adversarial patches na kameře), ne jen jak reaguje na "fér" bojový scénář. Existuje čerstvý akademický framework přímo na "spoof-aware UAV tracking" — tohle je přesně vaše doména a chybělo nám to v seznamu.

Regression testing / diff mezi verzemi modelu. Klient nepřijde jednou — přijde s verzí 1.0, pak 1.1, pak 2.0. Musíte umět automaticky porovnat, zda nová verze modelu je lepší nebo horší než předchozí ve stejných scénářích, ne jen dát izolované skóre. To je standardní feature v MLOps evaluation nástrojích (champion/candidate workflow), ale my jsme to v defense kontextu vůbec nezmínili.

Sandbox self-test prostředí před formálním submitem. Klienti by měli mít možnost si model neformálně otestovat proti omezené sadě scénářů dřív, než zaplatí za plný certifikační běh — snižuje to friction a zvyšuje konverzi.

Reprodukovatelnost prostředí (clean-state sandboxing). Moderní evaluation platformy zdůrazňují, že každý test běh musí startovat z čistého, konzistentního stavu — jinak "environment drift" znehodnotí srovnatelnost výsledků mezi klienty. Tohle přímo navazuje na váš determinismus požadavek, ale je to samostatná infrastrukturní feature (fresh sandbox per run), ne jen fixed timestep.

Co jsme zapomněli — Nice-to-Have / diferenciátory
Leaderboard s verzováním datasetu i modelu zvlášť. Existující platformy (Clarifai, GAIA) ukazují, že leaderboard musí sledovat nejen verzi modelu, ale i verzi scénáře/datasetu, na kterém byl testován — jinak nejde fair porovnávat výsledky napříč časem. Pro váš "benchmark index" napříč klienty je tohle klíčové, jinak nebude leaderboard obhajitelný.

Historical trend view — zlepšuje se model klienta v čase? Grafické zobrazení, jak se konkrétní klientský model vyvíjí verzi od verze — silný retention nástroj, protože klient se vrací sledovat progres, ne jen kupuje jednorázový report.

Human/expert baseline pro srovnání. Kolik z těchto scénářů by zvládl zkušený lidský operátor/pilot? Bez baseline je skóre modelu abstraktní číslo bez kontextu — s baseline je najednou "tento model je na 80% úrovně zkušeného operátora" a to je prodejní argument.

Explainability/interpretability report jako samostatný výstup. Nejen "model uspěl/neuspěl", ale "proč" — jaké faktory vedly k rozhodnutí v kritickém momentě. Tohle je nutné pro IHL compliance argumentaci i pro klienta, který chce vědět, co konkrétně zlepšit.

API/SDK pro CI/CD integraci. Pokročilí klienti (velké defense-tech firmy s vlastním vývojovým cyklem) budou chtít benchmark spustit automaticky při každém novém modelovém buildu, ne manuálně přes portál — to je standard u moderních eval nástrojů a otevírá dveře k enterprise retainer modelu.

Marketplace/plugin systém pro scenario autory. Dlouhodobě — umožnit třetím stranám (akademikům, vlastním expertům) tvořit a prodávat vlastní scénářové balíčky do vaší arény, podobně jako plugin ekosystém. Tohle zvyšuje "nekonečnou tvořitelnost" bez toho, abyste museli všechny scénáře psát sami.

Ensemble/multi-model comparison view. Klient testuje 3 kandidátní modely najednou proti stejné sadě scénářů a chce vedle sebe srovnávací tabulku, ne 3 oddělené reporty.

Aktualizovaná tabulka priorit
Feature	Kategorie	Proč to chybělo
Feature	Kategorie	Proč to chybělo
Adversarial/spoofing robustness testing	Must-have	Testovali jsme jen "fér" bojové scénáře, ne útoky na samotný model
Regression/verzovací diff mezi modely	Must-have	Klienti se vracejí s novými verzemi, ne jen jednou
Sandbox self-test před platbou	Must-have	Snižuje friction, standard v SaaS eval nástrojích
Clean-state reprodukovatelnost	Must-have	Jinak determinismus na papíře nefunguje v praxi
Leaderboard s dataset+model verzováním	Nice-to-have	Nutné pro fair cross-client srovnání
Human/expert baseline	Nice-to-have	Dává skóre kontext a prodejní hodnotu
Explainability report	Nice-to-have	Nutné pro IHL argumentaci i klientské zlepšení
CI/CD API integrace	Nice-to-have (Rok 2)	Enterprise retainer diferenciátor
Scenario marketplace/plugin systém	Nice-to-have (dlouhodobé)	Škáluje tvorbu obsahu bez vás
Ensemble/multi-model comparison	Nice-to-have	Zvyšuje hodnotu jednoho testovacího běhu


