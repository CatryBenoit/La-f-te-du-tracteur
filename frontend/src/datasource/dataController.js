//const bcrypt = require('bcryptjs')
import {users} from "@/datasource/data";
import {activites} from "@/datasource/data";
import {emplacements} from "@/datasource/data";
import {types_activite, planning, event_schedules, event} from "@/datasource/data";
import {repas} from "@/datasource/data";
import { inscriptionsDefiler } from "@/datasource/data";

import {v4 as uuid} from 'uuid';

function login(data) {
    if ((!data.username) || (!data.password)) {
        return {error: 1, status: 404, data: 'no login/password provided'}
    }

    let user = users.find(e => e.login === data.username)
    if (!user) {
        return {error: 1, status: 404, data: 'incorrect login'}
    }

    /*const isPasswordValid = bcrypt.compareSync(data.password, user.password);
    if (!isPasswordValid) {
        return {error: 1, status: 404, data: 'incorrect password'};
    }*/

    if (!user.session) {
        user.session = uuid()
    }

    if (typeof window !== 'undefined') {
        /*sessionStorage.setItem('user', JSON.stringify({
        id: user.id, name: user.name, firstName: user.firstName, mail: user.mail, session: user.session
    }));*/

        let u;

        if (user.user_type === '1') {
            u = {
                id: user.id,
                name: user.name,
                login: user.login,
                email: user.email,
                session: user.session,
                user_type: user.user_type,
                title: user.title,
                description: user.description
            }
        } else {
            u = {
                id: user.id,
                name: user.name,
                login: user.login,
                email: user.email,
                session: user.session,
                user_type: user.user_type
            }
        }

        return {error: 0, status: 200, data: u}
    }

}

export function getPlanning(id) {
    console.log('controller', id);
    let userPlanning = planning.filter(e => e.user_id === id);
    console.log(userPlanning);
    if (!userPlanning) {
        return {error: 1, status: 404, data: 'no planning found'}
    }
    return {error: 0, status: 200, data: userPlanning}
}

export function getUserByLogin(login) {
    return users.find(user => user.login === login);
}

export function getAllUsers() {
    return users;
}

export function addPlanningEvent(login, hour, event) {
    let user = users.find(user => user.login === login);
    user.planning.hour = event;
    console.log(user.planning.hour);
}

export function getAllActivite() {
    let act = activites;
    console.log("ok1")
    console.log(act);
    return act;
}

export function getAllEmplacement() {
    let empl = emplacements;
    console.log("ok emplacement")
    console.log(empl);
    return empl;
}

export function getAlltypesactivite() {
    let type = types_activite;
    console.log("ok types_activite")
    console.log(type);
    return type;
}

function getEventsWithSchedulesByProvider(provider_id) {
    console.log('controller', provider_id)
    const filteredEvents = event.filter(e => e.provider_id === provider_id);
    console.log(filteredEvents)
    const eventsWithSchedules = filteredEvents.map(ev => {
        const schedules = event_schedules.filter(schedule => schedule.event_id === ev.id);
        return {
            ...ev, schedules
        };
    });
    return {error: 0, status: 200, data: eventsWithSchedules};
}

function deleteProviderEvent(eventId) {
    try {
        const eventIndex = event.findIndex(e => e.id === eventId);
        if (eventIndex === -1) {
            throw new Error("Événement introuvable.");
        }

        const providerId = event[eventIndex].provider_id;
        for (let i = event_schedules.length - 1; i >= 0; i--) {
            if (event_schedules[i].event_id === eventId) {
                event_schedules.splice(i, 1);
            }
        }
        event.splice(eventIndex, 1);

        console.log(event);
        console.log(event_schedules);

        // Retourner les événements restants pour ce fournisseur
        return {error: 0, status: 200, data: getEventsWithSchedulesByProvider(providerId).data};
    } catch (error) {
        console.error(`Erreur lors de la suppression de l'événement : ${error.message}`);
        return {error: 1, status: 500, data: error.message};
    }
}

function deleteSchedule(scheduleId) {
    console.log('controller');
    console.log(scheduleId);
    let scheduleIndex = event_schedules.findIndex(s => s.id === scheduleId);
    if (!scheduleIndex) {
        scheduleIndex = 0;
    }
    console.log(scheduleIndex)
    console.log(event_schedules);
    event_schedules.splice(scheduleIndex, 1);
    return {error: 0, status: 200, data: 'ok'};
}

