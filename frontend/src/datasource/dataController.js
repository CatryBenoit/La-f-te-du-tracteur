const bcrypt = require('bcryptjs')
import {users} from "@/datasource/data";
import {v4 as uuid} from 'uuid'

function login(data) {
    if ((!data.username) || (!data.password)) {
        return {error: 1, status: 404, data: 'no login/password provided'}
    }

    let user = users.find(e => e.login === data.login)
    if (!user) {
        return {error: 1, status: 404, data: 'incorrect login'}
    }

    const isPasswordValid = bcrypt.compareSync(data.password, user.password);
    if (!isPasswordValid) {
        return {error: 1, status: 404, data: 'incorrect password'};
    }

    if (!user.session) {
        user.session = uuid()
    }

    if (typeof window !== 'undefined') {
        sessionStorage.setItem('user', JSON.stringify({
            id: user.id, name: user.name, firstName: user.firstName, mail: user.mail, session: user.session
        }));

        let u = {
            id: user.id, name: user.name, firstName: user.firstName, mail: user.mail, session: user.session
        }

        return {error: 0, status: 200, data: u}
    }
}

export default {
    login,
}
