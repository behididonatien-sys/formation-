# Serveur de l’assistant du formateur (pas encore en service)

`prof-ia-worker.js` est prêt pour Cloudflare Workers. Aucun secret ne se met dans ce dossier.

Le jour de la mise en service :

1. Console Claude : créer un compte, acheter 5 $ de crédit, créer une clé API.
2. Cloudflare : créer un compte gratuit, un Worker et une base D1.
3. Coller `prof-ia-worker.js` dans le Worker, lier la base sous le nom `DB`.
4. Ajouter la clé comme secret, sous le nom `ANTHROPIC_API_KEY`. Jamais sur GitHub.
5. Mettre l'adresse du Worker dans `PROF_URL` (`prof-ia.html`), puis brancher le bouton « Poser une question à l’assistant » dans les leçons.

## Texte de présentation, à afficher le jour de la mise en service

- FR : Vous suivez le cours de votre formateur, et vous avez en plus un assistant qui répond à vos questions, même la nuit. Pour les cas difficiles, le formateur vous répond lui-même.
- EN : You follow your trainer's course, and you also have an assistant that answers your questions, even at night. For difficult cases, the trainer answers you himself.
- AR (à relire) : أنت تتابع دورة مدرّبك، ومعك أيضًا مساعد يجيب عن أسئلتك حتى في الليل. وفي الحالات الصعبة يجيبك المدرب بنفسه.

# Gemini par Firebase AI Logic (copie d'essai, 01/01/2027)

Plus besoin de Cloudflare. `essai/index.html` appelle Gemini par Firebase (projet winner-mindset-academy, forfait Spark), protégé par App Check (clé de site reCAPTCHA Enterprise `AC_KEY`, publique). Pour éteindre : `GEM_ON=false`. La limite de 10 questions par jour est comptée sur le téléphone. L'application principale n'est pas branchée.

# Relais Gemini par Cloudflare (ancienne solution, non utilisée)

`gemini-worker.js` : quand l'assistant du cours est bloqué, Gemini continue, seulement avec les passages des leçons déjà ouvertes. Ouvert aux 15 cours. Un récit personnel n'est pas envoyé : il va au formateur (le filtre peut rater des cas ; pour Protection de l'enfance et VBG, préférer une clé payante). 10 questions par jour et par apprenant (limite approximative).

1. Google AI Studio : créer une clé API, sans activer la facturation (aucun coût possible).
2. Cloudflare : compte gratuit, créer un Worker, coller `gemini-worker.js`.
3. Ajouter la clé comme secret, sous le nom `GEMINI_API_KEY`. Jamais sur GitHub ni dans une discussion.
4. Mettre l'adresse du Worker dans `GEMINI_URL` (`index.html`).
