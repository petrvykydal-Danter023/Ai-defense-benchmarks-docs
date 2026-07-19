# Technologický Stack: Defense AI Arena

Tento dokument definuje technologickou architekturu pro "Crucible" simulační a evaluační engine. Stack je navržen pro vysokou věrnost fyzikální simulace, přesnou replikaci taktických podmínek (včetně Electronic Warfare) a maximální bezpečnost.

## 1. Simulační Jádro (Simulation Engine)
* **Gazebo Harmonic / Ignition**: Hlavní fyzikální simulátor s vysokou přesností pro UAV/UGV dynamiku.
* **ROS 2 (Robot Operating System 2)**: Middleware pro komunikaci mezi senzory, algoritmy a hardwarem. Standard v moderní robotice.
* **PX4 SITL / ArduPilot SITL**: Software-In-The-Loop simulace letových kontrolérů (Flight Controllers), která běží proti stejnému kódu jako na reálném hardwaru.
* **Unreal Engine 5 (Optional/Visuals)**: Pro fotorealistické generování syntetických vizuálních dat a trénink vizuálních modelů (když Gazebo nestačí).

## 2. RF & Electronic Warfare Simulace
* **GNU Radio**: Jádro pro simulaci rádiového spektra a útoků typu jamming/spoofing.
* **Vlastní EW Pluginy**: Modely rušení GNSS (GPS jamming) a narušení datových linek (C2 link loss). Umožňuje testovat, jak se AI zachová při ztrátě signálu.

## 3. Orchestrace a Testovací Pipeline (Eval-as-Code)
* **Kubernetes (K8s)**: Pro orchestraci masivních, paralelních simulačních testů (Monte Carlo simulace tisíců scénářů najednou).
* **Docker**: Každý dodaný AI model běží ve vlastním izolovaném, air-gapped kontejneru pro zamezení úniku dat.
* **Python (FastAPI / gRPC)**: Řídící vrstva pro spouštění scénářů, sběr telemetrie a komunikaci mezi testovaným modelem a simulátorem.
* **GitLab CI / GitHub Actions**: Integrace pro automatické spouštění testů při pushnutí nového kódu (Continuous Evaluation).

## 4. AI & Data Analytika
* **PyTorch / TensorFlow**: Pro případnou interní analýzu chování modelů a tvorbu syntetických datových generátorů.
* **TimescaleDB (PostgreSQL)**: Časosběrná databáze pro ukládání tisíců datových bodů za sekundu (telemetrie, pozice, latence reakcí).
* **Grafana / Kibana (ELK)**: Pro vizualizaci metrik a tvorbu technického podkladu pro závěrečný report.

## 5. Klientský Portál a Webový Dashboard
* **Frontend**: Next.js (React), Tailwind CSS pro rychlý a moderní UI.
* **Live Vizualizace**: Three.js / WebGL pro živý 3D náhled dronu bojujícího v aréně přímo v prohlížeči klienta.
* **Komunikace**: WebSockets pro přenos live telemetrie do dashboardu bez zpoždění.

## 6. Bezpečnost a Compliance (Moat)
* **Zero Trust & Air-Gapped Podpora**: Schopnost nasadit celý testovací engine na lokálních, odpojených serverech uvnitř SCIF (Sensitive Compartmented Information Facility) u klienta.
* **Kryptografická Verifikace**: Každý vydaný testovací report (PDF/JSON) je digitálně podepsán a hašován na veřejném blockchainu nebo státním PKI, aby klient nemohl zfalšovat výsledky.
