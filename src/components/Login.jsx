import React, { useContext } from 'react'
import { LoginContext } from './LoginProvider'

function Login() {
    const { setToken, setOperator} = useContext(LoginContext)

    async function receivingTolen(e) {
        e.preventDefault()
        const user = {}
        for (const element of e.target) {
            if (element.localName === 'input') {
                user[element.name] = element.value
            }
        }
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "username": user.username,
            "password": user.password
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        try {
            const response = await fetch("http://localhost:3030/api/login", requestOptions);
            const result = await response.json();
            await setToken(result.token)
            await setOperator(result.operator)
            console.log(result);
            
        } catch (error) {
            console.error(error);
        };
    }
    return (
        <div>
            <form onSubmit={(e) => receivingTolen(e)} action="">
                <input type="text" name='username' placeholder='Your User Name...' />
                <input type="password" name='password' placeholder='Your Password' />
                <button type='submit'>Submit</button>
            </form>
        </div>
    )
}

export default Login
