const Reviews = (props) => {
    const {comment, date, rating, reviewerEmail, reviewerName} = props.reviewData;
    return (
        <div className="fti">
            <div className={`ftico ${
                rating > 4 ? "g" : rating >= 3.5 ? "y" : "r"
                }`}>
                {rating}
            </div>
            <div>
                <h6>{comment}</h6>
                <p>{reviewerName} <small>({reviewerEmail})</small></p>
            </div>
        </div>
    )
}

export default Reviews;
