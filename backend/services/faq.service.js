import axios from 'axios';

const API_URL = '/api/faq';

export async function fetchAllFaqs() {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la récupération des FAQs :", error);
        throw error;
    }
}

export async function postFaq(data) {
    try {
        const response = await axios.post(API_URL, data);
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la création d'une FAQ :", error);
        throw error;
    }
}

export async function updateFaq(id, data) {
    try {
        const response = await axios.put(`${API_URL}/${id}`, data);
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la mise à jour de la FAQ :", error);
        throw error;
    }
}

export async function deleteFaq(id) {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la suppression de la FAQ :", error);
        throw error;
    }
}
