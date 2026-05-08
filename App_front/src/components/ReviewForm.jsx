import { useState } from "react"
import API from "../services/api"

function ReviewForm({ refresh }) {

    const [text, setText] = useState("")
    const [result, setResult] = useState(null)

    const submitReview = async (e) => {
        e.preventDefault()

        const response = await API.post("/api/reviews", {
            text
        })

        setResult(response.data)
        setText("")
        refresh()
    }

    return (
        <div className="card">

            <form onSubmit={submitReview}>

                <textarea
                    placeholder="Écrire un avis..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <button type="submit">
                    Analyser
                </button>

            </form>

            {result && (
                <div className="result">
                    <h3>Résultat</h3>
                    <p>Sentiment : {result.sentiment}</p>
                    <p>Score : {result.score}</p>
                </div>
            )}

        </div>
    )
}

export default ReviewForm