"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const PastDonationsPage = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  const cardStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(6px)",
    borderRadius: "15px",
    padding: "0px",
    marginBottom: "20px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
    width: "80%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginLeft: "auto",
    marginRight: "auto",
  };

  const dummyPastDonations = [
    { itemName: "Winter Jacket", donor: "Alice", date: "2024-12-10", image: "/images/jacket.jpg" },
    { itemName: "Rice Pack", donor: "Bob", date: "2024-12-15", image: "/images/rice.jpg" },
    { itemName: "Books", donor: "Chris", date: "2025-01-05", image: "/images/books.jpg" },
  ];

  if (!user) return null;

  return (
    <div style={backgroundStyle}>
      <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <div style={sidebarStyle}>
        <span style={sidebarLinkStyle} onClick={() => { setSidebarOpen(false); router.push("/dashboard/receiver"); }}>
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
      <nav
        className="d-flex justify-content-between align-items-center px-4 py-3"
        style={{
          position: "absolute",
          top: 0,
          width: "100%",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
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
        <h4 className="m-0 fw-bold">Past Donations Received</h4>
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
        <div className="row flex-column align-items-center">
          {dummyPastDonations.map((donation, i) => (
            <div className="col-md-12 mb-4" key={i}>
              <div style={cardStyle}>
                <div style={{ padding: "10px", textAlign: "left", flex: 1 }}>
                  <h6 className="text-dark fw-bold">{donation.itemName}</h6>
                  <p className="text-muted mb-1">Donor: {donation.donor}</p>
                  <p className="text-muted">Date: {donation.date}</p>
                </div>
                <img
                  src={donation.image}
                  alt={donation.itemName}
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
          {dummyPastDonations.length === 0 && (
            <div className="text-muted">No past donations found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PastDonationsPage;
