import React, { useState } from 'react';
import {sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../Firebase';
import { useNavigate } from 'react-router-dom';

function Main() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false); // Track success state
    const navigate = useNavigate();

    const requestPasswordRestEmail = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setIsSuccess(false);

        sendPasswordResetEmail(auth, email)
          .then(() => {
            setLoading(false);
            setIsSuccess(true);
            setTimeout(() => {
                navigate('/account'); // Redirect to account/profile page after successful login
              }, 1000);
          })
          .catch((error) => {
            setError(error.message);
            setLoading(false);
            setIsSuccess(false);
          });    
    };
  return (
    <div className='ecomx-account-section'>
      <div className='container col'>
        <div className='ecomx-account-header'>
          <h1>Recover Account</h1>
          <p>Please enter your e-mail:</p>
        </div>
        {error && <p className='error'>{error}</p>}
        <form onSubmit={requestPasswordRestEmail}>
          <div className='input'>
            <input
              type='email'
              name='email'
              placeholder='E-mail'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button className={`button ${isSuccess ? 'success' : ''}`} type='submit'>
            {loading ? 'LOADING...' : isSuccess ? 'SUCCESSFUL' : 'REQUEST PASSWORD REST LINK'}
          </button>
        </form>
        <span className='ecomx-account-overline'>
            Remember your password? <a href='/account'>Back to login</a>
        </span>
      </div>
    </div>
  )
}

export default Main