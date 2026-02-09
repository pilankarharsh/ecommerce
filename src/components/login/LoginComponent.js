import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../Firebase'; // Firebase configuration
import { useNavigate } from 'react-router-dom';

function LoginComponent() {
    const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // Track success state
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setIsSuccess(false);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      console.log('Logged in user:', user);
      setLoading(false);
      setIsSuccess(true);

      // Delay navigation to allow "SUCCESSFUL" message to show
      setTimeout(() => {
        navigate('/account'); // Redirect to account/profile page after successful login
      }, 2000); // 2-second delay
    } catch (error) {
      setError(error.message);
      setLoading(false);
      setIsSuccess(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault(); // Prevent form submission
    navigate('/account/recover'); // Navigate to the recover page
  };
  return (
    <div className='ecomx-account-section'>
      <div className='container col'>
        <div className='ecomx-account-header'>
          <h1>Login</h1>
          <p>Please enter your e-mail and password:</p>
        </div>
        {error && <p className='error'>{error}</p>}
        <form onSubmit={handleLogin}>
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
          <div className='input'>
            <input
              type='password'
              name='password'
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className='forgot-button' onClick={handleForgotPassword}>
              Forgot password?
            </button>
          </div>
          <button className={`button ${isSuccess ? 'success' : ''}`} type='submit'>
            {loading ? 'LOADING...' : isSuccess ? 'SUCCESSFUL' : 'LOGIN'}
          </button>
        </form>
        <span className='ecomx-account-overline'>
          New customer? <a href='/register'>Create an account</a>
        </span>
      </div>
    </div>
  )
}

export default LoginComponent