/* Texts of the demonstration site, written for 334 Services in four languages (?l=fr). The brand is fictional. */
type Content = {
  heading: string; subheading: string; body: string; button: string; second: string; secondBody: string; sentence: string;
  choose: string; pack: string; names: string[]; prev: string; next: string; reasons: [string, string][]; big: string[]; bigNarrow: string[];
};
const ALL: Record<string, Content> = {
  en: {
    heading: "Live Gutsy", subheading: "Soda perfected", body: "Real fruit, fine bubbles, five flavours.", button: "Choose a flavour",
    second: "Try all five flavours", secondBody: "Black cherry, grape, lemon lime, strawberry lemonade and watermelon. Take one of each, and argue about the best one later.",
    sentence: "Dive into fresh flavour", choose: "Choose your flavour", pack: "Pack of 12 cans",
    names: ["Black cherry", "Grape", "Lemon lime", "Strawberry lemonade", "Watermelon"], prev: "Previous flavour", next: "Next flavour",
    reasons: [["Fruit comes first", "Every can starts with fruit you could name with your eyes closed. The bubbles only come after."], ["Light, never dull", "Less sugar, and all the character. You taste the fruit, not the syrup."], ["Best served cold", "Straight from the fridge, on a terrace, or at the end of a long day. Open it and listen."]],
    big: ["Soda", "that makes you", "smile"], bigNarrow: ["Soda", "that", "makes you", "smile"],
  },
  fr: {
    heading: "Ça pétille", subheading: "Le soda, en mieux", body: "De vrais fruits, des bulles fines, cinq saveurs.", button: "Choisir une saveur",
    second: "Goûtez les cinq saveurs", secondBody: "Cerise noire, raisin, citron vert, limonade à la fraise et pastèque. Prenez-en une de chaque, vous débattrez de la meilleure ensuite.",
    sentence: "Plongez dans la fraîcheur", choose: "Choisissez votre saveur", pack: "Pack de 12 canettes",
    names: ["Cerise noire", "Raisin", "Citron vert", "Limonade à la fraise", "Pastèque"], prev: "Saveur précédente", next: "Saveur suivante",
    reasons: [["Le fruit d’abord", "Chaque canette commence par un fruit que vous reconnaîtriez les yeux fermés. Les bulles viennent après."], ["Léger, jamais fade", "Moins de sucre, mais tout le caractère. On sent le fruit, pas le sirop."], ["À boire bien frais", "À la sortie du frigo, en terrasse ou après une longue journée. Ouvrez, écoutez."]],
    big: ["Le soda", "qui donne", "le sourire"], bigNarrow: ["Le soda", "qui donne", "le sourire"],
  },
  es: {
    heading: "Pura chispa", subheading: "El refresco, mejorado", body: "Fruta de verdad, burbujas finas, cinco sabores.", button: "Elegir un sabor",
    second: "Pruebe los cinco sabores", secondBody: "Cereza negra, uva, lima limón, limonada de fresa y sandía. Llévese uno de cada y ya discutirá después cuál es el mejor.",
    sentence: "Un salto de pura frescura", choose: "Elija su sabor", pack: "Pack de 12 latas",
    names: ["Cereza negra", "Uva", "Lima limón", "Limonada de fresa", "Sandía"], prev: "Sabor anterior", next: "Sabor siguiente",
    reasons: [["Primero, la fruta", "Cada lata empieza con una fruta que reconocería con los ojos cerrados. Las burbujas llegan después."], ["Ligero, nunca soso", "Menos azúcar y todo el carácter. Sabe a fruta, no a jarabe."], ["Mejor bien frío", "Recién sacado de la nevera, en una terraza o al final de un día largo. Ábralo y escuche."]],
    big: ["El refresco", "que le saca", "una sonrisa"], bigNarrow: ["El refresco", "que le saca", "una sonrisa"],
  },
  ar: {
    heading: "عيشوا الانتعاش", subheading: "صودا كما يجب أن تكون", body: "فاكهة حقيقية، فقاعات ناعمة، وخمس نكهات.", button: "اختاروا نكهتكم",
    second: "جرّبوا النكهات الخمس", secondBody: "كرز أسود، عنب، ليمون أخضر، ليموناضة بالفراولة وبطيخ. خذوا علبة من كل نكهة، ثم اختلفوا على الأفضل.",
    sentence: "اغطسوا في عالم الانتعاش", choose: "اختاروا نكهتكم", pack: "عبوة من 12 علبة",
    names: ["كرز أسود", "عنب", "ليمون أخضر", "ليموناضة بالفراولة", "بطيخ"], prev: "النكهة السابقة", next: "النكهة التالية",
    reasons: [["الفاكهة أولاً", "تبدأ كل علبة بفاكهة تعرفونها وأنتم مغمضو العينين، ثم تأتي الفقاعات."], ["خفيفة، لكن بنكهة قوية", "سكر أقل وطعم أوضح: مذاق الفاكهة، لا مذاق الشراب المركّز."], ["ألذّ وهي باردة", "من الثلاجة مباشرة، في جلسة خارجية أو بعد يوم طويل. افتحوها واستمعوا."]],
    big: ["صودا", "ترسم على وجوهكم", "ابتسامة"], bigNarrow: ["صودا", "ترسم", "على وجوهكم", "ابتسامة"],
  },
};
const asked = new URLSearchParams(location.search).get("l") || "en";
export const LANG = asked in ALL ? asked : "en";
export const T = ALL[LANG];
