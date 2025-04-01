import {getRequest, postRequest} from "@/services/axios.service"

async function loginFromAPI(email, password) {
    try {
        let response = await postRequest("auth/signin", {
            email, password
        }, 'Login', {headers: {"Content-Type": "application/json"}, mode: 'cors'});

        if (response.error) {
            console.error(response.data);
            return null;
        }

        const {accessToken, refreshToken} = response.data;

        if (accessToken && refreshToken) {
            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("refreshToken", refreshToken);
        }

        return response.data;
    } catch (err) {
        console.error(err)
        return null;
    }
}

async function fetchUserData() {
    try {
        const response = await getRequest("/user", "FetchUserData", {headers: {"Content-Type": "application/json"}});
        console.log(response);
        return response;
    } catch (err) {
        console.error("Error fetching user data", err);
        return null;
    }
}

async function logout() {
    try {
        let refreshToken = localStorage.getItem("refreshToken");
        const response = await postRequest("auth/logout", {refreshToken}, {headers: {"Content-Type": "application/json"}});
        console.log(response);
    } catch (error) {
        console.error("Error logging out", error);
    }
}

export {loginFromAPI, fetchUserData, logout};
