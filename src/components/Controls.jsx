function Controls({
    bloodGroups,
    selectedBloodGroup,
    setSelectedBloodGroup,
    searchCity,
    setSearchCity,
    sortOrder,
    setSortOrder,
  }) {
    return (
      <section className="controls glass">
        <div className="section-title">
          <h2>Search & Filter</h2>
          <p>Refine donor results quickly using blood group, city, and availability.</p>
        </div>
  
        <div className="blood-group-section">
          <label className="chip-label">Blood Group</label>
  
          <div className="blood-group-chips">
            <button
              className={selectedBloodGroup === "All" ? "chip active-chip" : "chip"}
              onClick={() => setSelectedBloodGroup("All")}
            >
              All
            </button>
  
            {bloodGroups.map((group) => (
              <button
                key={group}
                className={selectedBloodGroup === group ? "chip active-chip" : "chip"}
                onClick={() => setSelectedBloodGroup(group)}
              >
                {group}
              </button>
            ))}
          </div>
        </div>
  
        <div className="controls-grid two-columns">
          <div className="control-box">
            <label>City</label>
            <input
              type="text"
              placeholder="Search by city"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
            />
          </div>
  
          <div className="control-box">
            <label>Sort</label>
            <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="default">Default Order</option>
              <option value="availableFirst">Available First</option>
              <option value="unavailableFirst">Unavailable First</option>
            </select>
          </div>
        </div>
      </section>
    );
  }
  
  export default Controls;