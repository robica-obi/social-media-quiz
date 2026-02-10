"use client";

import { useState } from "react";

// Tipuri pentru întrebări și răspunsuri
type Answer = {
  text: string;
  scores: {
    contentCreator: number;
    socialMediaManager: number;
    copywriter: number;
    videoEditor: number;
    mediaBuyer: number;
    growthMarketer: number;
    strategist: number;
    accountManager: number;
  };
};

type Question = {
  id: number;
  question: string;
  answers: Answer[];
};

// Definirea întrebărilor
const questions: Question[] = [
  {
    id: 1,
    question: "Ce te energizează cel mai mult când te gândești la o zi de lucru?",
    answers: [
      {
        text: "Să creez ceva vizual - imagini, video-uri, grafica",
        scores: { contentCreator: 3, socialMediaManager: 1, copywriter: 0, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Să scriu texte care convinge și vând",
        scores: { contentCreator: 1, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 1, accountManager: 1 }
      },
      {
        text: "Să analizez datele și să optimizez campanii",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 2, accountManager: 1 }
      },
      {
        text: "Să coordonez oameni și proiecte",
        scores: { contentCreator: 0, socialMediaManager: 3, copywriter: 0, videoEditor: 0, mediaBuyer: 0, growthMarketer: 1, strategist: 2, accountManager: 3 }
      }
    ]
  },
  {
    id: 2,
    question: "Cum reacționezi când vezi un cont de social media de succes?",
    answers: [
      {
        text: "Analizez ce conținut funcționează și de ce",
        scores: { contentCreator: 2, socialMediaManager: 2, copywriter: 1, videoEditor: 1, mediaBuyer: 1, growthMarketer: 2, strategist: 3, accountManager: 1 }
      },
      {
        text: "Mă uit la estetic - culori, edit, compoziție",
        scores: { contentCreator: 3, socialMediaManager: 1, copywriter: 0, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Caut call-to-action și mesaj persuasiv",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 2, growthMarketer: 2, strategist: 2, accountManager: 1 }
      },
      {
        text: "Verific metricile - engagement, reach, conversii",
        scores: { contentCreator: 0, socialMediaManager: 2, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 2, accountManager: 1 }
      }
    ]
  },
  {
    id: 3,
    question: "În ce moment simți că 'intri în flow'?",
    answers: [
      {
        text: "Când editez video-uri sau lucrez în Photoshop/Premiere",
        scores: { contentCreator: 2, socialMediaManager: 0, copywriter: 0, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Când scriu caption-uri și copy care 'sună' perfect",
        scores: { contentCreator: 1, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 1, accountManager: 1 }
      },
      {
        text: "Când optimizez ads și văd CPM-ul scăzând",
        scores: { contentCreator: 0, socialMediaManager: 0, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 1, accountManager: 0 }
      },
      {
        text: "Când îmi fac planul de conținut pentru luna viitoare",
        scores: { contentCreator: 1, socialMediaManager: 3, copywriter: 1, videoEditor: 0, mediaBuyer: 0, growthMarketer: 1, strategist: 2, accountManager: 2 }
      }
    ]
  },
  {
    id: 4,
    question: "Ce tip de task te consumă cel mai mult (dar nu într-un mod plăcut)?",
    answers: [
      {
        text: "Editing repetitiv - același tip de video de 100 de ori",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 1, videoEditor: 0, mediaBuyer: 2, growthMarketer: 2, strategist: 2, accountManager: 2 }
      },
      {
        text: "Raportări și Excel-uri nesfârșite",
        scores: { contentCreator: 3, socialMediaManager: 2, copywriter: 2, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 1, accountManager: 1 }
      },
      {
        text: "Brainstorming creativ fără structură clară",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 1, accountManager: 2 }
      },
      {
        text: "Execuție tactică fără să văd big picture-ul",
        scores: { contentCreator: 1, socialMediaManager: 1, copywriter: 1, videoEditor: 1, mediaBuyer: 1, growthMarketer: 1, strategist: 0, accountManager: 0 }
      }
    ]
  },
  {
    id: 5,
    question: "Când lucrezi la un proiect, ce te face să te simți cel mai valoros?",
    answers: [
      {
        text: "Când oamenii spun 'wow' la ceea ce am creat",
        scores: { contentCreator: 3, socialMediaManager: 1, copywriter: 2, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 1 }
      },
      {
        text: "Când văd că textul meu a generat conversii",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 2, growthMarketer: 2, strategist: 1, accountManager: 1 }
      },
      {
        text: "Când ROAS-ul crește și costurile scad",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 2, accountManager: 1 }
      },
      {
        text: "Când strategia mea e implementată cu succes",
        scores: { contentCreator: 0, socialMediaManager: 2, copywriter: 1, videoEditor: 0, mediaBuyer: 1, growthMarketer: 2, strategist: 3, accountManager: 2 }
      }
    ]
  },
  {
    id: 6,
    question: "Cum preferi să lucrezi?",
    answers: [
      {
        text: "Singur, cu muzica în căști și Premiere deschis",
        scores: { contentCreator: 2, socialMediaManager: 0, copywriter: 1, videoEditor: 3, mediaBuyer: 1, growthMarketer: 1, strategist: 0, accountManager: 0 }
      },
      {
        text: "Cu feedback constant de la echipă și client",
        scores: { contentCreator: 0, socialMediaManager: 3, copywriter: 1, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 2, accountManager: 3 }
      },
      {
        text: "Dau startul, apoi las sistemele să meargă",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 2, accountManager: 1 }
      },
      {
        text: "Într-un mix - câteva ore focus, apoi colaborare",
        scores: { contentCreator: 1, socialMediaManager: 2, copywriter: 2, videoEditor: 1, mediaBuyer: 1, growthMarketer: 1, strategist: 2, accountManager: 2 }
      }
    ]
  },
  {
    id: 7,
    question: "Ce te stresează cel mai tare într-un job?",
    answers: [
      {
        text: "Lipsa de autonomie creativă",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 2, growthMarketer: 2, strategist: 3, accountManager: 2 }
      },
      {
        text: "Să fiu blocat în pixeli fără să știu impactul",
        scores: { contentCreator: 1, socialMediaManager: 2, copywriter: 1, videoEditor: 1, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Task-uri manuale care se pot automatiza",
        scores: { contentCreator: 2, socialMediaManager: 1, copywriter: 2, videoEditor: 2, mediaBuyer: 0, growthMarketer: 0, strategist: 1, accountManager: 1 }
      },
      {
        text: "Lipsa de claritate în responsabilități",
        scores: { contentCreator: 1, socialMediaManager: 0, copywriter: 1, videoEditor: 1, mediaBuyer: 1, growthMarketer: 1, strategist: 2, accountManager: 0 }
      }
    ]
  },
  {
    id: 8,
    question: "Ce skill ai vrea să dezvolți în următoarele 6 luni?",
    answers: [
      {
        text: "Motion design sau 3D",
        scores: { contentCreator: 3, socialMediaManager: 0, copywriter: 0, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Copywriting persuasiv și storytelling",
        scores: { contentCreator: 1, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 2, accountManager: 1 }
      },
      {
        text: "Media buying avansat (Meta, Google, TikTok)",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 1, accountManager: 1 }
      },
      {
        text: "Management de echipă și client relations",
        scores: { contentCreator: 0, socialMediaManager: 3, copywriter: 0, videoEditor: 0, mediaBuyer: 0, growthMarketer: 1, strategist: 2, accountManager: 3 }
      }
    ]
  },
  {
    id: 9,
    question: "Când te uiți la un anunț pe Facebook/Instagram, ce observi primul?",
    answers: [
      {
        text: "Hook-ul vizual - prima secundă de video sau imaginea",
        scores: { contentCreator: 3, socialMediaManager: 1, copywriter: 1, videoEditor: 3, mediaBuyer: 1, growthMarketer: 1, strategist: 1, accountManager: 0 }
      },
      {
        text: "Prima propoziție de copy",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 2, accountManager: 1 }
      },
      {
        text: "CTA-ul și oferta",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 2, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 2, accountManager: 1 }
      },
      {
        text: "Targeting-ul (cui i se arată și de ce)",
        scores: { contentCreator: 0, socialMediaManager: 2, copywriter: 0, videoEditor: 0, mediaBuyer: 2, growthMarketer: 2, strategist: 3, accountManager: 2 }
      }
    ]
  },
  {
    id: 10,
    question: "Dacă ai câștiga un proiect mare, ce rol ai alege instinctiv?",
    answers: [
      {
        text: "Să produc tot conținutul - filmări, poze, grafica",
        scores: { contentCreator: 3, socialMediaManager: 1, copywriter: 0, videoEditor: 2, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Să scriu toate mesajele și să dau 'vocea' brandului",
        scores: { contentCreator: 1, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 0, growthMarketer: 0, strategist: 1, accountManager: 1 }
      },
      {
        text: "Să rulez ads și să scal campanii profitabile",
        scores: { contentCreator: 0, socialMediaManager: 0, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 1, accountManager: 0 }
      },
      {
        text: "Să coordonez totul și să fiu punctul de contact",
        scores: { contentCreator: 0, socialMediaManager: 3, copywriter: 0, videoEditor: 0, mediaBuyer: 0, growthMarketer: 1, strategist: 2, accountManager: 3 }
      }
    ]
  },
  {
    id: 11,
    question: "Ce te face să te simți 'împlinit' la final de săptămână?",
    answers: [
      {
        text: "Am creat piese de conținut de care sunt mândru",
        scores: { contentCreator: 3, socialMediaManager: 1, copywriter: 2, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 1 }
      },
      {
        text: "Am scris texte care au generat rezultate",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 2, growthMarketer: 2, strategist: 1, accountManager: 1 }
      },
      {
        text: "Am îmbunătățit KPI-urile față de săptămâna trecută",
        scores: { contentCreator: 0, socialMediaManager: 2, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 2, accountManager: 1 }
      },
      {
        text: "Proiectele merg conform planului și clienții sunt fericiți",
        scores: { contentCreator: 0, socialMediaManager: 3, copywriter: 1, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 2, accountManager: 3 }
      }
    ]
  },
  {
    id: 12,
    question: "Într-o echipă de social media, tu ai fi cel care...",
    answers: [
      {
        text: "Stă cu camera și laptop-ul și produce assets",
        scores: { contentCreator: 3, socialMediaManager: 0, copywriter: 0, videoEditor: 3, mediaBuyer: 0, growthMarketer: 0, strategist: 0, accountManager: 0 }
      },
      {
        text: "Scrie mesajele și captionurile",
        scores: { contentCreator: 1, socialMediaManager: 1, copywriter: 3, videoEditor: 0, mediaBuyer: 1, growthMarketer: 1, strategist: 1, accountManager: 1 }
      },
      {
        text: "Gestionează budgetele și ads-urile",
        scores: { contentCreator: 0, socialMediaManager: 1, copywriter: 0, videoEditor: 0, mediaBuyer: 3, growthMarketer: 3, strategist: 1, accountManager: 1 }
      },
      {
        text: "Coordonează și se asigură că totul e la timp",
        scores: { contentCreator: 0, socialMediaManager: 3, copywriter: 0, videoEditor: 0, mediaBuyer: 0, growthMarketer: 1, strategist: 2, accountManager: 3 }
      }
    ]
  }
];

