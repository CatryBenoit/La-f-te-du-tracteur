import { users } from "@/datasource/data";
import { activites } from "@/datasource/data";
import { emplacements } from "@/datasource/data";
import { types_activite, planning, event_schedules, event } from "@/datasource/data";
import { inscriptionsDefiler } from "@/datasource/data";
import { v4 as uuid } from 'uuid';

function login(data) {
    if ((!data.username) || (!data.password)) {
        return { error: 1, status: 404, data: 'no login/password provided' };
    }

    let user = users.find(e => e.login === data.username);
    if (!user) {
        return { error: 1, status: 404, data: 'incorrect login' };
    }

    if (!user.session) {
        user.session = uuid();
    }

    if (typeof window !== 'undefined') {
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
            };
        } else {
            u = {
                id: user.id,
                name: user.name,
                login: user.login,
                email: user.email,
                session: user.session,
                user_type: user.user_type
            };
        }
        return { error: 0, status: 200, data: u };
    }
}

export function getPlanning(id) {
    console.log('controller', id);
    let userPlanning = planning.filter(p => p.user_id === id);
    return { error: 0, status: 200, data: userPlanning };
}

export function addActivityToPlanning(activity) {
    const newActivity = {
        id: uuid(),
        user_id: activity.user_id,
        activity_name: activity.name,
        description: activity.description,
        activity_id: activity.id,
        start_time: activity.start_time,
        end_time: activity.end_time,
    };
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
    };
}

export function changeActiviteEmplacement(idEmplacement, idActivite) {
    const emplacement = emplacements.find(empl => empl.id === idEmplacement);
    if (!emplacement) {
        return { error: 1, status: 404, data: 'Emplacement not found' };
    }
    const activity = activites.find(act => act.id === idActivite);
    if (!activity) {
        return { error: 1, status: 404, data: 'Activity not found' };
    }
    emplacement.activite_id = idActivite;
    return { error: 0, status: 200, data: emplacement };
}

export function addInscriptionDefiler(inscription) {
    const newInscription = { id: uuid(), ...inscription };
    inscriptionsDefiler.push(newInscription);
    return { error: 0, status: 200, data: newInscription };
}

export function getAllInscriptionsDefiler() {
    return { error: 0, status: 200, data: inscriptionsDefiler };
}

export async function updateInscriptionStatus(id, status) {
    const inscription = inscriptionsDefiler.find(item => item.id === id);
    if (inscription) {
        inscription.confirmed = status;
        return { error: 0, status: 200, data: inscription };
    }
    return { error: 1, status: 404, data: 'Inscription not found' };
}

export async function deleteInscription(id) {
    const index = inscriptionsDefiler.findIndex(item => item.id === id);
    if (index !== -1) {
        inscriptionsDefiler.splice(index, 1);
        return { error: 0, status: 200, data: { id } };
    }
    return { error: 1, status: 404, data: 'Inscription not found' };
}

export default {
    login,
    getPlanning,
    addActivityToPlanning,
    getAdminData,
    changeActiviteEmplacement,
    addInscriptionDefiler,
    getAllInscriptionsDefiler,
    updateInscriptionStatus,
    deleteInscription
};
