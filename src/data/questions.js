export const questions = [
  {
    id: 0,
    text: "Chi ha vinto Sanremo 2025?",
    type: "open",
    points: 1,
    correctAnswers: ["olly"],
    hint: "Un nome d'arte di 4 lettere"
  },
  {
    id: 1,
    text: "Quale paese ha vinto l'Eurovision 2025 a Basilea?",
    type: "multiple",
    points: 1,
    options: ["Austria", "Svizzera", "Italia", "Germania"],
    correctAnswer: "Austria"
  },
  {
    id: 2,
    text: "Sono invisibile ma tutti mi inseguono. Non puoi toccarmi ma puoi perdermi. Cosa sono?",
    type: "open",
    points: 2,
    correctAnswers: ["tempo", "il tempo", "time"],
    hint: "È il tema della serata..."
  },
  {
    id: 3,
    text: "Nel sistema Unix, da quale data si conta il tempo? (giorno/mese/anno)",
    type: "open",
    points: 2,
    correctAnswers: [
      "1 gennaio 1970", "01 gennaio 1970", "1 gen 1970",
      "01/01/1970", "1/1/1970", "1-1-1970", "01-01-1970",
      "1970-01-01", "january 1 1970", "1 january 1970",
      "1 gennaio 70", "01 gennaio 70", "1/1/70", "01/01/70"
    ],
    hint: "L'anno in cui fu creato l'Orologio del Professor Tempus"
  },
  {
    id: 4,
    text: "Un orologio segna le 3:15. Qual è l'angolo tra la lancetta delle ore e quella dei minuti?",
    type: "multiple",
    points: 3,
    options: ["0°", "7,5°", "15°", "90°"],
    correctAnswer: "7,5°",
    explanation: "Alle 3:15 la lancetta dei minuti è sul 3, ma quella delle ore si è spostata di 1/4 tra il 3 e il 4, quindi 7,5°"
  },
  {
    id: 5,
    text: "Papa Francesco è morto nel 2025. Come si chiama il suo successore?",
    type: "open",
    points: 2,
    correctAnswers: [
      "leone xiv", "leone 14", "papa leone xiv", "papa leone 14",
      "leone quattordicesimo", "leo xiv", "leo 14"
    ],
    hint: "Il primo Papa americano della storia"
  },
  {
    id: 6,
    text: "01010100 01000101 01001101 01010000 01001111 — Cosa dice questo messaggio in binario?",
    type: "open",
    points: 3,
    correctAnswers: ["tempo"],
    hint: "Ogni gruppo di 8 cifre è una lettera ASCII"
  },
  {
    id: 7,
    text: "Quale evento del 28 aprile 2025 ha lasciato al buio Spagna e Portogallo?",
    type: "open",
    points: 2,
    correctAnswers: [
      "blackout", "il blackout", "un blackout", "black out",
      "interruzione di corrente", "black-out", "blocco elettrico"
    ],
    hint: "Un problema di energia elettrica"
  },
  {
    id: 8,
    text: "Se oggi è due giorni prima di dopodomani, che giorno era ieri?",
    type: "multiple",
    points: 3,
    options: ["Lunedì", "Martedì", "Mercoledì", "Giovedì"],
    correctAnswer: "Martedì",
    explanation: "Se oggi è 2 giorni prima di dopodomani, oggi è 'oggi' (dopodomani - 2 = oggi). Quindi ieri era ieri. Se assumiamo oggi = mercoledì, ieri = martedì."
  },
  {
    id: 9,
    text: "Nel 2025 il PSG ha vinto la sua prima Champions League. Con quale risultato in finale?",
    type: "open",
    points: 2,
    correctAnswers: [
      "5-0", "5 a 0", "5 0", "cinque a zero", "cinque zero",
      "5-0 contro inter", "5-0 vs inter", "cinquezero"
    ],
    hint: "Una vittoria schiacciante contro una squadra italiana"
  }
];

// Totale punti possibili: 21
export const TOTAL_POINTS = questions.reduce((sum, q) => sum + q.points, 0);
export const TIMER_SECONDS = 45;
export const ADMIN_PASSWORD = "tempus2025";
