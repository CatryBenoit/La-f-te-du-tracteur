import axios from "axios";

const API_URL = 'http://localhost:3000/api/faq';

export async function getAllFAQs() {
    const res = await axios.get(API_URL);
    return res.data;
}

export async function getAllTypes() {
    const res = await axios.get(`${API_URL}/categories`);
    return res.data;
}

export async function getFAQById(id) {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
}

export async function createFAQ(faqData) {
    const res = await axios.post(API_URL, faqData);
    return res.data;
}

export async function updateFAQ(id, updatedData) {
    const res = await axios.put(`${API_URL}/${id}`, updatedData);
    return res.data;
}

export async function deleteFAQ(id) {
    const res = await axios.delete(`${API_URL}/${id}`);
    return res.data;
}

export const getAllCategories = async () => {
    const response = await axios.get(`${API_URL}/categories`);
    return response.data;
};

export async function fetchFaqTypes() {
    try {
        const response = await axios.get(`${API_URL}/types`);
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la récupération des types de FAQ :", error);
        throw error;
    }
}