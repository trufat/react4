import React from "react";
import "./signup.css";

function Signup() {
  return (
    <div className="signup1">
      <div className="title1">
        <h1>Sign Up</h1>
      </div>

      <form>
        <input type="text" name="firstName" placeholder="First Name" />
        <input type="text" name="lastName" placeholder="Last Name" />
        <input type="email" name="email" placeholder="Email" />
      </form>
      <div className="signupbutton">
        <button type="submit">Sign Up</button>
        <button type="button">Cancel</button>
      </div>
    </div>
  );
}

export default Signup;
