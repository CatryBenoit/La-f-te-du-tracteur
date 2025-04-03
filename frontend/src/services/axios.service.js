import axios from "axios";

const axiosAgent = axios.create({
    baseURL: 'http://localhost:3000/',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,  // Ajouter le token dans l'en-tête
    },
    withCredentials: true,
})

axiosAgent.interceptors.request.use(config => {
    const token = localStorage.getItem('accessToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, error => Promise.reject(error));

function handleError(serviceName, err) {
    if (err.response) {
        // la requête a été reçue par le serveur mais celui-ci renvoie un status != 2XX, ce qui signifie
        // une erreur. Par exemple, il peut renovyer un status 404 pour dire que la ressource demandée n'existe pas.
        console.log("ERROR while calling SERVICE " + serviceName + ": " + JSON.stringify(err.response));
        // on retourne un objet qui a la même structure qu'une réponse normale sans erreur.
        // mais avec un champ data contenant le message d'erreur renvoyé par l'API
        return {
            data: {
                error: 1,
                data: err.response.data
            }
        };
    }
    else if (err.request) {
        // la requete a été envoyée mais aucune réponse reçue.
        console.log("NETWORK ERROR while calling SERVICE "+serviceName+ ": " + JSON.stringify(err.request));
        // on retourne un objet qui a la même structure qu'une réponse normale sans erreur.
        // mais avec un champ data contenant un message
        return {
            data: {
                error: 1,
                data: 'Le serveur est injoignable ou l\'URL demandée n\'existe pas'
            }
        };
    }
    else {
        // tout autre cas
        console.log("UNKNOWN ERROR while calling SERVICE "+serviceName);
        // on retourne un objet qui a la même structure qu'une réponse normale sans erreur.
        // mais avec un champ data contenant un message
        return {
            data: {
                error: 1,
                data: 'Erreur inconnue'
            }
        };
    }
}

async function postRequest(uri, data, name, config = {}) {
    let response = null
    try {

        if (data instanceof FormData) {
            config.headers = {
                ...config.headers,
                "Content-Type": "multipart/form-data",
            };
        }
        response = await axiosAgent.post(uri, data, config)
    } catch (err) {
        // le catch se fait si le serveur répond avec une erreur type 4XX, 5XX, ou bien si le serveur est off
        // dans ce cas, on appelle la méthode pour traiter ces types d'erreurs
        response = handleError(name, err);
    }
    // on retourne les données dans response, qu'il y ait eu une erreur ou pas.
    return response.data;
}

async function getRequest(uri, name, config = {}) {
    let response = null
    console.log(config.baseURL+uri)
    try {
        console.log(`Fetching: ${axiosAgent.defaults.baseURL}${uri}`);
        response = await axiosAgent.get(uri, config);
        console.log("API Response:", response); // Log complet de la réponse
    } catch (err) {
        // le catch se fait si le serveur répond avec une erreur type 4XX, 5XX, ou bien si le serveur est off
        // dans ce cas, on appelle la méthode pour traiter ces types d'erreurs et on met le résutlat dans response.
        response = handleError(name, err);
    }
    // on retourne les données dans response, qu'il y ait eu une erreur ou pas.
    return response.data;
}
async function deleteRequest(uri, name, config = {}) {
    let response = null;
    try {
        response = await axiosAgent.delete(uri, config);
    } catch (err) {
        response = handleError(name, err);
    }
    return response.data;
}
async function putRequest(uri, data, name, config = {}) {
    let response = null;
    try {
        if (data instanceof FormData) {
            config.headers = {
                ...config.headers,
                "Content-Type": "multipart/form-data",
            };
        }

        response = await axiosAgent.put(uri, data, config);
    } catch (err) {
        response = handleError(name, err);
    }
    return response.data;
}


async function putRequest(uri, data, name, config = {}) {
    let response = null;
    try {
        if (data instanceof FormData) {
            config.headers = {
                ...config.headers,
                "Content-Type": "multipart/form-data",
            };
        }

        response = await axiosAgent.put(uri, data, config);
    } catch (err) {
        response = handleError(name, err);
    }
    return response.data;
}

export {
    postRequest,
    getRequest,
    deleteRequest,
    putRequest
}