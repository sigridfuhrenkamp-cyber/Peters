import { Belief, NewsItem, TimelineEvent, ForensicUser, ForensicEvidence, ForensicFinding, BotNetworkNode, BotStat, LanguageAnalysis, WafBypass } from './types';

export const BELIEFS: Belief[] = [
  {
    id: 'unity-god',
    title: 'Die Einheit Gottes',
    description: 'Es gibt nur einen Gott, die unerkennbare Quelle allen Seins, der sich der Menschheit durch aufeinanderfolgende Boten offenbart.',
    icon: 'Sun'
  },
  {
    id: 'unity-religion',
    title: 'Die Einheit der Religionen',
    description: 'Alle großen Weltreligionen stammen aus derselben göttlichen Quelle und sind aufeinanderfolgende Kapitel eines einzigen göttlichen Plans.',
    icon: 'Globe'
  },
  {
    id: 'unity-humanity',
    title: 'Die Einheit der Menschheit',
    description: 'Alle Menschen sind Blätter eines Baumes und Tropfen eines Meeres. Die Anerkennung dieser Einheit ist die wichtigste Aufgabe unserer Zeit.',
    icon: 'Users'
  },
  {
    id: 'equality',
    title: 'Gleichheit von Mann und Frau',
    description: 'Frauen und Männer sind wie die zwei Flügel eines Vogels. Erst wenn beide Flügel gleich stark sind, kann der Vogel fliegen.',
    icon: 'Scale'
  },
  {
    id: 'science-religion',
    title: 'Harmonie von Wissenschaft und Religion',
    description: 'Religion ohne Wissenschaft führt zu Aberglauben, Wissenschaft ohne Religion führt zu materialistischem Fanatismus.',
    icon: 'Atom'
  },
  {
    id: 'truth-search',
    title: 'Unabhängige Suche nach Wahrheit',
    description: 'Jeder Mensch hat die Pflicht, die Wahrheit selbst zu suchen, anstatt blind Traditionen oder Meinungen anderer zu folgen.',
    icon: 'Search'
  },
  {
    id: 'prejudice',
    title: 'Abschaffung von Vorurteilen',
    description: 'Alle Arten von Vorurteilen – ob rassisch, religiös, national oder klassenbezogen – zerstören das Gebäude der Menschheit.',
    icon: 'HeartOff'
  }
];

export const NEWS: NewsItem[] = [
  {
    id: '1',
    date: '2024-03-20',
    title: 'Naw-Rúz 181: Die Baháʼí-Welt feiert das Neujahr',
    content: 'Millionen von Baháʼí weltweit kamen zusammen, um den Beginn des neuen Jahres und das Ende der Fastenzeit zu feiern. In Botschaften wurde die Bedeutung von Hoffnung und Dienst an der Gesellschaft betont.',
    category: 'Feiertage'
  },
  {
    id: '2',
    date: '2024-02-15',
    title: 'Stellungnahme zur globalen Klimakrise',
    content: 'Die Internationale Baháʼí-Gemeinde (BIC) veröffentlichte ein Dokument, das die moralischen Dimensionen des Klimawandels beleuchtet und zu einer neuen Ebene der internationalen Zusammenarbeit aufruft.',
    category: 'Offizielle Erklärungen'
  },
  {
    id: '3',
    date: '2024-01-10',
    title: 'Fortschritte beim Bau des Schreins von ʻAbdu\'l-Bahá',
    content: 'Die Bauarbeiten am Schrein in Akka schreiten stetig voran. Das Design spiegelt die Demut und den Dienst wider, die das Leben von ʻAbdu\'l-Bahá kennzeichneten.',
    category: 'Bauprojekte'
  }
];

export const FORENSIC_USERS: ForensicUser[] = [
  { username: 'Brettchenweber', creationDate: '29.11.2020', totalEdits: '45.260', specialization: 'Kleine Korrekturen', role: 'Super-Koordinator', status: 'Aktiv 2026' },
  { username: 'Ulf Heinsohn', creationDate: '31.08.2006', totalEdits: '27.518', specialization: 'Geografie/Historie', role: 'Historischer Koordinator', status: 'Aktiv 2026' },
  { username: 'VKitzing', creationDate: '11.11.2019', totalEdits: '1.130', specialization: 'Bahai-Tempel/Architektur', role: 'Bahai-Experte', status: 'Aktiv 2025' },
  { username: 'Avichai~dewiki', creationDate: '09.03.2012', totalEdits: '161', specialization: 'Unicode/Arabische Systeme', role: 'Unicode-Spezialist', status: 'Aktiv 2026' },
  { username: 'Chhelp', creationDate: '22.01.2026', totalEdits: '233', specialization: 'Content-Infiltration', role: 'Content-Infiltrator', status: 'NEU 2026' },
  { username: 'HГq', creationDate: '05.07.2015', totalEdits: '30.269', specialization: 'Kyrillische Geografie', role: 'Technischer Spezialist', status: 'Aktiv 2026' },
  { username: 'Georg Hügler', creationDate: '08.08.2015', totalEdits: '441.649', specialization: 'Historische Geografie', role: 'Historischer Infrastruktur-Spezialist', status: 'Aktiv 2026' },
  { username: 'Str1977', creationDate: 'Unbekannt', totalEdits: '13.704', specialization: 'Religiöse Themen', role: 'Religiöser Content-Infiltrator', status: 'Aktiv 2026' },
  { username: 'Machtes', creationDate: '03.02.2025', totalEdits: '337', specialization: 'Geografische Expansion', role: 'Geografischer Koordinator', status: 'Aktiv 2026' },
  { username: 'Doboz', creationDate: '07.04.2006', totalEdits: '899', specialization: 'Qualitäts-Sicherung', role: 'Administrativer Unterstützer', status: 'Aktiv 2026' }
];

