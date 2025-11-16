"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const PastDonationsPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const user = {
    name: "Shobha",
  };

  const pastDonations = [
    {
      id: 1,
      item: "Clothes",
      recipient: "Helping Hands NGO",
      date: "2025-07-15",
      image: "/images/clothes.jpg",
    },
    {
      id: 2,
      item: "Food Packets",
      recipient: "Grace Shelter",
      date: "2025-07-20",
      image: "/images/packed.jpeg",
    },
    {
      id: 3,
      item: "School Supplies",
      recipient: "Children's Home",
      date: "2025-07-25",
      image: "/images/school.jpg",
    },
    {
      id: 4,
      item: "Blankets",
      recipient: "Shelter for All",
      date: "2025-07-29",
      image: "/images/blanket.jpg",
    },
  ];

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

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: 'url("/images/signup.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        paddingTop: "80px",
      }}
    >
      <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <div style={sidebarStyle}>
        <Link href="/dashboard/donor" style={sidebarLinkStyle}>Dashboard</Link>
        <Link href="/dashboard/donor/add-donation" style={sidebarLinkStyle}>Add New Donation</Link>
        <Link href="/dashboard/donor/requests" style={sidebarLinkStyle}>Requests</Link>
        <Link href="/dashboard/donor/past-donations" style={sidebarLinkStyle}>Past Donations</Link>
        <a href="#" style={{ ...sidebarLinkStyle, color: "red", position: "absolute", bottom: "20px" }}>Logout</a>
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
          onClick={toggleSidebar}
        >
          ☰
        </div>

        <div className="fs-5 fw-bold text-center">
          Past Donations
        </div>

        <div className="d-flex align-items-center gap-2">
          <img
            src="/images/logo.png"
            alt="Logo"
            style={{ width: "40px", height: "40px", borderRadius: "50%" }}
          />
          <span className="fw-bold">{user.name}</span>
        </div>
      </nav>

      {/* Content */}
      <div className="container mt-5 pt-4">
    
        {pastDonations.length === 0 ? (
          <p>No past donations found.</p>
        ) : (
          <div className="row">
            {pastDonations.map((donation) => (
              <div key={donation.id} className="col-md-12 mb-4">
                <div className="bg-white rounded shadow p-4 d-flex justify-content-between align-items-center" style={{ gap: "20px" }}>
                  <div style={{ flex: 1 }}>
                    <h5 className="mb-2">{donation.item}</h5>
                    <p className="mb-1">
                      <strong>Recipient:</strong> {donation.recipient}
                    </p>
                    <small className="text-muted">
                      Donated on: {donation.date}
                    </small>
                  </div>
                  <div>
                    <img
                      src={donation.image}
                      alt={donation.item}
                      style={{
                        width: "160px",
                        height: "120px",
                        objectFit: "cover",
                        borderRadius: "10px",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PastDonationsPage;
