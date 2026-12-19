// Tradução para o inglês dos posts de posts.ts (mesmos blocos, mesmos vídeos e imagens). Chave: o slug em português.
// Regra: tradução, não conteúdo novo. Os vídeos continuam em português; o título do vídeo avisa.
import { ADCC_TITLES, YEARS_BLACK_BELT, YEARS_JIU_JITSU } from "@/content/site";
import type { Block } from "@/content/posts";

export type PostTranslation = {
  /** Slug da versão em inglês (a URL fica /en/<slug>/). */
  slug: string;
  seoTitle: string;
  title: string;
  description: string;
  coverAlt: string;
  body: Block[];
};

const PT = "(in Portuguese)";

export const POSTS_EN: Record<string, PostTranslation> = {
  "vlog-adcc-argentina-bastidores-guerra-tatame": {
    slug: "adcc-argentina-vlog-behind-the-scenes",
    seoTitle: "Vlog: behind the scenes at ADCC Americas in Buenos Aires",
    title: "Vlog: behind the scenes at ADCC Americas, from the weight cut to war on the mat",
    description:
      "A weight cut with daily tracking, eating on the road, the rules that make ADCC the most realistic fight and what competition stress teaches.",
    coverAlt: "Cover of the Black Helmet ADCC Argentina vlog",
    body: [
      { type: "p", text: "Competing at **ADCC (Abu Dhabi Combat Club)** goes far beyond the minutes on the mat. It takes precise work with both body and mind. In this vlog, we show what happened behind the scenes at ADCC Americas, in Buenos Aires, before the adrenaline kicked in." },
      { type: "video", id: "otymfUlbnOw", title: `Vlog: ADCC Argentina, behind the scenes, food and the matches ${PT}` },
      { type: "h2", text: "Weight control through tracking, not luck" },
      { type: "p", text: "Making weight safely comes from daily monitoring. The athlete shows how he manages the swings: he wakes up at 84 to 85 kg and gets down to 82 kg after training. Instead of extreme dehydration, the strategy was **intermittent sauna**, in 20-minute cycles with cold showers, until he hit 82.450 kg without losing performance." },
      { type: "p", text: "For anyone who wants to compete at that level, working with a nutritionist is what makes a healthy weight cut possible." },
      { type: "h2", text: "Eating on the road: focused, not obsessive" },
      { type: "p", text: "Food during the trip prioritizes **carbohydrates**, to guarantee energy on fight day. The behind-the-scenes footage also shows reality: a croissant and a coffee on weigh-in day were not the end of the world, because the athlete knows exactly how his body reacts." },
      { type: "p", text: "A tip from the video to avoid surprises on the scale: **step on the scale holding what you plan to eat or drink**. If the final weight is still within the limit, you're safe." },
      { type: "h2", text: "Two tricks against cramps and fatigue" },
      { type: "ul", items: ["**Plenty of hydration** throughout the day.", "**A small serving of mustard (about 10 g)**, which the athlete uses to hold off cramps in the middle of a match."] },
      { type: "h2", text: "Why ADCC is the most realistic fight" },
      { type: "p", text: "Renato Suguino, the referee director, explains in the video that ADCC rules are designed to **reward whoever attacks**:" },
      { type: "ul", items: [
        "The first half of the match has no points, only submissions.",
        "Pulling guard brings a **-1 point penalty**, which keeps the fight on the feet.",
        "Points only go to whoever stabilizes and controls the opponent.",
      ] },
      { type: "p", text: "The official rules are on the [ADCC Brasil](https://www.adccbrasil.com.br/) website." },
      { type: "p", text: "To train and compete at that pace, the [VOUK No-Gi line](https://voukbrasil.com/collections/no-gi \"patrocinado\"), from the brand that sponsors Mauricio Melo, was made to handle the demands of competitions like ADCC." },
      { type: "h2", text: "From the mat to life" },
      { type: "p", text: "The event also brought up a conversation about fear. For Rafael Hammer, the stress of fighting at an event of this size is a school for entrepreneurs: believing in your own work despite uncertainty is what separates the amateur from the professional." },
      { type: "quote", text: "Preparing for ADCC is like tuning a race engine: every gram of weight and every meal counts. If the tuning is precise and the mindset is to attack, the podium becomes the result of the work done beforehand." },
      { type: "h2", text: "Train with someone who lives this reality" },
      { type: "p", text: "Control and stabilization, standing exchanges and a cool head under pressure don't stay in the video. At Black Helmet, in the Garcia neighborhood of Blumenau, you train with **Mauricio Melo**, a 6th-degree black belt who competed at ADCC Americas in December 2025, whether you're preparing for a tournament or training for your health." },
    ],
  },

  "adcc-americas-buenos-aires-jiu-jitsu": {
    slug: "adcc-americas-buenos-aires-jiu-jitsu",
    seoTitle: "ADCC Americas in Buenos Aires: honor, war and legacy",
    title: "ADCC Americas in Buenos Aires: honor, war and legacy in competitive Jiu-Jitsu",
    description:
      "Mauricio Melo's account of ADCC Americas, in Buenos Aires, in December 2025: tough matches, a very high level and what remains beyond the medal.",
    coverAlt: "Framed ADCC South American Championship medal, Buenos Aires 2025",
    body: [
      { type: "p", text: "Buenos Aires was the stage for one of the biggest challenges of my career in competitive Jiu-Jitsu. ADCC Americas, in December 2025, is not just a technically high-level tournament. It is a test of physical, mental and emotional preparation. Every match demands absolute focus, strategy and the courage to make decisions under pressure." },
      { type: "quote", text: "Before the fight, the mind has already won." },
      { type: "img", src: "/img/blog/adcc-americas-retrato.webp", width: 1170, height: 793, alt: "Mauricio Melo leaning on the barrier at the edge of the mat at ADCC Americas, in black and white" },
      { type: "h2", text: "Very tough matches and responsibility at the highest level" },
      { type: "p", text: "A very high level, with every second counting. I stepped on the mat to represent my story, my team, my academy and everyone who walks with me day to day. I leave knowing that I gave everything and that I honored the gi." },
      { type: "p", text: "ADCC brings together extremely well-prepared athletes. There is no room for error, and every detail makes a difference. Every match carries years of preparation, discipline and silent sacrifice." },
      { type: "img", src: "/img/blog/adcc-americas-luta.webp", width: 1170, height: 711, alt: "Mauricio Melo in a match at ADCC Americas, in Buenos Aires, under the referee's watch" },
      { type: "h2", text: "Representing a journey" },
      { type: "p", text: "Competing at **ADCC Americas in Buenos Aires** means committing to everything that has been built in Jiu-Jitsu. It's not only about fighting, but about representing values, people and a story made in everyday training. The tournament demands technique, but also a strong mindset, resilience and emotional control." },
      { type: "img", src: "/img/blog/adcc-americas-bandeira.webp", width: 960, height: 1280, alt: "Mauricio Melo with the Brazilian flag in front of the ADCC South American Championship 2025 backdrop" },
      { type: "h2", text: "What remains beyond the medal" },
      { type: "p", text: "The greatest legacy of ADCC Americas is in the learning. Every match leaves lessons that make an athlete stronger on and off the mat. Growth comes from facing challenges, from total commitment and from the ability to learn from each one." },
      { type: "p", text: "More than medals, I take home learning, gratitude and a flame that keeps me evolving. The work goes on. The journey doesn't stop." },
      { type: "video", id: "2bn-zab-n2E", title: `ADCC Americas in Buenos Aires ${PT}` },
      { type: "video", id: "6PFTlkqes70", title: `ADCC Americas in Buenos Aires, part two ${PT}` },
      { type: "img", src: "/img/blog/adcc-americas-equipe.webp", width: 960, height: 1280, alt: "Mauricio Melo and the team in front of the ADCC South American Championship 2025 backdrop" },
      { type: "p", text: "Thank you, Buenos Aires. Thank you, ADCC. Oss." },
    ],
  },

  "cerimonia-de-graduacao-faixa-preta-professora-maria-helena": {
    slug: "black-belt-promotion-professor-maria-helena",
    seoTitle: "Professor Maria Helena receives her black belt",
    title: "Promotion ceremony: Professor Maria Helena receives her black belt",
    description:
      "Professor Maria Helena, one of the instructors of the Black Helmet kids classes, receives her black belt in front of the team, in Blumenau.",
    coverAlt: "Professor Maria Helena, wearing a black belt, on the Black Helmet mat",
    body: [
      { type: "p", text: "Today we celebrate a milestone of great honor at Black Helmet." },
      { type: "p", text: "**Professor Maria Helena** receives her black belt, a symbol of technical excellence, martial maturity and commitment to the path of Jiu-Jitsu." },
      { type: "video", id: "P-SerRhl2CA", title: `Promotion ceremony: Professor Maria Helena's black belt ${PT}` },
      { type: "p", text: "This achievement represents years of quiet dedication, discipline, constant growth and commitment to her students, to the team and to the gentle art. The black belt is not just a rank. It is a renewed oath of responsibility, leadership and integrity." },
      { type: "p", text: "Before the team, the mat and our history, we officially recognize your journey, your firm character and the inspiration you pass on to everyone who has the honor of learning from you." },
      { type: "p", text: "Congratulations on your black belt, Professor Maria Helena. May this new chapter be guided by wisdom, technique and the strength of the martial spirit." },
      { type: "p", text: "Today Professor Maria Helena teaches the **Black Helmet kids classes**, for children in two age groups, 5 to 9 and 10 to 14, alongside Professor Mauricio Melo and Instructor Andrews." },
    ],
  },

  "trajetoria-mauricio-melo-jiu-jitsu-blumenau": {
    slug: "mauricio-melo-jiu-jitsu-journey-blumenau",
    seoTitle: "Mauricio Melo's journey and Jiu-Jitsu in Blumenau",
    title: "Mauricio Melo's journey and the strength of Jiu-Jitsu in Blumenau",
    description:
      "Who Mauricio Melo is, a 6th-degree black belt, how supporting local athletes strengthens the sport and what defines the Black Helmet method.",
    coverAlt: "Mauricio Melo sitting on the mat, talking with another athlete",
    body: [
      { type: "p", text: "Blumenau has stood out in martial arts with the growth of Jiu-Jitsu. Within that movement, **Black Helmet** has become a hub for developing athletes and spreading the gentle art. This article is about **Mauricio Melo**, the athlete who took the city's name to the international stage, and about how supporting local athletes strengthens the sport in the region." },
      { type: "video", id: "GCNN-CraO9k", title: `Mauricio Melo's journey ${PT}` },
      { type: "h2", text: "Who is Mauricio Melo" },
      { type: "p", text: `Mauricio Melo is a **6th-degree black belt**, promoted to black belt by Carlos Gracie Jr., with ${YEARS_JIU_JITSU} years of Jiu-Jitsu and ${YEARS_BLACK_BELT} as a black belt. He won gold at the IBJJF European Championship (gi) and bronze at the IBJJF World Championship (gi), is a ${ADCC_TITLES}x champion at ADCC events and competed at ADCC Americas, in Buenos Aires, in December 2025. He is an athlete sponsored by VOUK and the symbol of Black Helmet, the academy he has led in Blumenau since 1998.` },
      { type: "h2", text: "Why supporting athletes matters" },
      { type: "p", text: "Support from brands and academies is what allows regional talent to compete and grow. With sponsorship, an athlete can:" },
      { type: "ul", items: [
        "Compete in national and international tournaments more often.",
        "Train with proper facilities and guidance from experienced instructors.",
        "Show people who are just starting that it's possible to go far in the sport.",
      ] },
      { type: "p", text: "When an academy invests in its students and builds ties with brands in the industry, it strengthens the whole local Jiu-Jitsu community." },
      { type: "h2", text: "The Black Helmet method" },
      { type: "p", text: "Black Helmet is one of the most traditional academies in Blumenau. It offers **Jiu-Jitsu, No-Gi and Wrestling for Jiu-Jitsu** classes, led by Mauricio Melo, with work that is technical and at the same time close to every student, from beginner to competitor." },
      { type: "ul", items: [
        "**Technical and personal development:** beyond the physical side, training builds discipline, respect and self-confidence.",
        "**A range of disciplines:** with the gi, without the gi (No-Gi) and takedowns for Jiu-Jitsu, developing complete athletes.",
        "**The experience of someone who still competes:** the instructor's career brings confidence to the learning process.",
      ] },
      { type: "h2", text: "The benefits of Jiu-Jitsu and its impact on Blumenau" },
      { type: "p", text: "For the body, Jiu-Jitsu improves conditioning, flexibility and strength. For the mind, it helps reduce stress, raise self-esteem and build discipline. In Blumenau, the gentle art also plays a social role: it welcomes children, teenagers and adults and offers a healthy sporting alternative." },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "Mauricio Melo represents the strength and determination of Jiu-Jitsu in Blumenau. If you're looking for a place to start or progress in Jiu-Jitsu, Black Helmet combines tradition and competition experience with teaching built around your pace." },
    ],
  },

  "voce-sabe-passar-a-guarda-como-mauricio-melo": {
    slug: "guard-passing-like-mauricio-melo",
    seoTitle: "Guard passing in Jiu-Jitsu with Mauricio Melo",
    title: "Can you pass the guard like Mauricio Melo?",
    description:
      "A step-by-step guard pass demonstrated by Mauricio Melo, a 6th-degree black belt, with tips on base, posture and pressure to practice.",
    coverAlt: "Two athletes in gis sitting on the mat in front of the VOUK logo",
    body: [
      { type: "p", text: "The **guard pass** is one of the most important fundamentals in Jiu-Jitsu. It's the moment when the person on top breaks through the line of defense formed by the opponent's legs and hips (the guard) and moves into a dominant position, such as mount or side control. Mastering this transition takes technique, patience and a lot of repetition." },
      { type: "p", text: "In the video below, Mauricio Melo, a 6th-degree black belt and Black Helmet instructor, demonstrates a classic, detail-rich guard pass. This article complements the demonstration." },
      { type: "video", id: "V7F_2-PZXrA", title: `Can you pass the guard like Mauricio Melo? ${PT}` },
      { type: "h2", text: "Why guard passing is fundamental" },
      { type: "ul", items: [
        "**It scores in competition:** under IBJJF rules, a guard pass is worth three points and can decide a close match.",
        "**It leads to control:** you leave a position where the opponent has room to attack and reach side control, knee on belly or mount.",
        "**It trains timing and patience:** you need to feel the right moment to break the structure of the guard.",
        "**It teaches base, posture and control:** three simple concepts that support the entire gentle art.",
      ] },
      { type: "h2", text: "The step by step demonstrated" },
      { type: "ol", items: [
        "**Solid posture inside the guard:** knee planted in line with the opponent's pants and spine upright, leaving no room for a sweep.",
        "**Breaking the guard:** one hand on the lapel and the other on the opponent's elbow or sleeve. Use your knee to apply pressure and open the guard, without rushing, waiting for the opponent to relax their legs.",
        "**Controlling the legs:** with the guard open, grip the knee or the pants so they can't recover. At the same time, block the hips with your forearm or your leg.",
        "**The pass:** slide your knee between the opponent's legs and drive your body forward, pinning your shoulder to their chest. Keep the pressure with your hips and push the opposite thigh away.",
        "**Stabilization:** finish in side control or mount. Adjust your base, breathe and set up the attack.",
      ] },
      { type: "h2", text: "Tips to improve your passing" },
      { type: "ul", items: [
        "**Base and posture first:** stability inside the guard prevents triangles and omoplatas.",
        "**Constant pressure:** use your body weight, with your shoulder and hips as levers, not just your arms.",
        "**Control wrists and sleeves:** don't let the opponent establish strong grips.",
        "**Vary your passes:** toreando, stack passes, passing around the legs. If you only have one, you become predictable.",
        "**Drill and roll:** repeat it slowly in the warm-up and then test it in live training to get the timing right.",
      ] },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "The guard pass shows how a detail of posture, pressure or grip changes everything. Watch the video, notice every adjustment and practice with partners. And if you want close corrections, a class at Black Helmet is the place for it." },
    ],
  },

  "estrangulamento-do-norte-sul-jiu-jitsu": {
    slug: "north-south-choke-jiu-jitsu",
    seoTitle: "The north-south choke in Jiu-Jitsu, step by step",
    title: "The north-south choke in Jiu-Jitsu: learn it with Mauricio Melo",
    description:
      "From side control to north-south with a lapel choke: the step by step demonstrated by Mauricio Melo, with base, posture and control.",
    coverAlt: "Side control demonstration on the mat at the VOUK training center",
    body: [
      { type: "p", text: "In Jiu-Jitsu, details make the difference. In a video recorded at the training center of VOUK, the brand that sponsors Mauricio Melo, he demonstrates a **transition from side control to north-south**, finishing with a lapel choke. The style is the usual one: fundamentals and constant pressure." },
      { type: "video", id: "JLCIkWBQ1vs", title: `North-south choke with Mauricio Melo ${PT}` },
      { type: "h2", text: "Side control and north-south" },
      { type: "p", text: "**Side control** (known in Brazil as \"100 kg\") is the position where the person on top spreads their weight over the opponent, pinning the hips and shoulders, usually with one arm under the head and the other against the opponent's elbow. From there come transitions to mount, knee on belly or, as in the video, **north-south**." },
      { type: "p", text: "In north-south, your torso lines up with your opponent's, with your heads facing opposite directions. This change of direction reduces the chances of a sweep and opens up space for the choke." },
      { type: "h2", text: "Step by step" },
      { type: "ol", items: [
        "**Starting from side control:** turn your body sideways, shift your weight from your hips to your chest and block the opponent's shoulder with yours.",
        "**Transition to north-south:** rotate your torso, place your shoulder in the middle of the opponent's chest and slide into north-south, keeping your weight on so they can't turn onto their side.",
        "**Lapel grip:** with the position stable, slide your thumb inside the opponent's lapel, under the neck. Your other hand controls the pants or the opposite lapel to shut down the defense.",
        "**The finish:** pull the lapel while shifting your body slightly to the side to adjust the pressure.",
        "**Safety:** at the first tap, let go immediately.",
      ] },
      { type: "h2", text: "Base, posture and control" },
      { type: "ul", items: [
        "**Solid base:** distribute your weight using your knees and elbows as support so the opponent can't escape.",
        "**Correct posture:** spine aligned and neck protected. Don't lean too far during the transition.",
        "**Control:** own the grips on the lapel and the hips. Without control, the opponent recovers guard.",
      ] },
      { type: "h2", text: "Conclusion" },
      { type: "p", text: "It's an old-school technique and extremely effective when done with pressure, base and control. Chokes should be trained with an instructor nearby: guided repetition is what ensures good technique and safety in training." },
    ],
  },

  "mauricio-melo-recebe-6-grau-das-maos-crezio": {
    slug: "mauricio-melo-6th-degree-master-crezio",
    seoTitle: "Mauricio Melo receives his 6th degree from Master Crézio",
    title: "A master's journey: Mauricio Melo receives his 6th degree from Master Crézio",
    description:
      "Mauricio Melo receives the sixth degree on his black belt from Master Crézio: the celebration of a lifetime dedicated to Jiu-Jitsu.",
    coverAlt: "Mauricio Melo and Master Crézio, wearing a coral belt, at the 6th-degree promotion",
    body: [
      { type: "p", text: "Receiving the **sixth degree on a Jiu-Jitsu black belt from Master Crézio** carries much more than technical recognition. It is the celebration of a lifetime dedicated to Jiu-Jitsu." },
      { type: "p", text: "From his first training sessions to major competitions, every step of Professor Mauricio Melo's journey has been guided by discipline, passion and respect for the values of Jiu-Jitsu." },
      { type: "p", text: "Being promoted by an icon like Master Crézio represents the continuity of a lineage of masters, athletes and instructors who keep the essence of the sport alive. The sixth degree symbolizes achievements on the mat and also the influence passed on to every student and training partner along the way." },
      { type: "p", text: "Just as Master Crézio inspired generations, Professor Mauricio keeps inspiring new practitioners to believe in growth, technique and humility, the pillars that support the history of Black Helmet." },
    ],
  },

  "o-que-o-jiu-jitsu-ensina-alem-da-luta": {
    slug: "what-jiu-jitsu-teaches-beyond-fighting",
    seoTitle: "What Jiu-Jitsu teaches beyond fighting",
    title: "What Jiu-Jitsu teaches beyond fighting",
    description:
      "Self-knowledge, discipline, resilience, emotional intelligence, humility and courage: lessons from the mat that apply to life.",
    coverAlt: "Hand adjusting a black belt tied around a white gi",
    body: [
      { type: "p", text: "When people talk about Jiu-Jitsu, most think of fighting, competition and self-defense. But anyone who lives Jiu-Jitsu knows it goes far beyond combat. On the mat, we learn **values that shape character**, strengthen the mind and change the way we see life." },
      { type: "p", text: "At Black Helmet, in Blumenau, every training session mirrors real life: sometimes you win, sometimes you learn, but you never leave the same." },
      { type: "h2", text: "1. Self-knowledge: the mat is a mirror" },
      { type: "p", text: "Jiu-Jitsu reveals who you are. In every session, you go through pressure, discomfort and breakthroughs, and you learn about your **limits, emotions and reactions**. Control of the body starts with control of the mind, and the toughest opponent isn't the one in front of you." },
      { type: "h2", text: "2. Discipline and respect" },
      { type: "p", text: "From day one, students learn to bow, respect the hierarchy and keep their composure. Every technique calls for patience, repetition and humility. The discipline that starts in training becomes **self-control, responsibility and respect for others**." },
      { type: "h2", text: "3. Resilience: learning to fall and get back up" },
      { type: "p", text: "In Jiu-Jitsu, **falling is part of it**, and every fall is a chance to get back up stronger. Losing is part of progress. That lesson applies at work, in school and in relationships." },
      { type: "h2", text: "4. Emotional intelligence" },
      { type: "p", text: "In an intense roll, there's no room for panic: you have to **breathe, assess and respond calmly**. The same skill works off the mat, in business, in relationships and in difficult decisions." },
      { type: "h2", text: "5. Humility and cooperation" },
      { type: "p", text: "On the mat, no one is better than anyone else. Every black belt was once a beginner, and every session is an exchange. At Black Helmet, that culture is the heart of the academy: an environment where everyone helps and respects each other." },
      { type: "h2", text: "6. Courage and self-confidence" },
      { type: "p", text: "Training with partners of different sizes and styles teaches you to **deal with fear and anxiety**. Confidence comes from repetition, from technique and from knowing you can overcome the obstacle with calm and preparation." },
      { type: "h2", text: "7. A philosophy of life" },
      { type: "p", text: "More than a sport, Jiu-Jitsu is a **philosophy of continuous growth**. Just like on the mat, in life there is no victory without effort and no progress without humility." },
      { type: "h2", text: "What Jiu-Jitsu leaves in those who practice it" },
      { type: "ul", items: ["A healthy, disciplined body", "A calmer, more focused mind", "A stronger, more resilient spirit", "A more confident, respectful attitude"] },
      { type: "p", text: "Jiu-Jitsu doesn't only teach you to fight, it teaches you to **live better**. More than belts and medals, Black Helmet aims to build character and balance, on and off the mat." },
    ],
  },

  "crianca-no-jiu-jitsu": {
    slug: "kids-jiu-jitsu-benefits",
    seoTitle: "Is Jiu-Jitsu good for kids? The benefits",
    title: "Is Jiu-Jitsu good for kids?",
    description:
      "Coordination, strength, discipline, self-confidence and respect: the benefits of Jiu-Jitsu for children and how the Black Helmet kids classes work.",
    coverAlt: "Kids Jiu-Jitsu class in gis on the Black Helmet mat",
    body: [
      { type: "p", text: "Many parents wonder whether **Jiu-Jitsu is good for kids**. The answer is yes. More than a sport, Jiu-Jitsu is a school of values that helps children grow up with discipline, respect, self-confidence and emotional balance." },
      { type: "h2", text: "Physical benefits" },
      { type: "p", text: "**Motor development:** rolls, falls and transitions develop coordination, balance and body awareness. Children learn to understand their own bodies and move safely." },
      { type: "p", text: "**Strength and flexibility:** every class works the whole body and builds the habit of an active life from an early age." },
      { type: "p", text: "**Health:** Jiu-Jitsu fights a sedentary lifestyle and improves conditioning, posture and breathing. On the mat, kids move, have fun and burn energy away from screens." },
      { type: "h2", text: "Social and emotional benefits" },
      { type: "ul", items: [
        "**Discipline and self-control:** following rules, respecting the instructor, waiting their turn and managing emotions.",
        "**Self-confidence:** every technique learned reinforces a sense of capability. Progress comes from effort.",
        "**Respect and getting along:** respecting classmates and hierarchy, helping others and dealing with frustration.",
        "**Resilience:** handling wins and losses with maturity.",
      ] },
      { type: "h2", text: "Self-defense and confidence against bullying" },
      { type: "p", text: "Jiu-Jitsu teaches self-defense techniques that help children protect themselves. Beyond that, the security and confidence they gain on the mat help them avoid bullying situations." },
      { type: "h2", text: "The Black Helmet kids classes" },
      { type: "p", text: "At Black Helmet, kids classes are **fun and safe, in two age groups: 5 to 9 and 10 to 14**. They are led by **Professor Maria Helena, a black belt**, **Professor Mauricio Melo** and **Instructor Andrews**. Parents can follow everything from the waiting room, with a live feed from the mat." },
      { type: "p", text: "Putting a child in Jiu-Jitsu gives them the chance to grow up with purpose, strength and solid values." },
    ],
  },
};
