import { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="card">
      <h2>Login Status</h2>
      <p className={isLoggedIn ? "success" : "error"}>
        {isLoggedIn ? "User Logged In" : "User Logged Out"}
      </p>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </div>
  );
}

export default LoginStatus;