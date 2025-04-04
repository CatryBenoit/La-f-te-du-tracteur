// src/services/mapAdmin.service.js
import { getRequest } from './axios.service.js';

const MapDataAdminService = {
    async getAllEmplacements() {
        return await getRequest('/map/getdata/admin/event', 'getAllEmplacementsWithEvents');
    }
};

export default MapDataAdminService;
