import React, { useState } from "react";
import styles from "./signup.module.css";

export default function SignUpForm({ onSignUp }) {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    dob: "",
    password: "",
    gender: "",
    profilePic: "",
    agree: false,
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (name === "agree" && checked) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.agree) {
      setError("");
      onSignUp(formData);
    } else {
      setError("You must agree to sign up!");
      alert("Please agree to sign up!");
    }
  };

  return (
    <div className={styles.tableContainer}>
      <form onSubmit={handleSubmit} className={styles.visualTableForm}>
        <h2 className={styles.title}>Sign Up for Hidayah</h2>
        <p className={styles.subtitle}>Create your account to get started</p>
        <table className={styles.visualTable}>
          <tbody>
            <tr>
              <td className={styles.labelCell}><label htmlFor="fullName">Full Name</label></td>
              <td>
                <input
                  type="text"
                  name="fullName"
                  id="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </td>
              <td className={styles.labelCell}><label htmlFor="username">Username</label></td>
              <td>
                <input
                  type="text"
                  name="username"
                  id="username"
                  placeholder="Username"
                  value={formData.username}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}><label htmlFor="email">Email</label></td>
              <td>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </td>
              <td className={styles.labelCell}><label htmlFor="phone">Phone</label></td>
              <td>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className={styles.input}
                />
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}><label htmlFor="dob">Date of Birth</label></td>
              <td>
                <input
                  type="date"
                  name="dob"
                  id="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className={styles.input}
                />
              </td>
              <td className={styles.labelCell}><label htmlFor="profilePic">Profile Picture URL</label></td>
              <td>
                <input
                  type="url"
                  name="profilePic"
                  id="profilePic"
                  placeholder="Profile Picture URL"
                  value={formData.profilePic}
                  onChange={handleChange}
                  className={styles.input}
                />
              </td>
            </tr>
            <tr>
              <td className={styles.labelCell}><label htmlFor="password">Password</label></td>
              <td>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </td>
              <td className={styles.labelCell}><label htmlFor="gender">Gender</label></td>
              <td>
                <select
                  name="gender"
                  id="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={styles.input}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male </option>
                  <option value="female">Female </option>
                  <option value="other">Other </option>
                </select>
              </td>
            </tr>
            <tr>
              <td colSpan={4}>
                <div className={styles.checkboxContainer}>
                  <input
                    type="checkbox"
                    name="agree"
                    id="agree"
                    checked={formData.agree}
                    onChange={handleChange}
                  />
                  <label htmlFor="agree">
                    I agree to the <a href="#">Terms & Privacy</a>
                  </label>
                </div>
                {error && <div className={styles.error}>{error}</div>}
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ textAlign: "center" }}>
                <button
                  type="submit"
                  className={`${styles.button}`}
                  
                >
                  Create Account
                </button>
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ textAlign: "center" }}>
                <div className={styles.socials}>
                  <span>or sign up with</span>
                  <div>
                    <button type="button" className={styles.fbBtn}>
                      <span>f</span> Facebook
                    </button>
                    <button type="button" className={styles.googleBtn}>
                      <span>G</span> Google
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </form>
    </div>
  );
}
