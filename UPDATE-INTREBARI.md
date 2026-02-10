# 🔄 UPDATE RAPID - Întrebări noi bazate pe personalitate

Am actualizat toate cele 12 întrebări să fie despre personalitate și preferințe naturale, **NU** despre experiență tehnică.

## Ce s-a schimbat:

### ❌ ÎNAINTE (prea tehnic):
- "Când editez video-uri sau lucrez în Photoshop/Premiere"
- "Când optimizez ads și văd CPM-ul scăzând"
- "Call-to-action și mesaj persuasiv"

### ✅ ACUM (accesibil):
- "Când scroll-ezi pe TikTok sau Instagram, ce te face să te oprești?"
- "La o petrecere, tu ești persoana care..."
- "Ce aplicație ai deschisă cel mai des pe telefon?"
- "Cum îți place să petreci timpul liber?"

## 📥 CUM SĂ ACTUALIZEZI:

### Opțiunea 1: Înlocuiește fișierul (RAPID)

```bash
# Ești în directorul social-media-quiz
# Descarcă noul fișier page.tsx din outputs
# Apoi:

cp /path/to/downloaded/page.tsx app/page.tsx
git add app/page.tsx
git commit -m "Update: întrebări bazate pe personalitate"
git push
```

### Opțiunea 2: Copy-paste manual (SIGUR)

1. Deschide `app/page.tsx` în editorul tău
2. Găsește linia `const questions: Question[] = [`
3. Șterge tot array-ul de întrebări (până la `];`)
4. Copy-paste noile întrebări din fișierul actualizat
5. Salvează

Apoi în terminal:
```bash
git add app/page.tsx
git commit -m "Update: întrebări bazate pe personalitate"
git push
```

## 📋 NOILE ÎNTREBĂRI (preview):

1. **Când scroll-ezi pe TikTok sau Instagram, ce te face să te oprești?**
   - Video-uri cu editări interesante și efecte vizuale
   - Povești care m-au făcut să simt ceva
   - Conținut care îmi arată cum să fac ceva util
   - Orice ce arată profesionist și consistent

2. **La o petrecere, tu ești persoana care...**
   - Face poze și filmulețe faine pentru stories
   - Povestește cele mai bune anecdote
   - Organizează totul și se asigură că merge smooth
   - Vine cu idei creative de activități

3. **Când ai un proiect de grup, ce rol îți vine natural?**
   - Fac prezentarea să arate wow - design, imagini, sliduri
   - Scriu textele și mă asigur că mesajul e clar
   - Îmi asum rolul de lider și coordonez pe toți
   - Vin cu strategia și planul de acțiune

[... și așa mai departe pentru toate 12 întrebări]

## ✅ VERIFICARE:

După update, testează local:
```bash
npm run dev
```

Deschide http://localhost:3000 și parcurge quiz-ul să vezi noile întrebări.

## 🚀 DEPLOY:

După ce push-ui pe GitHub, Vercel va face **re-deploy automat** în 1-2 minute!

Sau manual în Vercel dashboard → project → redeploy.

---

**Perfect pentru tineri 18-21 ani care își caută vocația!** 🎯
