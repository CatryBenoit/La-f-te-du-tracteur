import {getRequest, postRequest} from "@/services/axios.service";

async function createEventFromAPI(data) {
    try {
        let response = await postRequest("events", {
            title: data.title,
            description: data.description
        }, 'CreateEvent', {headers: {"Content-Type": "application/json"}, mode: 'cors'});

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

async function getEventsByProviderFromAPI(id){
    try {
        let response = await getRequest(`events/${id}`, 'GetEventsByProvider', {headers: {"Content-Type": "application/json"}, mode: 'cors'});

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

export {createEventFromAPI, getEventsByProviderFromAPI};