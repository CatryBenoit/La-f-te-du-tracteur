import { postRequest, getRequest, deleteRequest } from "@/services/axios.service";

// Fonction pour créer un nouveau "defileur" (poste un produit)
async function postDefileurFromAPI(formData) {
    return postRequest('/defileur', formData, 'POSTDEFILEUR');
}

// Fonction pour récupérer les "defileurs" par type de tracteur
async function getDefileurByTractorBrandFromAPI(tractorBrand) {
    console.log('/defileur/tractor_brand/' + tractorBrand);
    return getRequest('/defileur/tractor_brand/' + tractorBrand, 'GETDEFILEURBYTRACTORBRAND');
}

// Fonction pour récupérer les "defileurs" par l'ID de l'utilisateur
async function getDefileurByUserIdFromAPI(userId) {
    console.log('/defileur/user/' + userId);
    return getRequest('/defileur/user/' + userId, 'GETDEFILEURBYUSERID');
}

// Fonction de service pour récupérer un "defileur" par type de tracteur
async function getDefileurByTractorBrandService(tractorBrand) {
    let answer = await getDefileurByTractorBrandFromAPI(tractorBrand);
    console.log('Answer: ' + answer);
    return answer;
}

// Fonction de service pour ajouter un "defileur"
async function postDefileur(formData) {
    let answer = await postDefileurFromAPI(formData);
    return answer;
}

// Fonction pour supprimer un "defileur" par ID
async function deleteDefileurById(id) {
    let answer = await deleteDefileurFromAPI(id);
    return answer;
}

// Fonction pour supprimer un "defileur" de l'API
async function deleteDefileurFromAPI(id) {
    console.log('/defileur/' + id);
    return deleteRequest('/defileur/' + id, 'DELETEDEFILEURBYID');
}

export {
    postDefileur,
    getDefileurByTractorBrandService,
    deleteDefileurById,
    getDefileurByUserIdFromAPI
}