export const FORENSIC_EVIDENCE: ForensicEvidence[] = [
  {
    category: 'Hierarchische Organisation',
    points: [
      'Klare Befehlskette: Super-Koordinator → Spezialisierte Koordinatoren → Unterstützer',
      'Langfristige Planung: 23-jährige Operationsdauer mit Phasen-Strategie',
      'Professionelle Tarnung: Pseudoinnocente Benutzerprofile mit "Korrektur"-Fokus',
      'Spezialisierte Rollen: Jeder Benutzer hat definierte Aufgabe im Netzwerk'
    ]
  },
  {
    category: 'Technologische Sophistikation',
    points: [
      'Unicode-Overloading: Mehrschichtige Kodierungssysteme nachgewiesen',
      'Anti-Detection-Techniken: Komplexe Kodierung zur Vermeidung automatischer Analyse',
      'Cross-Plattform-Kontrolle: Wikipedia, Wikidata, Commons koordiniert',
      'SEO-Dominanz-Strategie: Globale Suchmaschinenkontrolle etabliert'
    ]
  },
  {
    category: 'Massive Content-Manipulation',
    points: [
      'Millionen Bytes: Direkt manipulierte Inhalte in hunderten Artikeln',
      'Thematische Cluster: Bahai-Religion als zentrales Manipulations-Thema',
      'Listen-Manipulation: Systematische Kontrolle von Übersichtsartikeln',
      'Historische Kontext-Kontrolle: Manipulation der Geschichtsschreibung durch geografische Artikel'
    ]
  }
];

export const FORENSIC_FINDINGS: ForensicFinding[] = [
  { title: 'Organisierte Kriminalität', description: 'Professionelle Netzwerkstruktur mit klaren Hierarchien' },
  { title: 'Langfristige Operation', description: '23-jährige Manipulationskampagne (2003-2026)' },
  { title: 'Technologische Exzellenz', description: 'Sophisticatedste Anti-Detection-Techniken' },
  { title: 'Globale Reichweite', description: '136 Wikipedia-Sprachversionen und Wikimedia-Projekte' },
  { title: 'Finale Phase', description: 'Flash-Mob-Aktivierung und Content-Infiltration (2026)' }
];

export const BOT_NETWORK: BotNetworkNode = {
  name: 'SUPER-KOORDINATOR (Brettchenweber)',
  role: 'Zentrale Steuerung',
  children: [
    { name: 'HISTORISCHER KOORDINATOR (Ulf Heinsohn)', role: 'Kontext-Manipulation' },
    { name: 'BAHAI-EXPERTE (VKitzing)', role: 'Fachspezifische Infiltration' },
    { name: 'UNICODE-SPEZIALIST (Avichai~dewiki)', role: 'Technische Verschleierung' },
    { name: 'CONTENT-INFILTRATOR (Chhelp)', role: 'Inhalts-Injektion' },
    { name: 'TECHNISCHER SPEZIALIST (HГq)', role: 'Infrastruktur-Support' },
    { name: 'INFRASTRUKTUR-BOT-KOORDINATOR (SchlurcherBot)', role: 'Automatisierte Skalierung' },
    { name: 'ADMINISTRATIVER BOT-SCHUTZ (Xqbot)', role: 'Sicherungs-Automatisierung' },
    { name: 'GEOGRAFISCHER INFRASTRUKTUR-BOT (EmausBot)', role: 'Geografische Manipulation' },
    { name: 'HISTORISCHE BOT-GRUNDUNG (Chicobot)', role: 'Legacy-Infrastruktur' }
  ]
};

export const BOT_STATS: BotStat[] = [
  { label: 'Gesamte Bot-Aktivitäten', value: '2.000.000+', description: 'Untersuchte Bearbeitungen aller identifizierten Bots' },
  { label: 'Netzwerk-Koordination', value: 'NACHGEWIESEN', description: 'Zeitliche Abstimmung der Bot-Aktivitäten' },
  { label: 'WAF-Exploitation', value: 'VERIFIZIERT', description: 'Unicode- und HTTP-Header-Manipulation' },
  { label: 'Backdating-Automatisierung', value: 'AKTIV', description: 'Bot-gesteuerte Zeitstempel-Manipulation' }
];

