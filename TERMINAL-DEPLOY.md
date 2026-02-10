# 🚀 DEPLOY DIRECT DIN TERMINAL - GHID COMPLET

## PASUL 1: Dezarhivează și pregătește proiectul

```bash
# Dezarhivează ZIP-ul
unzip social-media-quiz.zip

# Intră în directorul proiectului
cd social-media-quiz

# Instalează dependențele
npm install
```

---

## PASUL 2: Testează local (OPȚIONAL dar recomandat)

```bash
# Rulează aplicația local
npm run dev

# Deschide în browser: http://localhost:3000
# Testează quiz-ul să vezi că totul merge
# Apasă CTRL+C pentru a opri serverul
```

---

## PASUL 3: Creează repository pe GitHub (prin terminal)

### 3.1 Asigură-te că ai GitHub CLI instalat

```bash
# Verifică dacă ai GitHub CLI
gh --version

# Dacă NU ai, instalează:
# macOS:
brew install gh

# Linux:
sudo apt install gh

# Windows (Git Bash):
winget install --id GitHub.cli
```

### 3.2 Login în GitHub

```bash
# Login în GitHub (se va deschide browser-ul)
gh auth login

# Selectează:
# - GitHub.com
# - HTTPS
# - Login with a web browser
# - Copiază codul și dă paste în browser
```

### 3.3 Creează repository-ul

```bash
# Creează repository PUBLIC pe GitHub
gh repo create social-media-quiz --public --source=. --remote=origin --push

# SAU pentru repository PRIVAT:
gh repo create social-media-quiz --private --source=. --remote=origin --push
```

**GATA!** Codul tău e pe GitHub! 🎉

---

## PASUL 4: Deploy pe Vercel (prin terminal)

### 4.1 Instalează Vercel CLI

```bash
# Instalează Vercel CLI global
npm install -g vercel
```

### 4.2 Login în Vercel

```bash
# Login în Vercel
vercel login

# Introdu email-ul și confirmă în inbox
```

### 4.3 Deploy aplicația

```bash
# Deploy în PRODUCȚIE
vercel --prod

# Vercel va întreba câteva întrebări:
# - "Set up and deploy?"          → YES
# - "Which scope?"                → Selectează contul tău
# - "Link to existing project?"   → NO
# - "What's your project's name?" → social-media-quiz (sau apasă Enter)
# - "In which directory?"         → ./ (apasă Enter)
# - Vercel va detecta Next.js automat
# - "Override settings?"          → NO (apasă Enter)

# Așteaptă 1-2 minute...
```

**🎉 SUCCES!** Vei primi link-ul de forma:
```
✅ Production: https://social-media-quiz-xxx.vercel.app
```

---

## BONUS: Comenzi rapide pentru UPDATE-uri

După ce ai făcut deploy-ul inițial, pentru a actualiza site-ul:

```bash
# 1. Faci modificările în cod
# 2. Salvezi fișierele
# 3. Rulezi:

git add .
git commit -m "Descriere modificare"
git push

# Vercel va face RE-DEPLOY AUTOMAT în 1-2 minute! 🚀
```

---

## 🆘 TROUBLESHOOTING

### Eroare: "gh: command not found"
```bash
# Instalează GitHub CLI (vezi secțiunea 3.1)
```

### Eroare: "vercel: command not found"
```bash
# Reinstalează Vercel CLI
npm install -g vercel

# SAU folosește npx (fără instalare):
npx vercel --prod
```

### Eroare: "npm: command not found"
```bash
# Instalează Node.js mai întâi
# macOS:
brew install node

# Linux:
sudo apt install nodejs npm

# Windows:
# Descarcă de pe nodejs.org
```

### Repository deja există pe GitHub
```bash
# Șterge-l și încearcă din nou
gh repo delete social-media-quiz --yes

# Sau folosește alt nume:
gh repo create social-media-quiz-v2 --public --source=. --remote=origin --push
```

### Build failed pe Vercel
```bash
# Testează build-ul local:
npm run build

# Vezi erorile și rezolvă-le
# Apoi push din nou:
git add .
git commit -m "Fix build errors"
git push
```

---

## 🎯 COMENZI COMPLETE (COPY-PASTE READY)

### Varianta 1: Totul dintr-o dată (dacă ai deja gh și vercel instalate)

```bash
# Dezarhivează și intră în proiect
unzip social-media-quiz.zip && cd social-media-quiz

# Instalează dependențe
npm install

# Login GitHub (dacă nu ești deja logat)
gh auth status || gh auth login

# Creează repo și push
gh repo create social-media-quiz --public --source=. --remote=origin --push

# Login Vercel (dacă nu ești deja logat)
vercel whoami || vercel login

# Deploy
vercel --prod
```

### Varianta 2: Pas cu pas (pentru beginners)

```bash
# 1. Dezarhivează
unzip social-media-quiz.zip
cd social-media-quiz

# 2. Instalează
npm install

# 3. Testează local
npm run dev
# Deschide http://localhost:3000
# Apasă CTRL+C când termini

# 4. GitHub
gh auth login
gh repo create social-media-quiz --public --source=. --remote=origin --push

# 5. Vercel
vercel login
vercel --prod

# DONE! 🎉
```

---

## 📝 NOTIȚE IMPORTANTE

1. **Primul deploy** durează ~2-3 minute
2. **Update-uri ulterioare** durează ~1 minut
3. **Link-ul Vercel** e permanent și gratuit
4. **Poți adăuga custom domain** mai târziu din Vercel Dashboard
5. **Toate comenzile** se rulează din directorul `social-media-quiz`

---

## 🔗 LINK-URI UTILE

- **GitHub CLI Docs:** https://cli.github.com/manual/
- **Vercel CLI Docs:** https://vercel.com/docs/cli
- **Next.js Docs:** https://nextjs.org/docs

---

## ✅ CHECKLIST FINAL

După ce ai rulat toate comenzile:

- [ ] Codul e pe GitHub? → Verifică pe github.com/username/social-media-quiz
- [ ] Site-ul e live? → Deschide link-ul dat de Vercel
- [ ] Quiz-ul funcționează? → Parcurge toate întrebările
- [ ] Ai link-ul salvat? → Copiază-l pentru workshop

**PERFECT! Ești gata pentru workshop!** 🚀

---

*Creat de Obi Digital - obidigital.ro*