function addProviderEvent(newEvent, providerId) {
    console.log('controller', newEvent, providerId);
    let newEventData = {
        id: event.length + 1, title: newEvent.title, description: newEvent.description, provider_id: providerId
    }
    console.log(newEventData);
    event.push(newEventData);

    console.log('retour', getEventsWithSchedulesByProvider(providerId).data);

    return {error: 0, status: 200, data: getEventsWithSchedulesByProvider(providerId).data};
}

function addEventSchedule(newSchedule, eventId) {
    console.log('controller', newSchedule, eventId);
    let newScheduleData = {
        id: event_schedules.length + 1,
        start_time: newSchedule.start_time,
        end_time: newSchedule.end_time,
        event_id: eventId
    }
    console.log(newScheduleData);
    event_schedules.push(newScheduleData);

    let providerId = event.find(e => e.id === eventId).provider_id;
    console.log('retour', getEventsWithSchedulesByProvider(providerId).data);

    return {error: 0, status: 200, data: getEventsWithSchedulesByProvider(providerId).data};
}

function deletePlanningEvent(event) {
    let index = planning.findIndex(e => e.id === event.id);
    if (index === -1) {
        return {error: 1, status: 404, data: 'no event found'}
    }
    planning.splice(index, 1);
    console.log(planning);
    let userPlanning = planning.filter(e => e.user_id === event.user_id);

    console.log(userPlanning);
    return {error: 0, status: 200, data: userPlanning}
}
export function getAllRepas() {
    console.log("ok repas")
    console.log(repas)
    return repas;
}

export function getPublicProviderDetails(provider_id) {
    console.log('controller', provider_id);
    const provider = users.find(u => u.id === provider_id);
    if (!provider) {
        console.error(`Provider with id ${provider_id} not found.`);
        return { error: 1, status: 404, data: 'Provider not found' };
    }
    const activities = getEventsWithSchedulesByProvider(provider_id).data;
    if (!activities || activities.length === 0) {
        console.warn(`No activities found for provider with id ${provider_id}.`);
    }
    const response = {
        provider: {
            ...provider,
            activities,
        }
    };
    console.log(response);
    return { error: 0, status: 200, data: response };
}

export function addActivityToPlanning(activity, id) {
    console.log('controller', activity, id);
    const newActivity = {
        id: planning.length + 1,
        user_id: id,
        title: activity.title,
        description: activity.description,
        activity_id: activity.id,
        start_time: activity.start_time,
        end_time: activity.end_time,
    };
    console.log(newActivity);
    planning.push(newActivity);
    console.log('controller', planning);
    return { error: 0, status: 200, data: planning };
}

export function getAdminData() {
    return {
        users,
        activites,
        emplacements,
        types_activite,
        planning,
        event_schedules,
        event
    }
}

export function changeActiviteEmplacement(idEmplacement, idActivite){
    const emplacement = emplacements.find(empl => empl.id === idEmplacement);

    // Check if the emplacement exists
    if (!emplacement) {
        return { error: 1, status: 404, data: 'Emplacement not found' };
    }

    // Find the activity by its ID
    const activity = activites.find(act => act.id === idActivite);

    if (!activity) {
        return { error: 1, status: 404, data: 'Activity not found' };
    }

    emplacement.activite_id = idActivite;

    return { error: 0, status: 200, data: emplacement };
}

export function addInscriptionDefiler(inscription) {
    // Générer un ID unique
    const newInscription = { id: inscriptionsDefiler.length + 1, ...inscription };
    inscriptionsDefiler.push(newInscription);
    return { error: 0, status: 200, data: newInscription };
}

export function getAllInscriptionsDefiler() {
    return { error: 0, status: 200, data: inscriptionsDefiler };
}


export default {
    login,
    getUserByLogin,
    getAllUsers,
    getPlanning,
    getAllActivite,
    getAllEmplacement,
    getAlltypesactivite,
    getEventsWithSchedulesByProvider,
    addEventSchedule,
    addProviderEvent,
    addPlanningEvent,
    deleteProviderEvent,
    deleteSchedule,
    deletePlanningEvent,
    getAllRepas,
    getPublicProviderDetails,
    addActivityToPlanning,
    getAdminData,
    addInscriptionDefiler,
    getAllInscriptionsDefiler
}
