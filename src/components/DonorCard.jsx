function DonorCard({ donor, onRequestHelp }) {
    return (
      <div className="donor-card glass">
        <div className="card-top">
          <div>
            <h2>{donor.name}</h2>
            <p className="location-text">
              {donor.city}, {donor.state}
            </p>
          </div>
  
          <div className="blood-badge">{donor.bloodGroup}</div>
        </div>
  
        <div className="card-info">
          <p>
            <span className="info-label">Phone: </span>
            <span className="info-value">{donor.phone}</span>
          </p>
  
          <p>
            <span className="info-label">Availability: </span>
            <span className={donor.available ? "status available" : "status not-available"}>
              {donor.available ? "Available" : "Not Available"}
            </span>
          </p>
        </div>
  
        <button
          onClick={() => onRequestHelp(donor.id)}
          disabled={donor.requested}
          className={donor.requested ? "requested-btn" : "request-btn"}
        >
          {donor.requested ? "Request Sent ✅" : "Request Help"}
        </button>
      </div>
    );
  }
  
  export default DonorCard;