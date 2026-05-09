import { useState } from "react"
import { useNavigate } from "react-router-dom"

import API from "../services/api"

function Register() {

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleRegister = async (e) => {

        e.preventDefault()

        try {

            await API.post(
                "/api/register",
                {
                    username,
                    password
                }
            )

            alert("Compte créé")

            navigate("/login")

        } catch (error) {

            alert("Erreur inscription")
        }
    }

    return (

        <div className="auth-container">

            <form
                onSubmit={handleRegister}
                className="auth-form"
            >

                <h2>Inscription</h2>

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
                    S'inscrire
                </button>

            </form>

        </div>
    )
}

export default Register