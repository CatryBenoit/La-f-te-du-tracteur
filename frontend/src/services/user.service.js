import {putRequest} from '@/services/axios.service';

async function putProviderData(data) {
    try {
        let formData = new FormData();

        // Ajouter chaque champ de `data` à `formData`
        for (const key in data) {
            if (data[key] !== undefined && data[key] !== null) {
                formData.append(key, data[key]);
            }
        }
        console.log(data);
        // Affichage correct du contenu de FormData
        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }


        return await putRequest('/user', formData, 'PutProviderData', {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        });
    } catch (err) {
        console.error(err);
        return null;
    }
}

export { putProviderData };
