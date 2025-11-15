import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import './Login.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would call your backend API to send a reset link
    console.log('Request password reset for:', email);
    setSubmitted(true);
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Forgot Password</h2>
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-button">Send Reset Link</button>
            <p className="signup-link">
              Remembered it? <Link to="/login">Back to Login</Link>
            </p>
          </form>
        ) : (
          <div>
            <p>We have sent a password reset link to {email} if it exists in our system.</p>
            <button className="login-button" onClick={() => history.push('/login')}>Back to Login</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
