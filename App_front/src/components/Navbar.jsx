import { Link } from "react-router-dom"

function Navbar() {

    const token = localStorage.getItem("token")

    const username = localStorage.getItem("username")

    const logout = () => {

        localStorage.removeItem("token")

        localStorage.removeItem("username")

        window.location.reload()
    }

    return (

        <nav className="navbar">

            <h1>
                Analyse des Sentiments
            </h1>

            <div>

                <Link to="/">
                    Accueil
                </Link>

                {
                    token ? (

                        <>
                            <span>
                                {username}
                            </span>

                            <button onClick={logout}>
                                Logout
                            </button>
                        </>

                    ) : (

                        <>

                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Register
                            </Link>

                        </>
                    )
                }

            </div>

        </nav>
    )
}

export default Navbar