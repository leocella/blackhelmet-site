// Versão em inglês dos textos de site.ts (as mesmas formas, os mesmos fatos). Fonte dos números e dados: site.ts.
// Regra: tradução, não conteúdo novo. Fato que mudar em site.ts muda aqui também; nada de título ou oferta que não esteja lá.
import {
  ADCC_TITLES, ADDRESS, FREE_TRIAL, HOURS, PHONE_DISPLAY, SITE_NAME, SPONSORS_PHOTO, YEARS_BLACK_BELT, YEARS_JIU_JITSU, CREDITS, PHOTOS, waLink,
  type Audience,
} from "@/content/site";

/** Telefone com o código do Brasil, para quem liga de fora. */
export const PHONE_DISPLAY_EN = `+55 ${PHONE_DISPLAY}`;

export const TRIAL_LABEL_EN = FREE_TRIAL ? "free trial class" : "trial class";

export const WA_DEFAULT_EN = waLink(`Hi! I'd like to book a ${TRIAL_LABEL_EN} at ${SITE_NAME}.`);
export const WA_INSTAGRAM_EN = waLink(`Hi! I found you on Instagram and I'd like to book a ${TRIAL_LABEL_EN} at ${SITE_NAME}.`);

export const CREDITS_EN: typeof CREDITS = CREDITS.map((c, i) => ({ ...c, role: ["Visual identity", "Website"][i] }));

export const SPONSORS_PHOTO_EN: typeof SPONSORS_PHOTO = {
  ...SPONSORS_PHOTO,
  alt: "Mauricio Melo in a black rash guard with the Claryon Automation, Vouk and OSS Growth logos on it",
};

/** Mesma ordem de HOURS em site.ts. */
export const HOURS_EN: typeof HOURS = HOURS.map((h, i) => ({
  ...h,
  ...[
    { label: "Monday and Wednesday", time: "10 am to 1:15 pm" },
    { label: "Tuesday, Thursday and Friday", time: "11:45 am to 1:15 pm" },
    { label: "Monday to Thursday", time: "5:15 pm to 10 pm" },
  ][i],
}));

/** Mesma ordem de TITLES em site.ts. */
export const TITLES_EN = [
  "6th-degree black belt",
  "Black belt under Carlos Gracie Jr.",
  `${YEARS_JIU_JITSU} years of Jiu-Jitsu, ${YEARS_BLACK_BELT} as a black belt`,
  "Gold at the IBJJF European Championship (gi)",
  "Bronze at the IBJJF World Championship (gi)",
  `${ADCC_TITLES}x champion at ADCC events`,
  "Competitor at ADCC Americas (Buenos Aires, Dec 2025)",
];

export const KIDS_TEAM_EN = "Professor Maria Helena, Professor Mauricio Melo and Instructor Andrews";

export const AUDIENCES_EN: Audience[] = [
  {
    id: "adulto",
    tab: "Adults",
    title: "You don't need to be in shape to start.",
    lead:
      "Most of our students arrived without ever having worn a gi. You start with the basics (posture, falling safely, escaping from the bottom) and train at your own pace, with the instructor fine-tuning every detail.",
    points: ["Classes from beginner to advanced", "Conditioning comes from training, not before it", "Self-defense that works in real life"],
    cta: "Book my class",
    formValue: "Adult",
  },
  {
    id: "mulheres",
    tab: "Women",
    title: "Technique beats strength. That's what Jiu-Jitsu is for.",
    lead:
      "You learn to get out of risky situations and build confidence and conditioning on a respectful mat, with an instructor close by from your very first class.",
    points: ["A respectful, supportive environment", "Start with the basics, at your own pace", "No experience or prior conditioning needed"],
    cta: "Book my class",
    formValue: "Woman",
  },
  {
    id: "kids",
    tab: "Kids",
    title: "Discipline and confidence, with energy in the right place.",
    lead:
      `Fun, safe classes in two age groups, 5 to 9 and 10 to 14, with ${KIDS_TEAM_EN}. You can follow everything from the waiting room, with a live feed from the mat.`,
    points: ["Classes for ages 5 to 9 and 10 to 14", "Prof. Maria Helena, Prof. Mauricio and Instructor Andrews", "Waiting room with a live feed"],
    cta: "Book a class for my child",
    formValue: "Child",
  },
  {
    id: "particular",
    tab: "Private",
    title: "Progress on your schedule, with a plan made just for you.",
    lead:
      "Private lessons with Mauricio Melo or the team, at flexible times, for anyone who wants to sharpen their technique, prepare for competition or train around a tight schedule.",
    points: ["Flexible schedule", "A plan built around your goal", "Ideal for competition or a busy schedule"],
    cta: "I want a private class",
    formValue: "Private class",
  },
];

