"use client";

import React, { useState } from 'react';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert('Login successful!');

        // ✅ Save token and user to localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('userId', data.user.id); // ✅ added line

        // ✅ Redirect based on role
        if (data.user.role === 'donor') {
          window.location.href = '/dashboard/donor';
        } else if (data.user.role === 'receiver') {
          window.location.href = '/dashboard/receiver';
        } else {
          window.location.href = '/';
        }
      } else {
        alert(data.error || 'Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed');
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
    width: '100px', // Increased from 60px
    height: '100px', // Increased from 60px
    borderRadius: '50%',
    objectFit: 'cover',
  };

  return (
    <div style={backgroundStyle}>
      {/* Logo in top-left */}
      <img src="/images/logo.png" alt="Logo" style={logoStyle} />

      <div className="container mt-5" style={{ maxWidth: '500px' }}>
        <form
          onSubmit={handleSubmit}
          className="p-4 border rounded shadow"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <h2 className="text-center mb-2 text-dark fs-2">Login</h2>
          <p className="text-center text-muted mb-4" style={{ fontSize: '0.95rem', fontStyle: 'italic' }}>
            <strong>"Together, we care."</strong><br />Welcome back!
          </p>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              placeholder="Email"
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              placeholder="Password"
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>

          {/* Sign-up Redirect */}
          <p className="text-center mt-3 mb-0 text-dark">
            New user? <a href="/signup" className="text-primary text-decoration-none fw-bold">Sign up here</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
