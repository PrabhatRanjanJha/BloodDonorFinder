import { useEffect, useState } from "react";
import "./App.css";
import Controls from "./components/Controls";
import Summary from "./components/Summary";
import DonorList from "./components/DonorList";

function App() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState("All");
  const [searchCity, setSearchCity] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    try {
      setLoading(true);
  
      const response = await fetch("https://dummyjson.com/users?limit=102");
      const data = await response.json();
  
      const donorData = data.users.map((user, index) => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        city: user.address.city,
        state: user.address.state,
        phone: user.phone,
        bloodGroup: bloodGroups[index % bloodGroups.length],
        available: index % 3 !== 0,
        requested: false,
      }));
  
      setDonors(donorData);
    } catch (error) {
      console.log("Error fetching donors:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestHelp = (id) => {
    const updatedDonors = donors.map((donor) => {
      if (donor.id === id) {
        return { ...donor, requested: true };
      }
      return donor;
    });

    setDonors(updatedDonors);
  };

  const filteredDonors = donors
    .filter((donor) => {
      if (selectedBloodGroup === "All") return true;
      return donor.bloodGroup === selectedBloodGroup;
    })
    .filter((donor) => {
      return donor.city.toLowerCase().includes(searchCity.toLowerCase());
    });

  const sortedDonors = [...filteredDonors].sort((a, b) => {
    if (sortOrder === "availableFirst") return b.available - a.available;
    if (sortOrder === "unavailableFirst") return a.available - b.available;
    return 0;
  });

  const availableDonorsCount = sortedDonors.filter((donor) => donor.available).length;
  const requestedCount = donors.filter((donor) => donor.requested).length;

  return (
    <div className="app-shell">
      <div className="background-blur bg-red-1"></div>
      <div className="background-blur bg-red-2"></div>

      <div className="app">
        <header className="hero glass">
          <div className="hero-left">
            <p className="hero-tag">Emergency Support Network</p>
            <h1>Community Blood Donor Finder</h1>
            <p className="subtitle">
              Search blood donors by group and city, check availability, and send a
              quick help request in a clean and modern interface.
            </p>
          </div>

          <div className="hero-right">
            <div className="hero-stat-card glass-dark">
              <span className="hero-stat-number">{donors.length}</span>
              <span className="hero-stat-label">Total Donors</span>
            </div>
            <div className="hero-stat-card glass-dark">
              <span className="hero-stat-number">{availableDonorsCount}</span>
              <span className="hero-stat-label">Available Now</span>
            </div>
            <div className="hero-stat-card glass-dark">
              <span className="hero-stat-number">{requestedCount}</span>
              <span className="hero-stat-label">Requests Sent</span>
            </div>
          </div>
        </header>

        <Controls
          bloodGroups={bloodGroups}
          selectedBloodGroup={selectedBloodGroup}
          setSelectedBloodGroup={setSelectedBloodGroup}
          searchCity={searchCity}
          setSearchCity={setSearchCity}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        <Summary
          availableDonorsCount={availableDonorsCount}
          totalShowing={sortedDonors.length}
          requestedCount={requestedCount}
        />

        {loading ? (
          <div className="loading-wrapper">
            <div className="loader"></div>
            <p className="loading-text">Loading donors...</p>
          </div>
        ) : sortedDonors.length === 0 ? (
          <div className="empty-state glass">
            <h2>No donors found</h2>
            <p>Try changing the blood group filter or search for another city.</p>
          </div>
        ) : (
          <DonorList donors={sortedDonors} onRequestHelp={handleRequestHelp} />
        )}
      </div>
    </div>
  );
}

export default App;