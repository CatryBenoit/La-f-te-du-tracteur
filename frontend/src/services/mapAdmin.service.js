import { postRequest, getRequest, deleteRequest } from './axios.service.js';

const MapDataAdminService = {
    // Récupérer tous les emplacements avec événements
    async getAllEmplacements() {
        try {
            const response = await getRequest('/map/getdata/admin/event', 'getAllEmplacementsWithEvents');
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des emplacements avec événements :", error);
            throw error;
        }
    },

    // Récupérer les emplacements vides
    async getEmplacementsVides() {
        try {
            const response = await getRequest('/map/getdata/admin/emplacements-vides', 'getEmplacementsVides');
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des emplacements vides :", error);
            throw error;
        }
    },

    // Récupérer les emplacements occupés
    async getEmplacementsAvecEvents() {
        try {
            const response = await getRequest('/map/getdata/admin/emplacements-occupes', 'getEmplacementsAvecEvents');
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des emplacements occupés :", error);
            throw error;
        }
    },

    // Retirer un événement d'un emplacement
    async removeEventFromEmplacement(eventId) {
        try {
            const response = await deleteRequest(`/map/remove-event/${eventId}`, 'removeEventFromEmplacement');
            return response.data;
        } catch (error) {
            console.error("Erreur lors du retrait de l'événement de l'emplacement :", error);
            throw error;
        }
    },

    // Définir une activité sur un emplacement
    async setActivitySurEmplacement(data) {
        try {
            const response = await postRequest('/map/setActivity', data, 'setActivitySurEmplacement');
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la définition de l'activité sur l'emplacement :", error);
            throw error;
        }
    }
};

export default MapDataAdminService;
