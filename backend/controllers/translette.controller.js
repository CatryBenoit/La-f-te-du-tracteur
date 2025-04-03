const translate = require('translate-api');

async function translateText(text, targetLang) {
    try {
        const result = await translate.getText(text, { to: targetLang });
        return result;
    } catch (error) {
        console.error('Erreur lors de la traduction:', error);
        return null;
    }
}