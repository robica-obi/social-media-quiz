# Quiz Social Media - Care e jobul tău în Social Media?

Un quiz interactiv care ajută participanții la workshop să-și descopere rolul potrivit în social media.

## Roluri disponibile

- **Content Creator** - Creează conținut vizual și identitate de brand
- **Social Media Manager** - Coordonează strategia și execuția
- **Copywriter** - Scrie mesaje persuasive și storytelling
- **Video Editor** - Editează short-form content pentru social media
- **Media Buyer** - Gestionează ads și optimizează campanii
- **Growth Marketer** - Combină creativitate cu date pentru creștere
- **Strategist** - Construiește framework-uri și direcție strategică
- **Account Manager** - Gestionează relații cu clienții și proiecte

## Tehnologii folosite

- **Next.js 15** - Framework React
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vercel** - Hosting

## Instalare locală

```bash
# Clonează repository-ul
git clone <url-repository>
cd social-media-quiz

# Instalează dependențele
npm install

# Rulează aplicația local
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) pentru a vedea aplicația.

## Deploy pe Vercel prin GitHub

### Pasul 1: Creează un repository pe GitHub

1. Mergi pe [github.com](https://github.com) și loghează-te
2. Click pe butonul "+" din dreapta sus → "New repository"
3. Denumire: `social-media-quiz` (sau alt nume)
4. Vizibilitate: Public sau Private (la alegere)
5. **NU** bifa "Initialize this repository with a README"
6. Click "Create repository"

### Pasul 2: Conectează proiectul local la GitHub

În terminal, navighează în folderul proiectului și rulează:

```bash
# Inițializează git (dacă nu e deja inițializat)
git init

# Adaugă toate fișierele
git add .

# Creează primul commit
git commit -m "Initial commit - Social Media Quiz"

# Conectează-te la repository-ul tău (înlocuiește cu URL-ul tău)
git remote add origin https://github.com/USERNAME/social-media-quiz.git

# Push codul pe GitHub
git branch -M main
git push -u origin main
```

**Notă:** Înlocuiește `USERNAME` cu username-ul tău de GitHub și `social-media-quiz` cu numele repository-ului tău.

### Pasul 3: Deploy pe Vercel

#### Opțiunea A: Deploy prin Vercel Dashboard (Recomandat)

1. Mergi pe [vercel.com](https://vercel.com) și loghează-te (poți folosi contul de GitHub)
2. Click pe "Add New..." → "Project"
3. Click pe "Import Git Repository"
4. Găsește și selectează repository-ul `social-media-quiz`
5. Vercel va detecta automat că e un proiect Next.js
6. Setările default sunt perfecte, doar click pe "Deploy"
7. Așteaptă 1-2 minute și aplicația va fi live! 🎉

#### Opțiunea B: Deploy prin Vercel CLI

```bash
# Instalează Vercel CLI
npm i -g vercel

# Login în Vercel
vercel login

# Deploy (din folderul proiectului)
vercel

# Pentru deploy în producție
vercel --prod
```

### Pasul 4: Configurare custom domain (Opțional)

După deploy, poți adăuga un domeniu custom:

1. În Vercel Dashboard, selectează proiectul
2. Mergi la "Settings" → "Domains"
3. Adaugă domeniul tău custom (ex: `quiz.obidigital.ro`)
4. Urmează instrucțiunile pentru configurarea DNS

## Personalizare

### Schimbă culorile

Editează `app/globals.css` pentru a modifica schema de culori.

### Modifică întrebările

Editează array-ul `questions` din `app/page.tsx`:

```typescript
const questions: Question[] = [
  {
    id: 1,
    question: "Întrebarea ta aici?",
    answers: [
      {
        text: "Răspuns 1",
        scores: { contentCreator: 3, ... }
      },
      // ...
    ]
  },
  // ...
];
```

### Modifică rezultatele

Editează obiectul `results` din `app/page.tsx`:

```typescript
const results = {
  contentCreator: {
    title: "Content Creator",
    description: "...",
    skills: "...",
    reality: "...",
    path: "..."
  },
  // ...
};
```

## Update după modificări

Când faci modificări și vrei să le publici:

```bash
# Adaugă modificările
git add .

# Commit
git commit -m "Descriere modificare"

# Push pe GitHub
git push

# Vercel va face re-deploy automat!
```

## Troubleshooting

### Eroare la build
- Verifică că toate dependențele sunt instalate: `npm install`
- Verifică că nu ai erori TypeScript: `npm run build`

### Repository nu se găsește în Vercel
- Asigură-te că ai dat push pe GitHub: `git push`
- Reîmprospătează lista de repositories în Vercel

### Site-ul nu se actualizează
- Verifică că ai făcut push pe branch-ul `main`
- Vercel face deploy automat la fiecare push pe main

## Link-uri utile

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Creat de

**Obi Digital** - Agenție de Web Design și Digital Marketing
- Website: [obidigital.ro](https://obidigital.ro)
- Location: Suceava, România

---

**Licență:** MIT
