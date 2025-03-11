const i18next = require('i18next');
const Backend = require('i18next-fs-backend');
const middleware = require('i18next-http-middleware');
const path = require('path');

i18next
    .use(Backend)
    .use(middleware.LanguageDetector)
    .init({
        fallbackLng: 'fr', // Langue par défaut
        supportedLngs: ['fr', 'en'], // Langues supportées
        preload: ['fr', 'en'], // Charger les fichiers au démarrage
        backend: {
            loadPath: path.join(__dirname, '../locales/{{lng}}.json') // Dossier des traductions
        },
        detection: {
            order: ['header', 'querystring', 'cookie'], // Priorité de détection
            lookupQuerystring: 'lang', // Ex: /api?lang=en
            lookupCookie: 'lang', // Stocker la langue dans un cookie
            lookupHeader: 'accept-language', // Utiliser l'header HTTP
            caches: ['cookie'], // Sauvegarder la langue dans un cookie
        },
        interpolation: {
            escapeValue: false, // Pas besoin d'échapper les caractères spéciaux
        }
    });

module.exports = middleware.handle(i18next);
