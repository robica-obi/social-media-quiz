# 🚀 GHID RAPID DE DEPLOY

## Pași simpli pentru a pune site-ul LIVE în 5 minute:

### 1️⃣ ÎNCARCĂ PE GITHUB

```bash
# Din folderul social-media-quiz
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TauUsername/social-media-quiz.git
git push -u origin main
```

⚠️ **IMPORTANT:** Înlocuiește `TauUsername` cu username-ul tău real de GitHub!

---

### 2️⃣ DEPLOY PE VERCEL

1. Deschide [vercel.com](https://vercel.com)
2. Login cu GitHub
3. Click **"Add New..."** → **"Project"**
4. Selectează repository-ul `social-media-quiz`
5. Click **"Deploy"**
6. ✅ GATA! Site-ul e LIVE în 1-2 minute

---

### 3️⃣ OBȚINE LINK-UL

După deploy, Vercel îți va da un link automat:
- Format: `https://social-media-quiz-xxx.vercel.app`
- Acest link e **permanent și funcțional**
- Îl poți distribui imediat participanților

---

### 🎯 OPȚIONAL: Domeniu custom

Dacă vrei `quiz.obidigital.ro`:
1. În Vercel → Settings → Domains
2. Adaugă `quiz.obidigital.ro`
3. Configurează DNS la provider-ul de domeniu

---

### 🔄 Cum fac UPDATE-uri?

După orice modificare în cod:

```bash
git add .
git commit -m "Descriere modificare"
git push
```

Vercel face **re-deploy automat** în 1 minut! 🎉

---

### ❓ Probleme comune

**Q: "Repository not found"**
A: Asigură-te că ai făcut `git push` corect

**Q: "Build failed"**
A: Rulează `npm run build` local să vezi eroarea

**Q: "Site-ul nu se actualizează"**
A: Verifică că push-ul a mers pe branch-ul `main`

---

### 📞 CONTACT

Dacă întâmpini probleme, verifică:
1. GitHub → Repository-ul există și are codul?
2. Vercel → Project-ul apare în dashboard?
3. Console → Sunt erori în build logs?

**SUCCES!** 🚀
