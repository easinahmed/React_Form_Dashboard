import React from "react";
import styles from "./dashboard.module.css";

export default function Dashboard({ user, onLogout }) {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.profile}>
          <img
            src={
              user.profilePic 
            }
            alt="Profile"
            className={styles.avatar}
          />
          <h3>{user.fullName}</h3>
          <p>@{user.username}</p>
        </div>
        <nav>
          <ul>
            <li className={styles.active}>Dashboard</li>
            <li>Settings</li>
            <li
              onClick={onLogout}
              style={{ cursor: "pointer", color: "#ff3860" }}
            >
              Logout
            </li>
          </ul>
        </nav>
      </aside>
      <main className={styles.main}>
        <h2 className={styles.title}>Dashboard</h2>
        <div style={{ overflowX: "auto" }}>
          <table className={styles.infoTable}>
            <thead>
              <tr>
                <th className={styles.th}>Field</th>
                <th className={styles.th}>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="Full Name">
                    
                  </span>{" "}
                  Full Name
                </td>
                <td className={styles.tdValue}>{user.fullName}</td>
              </tr>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="Username">
                    
                  </span>{" "}
                  Username
                </td>
                <td className={styles.tdValue}>{user.username}</td>
              </tr>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="Email">
                    
                  </span>{" "}
                  Email
                </td>
                <td className={styles.tdValue}>{user.email}</td>
              </tr>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="Phone">
                    
                  </span>{" "}
                  Phone
                </td>
                <td className={styles.tdValue}>{user.phone || "—"}</td>
              </tr>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="DOB">
                    
                  </span>{" "}
                  Date of Birth
                </td>
                <td className={styles.tdValue}>{user.dob || "—"}</td>
              </tr>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="Gender">
                    
                  </span>{" "}
                  Gender
                </td>
                <td className={styles.tdValue}>{user.gender}</td>
              </tr>
              <tr>
                <td className={styles.tdLabel}>
                  <span role="img" aria-label="Profile Pic">
                    
                  </span>{" "}
                  Profile Picture
                </td>
                <td className={styles.tdValue}>
                  {user.profilePic ? (
                    <div>
                        <img
                      src={user.profilePic}
                      alt="Profile"
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        border: "2px solid #1877f2",
                        background: "#fff",
                      }}
                    />
                    </div>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={styles.success}>Welcome To Dashboard!</div>
      </main>
    </div>
  );
}
