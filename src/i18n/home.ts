export const locales = ["en", "es", "ca"] as const;
export type Locale = (typeof locales)[number];

export const localePath: Record<Locale, string> = {
  en: "/",
  es: "/es/",
  ca: "/ca/",
};

export const localeName: Record<Locale, string> = {
  en: "English",
  es: "Español",
  ca: "Català",
};

export interface HomeCopy {
  title: string;
  description: string;
  ogAlt: string;
  headline: string;
  lead: string;
  download: string;
  platform: string;
  circleLabel: string;
  circleHint: string;
  /** Lines shown while the visitor keeps holding, by the second they appear at. */
  taunts: [number, string][];
  /** "{t}" is replaced with the visitor's time in seconds. */
  result: string;
  resultCta: string;
  howTitle: string;
  steps: { title: string; text: string }[];
  rankingTitle: string;
  rankingText: string[];
  rankingAlt: string;
  rankingCaption: string;
  friendsTitle: string;
  friendsText: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  closingTitle: string;
  skip: string;
  languages: string;
  terms: string;
  privacy: string;
  cookies: string;
  contact: string;
  moreApps: string;
}

// Describe only what the published app does: a circle that turns red while held,
// a timer in hundredths, and a world ranking. No vibration, sounds or moving dot.
export const home: Record<Locale, HomeCopy> = {
  en: {
    title: "Hold King: Don't Let Go | Finger hold challenge for Android",
    description:
      "Hold your finger on the circle as long as you can and climb the world ranking. A free Android game with one rule: don't let go.",
    ogAlt: "Hold King: a red circle with a timer at 47.00 seconds",
    headline: "How long can you hold?",
    lead: "Put your finger on the circle and don't let go. That's the whole game. Try it right here.",
    download: "Get it on Google Play",
    platform: "Free, for Android",
    circleLabel: "Press and hold to start the timer",
    circleHint: "Press and hold",
    taunts: [
      [3, "Easy, right?"],
      [10, "Is your nose itching yet?"],
      [20, "Don't look away."],
      [35, "47 seconds is the time to beat."],
      [47, "You beat 47 seconds. Keep going."],
    ],
    result: "You held for {t} seconds.",
    resultCta: "In the app, your time goes on the world ranking.",
    howTitle: "How to play",
    steps: [
      {
        title: "Press the blue circle",
        text: "No menus and no tutorial. The game starts when your finger lands.",
      },
      {
        title: "Hold while it's red",
        text: "The clock runs in hundredths of a second, and the screen stays on for as long as you last.",
      },
      {
        title: "Let go and it's over",
        text: "Lift your finger or slide it away and your time is saved.",
      },
    ],
    rankingTitle: "One ranking for the whole world",
    rankingText: [
      "Pick your name after your first game. From then on, every time you set goes on the same list as everyone else's, longest first.",
      "Open the ranking, see who is above you, and go again.",
    ],
    rankingAlt:
      "Ranking screen in Hold King, listing players by how many seconds they held",
    rankingCaption: "Ranking screen with sample names and times.",
    friendsTitle: "Pass the phone around",
    friendsText:
      "A waiting room, a long trip, a bet over who pays for coffee. Everyone gets one finger and one try.",
    faqTitle: "Questions",
    faq: [
      {
        q: "Is Hold King free?",
        a: "Yes. It's free to download and play, and it shows ads. There is nothing to buy inside the app.",
      },
      {
        q: "How is my time measured?",
        a: "From the moment your finger touches the circle until you lift it or slide it away, in hundredths of a second.",
      },
      {
        q: "Do I need an account?",
        a: "No email and no password. You only choose the name that appears on the ranking.",
      },
      {
        q: "Is it available for iPhone?",
        a: "Not at the moment. Hold King is on Google Play for Android phones.",
      },
      {
        q: "Does the time I set on this page count?",
        a: "No, this circle is just a taste. Only times set in the app go on the ranking.",
      },
    ],
    closingTitle: "Can you beat 47 seconds?",
    skip: "Skip to content",
    languages: "Language",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    cookies: "Cookies policy",
    contact: "Contact",
    moreApps: "More apps by Yapplic",
  },
  es: {
    title: "Hold King: No sueltes el dedo | Juego de reto para Android",
    description:
      "Mantén el dedo en el círculo todo lo que puedas y sube al ranking mundial. Un juego gratis para Android con una sola regla: no lo sueltes.",
    ogAlt: "Hold King: un círculo rojo con el cronómetro en 47.00 segundos",
    headline: "¿Cuánto aguantas sin soltar?",
    lead: "Pon el dedo en el círculo y no lo sueltes. Ese es todo el juego. Pruébalo aquí mismo.",
    download: "Descargar en Google Play",
    platform: "Gratis, para Android",
    circleLabel: "Mantén pulsado para poner en marcha el cronómetro",
    circleHint: "Mantén pulsado",
    taunts: [
      [3, "Fácil, ¿no?"],
      [10, "¿Ya te pica la nariz?"],
      [20, "No apartes la vista."],
      [35, "La marca a batir son 47 segundos."],
      [47, "Has superado los 47 segundos. Sigue."],
    ],
    result: "Has aguantado {t} segundos.",
    resultCta: "En la app, tu tiempo entra en el ranking mundial.",
    howTitle: "Cómo se juega",
    steps: [
      {
        title: "Pulsa el círculo azul",
        text: "Sin menús ni tutoriales. La partida empieza cuando pones el dedo.",
      },
      {
        title: "Aguanta mientras esté rojo",
        text: "El tiempo corre con centésimas y la pantalla no se apaga mientras juegas.",
      },
      {
        title: "Suelta y se acabó",
        text: "Si levantas el dedo o lo deslizas fuera, tu tiempo queda guardado.",
      },
    ],
    rankingTitle: "Un solo ranking para todo el mundo",
    rankingText: [
      "Elige tu nombre después de la primera partida. A partir de ahí, cada tiempo que hagas entra en la misma lista que los de los demás, de más a menos.",
      "Abre el ranking, mira a quién tienes por encima y vuelve a intentarlo.",
    ],
    rankingAlt:
      "Pantalla de ranking de Hold King, con los jugadores ordenados por los segundos que han aguantado",
    rankingCaption: "Pantalla de ranking con nombres y tiempos de ejemplo.",
    friendsTitle: "Pasa el móvil",
    friendsText:
      "Una sala de espera, un viaje largo, una apuesta a ver quién paga el café. Un dedo y un intento por persona.",
    faqTitle: "Preguntas",
    faq: [
      {
        q: "¿Hold King es gratis?",
        a: "Sí. Descargarlo y jugar es gratis, y muestra anuncios. No hay nada que comprar dentro de la app.",
      },
      {
        q: "¿Cómo se mide mi tiempo?",
        a: "Desde que el dedo toca el círculo hasta que lo levantas o lo deslizas fuera, con centésimas de segundo.",
      },
      {
        q: "¿Necesito una cuenta?",
        a: "Ni correo ni contraseña. Solo eliges el nombre que aparece en el ranking.",
      },
      {
        q: "¿Está disponible para iPhone?",
        a: "De momento no. Hold King está en Google Play para móviles Android.",
      },
      {
        q: "¿Cuenta el tiempo que haga en esta página?",
        a: "No, este círculo es solo una prueba. En el ranking entran los tiempos hechos en la app.",
      },
    ],
    closingTitle: "¿Puedes superar los 47 segundos?",
    skip: "Saltar al contenido",
    languages: "Idioma",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    contact: "Contacto",
    moreApps: "Más apps de Yapplic",
  },
  ca: {
    title: "Hold King: No deixis anar | Joc de repte per a Android",
    description:
      "Mantén el dit al cercle tant com puguis i puja al rànquing mundial. Un joc gratuït per a Android amb una sola regla: no deixis anar.",
    ogAlt: "Hold King: un cercle vermell amb el cronòmetre a 47.00 segons",
    headline: "Quant aguantes sense deixar anar?",
    lead: "Posa el dit al cercle i no el deixis anar. Això és tot el joc. Prova-ho aquí mateix.",
    download: "Descarrega'l a Google Play",
    platform: "Gratuït, per a Android",
    circleLabel: "Mantén premut per engegar el cronòmetre",
    circleHint: "Mantén premut",
    taunts: [
      [3, "Fàcil, oi?"],
      [10, "Ja et pica el nas?"],
      [20, "No apartis la vista."],
      [35, "La marca a batre són 47 segons."],
      [47, "Has superat els 47 segons. Continua."],
    ],
    result: "Has aguantat {t} segons.",
    resultCta: "A l'app, el teu temps entra al rànquing mundial.",
    howTitle: "Com es juga",
    steps: [
      {
        title: "Prem el cercle blau",
        text: "Sense menús ni tutorials. La partida comença quan hi poses el dit.",
      },
      {
        title: "Aguanta mentre sigui vermell",
        text: "El temps corre amb centèsimes i la pantalla no s'apaga mentre jugues.",
      },
      {
        title: "Deixa anar i s'ha acabat",
        text: "Si aixeques el dit o el fas lliscar fora, el teu temps queda desat.",
      },
    ],
    rankingTitle: "Un sol rànquing per a tothom",
    rankingText: [
      "Tria el teu nom després de la primera partida. A partir d'aquí, cada temps que facis entra a la mateixa llista que els dels altres, de més a menys.",
      "Obre el rànquing, mira qui tens per sobre i torna-ho a provar.",
    ],
    rankingAlt:
      "Pantalla de rànquing de Hold King, amb els jugadors ordenats pels segons que han aguantat",
    rankingCaption: "Pantalla de rànquing amb noms i temps d'exemple.",
    friendsTitle: "Passa el mòbil",
    friendsText:
      "Una sala d'espera, un viatge llarg, una juguesca a veure qui paga el cafè. Un dit i un intent per persona.",
    faqTitle: "Preguntes",
    faq: [
      {
        q: "Hold King és gratuït?",
        a: "Sí. Descarregar-lo i jugar-hi és gratuït, i mostra anuncis. No hi ha res per comprar dins de l'app.",
      },
      {
        q: "Com es mesura el meu temps?",
        a: "Des que el dit toca el cercle fins que l'aixeques o el fas lliscar fora, amb centèsimes de segon.",
      },
      {
        q: "Necessito un compte?",
        a: "Ni correu ni contrasenya. Només tries el nom que surt al rànquing.",
      },
      {
        q: "Està disponible per a iPhone?",
        a: "De moment no. Hold King és a Google Play per a mòbils Android.",
      },
      {
        q: "Compta el temps que faci en aquesta pàgina?",
        a: "No, aquest cercle és només un tast. Al rànquing hi entren els temps fets a l'app.",
      },
    ],
    closingTitle: "Pots superar els 47 segons?",
    skip: "Ves al contingut",
    languages: "Idioma",
    terms: "Termes i condicions",
    privacy: "Política de privacitat",
    cookies: "Política de galetes",
    contact: "Contacte",
    moreApps: "Més apps de Yapplic",
  },
};
