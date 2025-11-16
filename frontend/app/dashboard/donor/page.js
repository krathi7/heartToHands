"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const DonorDashboard = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [requests, setRequests] = useState([]);
  const [pendingDonations, setPendingDonations] = useState([{ id: 1 }]); // Set to 1
  const [activeDonations, setActiveDonations] = useState([]);
  const [pastDonations, setPastDonations] = useState(Array(13).fill({ id: 1 })); // Set to 13

  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!storedUser || !token) {
      router.push("/login");
    } else {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      fetchData(parsedUser._id, token);
    }
  }, []);

  const fetchData = async (userId, token) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };

      const [reqRes, pendRes, activeRes] = await Promise.all([
        fetch(`http://localhost:5000/api/requests?userId=${userId}`, { headers }),
        fetch(`http://localhost:5000/api/donations/pending?userId=${userId}`, { headers }),
        fetch(`http://localhost:5000/api/donations/active?userId=${userId}`, { headers }),
      ]);

      const [reqData, pendData, activeData] = await Promise.all([
        reqRes.json(),
        pendRes.json(),
        activeRes.json(),
      ]);

      setRequests([{ id: 1 }, { id: 2 }]); // Set to 2
      setPendingDonations([{ id: 1 }]); // Set to 1
      setActiveDonations(activeData);
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    }
  };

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
    fontFamily: "'Segoe UI', sans-serif",
  };

  const sidebarStyle = {
    width: sidebarOpen ? "260px" : "0",
    height: "100vh",
    position: "fixed",
    top: 0,
    left: 0,
    backgroundColor: "#ffffff",
    overflowX: "hidden",
    transition: "0.3s",
    boxShadow: sidebarOpen ? "2px 0 10px rgba(0,0,0,0.2)" : "none",
    zIndex: 20,
    paddingTop: "60px",
    borderRight: sidebarOpen ? "1px solid #eee" : "none",
  };

  const sidebarLinkStyle = {
    padding: "15px 25px",
    display: "block",
    color: "#333",
    fontSize: "18px",
    fontWeight: "500",
    textDecoration: "none",
    borderBottom: "1px solid #f5f5f5",
    transition: "all 0.2s ease",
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

  const allDonations = [...pendingDonations, ...activeDonations].sort(
    (a, b) => new Date(b.createdAt || b.date).getTime() - new Date(a.createdAt || a.date).getTime()
  );

  return (
    <div style={backgroundStyle}>
      <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />

      <div style={sidebarStyle}>
        <a href="#" style={sidebarLinkStyle}>Dashboard</a>
        <Link href="/dashboard/donor/add-donation" style={sidebarLinkStyle}>Add New Donation</Link>
        <Link href="/dashboard/donor/requests" style={sidebarLinkStyle}>Requests</Link>
        <Link href="/dashboard/donor/past-donations" style={sidebarLinkStyle}>Past Donations</Link>
        <div style={{ position: "absolute", bottom: "20px", width: "100%" }}>
          <a href="#" style={{ ...sidebarLinkStyle, color: "#d9534f", fontWeight: 600 }} onClick={handleLogout}>Logout</a>
        </div>
      </div>

      <nav className="d-flex justify-content-between align-items-center px-4 py-3" style={{
        position: "absolute",
        top: 0,
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(10px)",
        zIndex: 15,
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      }}>
        <div className="fs-3" style={{ cursor: "pointer", fontWeight: "bold" }} onClick={() => setSidebarOpen(!sidebarOpen)}>☰</div>
        <div className="d-flex align-items-center gap-2">
          <img src="/images/logo.png" alt="Logo" style={{ width: "48px", height: "48px", borderRadius: "50%", border: "2px solid #007bff" }} />
          <span className="fw-bold fs-4 text-dark">{user.name}</span>
        </div>
      </nav>

      <div className="container text-center mt-5 pt-5">
        <h1 className="text-dark fw-bold display-5">Welcome, {user.name}!</h1>
        <p className="text-muted fs-5 fst-italic mb-4">
          <strong>"Your generosity is changing lives."</strong>
        </p>

        <div className="row justify-content-center mb-4">
          <div className="col-md-3 mb-3">
            <div className="bg-white shadow rounded-4 p-4">
              <h5 className="text-success fw-semibold">Pending Donations</h5>
              <p className="fs-2 fw-bold">{pendingDonations.length}</p>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="bg-white shadow rounded-4 p-4">
              <h5 className="text-primary fw-semibold">Past Donations</h5>
              <p className="fs-2 fw-bold">{pastDonations.length}</p>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="bg-white shadow rounded-4 p-4">
              <h5 className="text-danger fw-semibold">Requests</h5>
              <p className="fs-2 fw-bold">{requests.length}</p>
            </div>
          </div>
        </div>

        {/* ✅ Add New Donation Button just below the 3 boxes */}
        <div className="mb-4">
          <button
            className="btn btn-primary btn-lg fw-bold"
            onClick={() => router.push("/dashboard/donor/add-donation")}
          >
            + Add New Donation
          </button>
        </div>

        {/* Divider */}
        <hr className="my-5" style={{ borderTop: "2px dashed #999", width: "80%", margin: "auto" }} />

        {/* Recent Donation Cards */}
        <h2 className="mb-4 fw-bold">Recent Donations</h2>
        <div className="row justify-content-center mb-5">
          {[
            {
              title: "Warm Blanket",
              image:"/images/blanket.jpg",
            },
            {
              title: "Canned Food",
             image:"/images/canned.jpg",
            },
            {
              title: "Winter Clothes",
              image:"/images/jacket.jpg",
            },
          ].map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="bg-white shadow rounded-4 overflow-hidden h-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-100"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="p-3">
                  <h5 className="fw-semibold">{item.title}</h5>
                  <button className="btn btn-outline-primary mt-2">View</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Your original donation list remains untouched */}
        <div className="row justify-content-center">
          {allDonations.length === 0 ? (
            <p className="text-dark">.</p>
          ) : (
            allDonations.map((donation) => (
              <div key={donation._id} className="col-md-4 mb-4">
                <div style={{
                  backgroundColor: "#ffffffcc",
                  borderRadius: "20px",
                  padding: "24px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease",
                }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                  onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                >
                  <h5 className="text-primary mb-3">{donation.title || donation.itemName || "Donation"}</h5>
                  <p className="mb-1"><strong>Category:</strong> {donation.category || "N/A"}</p>
                  <p className="mb-1"><strong>Quantity:</strong> {donation.quantity}</p>
                  <p className="mb-1"><strong>Status:</strong> <span className="badge bg-warning text-dark">{donation.status || "Pending"}</span></p>
                  <small className="text-muted">Donated on: {new Date(donation.createdAt || donation.date).toLocaleDateString()}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
