export const interrogatorioQuestions = [
  {
    id: 0,
    text: "Il Professor Tempus ha 75 anni.",
    correctAnswer: true,
    difficulty: 1,
    source: "Dossier Tempus — Dati anagrafici"
  },
  {
    id: 1,
    text: "L'Orologio del Tempo fu creato nel 1975.",
    correctAnswer: false, // Era il 1970
    difficulty: 1,
    source: "Dossier Tempus — Anno di creazione"
  },
  {
    id: 2,
    text: "Jack Flashforward era in videochiamata con Tokyo al momento del furto.",
    correctAnswer: false, // Era Singapore
    difficulty: 2,
    source: "Dossier Jack — Dettagli call"
  },
  {
    id: 3,
    text: "La Contessa Adelaide è vedova dal 1998.",
    correctAnswer: true,
    difficulty: 2,
    source: "Dossier Adelaide — Stato civile"
  },
  {
    id: 4,
    text: "Mila Mezzanotte lavora per il Professor da 3 anni.",
    correctAnswer: false, // Sono 5 anni (dal 2020)
    difficulty: 2,
    source: "Dossier Mila — Profilo professionale"
  },
  {
    id: 5,
    text: "Il marito della Contessa si chiamava Alberto.",
    correctAnswer: false, // Si chiamava Edoardo
    difficulty: 3,
    source: "Dossier Adelaide — Storia personale"
  },
  {
    id: 6,
    text: "Il codice del dispositivo di Jack è JFL-CORP-7291.",
    correctAnswer: true,
    difficulty: 3,
    source: "Dossier Jack — Verifica tecnica"
  },
  {
    id: 7,
    text: "Mila Mezzanotte è laureata in Ingegneria Meccanica.",
    correctAnswer: false, // Fisica Temporale a Bologna
    difficulty: 3,
    source: "Dossier Mila — Formazione"
  },
  {
    id: 8,
    text: "La videochiamata di Jack con Singapore è durata 2 ore e 15 minuti.",
    correctAnswer: true, // 16:00:03 - 18:15:22 = 2h 15m 19s
    difficulty: 3,
    source: "Dossier Jack — Verifica tecnica"
  },
  {
    id: 9,
    text: "Mila è allergica ai gatti, ma il Professor ne possiede uno di nome Secondo.",
    correctAnswer: true,
    difficulty: 4,
    source: "Dossier Tempus + Dossier Mila — Dettaglio incrociato"
  }
];

// Timer per questa modalità: 15 secondi
export const INTERROGATORIO_TIMER = 15;

// Punti per risposta corretta: 1 (no punti variabili)
export const INTERROGATORIO_POINTS = 1;

// Totale punti possibili
export const INTERROGATORIO_TOTAL_POINTS = interrogatorioQuestions.length * INTERROGATORIO_POINTS;
