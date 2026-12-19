function MyReviews({ reviews = [], user }) {
  const myReviews = reviews.filter(
    (item) => item.author === user?.name
  );

  return (
    <div className="my-reviews-page">
      <div className="reviews-header">
        <div>
          <span className="dashboard-label">COMMUNITY FEEDBACK</span>
          <h1>My Reviews ⭐</h1>
          <p>See what other developers think about your code.</p>
        </div>
      </div>

      <div className="review-summary">
        <div>
          <span>Total Reviews Received</span>
          <h2>{myReviews.length}</h2>
        </div>
        <span className="review-summary-icon">💬</span>
      </div>

      {myReviews.length === 0 ? (
        <div className="empty-state">
          <span>⭐</span>
          <h3>No reviews received yet</h3>
          <p>Share your code with the community to receive feedback.</p>
        </div>
      ) : (
        <div className="review-list">
          {myReviews.map((item, index) => (
            <div
              className="review-card"
              key={item.id || item._id || index}
            >
              <div className="review-card-header">
                <div>
                  <span className="review-label">CODE SUBMISSION</span>
                  <h3>{item.title || "Untitled Submission"}</h3>
                </div>

                <span className="review-star">⭐ Review</span>
              </div>

              <div className="reviewer-info">
                <span className="reviewer-avatar">
                  {(item.reviewer || "U").charAt(0).toUpperCase()}
                </span>

                <div>
                  <small>Reviewed by</small>
                  <strong>{item.reviewer || "Unknown Reviewer"}</strong>
                </div>
              </div>

              <div className="review-feedback">
                <h4>Feedback</h4>
                <p>{item.feedback}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyReviews;
