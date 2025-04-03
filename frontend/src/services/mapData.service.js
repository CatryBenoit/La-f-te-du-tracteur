import { getRequest } from './axios.service'

const SERVICE_NAME = 'MapData'

export default {
    /**
     * Récupère tous les emplacements (admin)
     * @returns {Promise<Array>}
     */
    getAllEmplacements() {
        return getRequest('map/getdata/admin/emplacement', SERVICE_NAME)
    },

    /**
     * Récupère tous les événements avec leurs types et providers (admin)
     * @returns {Promise<Array>}
     */
    getAllEventsWithDetails() {
        return getRequest('map/getdata/admin/event', SERVICE_NAME)
    },

    /**
     * Récupère les données complètes de la carte (standard)
     * @returns {Promise<Array>}
     */
    getMapData() {
        return getRequest('map/getdata', SERVICE_NAME)
    },

    /**
     * Définit une activité sur un emplacement
     * @param {number} emplacementId
     * @param {number} eventId
     * @returns {Promise<Object>}
     */
   // setActivityOnEmplacement(emplacementId, eventId) {
        //return postRequest('/map/setActivity', { emplacementId, eventId }, SERVICE_NAME)
   // }
}