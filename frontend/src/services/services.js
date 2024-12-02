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

export default {
    login,
    getAllUsers
}
