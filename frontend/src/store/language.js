

export default {
    namespaced: true,
    state: {
        locale: "fr", // Langue par défaut

    },
    mutations: {
        SET_LANGUAGE(state, lang) {
            state.locale = lang;
        },
    },
    actions: {
        changeLanguage({ commit }, lang) {
            commit("SET_LANGUAGE", lang);
        },
    },
    getters: {
        currentLocale: (state) => state.locale,
        translations: (state) => state.messages[state.locale],
    }
};
