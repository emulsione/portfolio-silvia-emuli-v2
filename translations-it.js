/**
 * Curated Italian translations for all 4 case studies (MIA, CURÌ, BIBOO, SA PIZZEDDA)
 * and shared project/lightbox UI chrome.
 * Untranslatable disciplinary terms (Service Design, Product-Service System, UX/UI,
 * Art Direction, Brand Identity, Valore D, Politecnico di Milano, project names) are preserved.
 */
(function () {
  const MAP = {
    // --- SHARED PROJECT CHROME & LIGHTBOX ---
    'THE CHALLENGE': 'LA SFIDA',
    'STRATEGY & VALUE': 'STRATEGIA E VALORE',
    'Core capability:': 'Funzione chiave:',
    'What it replaces:': 'Cosa sostituisce:',
    'CLICK TO EXPLORE ↓': 'CLICCA PER ESPLORARE ↓',
    'Click to enlarge ↗': 'Clicca per ingrandire ↗',
    'CLICK TO ZOOM ↗': 'CLICCA PER INGRANDIRE ↗',
    'Scroll top to bottom or click to enlarge ↗': 'Scorri dall\'alto in basso o clicca per ingrandire ↗',
    'Live prototype': 'Prototipo live',
    'Interactive Figma prototype': 'Prototipo interattivo Figma',
    'website link': 'link al sito',
    'Full 6-Screen Sheet': 'Vista completa 6 schermate',
    'Back to Process Timeline': 'Torna alla Process Timeline',
    'Close [ESC] ✕': 'Chiudi [ESC] ✕',
    'Reset': 'Ripristina',
    'Previous project': 'Progetto precedente',
    'Next project': 'Progetto successivo',

    // --- PROJECT HERO CONTEXTS & CATEGORIES ---
    '01_ SERVICE DESIGN & FIELD RESEARCH': '01_ SERVICE DESIGN E RICERCA SUL CAMPO',
    'Master Thesis _ 2026 _ Individual Project': 'Tesi Magistrale _ 2026 _ Progetto Individuale',
    '01_ SERVICE DESIGN · UX/UI FOCUS': '01_ SERVICE DESIGN · FOCUS UX/UI',
    'Final Synthesis Studio _ 2025 _ Group Project': 'Laboratorio di Sintesi Finale _ 2025 _ Progetto di Gruppo',
    '01_ SERVICE DESIGN · STARTUP & PRODUCT': '01_ SERVICE DESIGN · STARTUP E PRODOTTO',
    'Startup Course _ 2023 _ Group Project': 'Corso Startup _ 2023 _ Progetto di Gruppo',
    '02_ BRAND IDENTITY & ART DIRECTION': '02_ BRAND IDENTITY E ART DIRECTION',
    'TerraViva Competitions _ 2026 _ Group Project': 'Concorso TerraViva _ 2026 _ Progetto di Gruppo',
    'FIELD RESEARCH': 'RICERCA SUL CAMPO',
    'PUBLIC MOBILITY': 'MOBILITÀ PUBBLICA',
    'DIGITAL PLATFORM': 'PIATTAFORMA DIGITALE',
    'STARTUP VENTURE': 'STARTUP',
    'BUSINESS STRATEGY': 'STRATEGIA DI BUSINESS',

    // =========================================================================
    // 1. MIA
    // =========================================================================
    'MIA is a Product-Service System designed to improve first- and last-mile accessibility to public transportation in the Milan-Brianza area. It connects existing mobility services, public transport and a targeted mobility credit through an integrated service and digital experience.':
      'MIA è un Product-Service System progettato per migliorare l\'accessibilità di primo e ultimo miglio al trasporto pubblico nell\'area Milano-Brianza. Collega i servizi di mobilità esistenti, il trasporto pubblico e un credito mobilità mirato in un\'unica esperienza di servizio e digitale.',
    'Improve access to public transportation in peri-urban areas, where first- and last-mile connections are often fragmented or insufficient, creating barriers to the use of public transport.':
      'Migliorare l\'accesso al trasporto pubblico nelle aree periurbane, dove i collegamenti di primo e ultimo miglio sono spesso frammentati o insufficienti e creano barriere concrete all\'uso dei mezzi pubblici.',
    'Make public transport more accessible and easier to use by improving last-mile continuity and connecting fragmented mobility services into a more coherent experience.':
      'Rendere il trasporto pubblico più accessibile e semplice da usare migliorando la continuità dell\'ultimo miglio e connettendo servizi di mobilità frammentati in un\'esperienza coerente.',
    'service offering': 'offerta di servizio',
    '5 integrated multi-modal offerings connecting suburban territories with seamless digital and physical touchpoints.':
      '5 offerte multimodali integrate che collegano i territori periurbani attraverso touchpoint fisici e digitali continui.',
    'Last-Mile Access Enablement': 'Abilitazione dell\'Ultimo Miglio',
    'Primary Offering · Structural Access & Proximity': 'Offerta Primaria · Accesso Strutturale e Prossimità',
    'Reframes the last mile not as an individual responsibility, but as a supported condition embedded directly within the journey. Reconnects access, proximity, and territorial coordination so users reach public transit nodes with reduced physical effort and uncertainty.':
      'Riformula l\'ultimo miglio non più come responsabilità individuale, ma come condizione supportata dentro il viaggio. Riconnette accesso, prossimità e coordinamento territoriale per raggiungere i nodi di trasporto con meno fatica e incertezza.',
    'Facilitates first/last-mile access to public transport nodes through integrated territorial coordination.':
      'Facilita l\'accesso di primo e ultimo miglio ai nodi del trasporto pubblico tramite coordinamento territoriale integrato.',
    'Eliminates the isolating burden on commuters to solve fragmented suburban transfers on their own.':
      'Elimina il peso isolante per i pendolari di dover risolvere da soli spostamenti periurbani frammentati.',
    'Decision Support and Cognitive Mediation': 'Supporto Decisionale e Mediazione Cognitiva',
    'Primary Offering · Journey Lifecycle Mediation': 'Offerta Primaria · Mediazione del Viaggio',
    'Operates across the entire journey lifecycle, shifting interpretative burden away from the user by mediating complexity into clarity. Instead of multiplying choices, it helps users understand feasible routes without imposing rigid decisions.':
      'Agisce lungo l\'intero ciclo di viaggio, alleggerendo lo sforzo interpretativo dell\'utente trasformando la complessità in chiarezza. Invece di moltiplicare le opzioni, aiuta a leggere percorsi realistici senza imporre scelte rigide.',
    'Reduces cognitive load, broadens accessibility across diverse profiles, and creates a legible mobility experience.':
      'Riduce il carico cognitivo, amplia l\'accessibilità a profili diversi e rende leggibile l\'esperienza di mobilità.',
    'Eliminates overwhelming choice proliferation, stressful route interpretation, and static timetable anxiety.':
      'Elimina l\'eccesso di alternative confuse, l\'interpretazione stressante dei percorsi e l\'ansia da orari statici.',
    'Reliability Intelligence': 'Intelligenza di Affidabilità',
    'Secondary Offering · Collective Lived Experience': 'Offerta Secondaria · Esperienza Collettiva',
    'Delivers a collective learning dimension into the system where reliability emerges from lived experience and contextual feedback rather than fixed theoretical claims. Aggregated signals progressively tune route recommendations.':
      'Introduce una dimensione di apprendimento collettivo in cui l\'affidabilità nasce dall\'esperienza vissuta e dai feedback di contesto, anziché da orari puramente teorici. I segnali aggregati affinano progressivamente i percorsi suggeriti.',
    'Iteratively refines transit reliability through aggregated traveler feedback and real-world continuity.':
      'Affina progressivamente l\'affidabilità dei tragitti tramite feedback aggregati dei viaggiatori e continuità reale.',
    'Replaces blind trust in rigid, unmonitored theoretical timetables with experiential proof.':
      'Sostituisce la fiducia cieca in orari teorici rigidi con conferme basate sull\'esperienza reale.',
    'Reassurance and Continuity Support': 'Rassicurazione e Supporto alla Continuità',
    'Secondary Offering · Vulnerability & Visibility': 'Offerta Secondaria · Sicurezza Percepita e Visibilità',
    'Addresses perceived vulnerability as a major barrier to transit adoption. Mediates instances of uncertainty by supporting spatial continuity, visibility, and access to assistance (contextual guidance, emergency escalation) during fragile night-time or peripheral phases.':
      'Affronta la vulnerabilità percepita come una delle principali barriere all\'uso dei mezzi pubblici. Media i momenti di incertezza offrendo continuità spaziale, visibilità e accesso rapido all\'assistenza nelle fasce serali o periferiche.',
    'Fosters autonomy, presence, and personal safety through contextual guidance and reassurance tools.':
      'Favorisce autonomia, presenza e sicurezza personale attraverso guida contestuale e strumenti di rassicurazione.',
    'Removes the feeling of abandonment, disorientation, and isolation in suburban transit settings.':
      'Riduce la sensazione di abbandono, disorientamento e isolamento nei contesti di trasporto periurbani.',
    'Behaviour Reinforcement': 'Rinforzo delle Abitudini',
    'Secondary Offering · Longitudinal Habit Continuity': 'Offerta Secondaria · Continuità nel Tempo',
    'Addresses the temporal dimension of modal shift, preventing users from reverting to private cars when transit feels demanding. Makes individual effort visible through lightweight feedback and personal tracking without pressure or moral framing.':
      'Agisce sulla dimensione temporale del cambio di abitudine, evitando il ritorno all\'auto privata alle prime difficoltà. Rende visibili i progressi personali con feedback leggeri e indicatori concreti, senza pressioni.',
    'Reinforces progress and habit continuity through visual tracking indicators of time, cost, and ecological impact.':
      'Consolida i progressi e la continuità d\'uso con indicatori visivi su tempo, risparmio economico e impatto ambientale.',
    'Prevents commuter drop-off back into habitual private car reliance after initial transit friction.':
      'Previene l\'abbandono verso l\'auto privata dopo i primi attriti iniziali con il trasporto pubblico.',
    'process timeline': 'process timeline',
    'Vertical 3D design process stack: from foundational territory research at the base to validated output at the top.':
      'Processo di design in pila verticale 3D: dalla ricerca territoriale di base fino agli output validati in cima.',
    'READ BOTTOM TO TOP': 'LEGGI DAL BASSO VERSO L\'ALTO',
    'Click the levels': 'Clicca i livelli',
    'highlighted in orange': 'evidenziati in arancione',
    'to explore deliverables below': 'per esplorare i deliverable sotto',
    'UNDERSTAND THE CONTEXT': 'COMPRENDERE IL CONTESTO',
    'Deep-dive analysis into the territorial mobility context, suburban transit habits, and emerging mobility trends across Milan and Monza-Brianza.':
      'Analisi approfondita del contesto territoriale, delle abitudini di spostamento periurbane e dei trend emergenti tra Milano e Monza-Brianza.',
    'UNDERSTAND THE USER': 'COMPRENDERE L\'UTENTE',
    'Field research capturing real commuter archetypes, night-time safety considerations, and baseline travel friction in peri-urban territories.':
      'Ricerca sul campo su profili reali di pendolari, sicurezza serale e attriti quotidiani nei territori periurbani.',
    'MAP THE SYSTEM': 'MAPPARE IL SISTEMA',
    'Framing institutional, public-private, and municipal relationships governing suburban transit and identifying strategic opportunity spaces.':
      'Mappatura delle relazioni istituzionali, pubblico-private e comunali che governano il trasporto periurbano e degli spazi di opportunità.',
    'CO-DESIGN AND IDEATE': 'CO-DESIGN E IDEAZIONE',
    'Participatory sessions with commuters, transport operators, and local stakeholders to generate, prioritize, and prototype potential solutions.':
      'Sessioni partecipative con pendolari, operatori di trasporto e stakeholder locali per generare, prioritizzare e prototipare soluzioni.',
    'DESIGN THE SERVICE': 'PROGETTARE IL SERVIZIO',
    'Defining the end-to-end multimodal service architecture, multi-scenario user journeys, and systemic governance model.':
      'Definizione dell\'architettura multimodale end-to-end, degli scenari di viaggio e del modello di governance di sistema.',
    'DESIGN THE EXPERIENCE': 'PROGETTARE L\'ESPERIENZA',
    'Crafting the digital application touchpoints: information architecture, systemic wireframes, visual design, and interactive prototype.':
      'Progettazione dei touchpoint digitali: architettura informativa, wireframe di sistema, visual design e prototipo interattivo.',
    'TEST AND ITERATE': 'TESTARE E ITERARE',
    'Real-world field usability observation at Metro Piola station, UI interaction refinements, and a 4-phase rollout roadmap.':
      'Osservazione di usabilità sul campo alla stazione Metro Piola, rifiniture di interazione UI e roadmap di rilascio in 4 fasi.',
    'APPLICATION & UI DESIGN': 'APPLICAZIONE E UI DESIGN',
    'wireframes': 'wireframe',
    'Complete systemic screen architecture and navigational hierarchy linking 45+ wireframe states across multi-modal routing, fallback logic, and safety protocols.':
      'Architettura completa delle schermate e gerarchia di navigazione con oltre 45 stati wireframe tra routing multimodale, logiche di fallback e protocolli di sicurezza.',
    'logo and palette': 'logo e palette',
    'An informal visual moodboard bringing together the core color palette, app icon explorations, and graphic details that set MIA\'s vibrant and friendly mood.':
      'Moodboard visivo che raccoglie la palette cromatica, le esplorazioni dell\'icona app e i dettagli grafici che definiscono il tono vivace e accessibile di MIA.',
    'example user flow': 'esempio di user flow',
    'Key mobile journey: route selection, last-mile carpooling integration, role confirmation, and live travel companion escort.':
      'Flusso mobile chiave: scelta del percorso, integrazione del carpooling per l\'ultimo miglio, conferma del ruolo e accompagnamento live.',
    'Route Details': 'Dettagli percorso',
    'Select Option': 'Scelta opzione',
    'Confirmed Route': 'Percorso confermato',
    'Carpooling Role': 'Ruolo carpooling',
    'Carpooling Setup': 'Setup carpooling',
    'stakeholder ecosystem': 'ecosistema stakeholder',
    'Mapping existing mobility operators across Milan, Common, and Monza, alongside the multi-stakeholder governance blueprint for the new MIA service.':
      'Mappatura degli operatori di mobilità tra Milano, Comuni e Monza, affiancata dal modello di governance multi-stakeholder del nuovo servizio MIA.',
    'Current Mobility Ecosystem (As-Is Operators)': 'Ecosistema Mobilità Attuale (Operatori As-Is)',
    'MIA Service Governance Map (To-Be Ecosystem)': 'Mappa di Governance MIA (Ecosistema To-Be)',
    'service user journeys': 'user journey del servizio',
    'To-be multimodal user journeys enabled by the MIA service ecosystem: personalized routing, reassurance fallback logic, and last-mile coordination for 3 commuter archetypes.':
      'User journey multimodali to-be abilitati dall\'ecosistema MIA: routing personalizzato, logiche di rassicurazione e coordinamento dell\'ultimo miglio per 3 archetipi di pendolari.',
    'Luca, 24 · Strategic Car Owner': 'Luca, 24 · Automobilista strategico',
    'Maria, 52 · Safety-Oriented with Fallback': 'Maria, 52 · Orientata alla sicurezza con fallback',
    'Giulia, 21 · Cost-Sensitive Student': 'Giulia, 21 · Studentessa attenta ai costi',
    'maas logic & prioritization algorithm': 'logica MaaS e algoritmo di prioritizzazione',
    'Conceptual flow diagram of MIA\'s recommendation engine: processing user feedback, implicit travel data, and operational signals across 5 sequential layers.':
      'Diagramma concettuale del motore di raccomandazione di MIA: elabora feedback utenti, dati impliciti di viaggio e segnali operativi su 5 livelli sequenziali.',
    'as-is customer journey map': 'customer journey map as-is',
    'Baseline peri-urban mobility experience: analyzing user actions, thoughts, emotional dips, critical pain points, and systemic opportunities across 6 travel stages.':
      'Esperienza attuale di mobilità periurbana: analisi di azioni, pensieri, cali emotivi, criticità e opportunità sistemiche in 6 fasi di viaggio.',
    'commuter personas': 'personas dei pendolari',
    '3 commuter archetypes derived from quantitative surveys and field research across Monza-Brianza: mapping age, mobility resources, constraints, and safety perception.':
      '3 archetipi emersi da questionari quantitativi e ricerca sul campo in Monza-Brianza: età, risorse di mobilità, vincoli e percezione di sicurezza.',
    'Maria, 52 · Risk-Averse & Reassurance': 'Maria, 52 · Bisogno di sicurezza e rassicurazione',
    'Luca, 24 · Pragmatic Car Owner': 'Luca, 24 · Automobilista pragmatico',
    'final research insights': 'insight finali di ricerca',
    '4 strategic pillars synthesizing commuter behaviors: framing mobility as emotional uncertainty, the last mile as a tipping point, safety as a trust driver, and behavioral friction reduction.':
      '4 pilastri strategici sui comportamenti dei pendolari: mobilità come incertezza emotiva, ultimo miglio come punto di svolta, sicurezza come leva di fiducia e riduzione degli attriti.',

    // =========================================================================
    // 2. CURÌ
    // =========================================================================
    'Curì is a dual-sided digital service connecting post-graduate women in STEM with companies committed to inclusive workplaces, developed in partnership with Valore D.':
      'Curì è un servizio digitale dual-sided che mette in contatto neolaureate nelle discipline STEM con aziende impegnate in ambienti di lavoro inclusivi, sviluppato in collaborazione con Valore D.',
    'In Italy, only 18.2% of women students choose technical studies and 8.8% graduate in STEM, earning 27.8% less than men. Field research shows 60% feel less confident than male peers and 30% face impostor syndrome, while 70% of companies lack mentorship and bias-free hiring.':
      'In Italia solo il 18,2% delle studentesse sceglie studi tecnici e l\'8,8% si laurea in STEM, guadagnando il 27,8% in meno rispetto agli uomini. Dalla ricerca sul campo emerge che il 60% si sente meno sicura dei colleghi uomini e il 30% sperimenta la sindrome dell\'impostore, mentre il 70% delle aziende non ha programmi di mentorship né selezione priva di bias.',
    'Create a trusted bridge between women in STEM and inclusive employers, providing women with better access, preparation and transparency while encouraging companies to strengthen their DE&I practices. Partnering with Valore D, Curì unites photo-free AI matching, career coaching, and audited DE&I rankings.':
      'Creare un ponte di fiducia tra donne in ambito STEM e aziende inclusive, offrendo accesso trasparente e preparazione mirata mentre si spingono le aziende a rafforzare le proprie pratiche DE&I. Con Valore D, Curì unisce matching AI senza foto, career coaching e classifiche DE&I verificate.',
    '5 dual-sided offerings connecting STEM women and inclusive employers with Valore D.':
      '5 offerte dual-sided che mettono in relazione donne STEM e aziende inclusive insieme a Valore D.',
    'Bias-Free AI Profile Matching': 'Matching AI dei Profili Senza Bias',
    'Core Offering · Women & Companies': 'Offerta Core · Candidate e Aziende',
    'AI engine matching STEM graduates and inclusive employers via weighted parameters, without profile photos.':
      'Motore AI che abbina laureate STEM e aziende inclusive tramite parametri pesati, senza foto profilo.',
    'Computes transparent match scores and surfaces high-potential alternative profiles.':
      'Calcola punteggi di compatibilità trasparenti e valorizza anche profili alternativi ad alto potenziale.',
    'Unconscious visual bias, gendered job filters, and manual screening.':
      'Bias visivi inconsci, filtri di genere negli annunci e screening manuale.',
    'Career Prep & 1-on-1 Mock Interviews': 'Preparazione Carriera e Colloqui Simulati 1-a-1',
    'Primary Offering · For Women in STEM': 'Offerta Primaria · Per Donne in STEM',
    'Personalized skill-gap roadmaps and 1-on-1 mock interviews with career consultants before company selection.':
      'Percorsi personalizzati per colmare i gap di competenze e simulazioni di colloquio 1-a-1 con consulenti prima della selezione.',
    'Builds interview readiness and bridges partial compatibility gaps.':
      'Rafforza la preparazione ai colloqui e aiuta a colmare eventuali gap parziali di compatibilità.',
    'The 60% confidence gap and 30% impostor syndrome in STEM graduates.':
      'Il gap di fiducia (60%) e la sindrome dell\'impostore (30%) tra le laureate STEM.',
    '"Scelte" Podcast & Awareness Hub': 'Podcast "Scelte" e Hub di Consapevolezza',
    'Secondary Offering · For Women in STEM': 'Offerta Secondaria · Per Donne in STEM',
    'Open media hub with Valore D featuring the "Scelte" podcast, STEM role models, and networking events.':
      'Hub editoriale aperto con Valore D dedicato al podcast "Scelte", role model STEM ed eventi di networking.',
    'Delivers accessible awareness on workplace bias, equal pay, and career paths.':
      'Offre informazione accessibile su bias sul lavoro, parità salariale e percorsi di carriera.',
    'Rigid mandatory courses and lack of visible women STEM role models.':
      'Corsi obbligatori rigidi e mancanza di modelli femminili visibili in ambito STEM.',
    'Ambassador Mentorship & Follow-Up': 'Mentorship Ambassador e Follow-Up',
    'Direct peer mentorship from women placed via Curì, plus 3-month post-hire integration surveys.':
      'Mentorship diretta alla pari con donne già inserite tramite Curì, più questionari di integrazione a 3 mesi dall\'assunzione.',
    'Offers insider company culture checks and tracks real workplace retention.':
      'Permette di verificare la cultura aziendale dall\'interno e monitorare la reale permanenza in azienda.',
    'Blind applications to unverified workplaces and post-hire isolation.':
      'Candidature al buio verso ambienti non verificati e isolamento dopo l\'ingresso.',
    'Valore D DE&I Audit & Public Rating': 'Audit DE&I Valore D e Rating Pubblico',
    'Primary & Secondary · For STEM Companies': 'Primaria e Secondaria · Per Aziende STEM',
    'Corporate bias training, semi-annual DE&I audits, and a public transparency ranking across 5 KPIs.':
      'Formazione aziendale sui bias, audit DE&I semestrali e classifica pubblica di trasparenza su 5 KPI.',
    'Certifies and benchmarks real corporate inclusivity and gender balance.':
      'Certifica e confronta la reale inclusività aziendale e l\'equilibrio di genere.',
    'Self-declared DE&I badges and superficial pinkwashing.':
      'Badge DE&I autocertificati e operazioni superficiali di pinkwashing.',
    'dual-sided ux/ui experience': 'esperienza ux/ui dual-sided',
    'Portal for women on the left and a weighted recruitment dashboard for companies on the right.':
      'Portale per le candidate a sinistra e dashboard di selezione a parametri pesati per le aziende a destra.',
    'Sign up': 'Registrazione',
    'Candidate Sign Up & Onboarding': 'Registrazione e Onboarding Candidate',
    '100% free candidate portal in soft lavender with clear GDPR and privacy onboarding.':
      'Portale gratuito per le candidate con onboarding trasparente su privacy e GDPR.',
    'Bias-Free Curriculum & Personal Pitch': 'Curriculum Senza Bias e Pitch Personale',
    'Photo-free profile builder capturing Education, Hard/Soft Skills, Languages, Work Mode, and Pitch.':
      'Creazione profilo senza foto focalizzata su formazione, competenze tecniche e trasversali, lingue, modalità di lavoro e pitch.',
    'AI Job Matching & Improvement Path': 'Matching AI e Percorso di Miglioramento',
    'Shows compatibility scores (90%, 71%, 65%) plus targeted skill-gap courses for dream employers.':
      'Mostra percentuali di compatibilità (90%, 71%, 65%) e corsi mirati per raggiungere le aziende desiderate.',
    'Company check': 'Scheda azienda',
    'Company Profile & DE&I Transparency': 'Profilo Aziendale e Trasparenza DE&I',
    'Displays verified employee ratings on Interview Difficulty (2.8/5) and Inclusivity Perception (4.5/5).':
      'Mostra valutazioni verificate su difficoltà dei colloqui (2.8/5) e percezione di inclusività (4.5/5).',
    'Direct HR Chat & Interview Support': 'Chat Diretta HR e Supporto Colloqui',
    'Direct messaging channel to align with HR managers and book 1-on-1 mock interviews.':
      'Canale diretto per dialogare con i team HR e prenotare simulazioni di colloquio 1-a-1.',
    'Post-Interview & Workplace Feedback': 'Feedback Post-Colloquio e Ambiente di Lavoro',
    '4-part survey after interviews and every 3 months post-hire to update company DE&I scores.':
      'Questionario in 4 parti dopo i colloqui e ogni 3 mesi dall\'assunzione per aggiornare gli indici DE&I.',
    'Corporate Sign Up & B2B Portal': 'Registrazione Aziende e Portale B2B',
    'Dedicated B2B onboarding portal for STEM employers after initial Valore D alignment.':
      'Portale di onboarding B2B dedicato alle aziende STEM dopo l\'allineamento iniziale con Valore D.',
    'Company profile': 'Profilo azienda',
    'Company Profile & Talent Dashboard': 'Profilo Aziendale e Dashboard Talenti',
    'Central hub to manage corporate DE&I commitments, open roles, and saved candidates.':
      'Hub centrale per gestire impegni DE&I, posizioni aperte e profili salvati.',
    'Job position': 'Posizione aperta',
    'Weighted Parameter Job Configurator': 'Configuratore Ruoli a Parametri Pesati',
    'Co-designed role builder where HR weights objective criteria instead of writing biased job ads.':
      'Strumento co-progettato con cui l\'HR assegna pesi a criteri oggettivi invece di scrivere annunci con bias.',
    'Job completed': 'Ruolo pubblicato',
    'Published Role & Active Criteria Tags': 'Posizione Pubblicata e Criteri Attivi',
    'Consolidated view of a published STEM position with active parameter weights ready for matching.':
      'Vista completa di una posizione STEM pubblicata con i pesi attivi pronti per il matching.',
    'Ranked Matches & Alternative Pool': 'Match Classificati e Pool Alternativo',
    'Lists top matches (90%, 82%, 70%) alongside high-potential alternative candidates.':
      'Elenca i migliori match (90%, 82%, 70%) affiancati da profili alternativi ad alto potenziale.',
    'Plan interview': 'Pianifica colloquio',
    'Candidate Chat & Interview Scheduler': 'Chat Candidate e Agenda Colloqui',
    'Integrated chat enabling HR teams to contact matched candidates and schedule interviews.':
      'Chat integrata che permette ai team HR di contattare le candidate compatibili e fissare i colloqui.',
    'Curì AI Matching': 'Matching AI di Curì',
    'Algorithmic Flow': 'Flusso Algoritmico',
    'The matching algorithm for Curì involves eight sequential stages. Point at any step along the path to read a brief insight.':
      'L\'algoritmo di matching di Curì si articola in otto fasi sequenziali. Passa su ogni passaggio lungo il percorso per leggerne il funzionamento.',
    'Input Data': 'Dati in ingresso',
    'STEP 01 · INPUT DATA': 'FASE 01 · DATI IN INGRESSO',
    'Collects photo-free candidate profiles (education, hard/soft skills, languages, preferences) and company role requirements.':
      'Raccoglie profili senza foto (formazione, competenze, lingue, preferenze) e i requisiti dei ruoli aziendali.',
    'Normalize Criteria': 'Normalizzazione criteri',
    'STEP 02 · NORMALIZE CRITERIA': 'FASE 02 · NORMALIZZAZIONE CRITERI',
    'Standardizes education levels, technical skills, languages, and work-mode preferences into comparable objective metrics.':
      'Standardizza titoli di studio, competenze tecniche, lingue e modalità di lavoro in metriche oggettive confrontabili.',
    'Assign Weights': 'Assegnazione pesi',
    'STEP 03 · ASSIGN WEIGHTS': 'FASE 03 · ASSEGNAZIONE PESI',
    'Companies assign priority weights to each criterion instead of publishing biased text job descriptions.':
      'Le aziende assegnano pesi di priorità a ciascun criterio invece di pubblicare annunci testuali con bias.',
    'Weighted Scores': 'Punteggi pesati',
    'STEP 04 · WEIGHTED SCORES': 'FASE 04 · PUNTEGGI PESATI',
    'Computes weighted compatibility scores across all candidates and open STEM positions.':
      'Calcola punteggi di compatibilità pesati tra tutte le candidate e le posizioni STEM aperte.',
    'Rank Candidates': 'Classifica candidate',
    'STEP 05 · RANK CANDIDATES': 'FASE 05 · CLASSIFICA CANDIDATE',
    'Orders candidates by compatibility percentage for each open role and highlights high-potential alternative profiles.':
      'Ordina i profili per percentuale di compatibilità per ogni ruolo aperto e segnala profili alternativi ad alto potenziale.',
    'Match Assignment': 'Assegnazione match',
    'STEP 06 · MATCH ASSIGNMENT': 'FASE 06 · ASSEGNAZIONE MATCH',
    'Pairs top-ranked candidates with matching STEM employers based on mutual compatibility thresholds.':
      'Abbina i profili più compatibili con le aziende STEM in base a soglie di compatibilità reciproca.',
    'Resolve Conflicts': 'Risoluzione conflitti',
    'STEP 07 · RESOLVE CONFLICTS': 'FASE 07 · RISOLUZIONE CONFLITTI',
    'Iteratively resolves overlapping match assignments using each candidate\'s preferred employer ranking.':
      'Risolve iterativamente le sovrapposizioni tenendo conto delle preferenze aziendali di ciascuna candidata.',
    'Final Matches': 'Match finali',
    'STEP 08 · FINAL MATCHES': 'FASE 08 · MATCH FINALI',
    'Delivers verified matches to both workspaces, unlocking direct HR chat and personalized skill-gap suggestions.':
      'Consegna i match verificati in entrambe le aree, sbloccando la chat diretta HR e i suggerimenti formativi.',
    'website as a key touchpoint': 'il sito come touchpoint chiave',
    'Service Touchpoint 06 · Digital platform connecting women in STEM and DEI-committed companies.':
      'Touchpoint 06 · Piattaforma digitale che collega donne in STEM e aziende impegnate nella DE&I.',
    'Curì’s website serves as the core service touchpoint, connecting women in STEM with DEI-committed employers. It features dedicated personal spaces for applicants and HR managers, intuitive candidate matchmaking, audited corporate DEI rankings, and an ambassador community.':
      'Il sito di Curì è il touchpoint centrale del servizio: integra aree dedicate per candidate e HR manager, matching intuitivo, classifiche aziendali DE&I verificate e la community di ambassador.',
    'Showcase of the service': 'Presentazione del servizio',
    'The homepage serves as the first point of interaction, clearly stating Curì’s mission to close the gender gap in STEM. Its intuitive layout presents platform offerings and key results to build transparency and user confidence.':
      'La homepage è il primo punto di contatto e racconta chiaramente la missione di Curì per ridurre il divario di genere nelle STEM, mostrando offerta e risultati chiave con trasparenza.',
    'About Us & DE&I Value': 'Chi siamo e valore DE&I',
    '4 Inclusion Pillars': '4 Pilastri dell\'Inclusione',
    'Highlights the 4 proven benefits of diverse teams: Innovation, Performance, Reputation, Efficiency.':
      'Mette in luce i 4 benefici dimostrati dei team diversificati: Innovazione, Performance, Reputazione ed Efficienza.',
    'Valore D Leaderboard': 'Classifica Valore D',
    'Public corporate leaderboard scored across 5 audited diversity, retention, and pay-equity KPIs.':
      'Classifica pubblica aziendale basata su 5 KPI verificati di diversità, retention ed equità salariale.',
    'Awareness & "Scelte"': 'Consapevolezza e "Scelte"',
    'Podcast & Events': 'Podcast ed Eventi',
    'Features the "Scelte" podcast, gender-bias articles, and national STEM career events.':
      'Raccoglie il podcast "Scelte", articoli sui bias di genere ed eventi nazionali di orientamento STEM.',
    'Ambassadors Team': 'Team Ambassador',
    'Peer Community': 'Community alla Pari',
    'Connects applicants with women previously hired through Curì for candid peer mentorship.':
      'Mette in contatto le candidate con donne già assunte tramite Curì per un confronto sincero alla pari.',
    'service & system tools': 'strumenti di servizio e sistema',
    'Key architectural maps: Service Offering Map, Stakeholder Ecosystem Map, End-to-End Service Blueprint, and Competitive Benchmark.':
      'Mappe chiave di architettura: Service Offering Map, Stakeholder Ecosystem Map, Service Blueprint end-to-end e Benchmark competitivo.',
    'SCHEMA 01 · OFFERING ARCHITECTURE': 'SCHEMA 01 · ARCHITETTURA DELL\'OFFERTA',
    'Complete hierarchy of Primary and Secondary offerings tailored for Women in STEM and STEM Companies.':
      'Gerarchia completa delle offerte primarie e secondarie per donne in STEM e aziende.',
    'SCHEMA 02 · STAKEHOLDER NETWORK': 'SCHEMA 02 · RETE STAKEHOLDER',
    'Maps Internal, External, and Peripheral actors connecting women STEM talent, employers, and Valore D.':
      'Mappa attori interni, esterni e periferici tra talenti STEM, aziende e Valore D.',
    'SCHEMA 03 · SYSTEM ORCHESTRATION': 'SCHEMA 03 · ORCHESTRAZIONE DI SISTEMA',
    'Maps Frontstage, Backstage AI, and Valore D processes before, during, and after matching.':
      'Mappa i processi Frontstage, Backstage AI e Valore D prima, durante e dopo il matching.',
    'SCHEMA 04 · MARKET POSITIONING': 'SCHEMA 04 · POSIZIONAMENTO DI MERCATO',

    // =========================================================================
    // 3. BIBOO
    // =========================================================================
    'Biboo is a startup concept for a network of secure and bookable bicycle parking stations. The project combines physical urban infrastructure with a digital service, allowing cyclists to find, reserve and access protected parking spots across the city.':
      'Biboo è un concept di startup per una rete di stazioni urbane sicure e prenotabili per il parcheggio delle biciclette. Unisce infrastruttura fisica e servizio digitale, permettendo ai ciclisti di trovare, prenotare e aprire posti protetti in tutta la città.',
    'Make everyday cycling more convenient by addressing bicycle theft and the lack of secure, accessible parking infrastructure in urban areas.':
      'Rendere l\'uso quotidiano della bicicletta più sereno affrontando il problema dei furti e la mancanza di parcheggi urbani sicuri e accessibili.',
    'An integrated physical and digital service that combines secure parking, advance booking and additional services such as e-bike charging within a scalable urban network.':
      'Un servizio integrato fisico e digitale che unisce sosta sicura, prenotazione anticipata e servizi accessori come la ricarica e-bike in una rete urbana scalabile.',
    'A physical station and a digital app working together as a single urban service.':
      'Una stazione fisica e un\'app digitale che lavorano insieme come un unico servizio urbano.',
    'Modular Smart Station': 'Stazione Smart Modulare',
    'Core Offering · Physical Infrastructure': 'Offerta Core · Infrastruttura Fisica',
    'Covered modular stations with individual secure bays, designed to scale from a single unit to a full urban hub.':
      'Stazioni coperte modulari con box individuali sicuri, progettate per scalare dalla singola unità a un hub urbano completo.',
    'Protects bicycles from theft and weather with lockable individual spots.':
      'Protegge le bici da furti e intemperie grazie a stalli individuali richiudibili.',
    'Open street racks exposed to theft and vandalism.':
      'Rastrelliere stradali aperte, esposte a furti e vandalismo.',
    'Booking & QR Access App': 'App di Prenotazione e Accesso QR',
    'Core Offering · Digital Service': 'Offerta Core · Servizio Digitale',
    'Mobile app to find nearby stations, reserve a spot, choose the parking time, pay and unlock via QR code.':
      'App mobile per trovare le stazioni vicine, prenotare un posto, scegliere la durata, pagare e aprire tramite QR code.',
    'Guarantees a free, safe spot before reaching the destination.':
      'Garantisce uno stallo libero e sicuro ancora prima di arrivare a destinazione.',
    'The daily uncertainty of finding safe parking in the city center.':
      'L\'incertezza quotidiana nel trovare un parcheggio sicuro in centro città.',
    'E-Bike Charging': 'Ricarica E-Bike',
    'Secondary Offering · Added Service': 'Offerta Secondaria · Servizio Aggiuntivo',
    'Integrated charging points that recharge e-bike batteries during the parking session.':
      'Punti di ricarica integrati che ricaricano la batteria delle e-bike durante la sosta.',
    'Turns parking time into useful charging time.':
      'Trasforma il tempo di sosta in tempo utile di ricarica.',
    'Carrying heavy batteries home or to the office.':
      'Portare batterie pesanti a casa o in ufficio.',
    'Decathlon Repair Station': 'Stazione Riparazione Decathlon',
    'Partnership · Complementary Service': 'Partnership · Servizio Complementare',
    'Co-branded self-service repair corner with tools and air pump, developed with Decathlon.':
      'Angolo riparazioni self-service co-branded con attrezzi e compressore, sviluppato con Decathlon.',
    'Offers quick fixes on site and strengthens the business model.':
      'Permette piccoli interventi sul posto e rafforza il modello di business.',
    'Detours to bike shops for small maintenance tasks.':
      'Deviazioni verso officine per piccole manutenzioni quotidiane.',
    'How Biboo': 'Come funziona',
    'works': 'Biboo',
    'From the app to the station in five steps. Point at any step to read a brief insight.':
      'Dall\'app alla stazione in cinque passaggi. Passa su ogni fase per leggere il dettaglio.',
    'Find': 'Trova',
    'Locate nearby stations with live bay occupancy and e-bike compatibility filters.':
      'Individua le stazioni vicine con disponibilità in tempo reale e filtri per la ricarica e-bike.',
    'The user opens the app and views real-time bay availability across city stations. Clear visual indicators show total capacity, free bays, and active e-bike fast chargers.':
      'L\'utente apre l\'app e vede in tempo reale gli stalli disponibili in città, con indicatori chiari su capienza, posti liberi e ricarica e-bike.',
    'Book': 'Prenota',
    'Reserve a guaranteed spot in advance and select your intended parking duration.':
      'Prenota in anticipo uno stallo garantito e seleziona la durata prevista della sosta.',
    'Select stay duration (from 1 to 4 hours) with automatic bay assignment. Toggle optional e-bike charging before locking in the booking via contactless in-app payment.':
      'Scegli la durata (da 1 a 4 ore) con assegnazione automatica del box, attiva l\'eventuale ricarica e-bike e conferma con pagamento contactless in-app.',
    'Ride': 'Pedala',
    'Navigate to the station knowing a reserved locked pod is waiting.':
      'Raggiungi la stazione sapendo che il tuo box prenotato ti sta già aspettando.',
    'Integrated in-app navigation routes the cyclist directly to the station. A live countdown holds the reserved bay, preventing street-side parking uncertainty.':
      'La navigazione integrata guida fino alla stazione mentre un conto alla rovescia mantiene bloccato lo stallo prenotato.',
    'Access': 'Accedi',
    'Unlock the individual motorized canopy in under 2 seconds with dynamic QR code.':
      'Sblocca la copertura motorizzata individuale in meno di 2 secondi con il QR code dinamico.',
    'Scan the station bay QR code or hold the smartphone nearby to unlock the designated individual pod. The canopy lifts automatically, illuminating the interior.':
      'Scansiona il QR code dello stallo o avvicina lo smartphone: la calotta si solleva automaticamente illuminando l\'interno.',
    'Park': 'Parcheggia',
    'Lock the bicycle securely and tap into integrated Decathlon repair tools.':
      'Metti al sicuro la bici e usa gli attrezzi integrati del totem Decathlon.',
    'Wheel the bicycle into the internal wheel clamp, plug in e-bike charging if selected, and close the lid. Access the adjacent Decathlon totem for maintenance and pressure checks.':
      'Inserisci la bici nel blocco ruota interno, collega l\'eventuale ricarica e chiudi la calotta. Il totem Decathlon accanto offre attrezzi e gonfiaggio.',
    'physical & digital touchpoints': 'touchpoint fisici e digitali',
    'The mobile booking app, the modular parking station, and the urban network expansion.':
      'L\'app mobile di prenotazione, la stazione modulare e l\'espansione della rete urbana.',
    'booking app': 'app di prenotazione',
    '01. Welcome': '01. Benvenuto',
    'Onboarding & Fast Access': 'Onboarding e Accesso Rapido',
    '"Your bike, safe in the city." Introduces the three core steps (Find, Book, Park) with one-tap login via Google or Apple ID.':
      '"La tua bici, al sicuro in città." Introduce i tre passaggi chiave (Trova, Prenota, Parcheggia) con accesso rapido tramite Google o Apple ID.',
    '02. Active QR': '02. QR Attivo',
    'Active Pass & Booking History': 'Pass Attivo e Storico Soste',
    'Live card for the ongoing reservation at Duomo showing remaining parking time (2 h 54 min), instant QR unlock, and one-tap repeat for past stations.':
      'Scheda live della prenotazione attiva a Duomo con tempo residuo (2 h 54 min), sblocco QR istantaneo e ripetizione rapida delle stazioni usate.',
    '03. Stations': '03. Stazioni',
    'Station Search & Live Availability': 'Ricerca Stazioni e Disponibilità Live',
    'Real-time bay availability across Duomo (3/10), Cadorna (5/10), Centrale (4/10) and Garibaldi (3/10), filterable by All, E-bike charging, or Nearest.':
      'Disponibilità in tempo reale tra Duomo (3/10), Cadorna (5/10), Centrale (4/10) e Garibaldi (3/10), filtrabile per Tutte, Ricarica e-bike o Più vicine.',
    '04. Live Map': '04. Mappa Live',
    'Interactive Map & Station Sheet': 'Mappa Interattiva e Scheda Stazione',
    'Urban map with live occupancy pins and a bottom sheet for the selected station showing free spots, e-bike badge, and direct booking CTA.':
      'Mappa urbana con pin di occupazione live e scheda della stazione selezionata con posti liberi, badge e-bike e prenotazione diretta.',
    'Duration, E-Bike & Instant Payment': 'Durata, E-Bike e Pagamento Rapido',
    'Select stay duration (1 h to 4 h), toggle e-bike battery charging at the bay, and pay via PayPal, Satispay, or Card to receive the unlock QR code.':
      'Seleziona la durata (da 1 h a 4 h), attiva la ricarica batteria e paga con PayPal, Satispay o Carta per ricevere il QR code di sblocco.',
    'Footprint & Dimensions': 'Ingombro e Dimensioni',
    'Ergonomic proportions tailored to city sidewalks, fitting any urban or trekking bike while minimizing street footprint.':
      'Proporzioni ergonomiche pensate per i marciapiedi urbani, compatibili con bici da città o trekking con ingombro minimo.',
    'Service Hub Totem': 'Totem di Servizio',
    'Decathlon Repair Corner': 'Angolo Riparazione Decathlon',
    'Integrated vertical totem with lockable maintenance cabinet, emergency repair tools, pressure compressor, and QR assistance.':
      'Totem verticale integrato con vano chiudibile, attrezzi per riparazioni d\'emergenza, compressore e assistenza QR.',
    'Urban Scalability': 'Scalabilità Urbana',
    'Linear Modular Expansion': 'Espansione Modulare Lineare',
    'Modular linear assembly allowing cities to scale from compact 3-bay micro-hubs to high-capacity 10-bay transport hub stations.':
      'Assemblaggio lineare modulare che permette di scalare da micro-hub da 3 posti fino a stazioni da 10 posti nei grandi nodi di scambio.',
    'startup economics': 'sostenibilità economica',
    'Booking and parking fees as main revenue, supported by partnerships like Decathlon. Projections tested viability over five years.':
      'Tariffe di prenotazione e sosta come ricavo principale, affiancate da partnership come Decathlon. Proiezioni verificate su cinque anni.',
    'initial required investment': 'investimento iniziale richiesto',
    'net profit trend (utile netto)': 'andamento utile netto',
    'cumulative cash flow turns positive': 'cash flow cumulato in positivo',
    'projected revenue in year 5': 'ricavi stimati al 5° anno',
    'Economic Performance': 'Performance Economica',
    'Costs, revenues, net profit and cumulative cash flow: steady positive trajectory for net profit, with cumulative cash flow recovering initial investments after year three.':
      'Costi, ricavi, utile netto e cash flow cumulato: traiettoria costantemente positiva dell\'utile netto e recupero dell\'investimento dopo il terzo anno.',
    'Investment': 'Investimenti',
    'Investment & Cost Allocation': 'Allocazione Investimenti e Costi',
    'Five-year capital allocation across partner equity, marketing, media, public land occupation permits, and power infrastructure (initial investment of 275,000 euros).':
      'Allocazione quinquennale tra capitale soci, marketing, media, concessioni di suolo pubblico e infrastruttura elettrica (investimento iniziale di 275.000 euro).',
    'Strategic Analysis': 'Analisi Strategica',
    'S.W.O.T. ANALYSIS': 'ANALISI S.W.O.T.',
    'Strategic evaluation of the Biboo model: core strengths, urban constraints, scaling opportunities, and competitive market threats.':
      'Valutazione strategica del modello Biboo: punti di forza, vincoli urbani, opportunità di espansione e minacce competitive.',
    'Strengths': 'Punti di forza',
    'Weaknesses': 'Debolezze',
    'Opportunities': 'Opportunità',
    'Threats': 'Minacce',
    'Complete vehicle security and anti-theft protection': 'Sicurezza completa del mezzo e protezione antifurto',
    'Advance bay reservation via mobile app': 'Prenotazione anticipata dello stallo via app',
    'Promotes personal bicycle ownership and sustainability': 'Incentiva l\'uso della bici personale e la sostenibilità',
    'Integrated smart charging for e-bikes': 'Ricarica smart integrata per e-bike',
    'On-site air compressor and quick repair tool totem': 'Compressore e totem attrezzi per riparazioni rapide sul posto',
    'Distributed network across strategic urban transit nodes': 'Rete distribuita nei nodi strategici di trasporto urbano',
    'Limited number of spots per modular station unit': 'Numero limitato di stalli per singola unità modulare',
    'Modular racks occupy sidewalk and street space': 'Le unità modulari occupano spazio su marciapiede e carreggiata',
    'Fixed physical street infrastructure in city center': 'Infrastruttura fisica fissa nei centri urbani',
    'Initial installation and grid connection capital costs': 'Costi iniziali di installazione e allaccio alla rete elettrica',
    'First-of-its-kind secure bookable parking solution on the market': 'Prima soluzione sul mercato di parcheggio bici sicuro e prenotabile',
    'Progressive network expansion into new bike-friendly cities': 'Espansione progressiva della rete in nuove città bike-friendly',
    'Municipal green mobility incentives and zero-emission grants': 'Incentivi comunali per la mobilità verde e bandi zero-emissioni',
    'Commercial brand partnerships and co-sponsorships': 'Partnership commerciali e co-sponsorizzazioni di brand',
    'User preference for dockless free-floating bikesharing services': 'Preferenza di alcuni utenti per il bikesharing a flusso libero',
    'Identical service offered by companies that integrate rental fleets': 'Servizio simile offerto da operatori con flotte a noleggio integrate',
    'Complex bureaucracy and lengthy permits for public ground occupation': 'Burocrazia complessa e tempi lunghi per i permessi di suolo pubblico',

    // =========================================================================
    // 4. SA PIZZEDDA
    // =========================================================================
    'Developed for the TerraViva Brand Identity Competition, this project reimagines Sa Pizzedda’s visual identity, translating the brand’s Sardinian roots and distinctive personality into a bold, contemporary and scalable visual system.':
      'Sviluppato per la TerraViva Brand Identity Competition, il progetto ripensa l\'identità visiva di Sa Pizzedda traducendo le radici sarde e il carattere del brand in un sistema visivo contemporaneo, deciso e scalabile.',
    'Redefine Sa Pizzedda’s identity by balancing its Sardinian heritage with its young, playful and urban character, creating a distinctive system able to support the brand’s future growth.':
      'Ridefinire l\'identità di Sa Pizzedda bilanciando il patrimonio culturale sardo con il suo carattere giovane, ironico e urbano, creando un sistema pronto a sostenere la crescita futura.',
    'A cohesive brand ecosystem designed to remain recognizable across different touchpoints, from packaging and physical spaces to digital communication, events and merchandise.':
      'Un ecosistema di brand coerente e riconoscibile su ogni touchpoint: dal packaging agli spazi fisici, fino alla comunicazione digitale, agli eventi e al merchandising.',
    'digital storyfront & prototype': 'storyfront digitale e prototipo',
    'A narrative web experience bridging brand storytelling, pizza customization, and retail store location.':
      'Un\'esperienza web narrativa che unisce storytelling del brand, personalizzazione della pizza e localizzazione dei punti vendita.',
    'Interactive Web Narrative': 'Narrazione Web Interattiva',
    'The homepage works as a dynamic portal that introduces Sa Pizzedda as a whole. Beyond pizza, it showcases the wider ecosystem: episodic brand storytelling, interactive slice explorer, event calendar, and real-time store coordinates.':
      'La homepage funziona come un portale dinamico che racconta Sa Pizzedda nel suo insieme: oltre alla pizza, presenta lo storytelling a episodi, l\'esplorazione interattiva dei gusti, il calendario eventi e le coordinate dei locali.',
    'visual system & character': 'sistema visivo e character',
    'A flexible brand system balancing wood-carved traditional roots with contemporary urban street culture.':
      'Un sistema di brand flessibile che bilancia radici artigianali tradizionali e cultura street contemporanea.',
    'Modular Logotype & Pocket': 'Logotipo Modulare e Tasca',
    'Carved, heavyweight letterforms inspired by stone and craft, paired with the stitched pocket mark that scales effortlessly across street signage, packaging, and digital interfaces.':
      'Lettere scolpite e robuste ispirate alla pietra e all\'artigianato, abbinate al segno cucito della tasca che si adatta con facilità a insegne, packaging e interfacce digitali.',
    'Mannu: Heritage in Motion': 'Mannu: Tradizione in Movimento',
    'A playful mascot reinterpreting Mamuthones folklore in a contemporary urban key. Communicating through gestures, silhouette, and movement, Mannu gives the brand an expressive, human presence.':
      'Una mascotte giocosa che reinterpreta il folklore dei Mamuthones in chiave urbana contemporanea. Comunicando attraverso gesti, silhouette e movimento, Mannu dà al brand una presenza umana ed espressiva.',
    'Color Palette & Typography': 'Palette Cromatica e Tipografia',
    'Dharma Gothic E brings bold vertical attitude to headlines, balanced by IBM Plex Mono for technical clarity. The palette contrasts Tomato Red and Dark Jam with deep Carbon, Woodsmoke, and Seashell neutrals.':
      'Dharma Gothic E porta un carattere verticale deciso nei titoli, bilanciato dalla chiarezza tecnica di IBM Plex Mono. La palette mette a contrasto Tomato Red e Dark Jam con i neutri Carbon, Woodsmoke e Seashell.',
    'ecosystem touchpoints': 'touchpoint dell\'ecosistema',
    'One identity, multiple expressions: from packaging and retail interiors to wearables and street mobility.':
      'Un\'unica identità, più espressioni: dal packaging e dagli spazi fisici fino ai capi d\'abbigliamento e alla mobilità su strada.',
    'Wearables & Merchandising': 'Abbigliamento e Merchandising',
    'Wearable and collectible items featuring the signature stitched pocket, extending the identity beyond food into street culture, apparel, and everyday lifestyle.':
      'Capi e oggetti da collezione caratterizzati dalla tasca cucita distintiva, che portano l\'identità oltre il food verso la street culture e il quotidiano.',
    'Mobile Food Truck & Pop-Up': 'Food Truck Mobile e Pop-Up',
    'A mobile urban kitchen activating festivals, Milan Design Week, and cultural partnerships. Bringing hot folded pizza directly to street corners, it connects Sardinian origin to Milan\'s fast rhythm.':
      'Una cucina urbana su ruote pensata per festival, Milan Design Week e partnership culturali. Portando la pizza piegata calda in strada, collega l\'origine sarda al ritmo veloce di Milano.',
    'Instagram Feed & Mobile Web': 'Feed Instagram e Web Mobile',
    'High-contrast flash street photography documenting spontaneous social moments and slice drops, paired with an interactive mobile-first digital experience.':
      'Fotografia street ad alto contrasto con flash che racconta momenti spontanei e lanci di nuovi gusti, affiancata da un\'esperienza digitale mobile-first.'
  };

  function norm(str) {
    return str.replace(/\s+/g, ' ').trim();
  }

  function translateText(raw) {
    const key = norm(raw);
    if (!key) return raw;
    if (Object.prototype.hasOwnProperty.call(MAP, key)) {
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      return lead + MAP[key] + trail;
    }
    return raw;
  }

  function translateElementToIt(rootEl) {
    if (!rootEl) return;
    const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n = walker.nextNode();
    while (n) {
      nodes.push(n);
      n = walker.nextNode();
    }
    nodes.forEach((tn) => {
      const parentTag = tn.parentElement ? tn.parentElement.tagName : '';
      if (parentTag === 'SCRIPT' || parentTag === 'STYLE') return;
      const updated = translateText(tn.nodeValue || '');
      if (updated !== tn.nodeValue) {
        tn.nodeValue = updated;
      }
    });

    // Translate interactive data-* attributes used by step click/hover widgets inside case studies
    const attrs = ['data-desc', 'data-title', 'data-insight', 'data-step-title'];
    rootEl.querySelectorAll('[data-desc], [data-title], [data-insight]').forEach((el) => {
      attrs.forEach((attr) => {
        const val = el.getAttribute(attr);
        if (!val) return;
        const k = norm(val);
        if (Object.prototype.hasOwnProperty.call(MAP, k)) {
          el.setAttribute(attr, MAP[k]);
        }
      });
    });
  }

  window.PORTFOLIO_IT_MAP = MAP;
  window.translateElementToIt = translateElementToIt;
})();
