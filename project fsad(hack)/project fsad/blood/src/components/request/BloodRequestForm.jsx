import React, { useState } from "react";
import Header from "../heder&footer/Header";
import Footer from "../heder&footer/Footer";
import "./BloodRequestForm.css";

const BloodRequestForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    phoneNumber: "",
    email: "",
    sex: "",
    hospitalName: "",
    referredByDoctor: "",
    ipNo: "",
    bloodGroup: "",
    wbcCount: "",
    plateletsCount: "",
    requiredBloodComponents: "",
    unitsRequired: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    contactAddress: "",
    relationWithPatient: "",
    declaration: false,
    file: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.declaration) {
      alert("Please confirm the declaration before submitting.");
      return;
    }

    const submissionData = new FormData();
    for (const key in formData) {
      submissionData.append(key, formData[key]);
    }

    try {
      const response = await fetch("http://localhost:8080/api/patient/submit", {
        method: "POST",
        body: submissionData,
      });

      if (response.ok) {
        alert("Form submitted successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          dob: "",
          phoneNumber: "",
          email: "",
          sex: "",
          hospitalName: "",
          referredByDoctor: "",
          ipNo: "",
          bloodGroup: "",
          wbcCount: "",
          plateletsCount: "",
          requiredBloodComponents: "",
          unitsRequired: "",
          contactName: "",
          contactPhone: "",
          contactEmail: "",
          contactAddress: "",
          relationWithPatient: "",
          declaration: false,
          file: null,
        });
        document.getElementById("fileInput").value = null; // reset file input
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Error submitting form.");
    }
  };

  return (
    <div className="page-container">
      <Header />
      <div className="form-container">
        <h2 className="form-title">
          BLOOD REQUEST FORM <br /> + <br /> Please fill out the following form
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="section">
            <h3>Patient Details</h3>
            <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
            <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
            <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
            <input type="tel" name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} />
            <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
            <select name="sex" value={formData.sex} onChange={handleChange} required>
              <option value="">Select Sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input type="text" name="hospitalName" placeholder="Hospital Name" value={formData.hospitalName} onChange={handleChange} required />
            <input type="text" name="referredByDoctor" placeholder="Referred by Doctor" value={formData.referredByDoctor} onChange={handleChange} />
            <input type="text" name="ipNo" placeholder="IP No" value={formData.ipNo} onChange={handleChange} required />
            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
              <option value="">Select Blood Group</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
            <input type="text" name="wbcCount" placeholder="WBC Count" value={formData.wbcCount} onChange={handleChange} />
            <input type="text" name="plateletsCount" placeholder="Platelets Count" value={formData.plateletsCount} onChange={handleChange} />
            <input type="text" name="requiredBloodComponents" placeholder="Required Blood Components" value={formData.requiredBloodComponents} onChange={handleChange} />
            <input type="number" name="unitsRequired" placeholder="No. of Units Required" value={formData.unitsRequired} onChange={handleChange} />
          </div>

          <div className="section">
            <h3>Contact Person Details</h3>
            <input type="text" name="contactName" placeholder="Name" value={formData.contactName} onChange={handleChange} required />
            <input type="tel" name="contactPhone" placeholder="Phone" value={formData.contactPhone} onChange={handleChange} required />
            <input type="email" name="contactEmail" placeholder="Email" value={formData.contactEmail} onChange={handleChange} required />
            <input type="text" name="contactAddress" placeholder="Address" value={formData.contactAddress} onChange={handleChange} />
            <input type="text" name="relationWithPatient" placeholder="Relation with Patient" value={formData.relationWithPatient} onChange={handleChange} required />
          </div>

          {/* ✅ File Upload Field with Clear Button */}
          <div className="section">
            <label>Upload Prescription / Doctor Note (PDF or Image):</label>
            <input
              type="file"
              name="file"
              accept=".pdf,image/*"
              onChange={handleChange}
              id="fileInput"
              required
            />
            {formData.file && (
              <div style={{ marginTop: "10px" }}>
                <p>Selected File: {formData.file.name}</p>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, file: null });
                    document.getElementById("fileInput").value = null;
                  }}
                  className="clear-btn"
                >
                  Clear
                </button>
              </div>
            )}
          </div>

          <div className="checkbox-container">
            <input type="checkbox" id="declaration" name="declaration" checked={formData.declaration} onChange={handleChange} />
            <label htmlFor="declaration">I declare that the info I've provided is accurate & complete</label>
          </div>

          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default BloodRequestForm;