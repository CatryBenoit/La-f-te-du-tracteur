//const bcrypt = require('bcryptjs')
import {users} from "@/datasource/data";
import {v4 as uuid} from 'uuid'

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

        let u = {
            id: user.id,
            login: user.login,
            name: user.name,
            firstName: user.firstName,
            mail: user.mail,
            session: user.session,
            role: user.role
        }

        return {error: 0, status: 200, data: u}
    }
}

export function getPlanning(login) {
    let user = users.find(e => e.login === login)
    if (!user) {
        return {error: 1, status: 404, data: 'incorrect login'}
    }
    console.log(user.planning)
    return user.planning;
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

export default {
    login, getUserByLogin, getAllUsers, getPlanning
}
