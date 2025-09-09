import React, { useState } from "react";
import SignUpForm from "./components/SignUpForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      {user ? (
        <Dashboard user={user} onLogout={() => setUser(null)} />
      ) : (
        <SignUpForm onSignUp={(data) => setUser(data)} />
      )}
    </>
  );
}
