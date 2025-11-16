"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const AddDonation = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    quantity: 1,
    pickupLocation: "",
    customCategory: "",
    pincode: "",
    image: null,
    expiryDate: "",
    foodType: "", // NEW: For Cooked/Packaged
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleImageChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!user || !user.id) {
      alert("User not logged in. Please log in again.");
      return;
    }

    const finalCategory =
      form.category === "Other" ? form.customCategory : form.category;

    try {
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("quantity", form.quantity);
      formData.append("pickupLocation", form.pickupLocation);
      formData.append("pincode", form.pincode);
      formData.append("category", finalCategory);
      formData.append("donorId", user.id);
      if (form.category === "Food" && form.expiryDate) {
        formData.append("expiryDate", form.expiryDate);
        formData.append("foodType", form.foodType); // NEW
      }
      if (form.image) {
        formData.append("image", form.image);
      }

      const res = await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("Donation added successfully!");
        router.push("/dashboard/donor");
      } else {
        alert(data.error || "Failed to add donation.");
      }
    } catch (err) {
      console.error("Donation error:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div
      className="container-fluid py-5"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/images/bg-donation.PNG")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
      }}
    >
      <div className="container" style={{ maxWidth: "600px" }}>
        <h2 className="text-center mb-4 text-white">Add New Donation</h2>
        <form
          onSubmit={handleSubmit}
          className="border p-4 rounded shadow"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.85)" }}
        >
          <div className="mb-3">
            <label className="form-label">Item Name</label>
            <input
              name="title"
              type="text"
              className="form-control"
              placeholder="Donation item name"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-control"
              rows="3"
              placeholder="What are you donating?"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Category</label>
            <select
              name="category"
              className="form-select"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Food">Food</option>
              <option value="Clothes">Clothes</option>
              <option value="Books">Books</option>
              <option value="Toys">Toys</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {form.category === "Other" && (
            <div className="mb-3">
              <label className="form-label">Enter Custom Category</label>
              <input
                name="customCategory"
                type="text"
                className="form-control"
                value={form.customCategory}
                onChange={handleChange}
                placeholder="e.g., Electronics, Furniture..."
                required
              />
            </div>
          )}

          {form.category === "Food" && (
            <>
              <div className="mb-3">
                <label className="form-label">Expiry Date</label>
                <input
                  name="expiryDate"
                  type="date"
                  className="form-control"
                  value={form.expiryDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Food Type</label>
                <select
                  name="foodType"
                  className="form-select"
                  value={form.foodType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Cooked">Cooked</option>
                  <option value="Packaged">Packaged</option>
                </select>
              </div>
            </>
          )}

          <div className="mb-3">
            <label className="form-label">Quantity</label>
            <input
              name="quantity"
              type="number"
              className="form-control"
              value={form.quantity}
              onChange={handleChange}
              required
              min={1}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Pickup Location</label>
            <input
              name="pickupLocation"
              type="text"
              className="form-control"
              value={form.pickupLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Pincode</label>
            <input
              name="pincode"
              type="text"
              className="form-control"
              value={form.pincode}
              onChange={handleChange}
              required
              pattern="\d{6}"
              title="Enter a valid 6-digit pincode"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Upload Image</label>
            <input
              name="image"
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleImageChange}
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Submit Donation
          </button>
          <button
            type="button"
            className="btn btn-secondary w-100 mt-2"
            onClick={() => router.back()}
          >
            Go Back
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDonation;
