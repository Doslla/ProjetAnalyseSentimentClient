function Stats({ reviews }) {

    const positive = reviews.filter(r => r.sentiment === "positif").length
    const negative = reviews.filter(r => r.sentiment === "négatif").length
    const neutral = reviews.filter(r => r.sentiment === "neutre").length

    return (
        <div className="card stats">
            <h2>Statistiques</h2>

            <p>😊 Positifs : {positive}</p>
            <p>😠 Négatifs : {negative}</p>
            <p>😐 Neutres : {neutral}</p>
        </div>
    )
}

export default Stats