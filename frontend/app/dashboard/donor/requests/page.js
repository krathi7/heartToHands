"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const dummyRequests = [
  {
    id: 1,
    itemName: "Blankets",
    requesterName: "Asha Foundation",
    message: "We need 10 blankets for our shelter.",
    status: "pending",
    image: "/images/blanket.jpg",
  },
  {
    id: 2,
    itemName: "Clothes",
    requesterName: "Helping Hands NGO",
    message: "Looking for warm clothes for underprivileged children.",
    status: "pending",
    image: "/images/tshirt.jpg",
  },
  {
    id: 3,
    itemName: "Books",
    requesterName: "Govt School, Sector 8",
    message: "Required for students of Grade 6 and 7.",
    status: "pending",
    image: "/images/books.jpg",
  },
];

const RequestsPage = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [requests, setRequests] = useState(dummyRequests);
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

  const handleAction = (id, action) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id ? { ...req, status: action === "accept" ? "accepted" : "rejected" } : req
      )
    );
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

  return (
    <div style={backgroundStyle}>
      <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />

      <div style={sidebarStyle}>
    <Link href="/dashboard/donor" style={sidebarLinkStyle}>Dashboard</Link>
           <Link href="/dashboard/donor/add-donation" style={sidebarLinkStyle}>Add New Donation</Link>
           <Link href="/dashboard/donor/requests" style={sidebarLinkStyle}>Requests</Link>
           <Link href="/dashboard/donor/past-donations" style={sidebarLinkStyle}>Past Donations</Link>
        <div style={{ position: "absolute", bottom: "20px", width: "100%" }}>
          <a
            href="#"
            style={{ ...sidebarLinkStyle, color: "red" }}
            onClick={handleLogout}
          >
            Logout
          </a>
        </div>
      </div>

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

        <div className="fs-5 fw-bold text-center">
          Requests for Donations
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

      <div className="container mt-5 pt-5">
        <div className="d-flex flex-column gap-4 align-items-center">
          {requests.length === 0 ? (
            <p className="text-center text-muted">No pending requests.</p>
          ) : (
            requests.map((req) => (
              <div
                key={req.id}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  borderRadius: "15px",
                  padding: "20px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  width: "95%",
                  maxWidth: "1000px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <h5 className="text-primary">{req.itemName}</h5>
                  <p><strong>Requester:</strong> {req.requesterName}</p>
                  <p><strong>Message:</strong> {req.message}</p>
                  <p><strong>Status:</strong> {req.status}</p>
                  <div className="d-flex gap-2 mt-3">
                    {req.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleAction(req.id, "accept")}
                          className="btn btn-success"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleAction(req.id, "reject")}
                          className="btn btn-danger"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {req.status === "accepted" && (
                      <button className="btn btn-outline-primary">Chat</button>
                    )}
                  </div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <img
                    src={req.image}
                    alt={req.itemName}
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
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestsPage;
