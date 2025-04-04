import {deleteRequest, getRequest, postRequest} from "@/services/axios.service";

async function createEventFromAPI(data) {
    try {
        console.log("createEventFromApi", data);

        let formData = new FormData();
        formData.append("title", data.title);
        formData.append("description", data.description);
        formData.append("image", data.image);

        let response = await postRequest("events", formData, 'CreateEvent', {mode: 'cors'});

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function getProviderFromAPI(providerId) {
    try {
        let response = await getRequest(`events/provider/${providerId}`, 'GetProviders', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function getProvidersFromAPI() {
    try {
        let response = await getRequest("events/providers", 'GetProviders', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function getEventsByProviderFromAPI(id) {
    try {
        let response = await getRequest(`events/${id}`, 'GetEventsByProvider', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        console.log("axios", response.data);

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function addEventDatesFromAPI(data) {
    try {
        let response = await postRequest("events/dates", {
            eventId: data.eventId, startTime: data.startTime, endTime: data.endTime
        }, 'AddEventDates', {headers: {"Content-Type": "application/json"}, mode: 'cors'});

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function deleteProviderEvent(eventId) {
    try {
        let response = await deleteRequest(`events/${eventId}`, 'DeleteProviderEvent', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function deleteEventDatesFromAPI(data) {
    try {
        console.log(data)
        let response = await deleteRequest(`events/dates/${data.dateId}`, 'DeleteEventDates', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function register(data) {
    try {
        let response = await postRequest("/events/register", data, 'register', {mode: 'cors'});

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function loadPlanning(data) {
    try {
        let response = await getRequest(`/events/planning/${data}`, 'GetEventDates', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        console.log("axios", response);

        return response;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function cancelRegistration(id) {
    try {
        let response = await deleteRequest(`/events/register/${id}`, 'CancelRegistration', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        console.log("axios", response);

        return response;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function increaseCounter(id) {
    try {
        await postRequest(`events/counter/${id}`, {},
            'getCounter', {
                headers: {"Content-Type": "application/json"}, mode: 'cors'
            }
        );
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function getCounter(id) {
    try {
        let response = await getRequest(`events/counter/${id}`, 'getCounter', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        console.log("axios", response);

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function getParticipants() {
    try {
        let response = await getRequest(`events/participants`, 'GetParticipants', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        console.log("axios", response);

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function getEventsData() {
    try {
        let response = await getRequest(`events/data`, 'GetEvents', {
            headers: {"Content-Type": "application/json"}, mode: 'cors'
        });

        console.log("axios", response);

        if (response.error) {
            console.error(response.data);
            return null;
        }

        return response;
    } catch (err) {
        console.error(err)
        return null;
    }
}

export {
    createEventFromAPI,
    getProviderFromAPI,
    getProvidersFromAPI,
    getEventsByProviderFromAPI,
    addEventDatesFromAPI,
    deleteProviderEvent,
    deleteEventDatesFromAPI,
    register,
    loadPlanning,
    cancelRegistration,
    increaseCounter,
    getCounter,
    getParticipants,
    getEventsData
};