export const STEPS_EN = [
  { n: "1", title: "Book", text: "Through the form or on WhatsApp. You choose the class and the best time of day." },
  { n: "2", title: "Take the trial class", text: "Before training, a quick chat about your health, conditioning and goals. Then, the mat." },
  { n: "3", title: "Choose your plan", text: "The team walks you through the plans and you decide calmly, with no pressure." },
  { n: "4", title: "Progress with guidance", text: "Class schedule in the app, plus private lessons or mentoring when it makes sense." },
];

export const OBJECTIONS_EN = [
  { q: "I've never trained a combat sport.", a: "Everyone started from zero. The first class is designed for people who have never stepped on a mat." },
  { q: "I'm out of shape.", a: "Conditioning comes from training. You go at your own pace and the instructor adjusts the intensity." },
  { q: "I'm afraid of getting hurt.", a: "Classes with a limited number of students, Olympic-standard mats and technique before strength." },
  { q: "I don't have a gi.", a: "For the trial class, wear leggings or sweatpants and bring a water bottle. The gi can wait." },
];

export const STRUCTURE_EN = [
  { title: "Olympic-standard mats", text: "The right surface to fall, roll and train safely." },
  { title: "Limited class sizes", text: "The instructor stays close to you and makes real corrections." },
  { title: "Jiu-Jitsu, No-Gi and Wrestling", text: "With the gi, without the gi, and takedowns for Jiu-Jitsu." },
  { title: "Air-conditioned space", text: "Air conditioning makes a difference in Blumenau's summer." },
  { title: "Live feed", text: "Waiting room with a view of the mat for parents and companions." },
];

export const FAQ_EN = [
  {
    q: "Where can I train Jiu-Jitsu in Blumenau?",
    a: `Black Helmet Team is in the Garcia neighborhood of Blumenau (Santa Catarina, Brazil), at ${ADDRESS.street}. The academy is led by Mauricio Melo, a 6th-degree black belt under Carlos Gracie Jr., and offers adult classes from beginner to advanced, kids classes from age 5 and private lessons.`,
  },
  {
    q: "Do I need to be in shape to start Jiu-Jitsu?",
    a: "No. Conditioning comes with training. The trial class is designed for people who have never trained, and the instructor adjusts the intensity to your pace.",
  },
  {
    q: "How does the trial class work?",
    a: "The first class is free. Book through the website or on WhatsApp, arrive 10 minutes early, have a quick chat with the team about your health, conditioning and goals, and then train with the class. Wear leggings or sweatpants and bring a water bottle.",
  },
  {
    q: "Do I need a gi for my first class?",
    a: "No. For the trial class, wear leggings or sweatpants and bring a water bottle. If you decide to continue, the team will advise you on getting a gi.",
  },
  {
    q: "What is the minimum age for kids Jiu-Jitsu?",
    a: `Age 5. There are two age groups, 5 to 9 and 10 to 14, with ${KIDS_TEAM_EN}, and parents can watch from the waiting room on a live feed.`,
  },
  {
    q: "Can women train Jiu-Jitsu with no experience?",
    a: "Yes. The first class is designed for people who have never trained: you start with the basics, at your own pace, with the instructor close by. In Jiu-Jitsu, technique beats strength, and the mat is a respectful environment.",
  },
  {
    q: "Is there Jiu-Jitsu for people over 40?",
    a: "Yes. There are no separate classes by age: you train in the regular classes, and the instructor adjusts the intensity to your body, with a focus on mobility, strength, balance and well-being.",
  },
  {
    q: "What are Black Helmet's hours?",
    a: `${HOURS_EN.map((h) => `${h.label}, ${h.time}`).join("; ")}. The schedule for each class is sent on WhatsApp when you book.`,
  },
  {
    q: "How much does it cost to train at Black Helmet?",
    a: "Plans are presented after the trial class, based on the class and how often you choose to train. For prices, message the team on WhatsApp.",
  },
  {
    q: "Who is Mauricio Melo?",
    a: `Mauricio Melo is a 6th-degree black belt under Carlos Gracie Jr., with ${YEARS_JIU_JITSU} years of Jiu-Jitsu and ${YEARS_BLACK_BELT} as a black belt. He won gold at the IBJJF European Championship (gi) and bronze at the IBJJF World Championship (gi), is a ${ADCC_TITLES}x champion at ADCC events and competed at ADCC Americas in Buenos Aires in December 2025. He has taught at Black Helmet, in Blumenau, since 1998.`,
  },
];

export const PHOTOS_EN: typeof PHOTOS = {
  hero: { ...PHOTOS.hero, alt: "Jiu-Jitsu class at Black Helmet Team, in Blumenau" },
  professor: { ...PHOTOS.professor, alt: "Mauricio Melo, 6th-degree black belt, in a gi with his arms crossed" },
  kids: { ...PHOTOS.kids, alt: "Kids Jiu-Jitsu class in gis on the Black Helmet mat" },
  turma: { ...PHOTOS.turma, alt: "Students training Jiu-Jitsu on the Black Helmet mat" },
  atleta: { ...PHOTOS.atleta, alt: "Mauricio Melo at the edge of the mat at ADCC Americas, in Buenos Aires" },
};
