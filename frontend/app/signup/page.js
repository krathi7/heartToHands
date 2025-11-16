"use client";

import React, { useState } from 'react';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    location: '',
    role: 'donor',
    belongsToNGO: '',
    ngoName: '',
    ngoEmail: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Signup successful!');
        window.location.href = "/login";
      } else {
        alert(data.error || 'Signup failed');
      }
    } catch (error) {
      console.error('Signup error:', error);
      alert('Signup failed');
    }
  };

  const backgroundStyle = {
    minHeight: '100vh',
    backgroundImage: 'url("/images/signup.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  };

  const logoStyle = {
    position: 'absolute',
    top: '20px',
    left: '20px',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    objectFit: 'cover',
  };

  return (
    <div style={backgroundStyle}>
      <img src="/images/logo.png" alt="Logo" style={logoStyle} />

      <div className="container mt-5" style={{ maxWidth: '500px' }}>
        <form
          onSubmit={handleSubmit}
          className="p-4 border rounded shadow"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <h2 className="text-center mb-2 text-dark fs-2">Signup</h2>
          <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem', fontStyle: 'italic' }}>
            <strong>"Every sign-up is a step toward a more caring world."</strong><br />We're glad you're here.
          </p>

          <div className="mb-3">
            <label className="form-label">Name</label>
            <input name="name" className="form-control" placeholder="Name" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input name="email" type="email" className="form-control" placeholder="Email" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input name="password" type="password" className="form-control" placeholder="Password" onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input name="phone" className="form-control" placeholder="Phone" onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label className="form-label">Location (Pincode)</label>
            <input name="location" className="form-control" placeholder="Location" onChange={handleChange} />
          </div>

          <div className="mb-4">
            <label className="form-label">Role</label>
            <select name="role" className="form-select" onChange={handleChange} value={formData.role}>
              <option value="donor">Donor</option>
              <option value="receiver">Receiver</option>
            </select>
          </div>

          {/* Conditional NGO Fields - only for receivers */}
          {formData.role === 'receiver' && (
            <>
              <div className="mb-3">
                <label className="form-label">Do you belong to an NGO/organization?</label>
                <select
                  name="belongsToNGO"
                  className="form-select"
                  onChange={handleChange}
                  value={formData.belongsToNGO}
                >
                  <option value="">-- Select --</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>

              {formData.belongsToNGO === 'yes' && (
                <>
                  <div className="mb-3">
                    <label className="form-label">NGO/Organization Name</label>
                    <input
                      name="ngoName"
                      className="form-control"
                      placeholder="Organization Name"
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Organization Email</label>
                    <input
                      name="ngoEmail"
                      type="email"
                      className="form-control"
                      placeholder="Organization Email"
                      onChange={handleChange}
                      required
                    />
                  </div>
                </>
              )}
            </>
          )}

          <button type="submit" className="btn btn-primary w-100">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
