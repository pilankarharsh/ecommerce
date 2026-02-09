import React, {useState,useEffect} from 'react'
import { auth } from '../Firebase'; 
import LoginComponent from '../components/login/LoginComponent'
import Main from '../components/profile/Main'
import Header from '../components/Header'
import Footer from '../components/Footer'

function AccountPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true); // To show a loading state while checking the auth status
  
    useEffect(() => {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        if (user) {
          setIsLoggedIn(true);
          setLoading(false);          // User is logged in
        } else {
          setIsLoggedIn(false); 
          setLoading(false);  // User is not logged in
        }
      });
  
      return () => unsubscribe(); // Cleanup the listener when the component unmounts
    }, []);
  
    if (loading) {
      return  (<div className='Loading-screen'>
                  
              </div>);
    }else{
      return (
        <div>
          <Header />
          <main className='main' role='main'>
            {isLoggedIn ? <Main /> : <LoginComponent />}
            <Footer />
          </main>
        </div>
      );
    
    }
}

export default AccountPage