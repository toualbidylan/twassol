# El Twassol

    npm install
    npm run dev      # développement
    npm run build    # version à mettre en ligne, dans dist/

## Avant la mise en ligne
1. `src/config.js` : vos vrais numéros (téléphone et WhatsApp).
2. `src/i18n.js` : vérifiez adresse, horaires et délais (dans les trois langues).
3. `src/catalog.js` : prix, frais de livraison. La phrase de livraison de l'accueil et le titre « 1 000 DA » sont écrits dans `src/i18n.js`.

## Réception des commandes
Le client envoie sa commande par WhatsApp. Rien d'autre n'est enregistré.
En option, définissez `VITE_ORDER_WEBHOOK_URL` (dans `.env`) pour recevoir aussi un POST JSON
(Make, n8n, Google Apps Script…). Le serveur doit autoriser CORS et répondre 2xx.
