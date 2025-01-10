import LocalSource from "@/datasource/dataController";

async function loginFromLocalSource(data) {
    return LocalSource.login(data);
}

async function login(data) {
    let response = null;
    try {
        response = await loginFromLocalSource(data)
    }
    catch (err) {
        response = {error: 1, status: 404, data: 'network error, unable to connect'}
    }
    return response
}

async function getAllUsers() {
    let response = null;
    try {
        response = await LocalSource.getAllUsers();
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export async function register(data) {
    let response;
    try {
        response = await LocalSource.register(data);
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export async function getPlanning(id) {
    let response = null;
    try {
        response = await LocalSource.getPlanning(id);
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export async function deletePlanningEvent(event) {
    let response;
    try {
        response = await LocalSource.deletePlanningEvent(event);
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

async function getEventsWithSchedulesByProvider(provider_id) {
    let response;
    try {
        console.log('services', provider_id)
        response = await LocalSource.getEventsWithSchedulesByProvider(provider_id);
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

async function deleteProviderEvent(eventId) {
    let response;
    try {
        response = await LocalSource.deleteProviderEvent(eventId);
    } catch (error) {
        response = {error: 1, status: 404, data: response}
    }
    return response
}

export async function deleteSchedule(scheduleId) {
    let response;
    try {
        response = await LocalSource.deleteSchedule(scheduleId);
    } catch (error) {
        response = {error: 1, status: 404, data: response}
    }
    return response
}

export async function addProviderEvent(newEvent, providerId) {
    let response;
    try {
        response = LocalSource.addProviderEvent(newEvent, providerId);
        console.log('services', response);
    } catch (error) {
        response = {error: 1, status: 404, data: response}
    }
    return response
}

export async function addEventSchedule(newSchedule, eventId) {
    let response;
    try {
        response = LocalSource.addEventSchedule(newSchedule, eventId);
        console.log('services', response);
    } catch (error) {
        response = {error: 1, status: 404, data: response}
    }
    return response
}

async function getAllActivite() {
    let response = null;
    try {
        response = await LocalSource.getAllActivite();
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

async function getAllEmplacement() {
    let response = null;
    try {
        response = await LocalSource.getAllEmplacement();
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

async function getAlltypesactivite() {
    let response = null;
    try {
        response = await LocalSource.getAlltypesactivite();
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}
async function changeActiviteEmplacement(idEmplacement, idActivite){
    console.log("ddd")
    await LocalSource.changeActiviteEmplacement(idEmplacement, idActivite);
}
async function getAllRepas() {
    let response = null;
    try {
        response = await LocalSource.getAllRepas();
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export async function getPublicProviderDetails(id) {
    let response = null;
    try {
        response = await LocalSource.getPublicProviderDetails(id);
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export async function addActivityToPlanning(activity, user_id) {
    let response = null;
    try {
        response = await LocalSource.addActivityToPlanning(activity, user_id);
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export async function getAdminData() {
    let response = null;
    try {
        response = await LocalSource.getAdminData();
    } catch (error) {
        response = {error: 1, status: 404}
    }
    return response
}

export default {
    login,
    getAllUsers,
    register,
    getPlanning,
    getEventsWithSchedulesByProvider,
    deleteProviderEvent,
    deleteSchedule,
    deletePlanningEvent,
    addProviderEvent,
    addEventSchedule,
    getAllActivite,
    getAllEmplacement,
    getAlltypesactivite,
    changeActiviteEmplacement,
    getAllRepas,
    getPublicProviderDetails,
    addActivityToPlanning
}
