
function MyReviews({ reviews, user }) {
  const myReviews = reviews.filter(
    (item) => item.author === user.name
  );

  return (
    <div>
      <h1>My Reviews</h1>

      {myReviews.length === 0 ? (
        <p className="empty-state">No reviews received yet.</p>
      ) : (
        <div className="review-list">
          {myReviews.map((item) => (
            <div className="review-card" key={item.id}>
              <h3>{item.title}</h3>
              <p>Reviewer: {item.reviewer}</p>
              <p>{item.feedback}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyReviews;