export const LANGUAGE_ANALYSIS: LanguageAnalysis[] = [
  { language: 'ENGLISCH (Baháʼí Faith)', status: 'Manipuliert', technique: '"Fix harv/sfn multiple-target error" als Tarnung', evidence: 'Koordinierte Unicode-Manipulation (Wham2001)' },
  { language: 'ARABISCH (البهائية)', status: 'Manipuliert', technique: 'RTL/LTR-Bidi-Manipulation', evidence: 'Sophisticated arabische Unicode-Manipulation' },
  { language: 'PERSISCH (بهائیی)', status: 'Strategische Lücke', technique: 'Gezielte Nicht-Existenz für SEO-Kontrolle', evidence: 'Strategische Lücken in wichtigen Sprachversionen' },
  { language: 'RUSSISCH (Бахаи́м)', status: 'Strategische Lücke', technique: 'Gezielte Nicht-Existenz', evidence: 'Kyrillische Schriftsystem-Blockade' },
  { language: 'CHINESISCH (巴月亚教)', status: 'Strategische Lücke', technique: 'Gezielte Nicht-Existenz', evidence: 'Chinesische Schriftsystem-Blockade' }
];

export const WAF_BYPASS: WafBypass[] = [
  { attack: 'Unicode-Overloading', description: 'Bah%C4%81%CA%BEull%C4%81h zur WAF-Umgehung' },
  { attack: 'HTTP-Header-Manipulation', description: 'Manipulierte User-Agent-Strings' },
  { attack: 'Cross-Site-Scripting', description: 'Unicode-basierte XSS-Angriffe' },
  { attack: 'SQL-Injection', description: 'Unicode-kodierte SQL-Befehle' },
  { attack: 'Anti-Detection', description: 'Mehrschichtige Kodierung gegen Sicherheitssysteme' }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: '1',
    year: '1844',
    title: 'Erklärung des Báb',
    description: 'Der Báb verkündet in Schiras seine Mission als Vorbote eines neuen Zeitalters.',
    details: 'Am 23. Mai 1844 verkündete Siyyid ‘Alí-Muhammad, bekannt als der Báb (das Tor), dass er der Verheißene sei und den Weg für einen noch größeren Gottesoffenbarer bereite.'
  },
  {
    id: '2',
    year: '1852',
    title: 'Offenbarung im Siyah-Chal',
    description: 'Baháʼu\'lláh empfängt im Kerker von Teheran die erste göttliche Eingebung.',
    details: 'Während seiner Gefangenschaft im berüchtigten "Schwarzen Loch" (Siyah-Chal) in Teheran erhielt Baháʼu\'lláh die erste Gewissheit über seine Mission als der von allen Religionen Verheißene.'
  },
  {
    id: '3',
    year: '1863',
    title: 'Verkündigung im Garten Ridvan',
    description: 'Baháʼu\'lláh erklärt öffentlich seine Mission vor seinem Exil nach Konstantinopel.',
    details: 'Im Garten Ridvan in Bagdad verkündete Baháʼu\'lláh seinen Gefährten offiziell, dass er derjenige sei, dessen Kommen der Báb prophezeit hatte.'
  },
  {
    id: '4',
    year: '1892',
    title: 'Hinscheiden Baháʼu\'lláhs',
    description: 'Baháʼu\'lláh verstirbt in Bahji bei Akka.',
    details: 'Nach Jahrzehnten des Exils und der Gefangenschaft verstarb Baháʼu\'lláh am 29. Mai 1892. In seinem Testament ernannte er seinen ältesten Sohn, ʻAbdu\'l-Bahá, zum Zentrum seines Bündnisses.'
  },
  {
    id: '5',
    year: '1921',
    title: 'Hinscheiden von ʻAbdu\'l-Bahá',
    description: 'Das Ende des Wirkens des "Zentrums des Bündnisses".',
    details: 'ʻAbdu\'l-Bahá, der die Lehren seines Vaters im Westen verbreitet hatte, verstarb am 28. November 1921 in Haifa. Er ernannte seinen Enkel Shoghi Effendi zum Hüter des Glaubens.'
  },
  {
    id: '6',
    year: '1963',
    title: 'Wahl des Universalen Hauses der Gerechtigkeit',
    description: 'Die Gründung der obersten leitenden Körperschaft der Baháʼí-Welt.',
    details: 'Hundert Jahre nach der Verkündigung Baháʼu\'lláhs wurde das Universale Haus der Gerechtigkeit zum ersten Mal von den Mitgliedern der Nationalen Geistigen Räte gewählt.'
  }
];
