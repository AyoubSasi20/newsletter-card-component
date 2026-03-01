import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [checked, setChecked] = useState(false);
  const handleSubscribe = () => {
    if (email === "" || !email.includes("@")) {
      setError("Valid email required");
    } else {
      setError("");
      setIsSuccess(true);
    }
  };
  const handleCheck = () => {
    setChecked(!checked);
  };
  return (
    <div className="container">
      {isSuccess ? (
        <div className="information" style={{ textAlign: "center" }}>
          <h1>Thanks for subscribing</h1>
          <p>
            A confirmation email has been sent to <strong>{email}</strong>.
            Please open it and click the button inside to confirm your
            subscripion.
          </p>
        </div>
      ) : (
        <div className="information">
          <h1>Level Up Your Frontend Skills</h1>
          <p>
            Sign up for our free newsletter to receive weekly coding challenges
            that will help you improve your frontend development skills.
          </p>
          <div className="email">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ borderColor: error ? "red" : "" }}
            />
            <button 
            onClick={handleSubscribe}
            disabled={!checked}
            >Subscribe</button>
          </div>
          {error && (
            <span
              style={{
                color: "red",
                fontSize: "14px",
                display: "block",
                marginTop: "-10px",
                marginBottom: "15px",
                textAlign: "left",
              }}
            ></span>
          )}
          <div className="checkbox">
            <label>
              <input 
              type="checkbox"
              checked={checked}
              onChange={handleCheck}
              />
              <span>
                By checking this box you agree to receive our weekly newsletter
                containing coding challenges, tips, and other related content.
                You may unsubscribe from the newsletter at any time
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
