import React, { useState } from "react";
import "./Form.css";
import axios from "axios";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    comments: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   try {
  //     const response = await fetch("http://localhost:3000/submit", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(formData),
  //     });

  //     if (response.ok) {
  //       alert("Form submitted successfully");
  //       setFormData({
  //         name: "",
  //         email: "",
  //         address: "",
  //         phone: "",
  //         comments: "",
  //       });
  //     } else {
  //       alert("Form submission failed");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     alert("An error occurred");
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/submit", formData);

      alert("Form submitted successfully");

      setFormData({
        name: "",
        email: "",
        address: "",
        phone: "",
        comments: "",
      });
    } catch (error) {
      console.error(error);
      alert("Form submission failed");
    }
  };

  return (
    <div className="container">
      <div className="form-wrapper">
        <div className="header"></div>
        <div className="title-section">
          <h2 className="title">Contact information</h2>
          <p className="description">Form description</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="field-wrapper">
            <label className="label required">Name</label>
            <input
              type="text"
              name="name"
              className="input"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-wrapper">
            <label className="label required">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-wrapper">
            <label className="label required">Address</label>
            <textarea
              name="address"
              rows="2"
              className="textarea"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="field-wrapper">
            <label className="label">Phone number</label>
            <input
              type="tel"
              name="phone"
              className="input"
              maxLength="10"
              placeholder="Number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="field-wrapper">
            <label className="label">Comments</label>
            <textarea
              name="comments"
              rows="3"
              className="textarea"
              placeholder="Comments........"
              value={formData.comments}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="button-wrapper">
            <button type="submit" className="button">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Form;
