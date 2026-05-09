import { useState } from "react"
import { useNavigate } from "react-router-dom"

import API from "../services/api"

function Login() {

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = async (e) => {

        e.preventDefault()

        try {

            const response = await API.post(
                "/api/login",
                {
                    username,
                    password
                }
            )

            localStorage.setItem(
                "token",
                response.data.access_token
            )

            localStorage.setItem(
                "username",
                username
            )

            alert("Connexion réussie")

            navigate("/")

        } catch (error) {

            alert("Login incorrect")
        }
    }

    return (

        <div className="auth-container">

            <form
                onSubmit={handleLogin}
                className="auth-form"
            >

                <h2>Connexion</h2>

                <input
                    type="text"
                    placeholder="Nom utilisateur"
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button type="submit">
                    Se connecter
                </button>

            </form>

        </div>
    )
}

export default Login