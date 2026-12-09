import type { SiteContent } from "./types";

// Product names (Power Apps, Dataverse, Power BI …) and the brand tagline stay
// in their original form; all marketing copy is translated to German.
const de: SiteContent = {
  tagline: "engineering intelligent business",
  nav: [
    { label: "Expertise", href: "/#expertise" },
    { label: "Branchen", href: "/#industries" },
    { label: "Lösungen", href: "/#solutions" },
    { label: "Technologie", href: "/#technology" },
    { label: "Über uns", href: "/#about" },
  ],
  cta: { getInTouch: "Kontakt aufnehmen", contact: "Kontakt" },

  hero: {
    kicker: "Data Autonomy",
    titleLines: ["Die nächste Generation von Unternehmenssoftware."],
    lead: "Unternehmensabläufe sind durch den Zustand ihrer Daten begrenzt, nicht durch ihren Anspruch. Wir schaffen die einheitlich gesteuerte Datenschicht, die diese Grenze aufhebt, und die KI-Agenten, die daraus Entscheidungen machen — Durchlauf für Durchlauf, ohne ein einziges System zu ersetzen.",
    primary: "Projekt starten",
    ghost: "Lösungen entdecken",
    scrollCue: "Scrollen",
  },
  film: {
    thesis: {
      eyebrow: "Das Problem, gegen das wir entwickeln",
      line: "Die meisten Abläufe brauchen nicht mehr Software. Sie brauchen, dass ihre bestehenden Systeme",
      emphasis: "als eines handeln.",
    },
    integration: {
      eyebrow: "Von fragmentiert zu autonom",
      fromLabel: "Was heute im Einsatz ist",
      fragmented: [
        "ERP",
        "Tabellen",
        "Dateiablagen",
        "Datenbanken",
        "Tickets",
        "E-Mail",
        "Papierformulare",
      ],
      fromNote: "Sieben Orte, von Hand abgetippt, keiner spricht mit dem anderen.",
      record: "Eine verlässliche Datenbasis",
      agents: "KI-Agenten auf jeder Stufe",
      hub: "KI / Agenten",
      layers: [
        { label: "Data Autonomy", items: ["Automatisieren", "Handeln", "Lernen"], note: "Routineschritte laufen von selbst, Agenten handeln nach Ihren Regeln — Menschen entscheiden nur die Ausnahmen." },
        { label: "Intelligenz", items: ["Lesen", "Prognostizieren", "Empfehlen"], note: "KI liest, prognostiziert und empfiehlt — jede Entscheidung gestützt auf Ihre eigenen Daten." },
        { label: "Gesteuert", items: ["Erfassen", "Verbinden", "Kontrollieren"], note: "Jedes System speist eine gesteuerte Datenbasis — nachvollziehbar, und nichts wird mehr von Hand abgetippt." },
      ],
      caption: "Eine Datenbasis. Ein Ablauf. Agenten auf jeder Stufe.",
    },
    shift: {
      eyebrow: "Der Wandel, in Zahlen",
      year: "2026",
      unit: "100 Unternehmensanwendungen",
      figure: 40,
      note: "werden aufgabenspezifische KI-Agenten enthalten.",
    },
  },
  commitments: [
    { label: "Eigentum", body: "Code, Daten und Umgebungen gehören Ihnen." },
    { label: "Plattform", body: "Gebaut auf dem, was Sie bereits betreiben. Nichts wird ersetzt, um uns Platz zu machen." },
    { label: "Team", body: "Ein Team, von der ersten Frage bis zur Übergabe." },
    { label: "Antwort", body: "Eine durchdachte Antwort binnen eines Werktags — keine Vertriebsstrecke." },
  ],



  shiftSection: {
    eyebrow: "Der Horizont",
    h2: "KI entwickelt sich schneller als die Abläufe, die sie nutzen sollen.",
    prev: "Zurück",
    next: "Weiter",
    panels: [
      {
        id: "wave",
        eyebrow: "Die Welle",
        prefix: "",
        value: 60,
        decimals: 0,
        suffix: " %",
        statement: "der Unternehmen werden bis 2029 die meisten Geschäftsprozesse KI-first betreiben — nach 13 % im Jahr 2026.",
        note: "Quelle: IDC FutureScape 2027",
      },
      {
        id: "pace",
        eyebrow: "Das Tempo",
        prefix: "",
        value: 110,
        decimals: 0,
        suffix: " Tage",
        statement: "genügen, bis sich die Länge der Arbeit verdoppelt, die KI selbstständig erledigen kann — mehrtägige Aufgaben bis 2027.",
        note: "Quelle: METR, Q4 2026 Capability Update",
      },
      {
        id: "scale",
        eyebrow: "Die Größenordnung",
        prefix: "",
        value: 10,
        decimals: 0,
        suffix: " Mrd.",
        statement: "autonome KI-Agenten werden bis 2030 im Einsatz sein — geschaffen von Menschen, Unternehmen und Behörden.",
        note: "Quelle: Gartner, Strategic Predictions, 2026",
      },
      {
        id: "risk",
        eyebrow: "Das Risiko",
        prefix: "",
        value: 40,
        decimals: 0,
        suffix: " %",
        statement: "der Unternehmen werden ihre KI-Agenten zurückstufen oder abschalten — weil Governance-Lücken erst nach Vorfällen im Betrieb sichtbar werden.",
        note: "Quelle: Gartner, 2026",
      },
    ],
  },

  solutionsSection: {
    eyebrow: "Was wir bauen",
    h2: "Drei Stufen. Die meisten Abläufe stehen noch auf der ersten.",
    p: "Digitalisierung ist der Anfang für fast alle — und für die meisten das Ende. Der Wert summiert sich erst, wenn Systeme aufhören zu berichten und anfangen zu entscheiden. Wir bauen für die Stufe, auf der Sie stehen, und für die nächste.",
    note: "Ihr Anwendungsfall nicht dabei? Jedes Projekt ist individuell —",
    noteLink: "sagen Sie uns, was Sie lösen möchten",
  },
  solutions: [
    {
      id: "transport",
      icon: "truck",
      image: "sol-transport",
      title: "Transportmanagement",
      short: "Multimodale Transportverfolgung — Straße, Schiene und See, durchgängig.",
      detail:
        "Transportverfolgung über Straße, Schiene und See, mit mehrstufigen Workflows, Datenmodellen mit zusammengesetzten und alternativen Schlüsseln, Orchestrierungs-Flows und operativen Dashboards — damit komplexe Warenbewegungen sichtbar und nachvollziehbar bleiben.",
      experience: [
        "Mehrstufige Transportverfolgung (inkl. eines 24-Status-Bahn-Workflows)",
        "Datenmodelle mit zusammengesetzten und alternativen Schlüsseln",
        "Orchestrierungs-Flows und Benachrichtigungen",
        "Operative Dashboards für Logistikteams",
      ],
    },
    {
      id: "quality",
      icon: "shield",
      image: "sol-quality",
      title: "Qualitätsmanagement",
      short: "Nachvollziehbare Qualitätsverfolgung und mobile Prüfung für regulierte Umgebungen.",
      detail:
        "Anwendungen zur Fehler- und Qualitätsverfolgung mit Audit-Trails, rollenbasiertem Zugriff und Datenqualitätskontrollen — dazu mobile Prüfung mit Barcode- und QR-Scan, die strukturierte Daten direkt vor Ort erfasst. Konzipiert für Automotive- und Logistikkontexte, in denen Nachvollziehbarkeit und Datenintegrität nicht verhandelbar sind.",
      experience: [
        "Fehler- und Qualitätsverfolgung in regulierten Automotive-Kontexten",
        "Mobile Prüfung mit Barcode- & QR-Scan",
        "Audit-Trails, rollenbasierter Zugriff und Datenqualitätskontrollen",
        "Foto- und Nachweiserfassung direkt am Datensatz — statt Papier-Checklisten",
      ],
    },
    {
      id: "software",
      icon: "bolt",
      image: "sol-software",
      title: "Software-Reifegrad-Tracking",
      short: "Software-Updates und Freigabereife über Hochvolt-Systeme hinweg verfolgen.",
      detail:
        "Eine Tracking-Lösung für die Software in Hochvolt-Systemen — Versionen, Update-Status und Reifegrad über jede Komponente und jeden Lieferanten hinweg, in einer steuerbaren Übersicht. So wissen Entwicklung und Qualität jederzeit, was freigegeben ist, was noch im Test steht und was reif genug zum Ausliefern ist.",
      experience: [
        "Versions- und Update-Tracking über HV-Komponenten und Steuergeräte",
        "Reifegrad-Status von in Entwicklung bis freigabebereit",
        "Lieferantenübergreifende Sicht in einem steuerbaren Modell",
        "Frühwarnung bei Komponenten, die hinter dem Freigabeplan liegen",
      ],
    },
    {
      id: "ticketing",
      icon: "ticket",
      image: "sol-ticketing",
      title: "Ticketsysteme",
      short: "Anfragen- und Vorfallverfolgung, die sich Ihrem Prozess anpasst — nicht umgekehrt.",
      detail:
        "Individuelle Ticketing-Anwendungen mit Status-Lebenszyklen, Zuweisung und Routing, Benachrichtigungen und SLA-Reporting. Keine starren Standardvorgaben: Der Workflow bildet ab, wie Ihr Team Anfragen tatsächlich einstuft und löst.",
      experience: [
        "Apps für Fehlermeldungen und Anfragenverfolgung",
        "Status-Lebenszyklen mit Zuweisung und Routing",
        "Automatisierte Benachrichtigungen und Eskalationen",
        "Status-Reporting für Stakeholder",
      ],
    },
    {
      id: "project",
      icon: "tasks",
      image: "sol-project",
      title: "Projektmanagement",
      short: "Projektverfolgung über Projekttypen hinweg, mit Meilensteinen und Frühwarnungen.",
      detail:
        "Lösungen zur Projektverfolgung über mehrere Projekttypen hinweg, mit Meilenstein-Visualisierung, Frühwarn-Automatisierung und Report-Exporten — eine einzige, aktuelle Sicht für Portfolio-Verantwortliche statt eines Stapels Status-E-Mails.",
      experience: [
        "Ein Projekt-Tracking-Tool über vier Projekttypen hinweg",
        "Meilenstein-Visualisierung und Frühwarn-Automatisierung",
        "Anforderungsspezifikationen und phasenbasierte Lieferpläne",
        "Report-Exporte für Portfolio-Verantwortliche",
      ],
    },
    {
      id: "monitoring",
      icon: "pulse",
      image: "sol-monitoring",
      title: "Monitoring & Controlling",
      short: "Frühwarn-Logik, die Probleme meldet, bevor sie eskalieren.",
      detail:
        "Status-Monitoring mit Schwellenwerten und Frühwarn-Automatisierung, die Ausnahmen an die Menschen weitergibt, die handeln können — im Moment, in dem etwas abweicht. So wird Controlling vom monatlichen Rückblick zum Live-Signal.",
      experience: [
        "Frühwarn-Automatisierung bei Statusabweichungen",
        "Ausnahme-Benachrichtigungen, automatisch zugestellt",
        "Controlling-Berichte über parallele Arbeitsstränge",
        "Schwellenwertbasiertes KPI-Monitoring",
      ],
    },
    {
      id: "cost",
      icon: "calculator",
      image: "sol-tco",
      title: "Kosten & TCO",
      short: "Total-Cost-of-Ownership- und Kostenmodelle, denen Ihre Stakeholder vertrauen.",
      detail:
        "Kosten- und Total-Cost-of-Ownership-Modelle, die Kostentreiber in klare, vergleichbare Szenarien übersetzen, mit dokumentierter Logik und exportierbaren Berichten — damit kaufmännische Entscheidungen auf transparenten Zahlen beruhen statt auf einer Blackbox-Tabelle.",
      experience: [
        "Personentag-Aufwands- und rollenbasierte Preismodelle",
        "Szenario- und Kostenvergleich",
        "Dokumentierte, exportierbare Berechnungen",
      ],
    },
    {
      id: "pmi",
      icon: "merge",
      image: "sol-pmi",
      title: "Post-Merger-Integration",
      short: "Eine digitale Lösung, um die Integration zweier Organisationen zu planen, zu verfolgen und zu steuern.",
      detail:
        "Eine digitale Lösung für die Post-Merger-Integration (PMI) — Arbeitsstränge, Meilensteine, Synergien und Risiken der zusammenwachsenden Organisationen in einer steuerbaren Übersicht. So können Integrationsverantwortliche das Programm steuern, die Wertschöpfung verfolgen und erkennen, was ins Rutschen gerät, bevor es den Deal kostet.",
      experience: [
        "Arbeitsstrang- und Meilenstein-Tracking über beide Organisationen",
        "Überwachung von Synergien und Wertschöpfung gegen Zielwerte",
        "Risiko- und Abhängigkeitswarnungen mit Frühwarnung",
        "Konsolidiertes Reporting für Steuerungsgremien",
      ],
    },
    {
      id: "supplier",
      icon: "flow",
      image: "cap-supplier",
      title: "Lieferantenmanagement",
      short: "Lieferantenstatus, Erinnerungen und Eskalation, die von selbst laufen.",
      detail:
        "Lieferantenprozesse dort, wo auch die Arbeit stattfindet: Leistung und Status über alle Lieferanten hinweg sichtbar, Erinnerungen, die auslösen, bevor ein Termin kippt, und strukturierte Eskalation, wenn er es doch tut — mit den richtigen Personen in Kopie, in der richtigen Sprache, ohne dass jemand eine Liste pflegt, wer was noch schuldet.",
      experience: [
        "Automatisierte Lieferantenmahnungen, je Lieferant gebündelt, mit koordinierender Stelle in Kopie",
        "Terminerinnerungen auf Basis von Arbeitstagen, nicht Kalendertagen",
        "Lieferantenübergreifende Statussicht in einem steuerbaren Modell",
        "Eskalationswege mit Bestätigungs- und Rückmeldeverfolgung",
      ],
    },
    {
      id: "approval",
      icon: "check",
      image: "cap-approval",
      title: "Freigabe- & Release-Management",
      short: "Freigabestatus über alle Beteiligten hinweg, auf einer Zeitachse.",
      detail:
        "Freigabecockpits, die das Statusmeeting ersetzen: ein Modell dessen, was freigegeben ist, was bei wem liegt und was gefährdet ist — Termine und Abhängigkeiten auf einer Zeitachse, gespeist aus den Systemen, die die Daten ohnehin führen.",
      experience: [
        "Freigabecockpit, das den Release-Status über parallele Arbeitsstränge zusammenführt",
        "Zeitachsen-Logik abgeleitet aus Meilenstein- und Abhängigkeitsdaten",
        "Anbindung an bestehende Planungs-, Ticket- und Stammdatenquellen",
        "Rollenbasierte Sichten — jede Rolle sieht die Entscheidungen, die sie verantwortet",
      ],
    },
    {
      id: "telemetry",
      icon: "database",
      image: "cap-telemetry",
      title: "Datenplattform & Echtzeit-Telemetrie",
      short: "Operative Daten in Echtzeit, vom Gerät bis ins Dashboard.",
      detail:
        "Streaming-Pipelines, die Telemetrie aus Maschinen und operativen Systemen in einen abfragbaren Speicher bringen, mit einem Live-Dashboard darüber — damit der Betrieb sieht, was gerade passiert, statt was letzten Monat passiert ist, und die Historie trotzdem da ist, wenn jemand nach dem Warum fragt.",
      experience: [
        "Gerätetelemetrie, gestreamt in einen Echtzeit-Analysespeicher",
        "Eigene Ingestion-Endpunkte für eine ereignisgetriebene Pipeline",
        "Echtzeit-Dashboards, per Kommandozeile ausgerollt und versioniert",
        "Lokale Pufferung — eine abgerissene Verbindung kostet keine Daten",
      ],
    },
    {
      id: "planning",
      icon: "forecast",
      image: "cap-planning",
      title: "Bedarfs- & Kapazitätsplanung",
      short: "Eine Periode in Minuten planen — ausgehend von der, die funktioniert hat.",
      detail:
        "Planungswerkzeuge, die aus einer wiederkehrenden Planungsübung wenige Klicks machen: Periode wählen, eine Referenzperiode als Vorlage nehmen, Abweichungen anpassen und den kompletten Plan in einem Schritt erzeugen — statt dasselbe Raster jede Woche von Hand neu zu bauen.",
      experience: [
        "Wochenplanung auf Basis einer Referenzperiode als Vorlage",
        "Anlage eines kompletten Periodenplans in einem einzigen Schritt",
        "Kapazität und Bedarf im Vergleich, je Standort und Periode",
        "Plan-Ist-Sicht, sobald die Periode läuft",
      ],
    },
    {
      id: "documents",
      icon: "scan",
      image: "cap-documents",
      title: "Document Intelligence",
      short: "Formulare, Briefe und Scans gelesen, geprüft und bereit zur Verarbeitung.",
      detail: "Aufträge, Rechnungen, Leistungsbeschreibungen und Weisungen, die noch als Scan, Fax oder PDF eintreffen, werden Feld für Feld gelesen, gegen die Regeln des jeweiligen Absenders geprüft und einer Sachbearbeitung mit der Originalseite daneben vorgelegt. Jeder Wert ist an die Zeile gebunden, aus der er stammt — übernommen wird nur, was das Dokument tatsächlich sagt, und geprüft wird nur, wo das System unsicher ist.",
      experience: [
        "Feldextraktion aus gescannten, gefaxten und digitalen Dokumenten",
        "Jeder Wert auf seine Quellzeile zurückgeführt; unbelegte Werte gehen in die Prüfung",
        "Regelprüfung je Absender und Vorlage, bevor etwas verarbeitet wird",
        "Genauigkeit an einem Testset gemessen, nie geschätzt",
        "Prüfansicht mit der Originalseite neben den extrahierten Feldern",
      ],
    },
    {
      id: "correspondence",
      icon: "mail",
      image: "cap-correspondence",
      title: "Korrespondenz & Fallbearbeitung",
      short: "Eingehende Kundenpost als Fälle sortiert, geroutet und mit freigegebenen Texten beantwortet.",
      detail: "Schriftliche Anfragen von Kunden und Vermittlern werden gegen Ihr eigenes Regelwerk klassifiziert, dem zugehörigen Fall zugeordnet und auf den richtigen Weg gebracht — beantworten, Fall eröffnen, weiterleiten oder verwerfen. Einfache Anfragen erhalten einen Antwortentwurf aus Ihren freigegebenen Textbausteinen; komplexe kommen mit ähnlichen früheren Fällen und einem belegten Entwurf. Die Sachbearbeitung entscheidet, das System bereitet vor — und jede Korrektur verbessert die nächste Entscheidung.",
      experience: [
        "Klassifikation gegen das eigene Regelwerk der Organisation, mit Konfidenz und zitierter Regel",
        "Anfragen zu Fällen gebündelt, Erinnerungen an den offenen Fall angehängt",
        "Antworten aus freigegebenen Textbausteinen, freigegeben durch die Sachbearbeitung",
        "Komplexe Fälle vorbereitet mit ähnlichen Präzedenzfällen und belegtem Entwurf",
        "Korrekturen fließen zurück; Zeit und Verbrauch je Fall gemessen",
      ],
    },
    {
      id: "farm",
      icon: "globe",
      image: "cap-farm",
      title: "Betriebsführung Landwirtschaft & Gärtnerei",
      short: "Flächen, Kulturen und Exportaufträge in einem digitalen Modell des Betriebs.",
      detail: "Ein digitales Modell des Anbaubetriebs — Häuser, Beete und Reihen, Sorten, Saisons und Qualitätsstufen — verbunden mit Produktion, Preisen und Exportaufträgen, sodass Planung, Verfügbarkeit und Versand aus demselben Datensatz lesen. Gebaut für Teams, die ebenso mit dem Smartphone auf dem Feld arbeiten wie am Schreibtisch.",
      experience: [
        "Digitale Karte von Häusern, Beeten und Reihen bis zur einzelnen Pflanzposition",
        "Sortenkatalog mit Saisons, Qualitätsstufen und Preisen",
        "Produktion, Verfügbarkeit und Exportaufträge auf einem Datenmodell",
        "Mobile-first-App für Teams auf dem Feld",
        "Kundenkatalog aus denselben Produktdaten gespeist",
      ],
    },
  ],

  stages: [
    {
      id: "digitalize",
      title: "Digitalisieren",
      short: "Die Arbeit raus aus Dokumenten, Postfächern und privaten Tabellen — hinein in einen steuerbaren Datenbestand.",
      detail:
        "Hier stehen die meisten Abläufe noch. Der Prozess läuft über Mail-Verläufe, Anhänge und eine Tabelle, die jemandem persönlich gehört — nichts ist abfragbar, nichts prüfbar, und keine zwei Personen haben denselben Stand. Wir modellieren den Prozess sauber und führen ihn an einem Ort zusammen, damit der Datenbestand tragfähig genug für alles Weitere wird.",
      solutions: ["quality", "ticketing", "project"],
    },
    {
      id: "orchestrate",
      title: "Orchestrieren",
      short: "Ein Modell über die Systeme, die Sie ohnehin betreiben. Nichts wird herausgerissen.",
      detail:
        "Ihre Systeme bleiben, wie sie sind. Wir ergänzen die Schicht, die sie eine Sprache sprechen lässt — ein Datenmodell, eine Zeitbasis, eine Wahrheit — damit ein Prozess über fünf Systeme hinweg endlich durchgängig sichtbar, messbar und steuerbar wird. Ab hier hört die Landschaft auf zu zersplittern und beginnt sich zu summieren.",
      solutions: ["transport", "software", "approval", "pmi", "cost", "farm"],
    },
    {
      id: "autonomize",
      title: "Autonomisieren",
      short: "Agenten, die entscheiden, handeln und das Ergebnis in den nächsten Durchlauf zurückgeben.",
      detail:
        "Sind die Daten sauber, verbunden und steuerbar, kann Software mehr als berichten. Agenten beobachten den Prozess, entscheiden innerhalb der Regeln, die sie bekommen, handeln und geben das Ergebnis zurück — sodass der nächste Durchlauf besser startet als der letzte. Dieser geschlossene Regelkreis macht aus einem System, das dokumentiert, einen Betrieb, der sich selbst verbessert.",
      solutions: ["documents", "correspondence", "supplier", "monitoring", "telemetry", "planning"],
    },
  ],

  layers: {
    eyebrow: "Unsere Philosophie",
    h2: "Data Autonomy.",
    p: "Die Daten einmal steuern — und Agenten über jede Ebene des Stacks darauf handeln lassen. Das ist das Prinzip, auf dem hier alles aufbaut, und der Grund, warum wir den gesamten Stack bearbeiten und nicht eine Scheibe davon. Der Hebel liegt in der Datenebene: Stimmt sie, wird alles darüber möglich; stimmt sie nicht, kann keine Anwendung darüber das ausgleichen.",
    agentsLabel: "KI-Agenten",
    governanceLabel: "Governance",
    governanceItems: ["Zugriff", "Nachweis", "Aufbewahrung", "Datenstandort"],
    governanceNote: "Einmal festgelegt und auf jeder Ebene darüber durchgesetzt — nicht je Projekt neu verhandelt.",
    focusLabel: "Hier liegt der Hebel",
    rows: [
      {
        id: "apps",
        name: "Apps & Experience",
        items: "Operative Apps · Self-Service · Feld- und Mobilwerkzeuge",
        agent: "Assistenten in den Werkzeugen, die ohnehin genutzt werden",
      },
      {
        id: "process",
        name: "Prozess & Orchestrierung",
        items: "Freigaben · Routing · System-zu-System-Flows",
        agent: "Agenten, die routen, freigeben und eskalieren",
      },
      {
        id: "data",
        name: "Daten",
        items: "Ein Modell · Echtzeit und Batch · Herkunft und Historie",
        agent: "Agenten, die Datenqualität und Herkunft überwachen",
        focus: true,
      },
      {
        id: "infra",
        name: "Infrastruktur",
        items: "Cloud und Umgebungen · Landing Zones · Kostensteuerung",
        agent: "Agenten, die Umgebungen, Kosten und Zugriff in der Spur halten",
      },
    ],
    note: "Technologieoffen von Grund auf. Wir bauen auf den Plattformen, die Sie bereits besitzen — nichts wird ersetzt, um uns Platz zu machen.",
  },

  capabilitiesSection: {
    eyebrow: "Unsere Expertise",
    h2: "Die Disziplinen hinter den Ebenen.",
    p: "Sieben davon — von KI und Predictive Analytics über Autonomie und Integration bis Governance. Das Wie hinter allem, was wir bauen.",
  },
  capabilities: [

    {
      id: "cap-ai",
      icon: "sparkle",
      image: "cap-ai",
      title: "KI & Agenten",
      short: "Agenten und intelligente Autonomie, die manuellen Aufwand senken.",
      detail:
        "Konversations- und Aufgabenagenten, zugeschnitten auf Ihre Unternehmensdaten und -prozesse, dazu Automatisierung der wiederkehrenden, fehleranfälligen Abläufe, die Teams stillschweigend auslaugen — Informationen dort, wo gearbeitet wird, mit messbarer Reibungsreduktion.",
      experience: [
        "Automatisierung wiederkehrender, fehleranfälliger Abläufe",
        "Agenten, zugeschnitten auf Unternehmensdaten und -prozesse",
        "Integrationen über Dokumentenablagen, Datenbanken und Cloud-Dienste",
        "Messbare Reduktion manuellen Aufwands",
        "Dokumentenextraktion, jeder Wert bis zur Quellzeile belegt",
        "Fallklassifikation gegen das eigene Regelwerk einer Organisation",
      ],
    },    {
      id: "cap-bi",
      icon: "chart",
      image: "cap-bi",
      title: "Daten & Business Intelligence",
      short: "Entscheidungsreife Erkenntnisse auf Datenmodellen, die auch beim Wachsen korrekt bleiben.",
      detail:
        "Wir machen aus verstreuten, denormalisierten Quellen steuerbare dimensionale Modelle und bringen sie über klare, schnelle Dashboards an die Oberfläche — KPI-Leisten, Heatmaps und Drill-through, denen Entscheider wirklich vertrauen. Modell-first konzipiert, damit die Zahlen auch bei wachsenden Daten halten.",
      experience: [
        "Stern-Schema-Modelle, aus denormalisierten Exporten neu aufgebaut",
        "Mehrseitige Dashboards mit KPI-Leisten und Heatmaps",
        "Berechnungsmodelle und Zeitintelligenz",
        "Klickbare Mock-ups, vor dem Bau mit Stakeholdern abgestimmt",
      ],
    },
    {
      id: "cap-forecast",
      icon: "forecast",
      image: "cap-forecast",
      title: "Forecasting & Predictive Analytics",
      short: "Aus Ihrer Historie eine belastbare Sicht auf das, was kommt.",
      detail:
        "Nachfrage, Kosten, Kapazität oder Risiko — Forecasting- und Vorhersagemodelle, fundiert auf Ihren eigenen Daten, mit explizit gemachten Annahmen und über die Zeit überwachbarer Genauigkeit. Über Dashboards und Alerts sichtbar gemacht, damit der Forecast wirklich Entscheidungen treibt.",
      experience: [
        "Trend- und Szenariomodellierung auf operativen Daten",
        "Frühwarn- und Risikoindikatoren in Dashboards",
        "In das Reporting eingebaute Genauigkeitsüberwachung",
        "Planungsszenarien für Kapazität und Nachfrage",
      ],
    },
    {
      id: "cap-apps",
      icon: "grid",
      image: "cap-apps",
      title: "Anwendungsentwicklung",
      short: "Steuerbare Business-Apps und Portale auf einem modellierten Datenkern.",
      detail:
        "Low-Code- und modellgesteuerte Anwendungen sowie Portale für die Menschen außerhalb Ihrer vier Wände — bewusst gewählte Architektur, vorab konzipiertes Datenmodell und Schlüssel, Umgebungen und Release-Management auf Enterprise-Governance ausgerichtet. Wiederverwendbare Komponenten und eine konsistente Oberfläche über die gesamte Landschaft.",
      experience: [
        "Ein Portfolio von sechs Business-Apps innerhalb eines Enterprise-Kontos",
        "Datenmodelle mit zusammengesetzten und alternativen Schlüsseln",
        "Portale und nach außen gerichtete Websites",
        "Wiederverwendbare Komponenten, HTML/SVG-Steuerelemente und In-App-Branding",
      ],
    },
    {
      id: "cap-automation",
      icon: "flow",
      image: "cap-automation",
      title: "Prozessautonomie",
      short: "Freigaben, Orchestrierung und Integrationen, die laufen, ohne dass jemand hinterhertelefoniert.",
      detail:
        "Orchestrierungs-Flows, die manuelle Übergaben ersetzen — Freigaben, Benachrichtigungen, geplante Jobs und System-zu-System-Integration — beobachtbar und belastbar gebaut, mit Umgebungsvariablen- und Verbindungsfehlern so debuggt, dass sie nicht stillschweigend scheitern.",
      experience: [
        "Orchestrierungs- und Freigabe-Flows",
        "Frühwarn- und Benachrichtigungsautomatisierung",
        "System-zu-System-Integration über Konnektoren und APIs",
        "Debugging von Umgebungsvariablen- und Verbindungsfehlern",
      ],
    },
    {
      id: "cap-data-eng",
      icon: "database",
      image: "cap-data-eng",
      title: "Integration & Data Engineering",
      short: "Saubere, vernetzte Daten, die zwischen Ihren bestehenden Systemen fließen.",
      detail:
        "Dataflows, die Deduplizierung, Trimmen, ISO-Wochen-Logik und Null-Propagierung übernehmen und dimensionale Modelle speisen — dazu die Konnektoren und das Bindeglied zwischen Dokumentenablagen, Datenbanken, Warehouses und operativen Systemen, damit Daten ohne Copy-Paste fließen.",
      experience: [
        "Dimensionale Modelle aus denormalisierten Quellen abgeleitet",
        "Dataflows mit Dedup und ISO-Wochen-Logik",
        "Konnektor- und API-Integrationen über Systeme hinweg",
        "Konsolidierung fragmentierter Listen zu einer Quelle",
      ],
    },
    {
      id: "cap-governance",
      icon: "lock",
      image: "cap-governance",
      title: "Governance & Sicherheit",
      short: "Rollenbasierter Zugriff, Audit-Trails und Lifecycle-Governance, die einer Prüfung standhalten.",
      detail:
        "Sicherheit und Governance von Tag eins eingebaut, nicht nachträglich aufgesetzt — Zeilen- und Objektebenen-Zugriff, Audit-Trails sowie Umgebungs-, Verbindungs- und Release-Konfiguration nach Enterprise-Praxis. Datenverarbeitung konzipiert für regulierte Umgebungen, in denen Zugriff und Nachvollziehbarkeit geprüft werden.",
      experience: [
        "Rollen- und objektebenenbasierte Zugriffsmodelle",
        "Umgebungs-, Verbindungs- und Release-Governance",
        "Audit-Trails und Datenverarbeitungskontrollen",
        "Solution- und Umgebungsvariablen-Management",
        "Automatisierte Regressionstests — jeder Fix vor dem Release erneut geprüft",
        "KI-Modell je Aufgabe gewählt, Verbrauch und Genauigkeit je Aufgabe gemessen",
      ],
    },
  ],

  industriesSection: {
    eyebrow: "Branchen",
    h2: "Gebaut für Umgebungen, in denen die Details zählen.",
    p: "Umsetzung in regulierten Enterprise-Kontexten — wo Datenqualität, Nachvollziehbarkeit und Stakeholder-Governance nicht optional sind. Wählen Sie eine Branche für mehr Tiefe.",
    explore: "Entdecken",
  },
  industries: [
    {
      slug: "automotive",
      image: "automotive",
      name: "Automotive",
      body: "Nachvollziehbare, datenqualitäts-orientierte Lösungen für OEMs und Zulieferer — wo jeder Datensatz halten muss.",
      intro:
        "Von OEMs bis zu Tier-N-Zulieferern lebt Automotive von Nachvollziehbarkeit. Wir bauen die Werkzeuge, die jedes Teil, jeden Prozess und jede Freigabe prüfbar halten — und das Reporting, das diese Daten an der Linie und im Vorstand nutzbar macht.",
      challenges: [
        "Nachvollziehbarkeit und Datenqualität unter Audit",
        "Fragmentierte Systeme über Werke und Zulieferer hinweg",
        "Manuelle Qualitäts- und Prüfprozesse",
        "Reporting, das mit der Linie nicht Schritt hält",
      ],
      approach:
        "Wir setzen an den Lücken der Nachvollziehbarkeit an — den Datensätzen, die unter Audit brechen — modellieren die Daten so, dass jedes Teil und jede Freigabe nachvollziehbar ist, und bauen darauf das Reporting, damit Linie und Vorstand aus denselben Zahlen lesen.",
      stat: { value: "100%", label: "Prüfbare Datensätze, by design" },
      solutions: ["quality", "software", "transport", "monitoring", "cost"],
    },
    {
      slug: "logistics",
      image: "logistics",
      name: "Logistik & Transport",
      body: "Transportverfolgung und operative Sichtbarkeit über komplexe, mehrparteiige Lieferketten.",
      intro:
        "Waren bewegen sich durch viele Hände und viele Systeme. Wir machen die Bewegung sichtbar — Status für Status — und bringen die Ausnahmen an die Oberfläche, bevor daraus Verzögerungen werden. So handeln Betriebsteams nach Signalen statt nach Überraschungen.",
      challenges: [
        "Sichtbarkeit über mehrparteiige Lieferketten",
        "Komplexe, mehrstufige Transport-Workflows",
        "Manuelles Status-Nachfassen und Neuerfassen",
        "Operatives Reporting, das der Realität hinterherhinkt",
      ],
      approach:
        "Wir bilden die Warenbewegung Status für Status über jede Partei und jedes System ab, bauen das Tracking-Modell, das alles zusammenhält, und geben Ausnahmen in dem Moment an den Betrieb weiter, in dem etwas abweicht — damit Teams nach Signalen handeln, nicht nach Status-Anrufen.",
      stat: { value: "3", label: "Verkehrsträger vereint — Straße, Schiene & See" },
      solutions: ["transport", "monitoring", "quality", "project"],
    },
    {
      slug: "finance",
      image: "finance",
      name: "Finanzen & Banken",
      body: "Controlling, Reporting und Bankbetrieb, die kaufmännischer und regulatorischer Prüfung standhalten.",
      intro: "Controlling-Teams brauchen Zahlen, die sie verteidigen können; der Bankbetrieb braucht jede Weisung korrekt und fristgerecht bearbeitet. Wir bauen die Werkzeuge für Kostentransparenz und Reporting, die Blackbox-Tabellen ersetzen — und die Dokumenten- und Korrespondenzsysteme, die Papier, Fax und manuelles Sortieren aus dem Backoffice holen.",
      challenges: [
        "Kostentransparenz und TCO im gesamten Unternehmen",
        "Tabellengebundene Blackbox-Berechnungen",
        "Weisungen, die noch per Post, Fax und E-Mail eintreffen",
        "Hohe Mengen schriftlicher Anfragen, von Hand sortiert und beantwortet",
        "Governance und Zugriff in regulatorischer Prüfung",
      ],
      approach: "Wir ersetzen die Blackbox-Tabelle durch dokumentierte, steuerbare Modelle und das manuelle Backoffice durch Systeme, die jede Weisung und Anfrage lesen, prüfen und routen — jede Entscheidung nachvollziehbar bis zu Quelle und Regel, jede Ausnahme bei den Menschen, die dafür verantwortlich sind.",
      stat: { value: "100%", label: "Der extrahierten Werte bis zur Quelle belegt" },
      solutions: ["documents", "correspondence", "monitoring", "cost", "pmi", "project"],
      cases: [
        {
          title: "Depotübertragungen, vom Papier zur Verarbeitung",
          context: "Eine Privatbank erhält Übertrags- und Orderweisungen per Post und Fax — jede Depotbank mit eigenem Formular und eigenen Pflichtfeldern.",
          built: [
            "Scans und Faxe Feld für Feld gelesen, jeder Wert an seine Quellzeile gebunden",
            "Pflichtfelder und Regeln gegen die Vorlage der jeweiligen Bank geprüft",
            "Prüf-App mit der Originalseite neben der extrahierten Weisung",
            "Genauigkeit an einem Testset gemessen, bevor eine Zahl genannt wird",
          ],
          outcome: "Die Sachbearbeitung prüft Ausnahmen, statt jede Weisung abzutippen.",
        },
        {
          title: "Schriftliche Kundenanfragen, als Fälle bearbeitet",
          context: "Das Backoffice einer Bank erhält schriftliche Anfragen von Kunden und Vermittlern — Adressänderungen, Beschwerden, Aufträge, Fragen — heute von Hand sortiert und aus einer Bibliothek von Textbausteinen beantwortet.",
          built: [
            "Jede Anfrage gegen das eigene Regelwerk der Bank klassifiziert, mit Konfidenz und zitierter Regel",
            "Anfragen zu Fällen gebündelt, Erinnerungen an den offenen Fall angehängt",
            "Einfache Fälle in einem Schritt aus freigegebenen Textbausteinen beantwortet",
            "Komplexe Fälle mit ähnlichen Präzedenzfällen und belegtem Entwurf vorbereitet",
            "Zeit und Verbrauch je Fall erfasst",
          ],
          outcome: "Die Arbeitseinheit ist der Fall, nicht die E-Mail — und jede Entscheidung bleibt bei der Sachbearbeitung.",
        },
      ],
    },
    {
      slug: "manufacturing",
      image: "manufacturing",
      name: "Fertigung",
      body: "Qualitäts-, Prüf- und Prozesswerkzeuge, die die Werkshalle mit denen verbinden, die sie steuern.",
      intro:
        "Die Werkshalle erzeugt Daten, die das Büro nicht sieht. Wir verbinden beides — Qualitäts-, Prüf- und Prozesswerkzeuge, die Hallenaktivität in Entscheidungen verwandeln und die Menschen wirklich nutzen wollen.",
      challenges: [
        "Papier-Checklisten und manuelles Neuerfassen",
        "Qualitäts- und Fehler-Nachvollziehbarkeit",
        "Getrennte Hallen- und Bürosysteme",
        "Geringe Akzeptanz neuer Werkzeuge",
      ],
      approach:
        "Wir verbinden die Werkshalle mit dem Büro — mobile Prüfung und Qualitätserfassung, die Papier ersetzt und dieselben Modelle speist, die das Controlling treiben — und gestalten zuerst für Akzeptanz, damit die Menschen in der Halle das Werkzeug wirklich nutzen wollen.",
      stat: { value: "3×", label: "Schneller von Hallendaten zur Entscheidung" },
      solutions: ["quality", "project", "monitoring", "cost"],
    },
    {
      slug: "agriculture",
      image: "agriculture",
      name: "Landwirtschaft & Agribusiness",
      body: "Anbau, Verarbeitung und Export auf einem digitalen Datensatz — vom Feld bis zur Sendung.",
      intro: "Agrarbetriebe leben von Saisons, lebendem Bestand und engen Exportfenstern — und zu oft von Tabellen und Nachrichten. Wir bauen das digitale Modell des Betriebs, sodass Planung, Verfügbarkeit und Versand aus demselben Datensatz lesen, auf dem Feld wie im Büro.",
      challenges: [
        "Produktion auf Papier, in Tabellen und im Chat erfasst",
        "Verfügbarkeit, die der Vertrieb nicht rechtzeitig sieht",
        "Exportaufträge, Qualitätsstufen und Dokumente von Hand bearbeitet",
        "Teams auf dem Feld mit Smartphone, nicht am Schreibtisch",
      ],
      approach: "Wir bilden den Betrieb ab, wie er physisch ist — jedes Haus, jedes Beet, jede Reihe —, binden Produktion und Sortierung daran und bauen Auftrags- und Exportablauf auf denselben Daten, mit einer Mobile-first-App für die Menschen auf dem Feld.",
      stat: { value: "1", label: "Datensatz von der Pflanzung bis zur Exportsendung" },
      solutions: ["farm", "planning", "monitoring", "telemetry", "documents"],
      cases: [
        {
          title: "Eine digitale Gärtnerei für einen Exportbetrieb",
          context: "Eine Zierpflanzengärtnerei, die Stecklinge exportiert, führte Produktion, Preise und Aufträge über Tabellen und Nachrichten.",
          built: [
            "Digitales Modell jedes Schattenhauses, Beets und jeder Pfostenreihe, mit 3D-Ansicht",
            "Sortenkatalog mit Saisons, Qualitätsstufen und Preisen",
            "Produktion, Buchhaltung und Exportaufträge auf einem Datenmodell",
            "Mobile-first-App für das Team auf dem Feld",
            "Kundenwebsite, deren Katalog aus denselben Produktdaten gespeist wird",
          ],
          outcome: "Ein Datensatz, vom Beet bis zum Käufer.",
        },
      ],
    },
  ],

  why: {
    eyebrow: "Warum Inveenta",
    h2: "Der Unterschied liegt darin, mit wem Sie tatsächlich arbeiten.",
    p: "Die meisten Projekte verlieren sich in der Lücke zwischen Strategie, Umsetzung und Übergabe — zwischen denen, die es definieren, und denen, die es schreiben. Wir schließen diese Lücke.",
    points: [
      {
        icon: "flow",
        title: "Ein Team, durchgängig",
        body: "Architektur, Entwicklung und Analyse an einem Ort — keine Übergaben, und nichts geht verloren zwischen denen, die die Lösung planen, und denen, die sie bauen.",
      },
      {
        icon: "lock",
        title: "Alles gehört Ihnen",
        body: "Der Code, die Daten und die Lösung gehören Ihnen, gehostet, wo immer Sie möchten — kein Lock-in, keine Blackbox und keine Abhängigkeit von uns im Betrieb.",
      },
      {
        icon: "gauge",
        title: "Wochen, nicht Quartale",
        body: "Iterative Umsetzung legt Ihnen in Wochen eine funktionierende erste Version in die Hand — damit Sie früh korrigieren, bevor es teuer wird.",
      },
    ],
  },

  about: {
    eyebrow: "Über uns",
    h2: "Ein Partner für den ganzen Build.",
    p1: "Inveenta ist eine erfahrene Engineering-Praxis, die Lösungsarchitektur, praktische Entwicklung und Business-Analyse an einem Ort vereint — wer die Discovery führt, schreibt auch den Code. Wir konzipieren Systeme, die echter Datenmenge und echter Prüfung standhalten, und bleiben nah dran, während sie wachsen.",
    p2: "Die Umsetzung ist für regulierte Enterprise-Umgebungen gebaut — Automotive, Logistik, Finanzen und Banken — sowie für die Landwirtschaft, und bleibt in einer Hand, von der ersten Frage bis zur finalen Übergabe.",
    points: [
      "Architektur, Entwicklung und Analyse in einem Team",
      "Gebaut für regulierte Umsetzung auf Enterprise-Niveau",
      "Erfahrene, praktische Umsetzung von Discovery bis Übergabe",
      "Code und Daten gehören Ihnen",
    ],
    imgAlt: "Inveenta bei der Arbeit",
  },

  approach: {
    eyebrow: "Vorgehen",
    h2: "Ein Team, von der ersten Frage bis zur finalen Übergabe.",
    p: "Die meisten Projekte brauchen drei Dinge, die sie selten an einem Ort finden: Architektur, die echter Datenmenge standhält, Entwicklung, die liefert, und Stakeholder-Kommunikation, die technische und fachliche Seite im Gleichklang hält. Wir leisten alle drei — über Discovery, Design und Umsetzung hinweg.",
    steps: [
      {
        step: "01",
        title: "Discovery",
        body: "Strukturierte Sessions mit fachlichen und technischen Stakeholdern, um Scope, Datenquellen und Erfolgskriterien festzuzurren — bevor wir uns auf eine Architektur festlegen. Wo es hilft, gehen wir den Standort gemeinsam ab und machen aus der Begehung einen operativen Zwilling — Prozesse, Wertströme und Schmerzpunkte auf einer Karte, abgestimmt, bevor der Bau beginnt.",
      },
      {
        step: "02",
        title: "Architektur & Schätzung",
        body: "Eine Zielarchitektur mit klarer Empfehlung, dann ein phasenbasierter Lieferplan mit Personentag-Schätzungen und einem transparenten, rollenbasierten Preismodell.",
      },
      {
        step: "03",
        title: "Iterative Umsetzung",
        body: "Lieferung in Inkrementen, mit Validierung von Datenmodellen und UI über klickbare Prototypen, damit Stakeholder Fortschritt sehen und früh korrigieren können.",
      },
      {
        step: "04",
        title: "Übergabe",
        body: "Dokumentierte Arbeitspakete, Datenstrukturen und Flows, damit die Lösung lange nach dem Projekt wartbar bleibt.",
      },
    ],
  },

  technology: {
    eyebrow: "Technologie",
    h2: "Der Stack hinter jedem Build.",
    p: "Tiefe, bewusste Expertise über die Plattformen, Clouds und Werkzeuge, auf denen wir bauen — damit die richtige Technologie für die Aufgabe gewählt wird, nicht umgekehrt.",
    groups: [
      {
        group: "Power Platform",
        items: [
          { name: "Power Platform", logo: "powerplatform" },
          { name: "Power Apps", logo: "powerapps" },
          { name: "Power Automate", logo: "powerautomate" },
          { name: "Power BI", logo: "powerbi" },
          { name: "Power Pages", logo: "powerpages" },
          { name: "Copilot Studio", logo: "copilot" },
          { name: "Dataverse", logo: "dataverse" },
        ],
      },
      {
        group: "Microsoft Cloud & Daten",
        items: [
          { name: "Microsoft", logo: "microsoft" },
          { name: "Azure", logo: "azure" },
          { name: "Microsoft Foundry", logo: "foundry" },
          { name: "Microsoft Fabric", logo: "fabric" },
          { name: "SQL Server", logo: "sql" },
          { name: "SharePoint", logo: "sharepoint" },
        ],
      },
      {
        group: "Enterprise & Cloud",
        items: [
          { name: "SAP", logo: "sap" },
          { name: "Snowflake", logo: "snowflake" },
          { name: "Databricks", logo: "databricks" },
          { name: "Google", logo: "google" },
          { name: "Google Cloud", logo: "googlecloud" },
        ],
      },
      {
        group: "KI, Dev & Tools",
        items: [
          { name: "Claude", logo: "claude" },
          { name: "OpenAI", logo: "openai" },
          { name: "React", logo: "react" },
          { name: "TypeScript", logo: "typescript" },
          { name: "Azure DevOps", logo: "azuredevops" },
          { name: "Jira", logo: "jira" },
          { name: "VS Code", logo: "vscode" },
          { name: "Git", logo: "git" },
          { name: "GitHub", logo: "github" },
          { name: "Obsidian", logo: "obsidian" },
        ],
      },
      {
        group: "Sprachen & Query",
        items: [
          { name: "Python", logo: "python" },
          { name: "SQL", logo: "sql" },
          { name: "DAX", logo: "dax" },
          { name: "Power Fx", logo: "powerfx" },
          { name: "Power Query (M)", logo: "powerquery" },
          { name: "PAC CLI", logo: "paccli" },
          { name: "HTML / SVG", logo: "html5" },
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Kontakt",
    h2: "Lassen Sie uns etwas bauen, das funktioniert.",
    p: "Sagen Sie uns über das Formular, was Sie lösen möchten. Wir antworten innerhalb eines Werktags mit einer ehrlichen Einschätzung zu Scope, Zeitrahmen und ob wir der richtige Partner sind.",
    labels: { name: "Name", email: "E-Mail", company: "Unternehmen", optional: "(optional)", message: "Wie können wir helfen?" },
    placeholders: {
      name: "Max Mustermann",
      email: "max@unternehmen.de",
      company: "Beispiel GmbH",
      message: "Beschreiben Sie kurz, was Sie bauen oder verbessern möchten…",
    },
    errors: {
      name: "Bitte geben Sie Ihren Namen ein.",
      email: "Bitte geben Sie Ihre E-Mail-Adresse ein.",
      emailInvalid: "Diese E-Mail-Adresse sieht nicht richtig aus.",
      message: "Erzählen Sie uns etwas mehr (mindestens 10 Zeichen).",
      submit: "Beim Senden Ihrer Nachricht ist etwas schiefgelaufen. Bitte versuchen Sie es gleich noch einmal.",
    },
    success: {
      title: "Danke — Nachricht gesendet.",
      body: "Wir melden uns in Kürze unter der angegebenen E-Mail-Adresse.",
      again: "Weitere senden",
    },
    submit: { idle: "Nachricht senden", sending: "Senden…" },
    subject: "Projektanfrage von",
  },

  footer: {
    tagline: "Optimierung · Skalierbarkeit · Performance",
    contact: "Kontakt",
    privacy: "Datenschutz",
    imprint: "Impressum",
  },

  cardGrid: {
    whatWeBuilt: "Was wir umgesetzt haben",
    open: "Mehr zeigen",
    close: "Weniger zeigen",
  },

  industryPage: {
    label: "Branche",
    breadcrumbHome: "Start",
    breadcrumbIndustries: "Branchen",
    talkToUs: "Sprechen Sie uns an",
    challengesEyebrow: "Wo es hakt",
    challengesH2: "Herausforderungen, die wir in {name} hören.",
    approachEyebrow: "Wie wir vorgehen würden",
    solutionsEyebrow: "Was wir bauen",
    solutionsH2: "Lösungen für {name}.",
    solutionsP:
      "Die hier relevantesten Anwendungsfälle — jeder individuell auf Ihre Daten und Prozesse zugeschnitten. Wählen Sie einen für mehr Tiefe.",
    note: "Alle Lösungen ansehen",
    seeAll: "Alle Lösungen ansehen",
    tellUs: "sagen Sie uns, was Sie lösen möchten",
    casesEyebrow: "Ausgewählte Arbeiten",
    casesH2: "Was wir in {name} gebaut haben.",
    casesBuilt: "Was wir gebaut haben",
    casesNote: "Kunden werden nicht genannt. Details besprechen wir gern im Gespräch.",
  },

  seo: {
    homeTitle: "Inveenta — engineering intelligent business",
    homeDescription:
      "Maßgeschneiderte Unternehmenssysteme, die Ihre Abläufe nicht nur berichten — sie führen sie aus. KI im Kern, für die großskaligen Prozesse, die kein Produkt bewältigen kann.",
    industryDescriptionFallback: "Individuelle Unternehmenssoftware für regulierte, datengetriebene Branchen.",
    privacyTitle: "Datenschutz — Inveenta",
    imprintTitle: "Impressum — Inveenta",
  },
};

export default de;
