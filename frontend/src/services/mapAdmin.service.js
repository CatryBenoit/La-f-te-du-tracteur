import { getRequest, postRequest } from './axios.service';

const SERVICE_NAME = 'MapDataAdmin';

export const MapDataAdminService = {
    // Lier une activité à un emplacement
    setActivityOnEmplacement: async (emplacementId, eventId) => {
        return await postRequest(
            '/setActivity',
            { emplacementId, eventId },
            SERVICE_NAME
        );
    },

    // Récupérer les événements sans emplacement
    getEventsWithoutEmplacement: async () => {
        return await getRequest(
            '/admin/events/withoutemplacement',
            SERVICE_NAME
        );
    },

    // Récupérer les emplacements sans événement
    getEmplacementsWithoutEvent: async () => {
        return await getRequest(
            '/admin/emplacements/withoutevent',
            SERVICE_NAME
        );
    },

    // Récupérer les événements avec emplacement
    getEventsWithEmplacement: async () => {
        return await getRequest(
            '/admin/events/withemplacement',
            SERVICE_NAME
        );
    },

    // Lier un emplacement à un événement
    linkEmplacementToEvent: async (emplacementId, eventId) => {
        return await postRequest(
            '/admin/linkemplacementevent',
            { emplacementId, eventId },
            SERVICE_NAME
        );
    },

    // Supprimer le lien entre un emplacement et un événement
    unlinkEmplacementFromEvent: async (eventId) => {
        return await postRequest(
            `/admin/unlinkemplacementevent/${eventId}`,
            {},
            SERVICE_NAME
        );
    }
};