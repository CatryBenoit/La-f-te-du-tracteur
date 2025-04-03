import mapDataService from '../services/mapData.service'

export default {
    /**
     * Contrôleur pour récupérer les emplacements
     * @returns {Promise<{data: Array, error: string|null}>}
     */
    async getEmplacements() {
        try {
            const data = await mapDataService.getAllEmplacements()
            return { data, error: null }
        } catch (error) {
            console.error('Erreur dans getEmplacements:', error)
            return { data: [], error: 'Impossible de charger les emplacements' }
        }
    },

    /**
     * Contrôleur pour récupérer les événements avec détails
     * @returns {Promise<{data: Array, error: string|null}>}
     */
    async getEventsWithDetails() {
        try {
            const data = await mapDataService.getAllEventsWithDetails()
            return { data, error: null }
        } catch (error) {
            console.error('Erreur dans getEventsWithDetails:', error)
            return { data: [], error: 'Impossible de charger les événements' }
        }
    },

    /**
     * Contrôleur pour les données complètes de la carte
     * @returns {Promise<{data: Array, error: string|null}>}
     */
    async getCompleteMapData() {
        try {
            const data = await mapDataService.getMapData()
            return { data, error: null }
        } catch (error) {
            console.error('Erreur dans getCompleteMapData:', error)
            return { data: [], error: 'Impossible de charger les données de la carte' }
        }
    },

    /**
     * Contrôleur pour assigner un événement à un emplacement
     * @param {number} emplacementId
     * @param {number} eventId
     * @returns {Promise<{success: boolean, error: string|null}>}
     */
    async assignEventToEmplacement(emplacementId, eventId) {
        try {
            await mapDataService.setActivityOnEmplacement(emplacementId, eventId)
            return { success: true, error: null }
        } catch (error) {
            console.error('Erreur dans assignEventToEmplacement:', error)
            return { success: false, error: "Échec de l'assignation" }
        }
    }
}