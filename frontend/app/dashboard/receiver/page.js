"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const ReceiverDashboard = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [itemTypeFilter, setItemTypeFilter] = useState("");
  const [selectedDonation, setSelectedDonation] = useState(null); // For modal view

  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!storedUser || !token) {
      router.push("/login");
    } else {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const backgroundStyle = {
    minHeight: "100vh",
    backgroundImage: 'url("/images/signup.jpg")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    paddingTop: "80px",
    position: "relative",
  };

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(6px)",
    borderRadius: "15px",
    padding: "0px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    overflow: "hidden",
    transition: "transform 0.2s",
  };

  const sidebarStyle = {
    width: sidebarOpen ? "250px" : "0",
    height: "100vh",
    position: "fixed",
    top: 0,
    left: 0,
    backgroundColor: "#fff",
    overflowX: "hidden",
    transition: "0.3s",
    boxShadow: sidebarOpen ? "2px 0 5px rgba(0,0,0,0.2)" : "none",
    zIndex: 20,
    paddingTop: "60px",
  };

  const sidebarLinkStyle = {
    padding: "12px 20px",
    display: "block",
    color: "#000",
    textDecoration: "none",
    fontWeight: "500",
    cursor: "pointer",
  };

  const overlayStyle = {
    display: sidebarOpen ? "block" : "none",
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    width: "100vw",
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 10,
  };

  if (!user) return null;

  const dummyDonations = [
    { itemName: "sweater", location: "Bangalore", image: "/images/sweater.jpg", type: "Clothing", donor: "Ravi Kumar", quantity: 1, description: "Cozy and warm sweaters in good condition. Only used for 1 year." },
    { itemName: "Rice Pack", location: "Mysuru", image: "/images/grain.png", type: "Food", donor: "Anita Sharma", quantity: 1, description: "5kg rice packs for families in need." },
    { itemName: "School Bag", location: "Hubli", image: "/images/sb.jpg", type: "Education", donor: "Sunil Patil", quantity: 5, description: "Durable school bags for students. Used for 2 years." },
    { itemName: "Blanket", location: "Mangalore", image: "/images/blanket.jpg", type: "Clothing", donor: "Priya Rao", quantity: 3, description: "Soft warm blankets for winter. " },
    { itemName: "Shoes", location: "Udupi", image: "/images/shoes.jpg", type: "Footwear", donor: "Arjun Nair", quantity: 1 , description: "Comfortable shoes for daily wear." },
    { itemName: "Books", location: "Belgaum", image: "/images/books.jpg", type: "Education", donor: "Meena Iyer", quantity: 20, description: "School textbooks and storybooks." },
    { itemName: "Umbrella", location: "Shimoga", image: "/images/umbrella.jpg", type: "Accessories", donor: "Kiran Kumar", quantity: 6, description: "Sturdy umbrellas for monsoon." },
    { itemName: "T-Shirt", location: "Chikmagalur", image: "/images/tshirt.jpg", type: "Clothing", donor: "Rohit Shetty", quantity: 8, description: "Casual cotton t-shirts." },
  ];

  const filteredDonations = dummyDonations.filter((item) =>
    item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (locationFilter ? item.location === locationFilter : true) &&
    (itemTypeFilter ? item.type === itemTypeFilter : true)
  );

  const uniqueLocations = [...new Set(dummyDonations.map(item => item.location))];
  const uniqueItemTypes = [...new Set(dummyDonations.map(item => item.type))];

  return (
    <div style={backgroundStyle}>
      <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <span style={sidebarLinkStyle} onClick={() => setSidebarOpen(false)}>
          Dashboard View
        </span>
        <span style={sidebarLinkStyle} onClick={() => { setSidebarOpen(false); router.push("/dashboard/receiver/requests"); }}>
          Requested Donations
        </span>
        <span style={sidebarLinkStyle} onClick={() => { setSidebarOpen(false); router.push("/dashboard/receiver/past-donations"); }}>
          Past Donations Received
        </span>
        <div style={{ position: "absolute", bottom: "20px", width: "100%" }}>
          <span style={{ ...sidebarLinkStyle, color: "red" }} onClick={handleLogout}>
            Logout
          </span>
        </div>
      </div>
      {/* Navbar */}
      <nav className="d-flex justify-content-between align-items-center px-4 py-3"
        style={{
          position: "absolute",
          top: 0,
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(6px)",
          zIndex: 15,
        }}>
        <div className="fs-3" style={{ cursor: "pointer" }} onClick={() => setSidebarOpen(!sidebarOpen)}>
          ☰
        </div>
        <div className="d-flex align-items-center gap-2">
          <div className="input-group">
            <span className="input-group-text" id="search-icon">🔍</span>
            <input type="text" placeholder="Search items..." className="form-control" style={{ maxWidth: "200px" }}
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <select className="form-select" style={{ maxWidth: "150px" }} value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="">All Locations</option>
            {uniqueLocations.map((loc, i) => (<option key={i} value={loc}>{loc}</option>))}
          </select>
          <select className="form-select" style={{ maxWidth: "150px" }} value={itemTypeFilter} onChange={(e) => setItemTypeFilter(e.target.value)}>
            <option value="">All Types</option>
            {uniqueItemTypes.map((type, i) => (<option key={i} value={type}>{type}</option>))}
          </select>
          <img src="/images/logo.png" alt="Logo" style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
          <span className="fw-bold">{user.name}</span>
        </div>
      </nav>
      {/* Main Content */}
      <div className="container text-center mt-5 pt-5">
        <h1 className="text-dark fw-bold" style={{ fontSize: "2.5rem", textShadow: "1px 1px 3px rgba(0,0,0,0.3)" }}>
          Welcome, {user.name}!
        </h1>
        <p className="text-muted fs-5 fst-italic mb-4">
          <strong>"Gratitude unlocks the fullness of life."</strong>
        </p>
        <h4 className="text-dark mb-4">Available Donations</h4>
        <div className="row">
          {filteredDonations.map((donation, i) => (
            <div className="col-md-3 mb-4" key={i}>
              <div style={cardStyle}>
                <img src={donation.image} alt={donation.itemName} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
                <div style={{ padding: "10px" }}>
                  <h6 className="text-dark fw-bold">{donation.itemName}</h6>
                  <p className="text-muted">{donation.location}</p>
                  <div className="d-flex justify-content-between mt-2 gap-2">
                    <button className="btn btn-sm btn-outline-primary w-50"
                      onClick={() => setSelectedDonation(donation)}>
                      View
                    </button>
                    <button className="btn btn-sm btn-primary w-50"
                      onClick={() => alert(`Requested ${donation.itemName}`)}>
                      Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredDonations.length === 0 && (
            <div className="text-muted">No matching donations found.</div>
          )}
        </div>
      </div>
      {/* Modal View */}
      {selectedDonation && (
        <div style={{
          position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
          backgroundColor: "rgba(0,0,0,0.6)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 999
        }}>
          <div style={{
            backgroundColor: "#fff", borderRadius: "15px", padding: "20px", maxWidth: "600px", width: "90%",
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
          }}>
            <img src={selectedDonation.image} alt={selectedDonation.itemName}
              style={{ width: "100%", height: "250px", objectFit: "cover", borderRadius: "10px" }} />
            <h2 className="mt-3">{selectedDonation.itemName}</h2>
            <p><strong>Donor:</strong> {selectedDonation.donor}</p>
            <p><strong>Location:</strong> {selectedDonation.location}</p>
            <p><strong>Quantity:</strong> {selectedDonation.quantity}</p>
            <p><strong>Description:</strong> {selectedDonation.description}</p>
            <div className="text-end">
              <button className="btn btn-secondary mt-2" onClick={() => setSelectedDonation(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiverDashboard;
