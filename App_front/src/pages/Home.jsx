import { useEffect, useState } from "react"

import API from "../services/api"

import Navbar from "../components/Navbar"
import ReviewForm from "../components/ReviewForm"
import ReviewList from "../components/ReviewList"
import Stats from "../components/Stats"

function Home() {

    const [reviews, setReviews] = useState([])

    const fetchReviews = async () => {

        const response = await API.get("/api/reviews")

        setReviews(response.data)
    }

    useEffect(() => {
        fetchReviews()
    }, [])

    return (
        <div>

            <Navbar />

            <div className="container">

                <ReviewForm refresh={fetchReviews} />

                <Stats reviews={reviews} />

                <ReviewList reviews={reviews} />

            </div>

        </div>
    )
}

export default Home