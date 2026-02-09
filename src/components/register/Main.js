import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Assuming react-router is used
import { auth } from '../../Firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

function Main() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false); // Track success state
  
    const navigate = useNavigate();
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true); // Start loading
      setError(null); // Reset error state
  
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        updateProfile(auth.currentUser, {
          displayName: firstName+" "+lastName
        }).then(() => {
          setIsSuccess(true); // Indicate success
          setIsLoading(false); // Stop loading
  
          // Redirect after 2 seconds to profile
          setTimeout(() => {
            navigate('/account');
          }, 2000);
          console.log('User registered:', user);
        }).catch((error) => {
          setError(error.message);
          setIsLoading(false); // Stop loading if error occurs
          setIsSuccess(false); // Revert success state
        });
      } catch (error) {
        setError(error.message);
        setIsLoading(false); // Stop loading if error occurs
        setIsSuccess(false); // Revert success state
      }
    };
  return (
    <div className='ecomx-account-section'>
      <div className='container col'>
        <div className='ecomx-account-header'>
          <h1>Register</h1>
          <p>Please fill in the fields below:</p>
        </div>
        {error && <p className='error'>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className='input'>
            <input 
              className='ecomx-register-input' 
              type='text' 
              name='firstName' 
              placeholder='First Name' 
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required 
            />
          </div>
          <div className='input'>
            <input 
              className='ecomx-register-input' 
              type='text' 
              name='lastName' 
              placeholder='Last Name' 
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required 
            />
          </div>
          <div className='input'>
            <input 
              className='ecomx-register-input' 
              type='email' 
              name='email' 
              placeholder='E-mail' 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className='input'>
            <input 
              className='ecomx-register-input' 
              type='password' 
              name='password' 
              placeholder='Password' 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button 
            className={`button ${isSuccess ? 'success' : ''}`} 
            type='submit' 
            disabled={isLoading}
          >
            {isLoading ? "LOADING..." : isSuccess ? "SUCCESSFUL" : 'CREATE ACCOUNT'}
          </button>
        </form>
        <span className='ecomx-account-overline'>Already have an account? <a href="/account">Login</a></span>
      </div>
    </div>
  )
}

export default Main