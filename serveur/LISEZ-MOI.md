# Serveur de l’assistant du formateur (pas encore en service)

`prof-ia-worker.js` est prêt pour Cloudflare Workers. Aucun secret ne se met dans ce dossier.

Le jour de la mise en service :

1. Console Claude : créer un compte, acheter 5 $ de crédit, créer une clé API.
2. Cloudflare : créer un compte gratuit, un Worker et une base D1.
3. Coller `prof-ia-worker.js` dans le Worker, lier la base sous le nom `DB`.
4. Ajouter la clé comme secret, sous le nom `ANTHROPIC_API_KEY`. Jamais sur GitHub.
5. Mettre l'adresse du Worker dans `PROF_URL` (`prof-ia.html`), puis brancher le bouton « Poser une question à l’assistant » dans les leçons.
