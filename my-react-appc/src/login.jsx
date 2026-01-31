// Import useState hook from React
// useState allows the component to store and update data (state)
import { useState } from "react";

// Import the CSS file for styling this component
import "./Login.css";

// This is a React component (must start with a capital letter)
function Login() {

  // State to store the email input value
  // email = current value
  // setEmail = function to update email
  const [email, setEmail] = useState("");

  // State to store the password input value
  const [password, setPassword] = useState("");

  // This function runs when the form is submitted
  const handleSubmit = (e) => {
    // Prevents the page from refreshing
    e.preventDefault();

    // Simple validation: check if fields are empty
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // For now, just log values to the console
    // Later this is where API login will happen
    console.log("Email:", email);
    console.log("Password:", password);
  };

  // JSX returned by the component (what appears on the screen)
  return (
    // Outer container used to center the form on the screen
    <div className="login-container">

      {/* Login form */}
      <form className="login-form" onSubmit={handleSubmit}>

        {/* Page title */}
        <h2>Login</h2>

        {/* Email input field */}
        <input
          type="email"
          placeholder="Email"
          value={email} // Input value comes from state
          onChange={(e) => setEmail(e.target.value)} 
          // Updates state when user types
        />

        {/* Password input field */}
        <input
          type="password"
          placeholder="Password"
          value={password} // Controlled by React state
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Submit button */}
        <button type="submit">Login</button>

      </form>
    </div>
  );
}

// Export the component so it can be used in App.jsx
export default Login;
