"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const RequestedDonations = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All"); // ✅ new state
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (!storedUser || !token) {
      router.push("/login");
    } else {
      setUser(JSON.parse(storedUser));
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

  const getCardStyle = (status) => {
    let bgColor = "rgba(255, 255, 255, 0.85)";
    if (status === "Accepted") bgColor = "#d4edda"; // light green
    else if (status === "Pending") bgColor = "#fff3cd"; // light yellow
    else if (status === "Rejected" || status === "Canceled") bgColor = "#f8d7da"; // light red

    return {
      backgroundColor: bgColor,
      backdropFilter: "blur(6px)",
      borderRadius: "15px",
      padding: "10px",
      marginBottom: "20px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    };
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

  const sidebarLinkStyle = {
    padding: "12px 20px",
    display: "block",
    color: "#000",
    textDecoration: "none",
    fontWeight: "500",
    cursor: "pointer",
  };

 

  const dummyRequests = [
    {
      item: "Blankets",
      location: "Bangalore",
      date: "2025-08-01",
      status: "Pending",
      image: "/images/blanket.jpg",
    },
    {
      item: "Shoes",
      location: "Udupi",
      date: "2025-07-25",
      status: "Accepted",
      image: "/images/shoes.jpg",
    },
    {
      item: "Canned Food",
      location: "Mysuru",
      date: "2025-07-30",
      status: "Rejected",
      image: "/images/rice.jpg",
    },
    
  ];

  // ✅ Filtered requests based on status
  const filteredRequests =
    filterStatus === "All"
      ? dummyRequests
      : dummyRequests.filter((req) => req.status === filterStatus);

  if (!user) return null;

  return (
    <div style={backgroundStyle}>
      <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <div style={sidebarStyle}>
        <span
          style={sidebarLinkStyle}
          onClick={() => {
            setSidebarOpen(false);
            router.push("/dashboard/receiver");
          }}
        >
          Dashboard View
        </span>
        <span
          style={sidebarLinkStyle}
          onClick={() => {
            setSidebarOpen(false);
            router.push("/dashboard/receiver/requests");
          }}
        >
          Requested Donations
        </span>
        <span
          style={sidebarLinkStyle}
          onClick={() => {
            setSidebarOpen(false);
            router.push("/dashboard/receiver/past-donations");
          }}
        >
          Past Donations Received
        </span>
        <div style={{ position: "absolute", bottom: "20px", width: "100%" }}>
          <span
            style={{ ...sidebarLinkStyle, color: "red" }}
            onClick={handleLogout}
          >
            Logout
          </span>
        </div>
      </div>

      {/* Navbar */}
      <nav
        className="d-flex justify-content-between align-items-center px-4 py-3"
        style={{
          position: "absolute",
          top: 0,
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(6px)",
          zIndex: 15,
        }}
      >
        <div
          className="fs-3"
          style={{ cursor: "pointer" }}
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </div>
        <h4 className="m-0 fw-bold">Your Requested Donations</h4>
        <div className="d-flex align-items-center gap-2">
          <img
            src="/images/logo.png"
            alt="Logo"
            style={{ width: "40px", height: "40px", borderRadius: "50%" }}
          />
          <span className="fw-bold">{user.name}</span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container text-center mt-5 pt-5">
        {/* ✅ Filter Dropdown */}
        <div className="mb-4 text-start">
          <label className="fw-bold me-2">Filter by Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="form-select"
            style={{ maxWidth: "200px", display: "inline-block" }}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Accepted">Accepted</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="row">
          {filteredRequests.map((donation, index) => (
            <div className="col-md-12 mb-4" key={index}>
              <div style={getCardStyle(donation.status)}>
                {/* Left Side: Details */}
                <div className="p-3 text-start" style={{ flex: "1" }}>
                  <h5 className="fw-bold">{donation.item}</h5>
                  <p className="mb-1">
                    <strong>Location:</strong> {donation.location}
                  </p>
                  <p className="mb-1">
                    <strong>Date:</strong> {donation.date}
                  </p>
                  <p className="mb-2">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`fw-bold ${
                        donation.status === "Pending"
                          ? "text-warning"
                          : donation.status === "Accepted"
                          ? "text-success"
                          : "text-danger"
                      }`}
                    >
                      {donation.status}
                    </span>
                  </p>
                  {donation.status === "Accepted" && (
                    <button
                      style={{
                        backgroundColor: "#006400",
                        color: "white",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                      onClick={() => alert("Opening chat with donor...")}
                    >
                      💬 Chat with Donor
                    </button>
                  )}
                </div>
                {/* Right Side: Image */}
                <img
                  src={donation.image}
                  alt={donation.item}
                  style={{
                    width: "150px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "10px",
                    marginRight: "10px",
                  }}
                />
              </div>
            </div>
          ))}
          {filteredRequests.length === 0 && (
            <div className="text-muted">No requests found for this status.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestedDonations;
