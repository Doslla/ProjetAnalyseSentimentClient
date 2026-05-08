function ReviewList({ reviews }) {

    return (
        <div className="card">
            <h2>Liste des avis</h2>

            {
                reviews.map((review) => (
                    <div key={review.id} className="review">
                        <p>{review.text}</p>
                        <strong>{review.sentiment}</strong>
                    </div>
                ))
            }

        </div>
    )
}

export default ReviewList