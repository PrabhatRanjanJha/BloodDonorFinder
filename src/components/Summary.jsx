function Summary({ availableDonorsCount, totalShowing, requestedCount }) {
    return (
      <section className="summary-grid">
        <div className="summary-card glass">
          <p className="summary-label">Available Donors</p>
          <h3>{availableDonorsCount}</h3>
        </div>
  
        <div className="summary-card glass">
          <p className="summary-label">Currently Showing</p>
          <h3>{totalShowing}</h3>
        </div>
  
        <div className="summary-card glass">
          <p className="summary-label">Requests Sent</p>
          <h3>{requestedCount}</h3>
        </div>
      </section>
    );
  }
  
  export default Summary;