// Rezultatele pentru fiecare rol
const results = {
  contentCreator: {
    title: "Content Creator",
    description: "Tu ești cel care creează imaginea și identitatea vizuală a brandului. Ochiul tău pentru estetică și capacitatea de a transforma idei în conținut vizual captivant te fac indispensabil.",
    skills: "Fotografie, grafica, video, trend-spotting, Canva/Figma/Adobe Suite",
    reality: "Munca ta e 20% creativitate, 80% execuție. Trebuie să produci constant și să te adaptezi la cerințele clienților, chiar când creativitatea ta personală e limitată de brief.",
    path: "📍 Angajat: Stabilitate, echipă, învățare structurată\n📍 Freelancer: Flexibilitate, diversitate de proiecte, control asupra ratei\n📍 Antreprenor: Brand personal, produse digitale, cursuri"
  },
  socialMediaManager: {
    title: "Social Media Manager",
    description: "Tu ești dirijorul orchestrei de social media. Coordonezi tot - de la strategie la postări, de la planificări la raportări. Ești punctul central al comunicării.",
    skills: "Organizare, planificare conținut, comunicare, basic design/copy, tool-uri (Later, Notion, Asana)",
    reality: "Nu ești doar 'cel care postează'. Ești responsabil pentru rezultate, gestionezi așteptări și presiune, și jonglezi între creativitate și KPI-uri.",
    path: "📍 Angajat: Creștere către Brand Manager sau Head of Social\n📍 Freelancer: Management pentru mai mulți clienți simultan\n📍 Antreprenor: Agenție proprie de social media management"
  },
  copywriter: {
    title: "Copywriter",
    description: "Cuvintele tale vând. Tu ești vocea brandului - creezi mesaje care atrag atenția, construiesc conexiuni emoționale și transformă urmăritori în clienți.",
    skills: "Scriere persuasivă, storytelling, înțelegerea psihologiei consumatorului, adaptabilitate de ton",
    reality: "Copywriting-ul nu e poezie. E strategie îmbrăcată în cuvinte. Trebuie să îmbini creativitatea cu date și să scrii la comandă, nu doar când vine inspirația.",
    path: "📍 Angajat: Copywriter in-house, content strategist\n📍 Freelancer: Proiecte diverse, rate pe bază de rezultate\n📍 Antreprenor: Newsletter propriu, cursuri de copywriting, consultanță"
  },
  videoEditor: {
    title: "Video Editor (Short-form)",
    description: "Tu ești cel care transformă footage brut în conținut care oprește scroll-ul. Înțelegi ritmul, tranziții, și ce face un video să fie 'viral-worthy'.",
    skills: "Premiere Pro, After Effects, CapCut, timing, sound design, trend awareness",
    reality: "Editing-ul nu e doar 'taie-lipește'. E un craft tehnic care necesită viteză, atenție la detalii și răbdare să faci același video de 10 ori până iese perfect.",
    path: "📍 Angajat: In-house video editor pentru branduri sau agenții\n📍 Freelancer: Proiecte per video, retainer-e lunare\n📍 Antreprenor: Template-uri, presets, cursuri de editing"
  },
  mediaBuyer: {
    title: "Media Buyer",
    description: "Tu ești cel care face brandurile să crească cu bani. Gestionezi bugete, optimizezi campanii și ești obsedat de metrici. Pentru tine, fiecare ban investit trebuie să genereze rezultate.",
    skills: "Meta Ads Manager, Google Ads, analytics, A/B testing, budgeting, data analysis",
    reality: "Media buying nu e 'set and forget'. E monitoring constant, teste, pivot-uri rapide și presiune de performanță. Când ads-urile nu merg, toată lumea se uită la tine.",
    path: "📍 Angajat: Media buyer / Performance marketer in-house\n📍 Freelancer: Management ads pentru mai mulți clienți\n📍 Antreprenor: Agenție de ads, affiliate marketing, consultanță"
  },
  growthMarketer: {
    title: "Growth Marketer",
    description: "Tu vezi dincolo de ads. Combini creativitate cu date pentru a găsi oportunități de creștere - fie că e organic, paid sau viral. Ești mereu în căutare de leverage points.",
    skills: "Gândire analitică, experimentare, funnel optimization, mix de canale (SEO, email, social, ads)",
    reality: "Growth marketing înseamnă teste și eșecuri. Cele mai multe experimente nu funcționează. Trebuie să ai stomac pentru risc și răbdare să găsești ce merge.",
    path: "📍 Angajat: Growth lead, Head of Growth în startup-uri/scale-up-uri\n📍 Freelancer: Consultant growth pentru business-uri early stage\n📍 Antreprenor: Propriul produs/business, growth-as-a-service"
  },
  strategist: {
    title: "Strategist",
    description: "Tu ești arhitectul din spatele campaniilor. Gândești big picture, construiești framework-uri și iei decizii pe baza insights-urilor. Nu execuți - ghidezi execuția.",
    skills: "Gândire strategică, cercetare de piață, consumer insights, competitive analysis, storytelling de brand",
    reality: "Strategia fără execuție e inutilă. Trebuie să fii capabil să traduci idei abstracte în planuri acționabile și să convingi echipele că direcția ta e cea bună.",
    path: "📍 Angajat: Brand strategist, creative strategist in agenții mari\n📍 Freelancer: Consultant de strategie pentru branduri mid-size+\n📍 Antreprenor: Propriul brand, consultanță high-ticket"
  },
  accountManager: {
    title: "Account Manager",
    description: "Tu ești podul între client și echipă. Gestionezi relații, așteptări, timelines și te asiguri că toată lumea e pe aceeași pagină. Fără tine, haosul preia controlul.",
    skills: "Comunicare, organizare, empatie, gestionare de proiecte, rezolvare de conflicte",
    reality: "E un rol de presiune constantă. Clienții vor totul ieri, echipa are capacitate limitată, și tu ești în mijloc. Necesită resilience și diplomație.",
    path: "📍 Angajat: Account Manager → Senior AM → Client Director\n📍 Freelancer: Project management pentru mai mulți clienți\n📍 Antreprenor: Propria agenție (AM skills sunt critice ca CEO)"
  }
};

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({
    contentCreator: 0,
    socialMediaManager: 0,
    copywriter: 0,
    videoEditor: 0,
    mediaBuyer: 0,
    growthMarketer: 0,
    strategist: 0,
    accountManager: 0
  });
  const [showResult, setShowResult] = useState(false);
  const [showIntro, setShowIntro] = useState(true);

  const handleAnswer = (answer: Answer) => {
    // Adăugăm scorurile din răspuns
    const newScores = { ...scores };
    Object.keys(answer.scores).forEach((key) => {
      newScores[key as keyof typeof scores] += answer.scores[key as keyof typeof answer.scores];
    });
    setScores(newScores);

    // Trecem la următoarea întrebare sau la rezultate
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getTopRole = () => {
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    return sortedScores[0][0] as keyof typeof results;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({
      contentCreator: 0,
      socialMediaManager: 0,
      copywriter: 0,
      videoEditor: 0,
      mediaBuyer: 0,
      growthMarketer: 0,
      strategist: 0,
      accountManager: 0
    });
    setShowResult(false);
    setShowIntro(true);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showIntro) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-fadeIn">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Care e jobul tău<br />în Social Media?
            </h1>
            <p className="text-xl text-gray-400 max-w-xl mx-auto">
              12 întrebări care te ajută să descoperi ce rol ți se potrivește cu adevărat
            </p>
          </div>
          
          <div className="space-y-4 text-left max-w-md mx-auto text-gray-300">
            <p className="text-sm">✓ Content Creator • Social Media Manager</p>
            <p className="text-sm">✓ Copywriter • Video Editor</p>
            <p className="text-sm">✓ Media Buyer • Growth Marketer</p>
            <p className="text-sm">✓ Strategist • Account Manager</p>
          </div>

          <button
            onClick={() => setShowIntro(false)}
            className="bg-white text-black px-8 py-4 text-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Începe Quiz-ul →
          </button>

          <p className="text-sm text-gray-500">
            Creat de <span className="text-white font-semibold">Obi Digital</span>
          </p>
        </div>
      </div>
    );
  }

  if (showResult) {
    const topRole = getTopRole();
    const result = results[topRole];

    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <div className="max-w-3xl w-full space-y-8 animate-fadeIn">
          <div className="text-center space-y-4">
            <div className="inline-block bg-white text-black px-4 py-2 text-sm font-semibold mb-4">
              REZULTATUL TĂU
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              {result.title}
            </h1>
          </div>

          <div className="space-y-6 text-gray-300">
            <div className="bg-white/5 border border-white/10 p-6 space-y-2">
              <h3 className="text-white font-semibold text-lg">Ce înseamnă asta?</h3>
              <p className="leading-relaxed">{result.description}</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 space-y-2">
              <h3 className="text-white font-semibold text-lg">Skilluri cheie</h3>
              <p className="leading-relaxed">{result.skills}</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 space-y-2">
              <h3 className="text-white font-semibold text-lg">Realitatea meseriei</h3>
              <p className="leading-relaxed">{result.reality}</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 space-y-2">
              <h3 className="text-white font-semibold text-lg">Calea ta forward</h3>
              <p className="leading-relaxed whitespace-pre-line">{result.path}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={resetQuiz}
              className="bg-white text-black px-6 py-3 font-semibold hover:bg-gray-100 transition-colors"
            >
              ← Reîncepe Quiz-ul
            </button>
            <a
              href="https://obidigital.ro"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white text-white px-6 py-3 font-semibold hover:bg-white hover:text-black transition-colors text-center"
            >
              Vezi Obi Digital →
            </a>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="max-w-3xl w-full space-y-8">
        {/* Progress bar */}
        <div className="w-full">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Întrebarea {currentQuestion + 1} din {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/10 h-1">
            <div 
              className="bg-white h-1 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="space-y-8 animate-fadeIn">
          <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            {question.question}
          </h2>

          {/* Answers */}
          <div className="space-y-4">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer)}
                className="w-full text-left bg-white/5 border border-white/10 p-6 text-white hover:bg-white hover:text-black transition-all duration-200 group"
              >
                <span className="text-lg">{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
