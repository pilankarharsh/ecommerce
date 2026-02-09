import { useEffect, useState } from 'react'; 
import React from 'react';
import { auth } from '../../Firebase'; // Ensure this path is correct
import {updateProfile, updateEmail} from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Order from './Order';

function Main() {
  //Firebase User Setup
  const [user, setUser] = useState(auth.currentUser);
  const uid = user ? user.uid : null;

  const [address, setAddress] = useState(null);
  const [isEditAddressOpen, setIsEditAddressOpen] = useState(false);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('profile')
  const [addressData, setAddressData] = useState({
    address1: '',
    address2:'',
    landmark: '',
    state: '',
    pincode:''
  });
  const [profileData, setProfileData] = useState({
    firstName: user?.displayName?.split(' ')[0] || '',
    lastName: user?.displayName?.split(' ')[1] || '',
    email: user?.email || '',
    phone_number: ''
  });
  useEffect(() => {
    if (uid) {
      axios.get(`http://localhost:5000/api/address/${uid}`)
        .then(response => {
          setAddress(response.data);
          setAddressData({
            address1: address.address1 || '',
            address2: address.address2 || '',
            landmark: address.landmark || '',
            state: address.state || '',
            pincode: address.pincode || ''
          })
          setProfileData({
            phone_number: address.phone_number || ''
          })
        })
        .catch(err => {
          console.log("Error:", err);
        });
    }
  }, [uid]);

  const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa",
    "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland",
    "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi",
    "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ];

  const navigate = useNavigate();
  const name = user?.displayName || 'name';
  const email = user?.email || 'email: ____@____.___';

  const handleLogout = () => {
    auth.signOut()
      .then(() => {
        navigate('/account'); // Redirect to the login page after logout
      })
      .catch((error) => {
        console.error('Error logging out: ', error);
      });
  };

  const openDrawer = () => setIsEditAddressOpen(true);
  const closeDrawer = () => {
    setIsEditAddressOpen(false);
    setIsEditUserOpen(false);
  };
  const openProfileDrawer = () => setIsEditUserOpen(true);

  const handleChange = (e) => {
    setAddressData({ ...addressData, [e.target.name]: e.target.value });
  };

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleEditProfile = (e) => {
    e.preventDefault();

    if (user) {
      updateProfile(user, {
        displayName: `${profileData.firstName} ${profileData.lastName}`,
      }).then(() => {
        console.log('Profile updated!');
      }).catch((error) => {
        console.error('Error updating profile: ', error);
      });

      updateEmail(user, profileData.email).then(() => {
        console.log('Email updated!');
      }).catch((error) => {
        console.error('Error updating email: ', error);
      });

      const userDetails = {
        uid,
        name: `${profileData.firstName} ${profileData.lastName}`,
        email: profileData.email,
        phone_number: profileData.phone_number || ''
      };

      axios.post('http://localhost:5000/api/address', userDetails)
      .then(response => {
          console.log('User saved', response.data.message);
          closeDrawer();
        })
        .catch(error => {
          console.error('Error:', error.response ? error.response.data : error.message);
        });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const payload = {
      uid,
      name,
      email,
      phone_number: profileData.phone_number || 0,
      ...addressData
    };
  
    // Remove empty fields
    const filteredPayload = Object.fromEntries(Object.entries(payload).filter(([_, v]) => v != null && v !== ''));
  
    axios.post('http://localhost:5000/api/address', filteredPayload)
      .then(response => {
        console.log('Address Saved', response.data.message);
        closeDrawer();
      })
      .catch(error => {
        console.error('Error:', error.response ? error.response.data : error.message);
      });
  };

  return (
    <div className='ecomx-account-section'>
      
      <div className={`ecomx-drawer ${isEditAddressOpen ? 'drawer-active' : ''}`}>
        <div className='ecomx-drawer-box'>
          <h3>Add a new address</h3>
          <button type="button" className="search-close-button" onClick={closeDrawer}>
            <svg focusable="false" width="14" height="14" className="icon icon--close" viewBox="0 0 14 14">
              <path d="M13 13L1 1M13 1L1 13" stroke="currentColor" strokeWidth="2" fill="none"></path>
            </svg>
          </button>
        </div>
        <div className='ecomx-drawer-form'>
          <form onSubmit={handleSubmit}>
            <div className='row'>
              <div className='input'>
                <input
                  type='text' name='address1' placeholder='H.No./Flat No.' value={addressData.address1} onChange={handleChange}/>
              </div>
              <div className='input'>
                <input type='number' name='pincode' placeholder='Pincode' value={addressData.pincode} onChange={handleChange}/>
              </div>
            </div>
            <div className='input'>
              <input type='text'name='landmark' placeholder='Landmark' value={addressData.landmark} onChange={handleChange}/>
            </div>
            <div className='input'>
              <input type='text' name='address2' placeholder='Address' value={addressData.address2} onChange={handleChange}/>
            </div>
            <div className='input'>
              <select name='state' value={addressData.state} onChange={handleChange}>
                <option value="">Select State</option>
                {indianStates.map((state, index) => (
                  <option key={index} value={state}>{state}</option>
                ))}
              </select>
            </div>
            <button type='submit' className='submit-button'>Save Address</button>
          </form>
        </div>
      </div>
      <div className={`ecomx-drawer ${isEditUserOpen ? 'drawer-active' : ''}`}>
        <div className='ecomx-drawer-box'>
          <h3>Edit Profile Details</h3>
          <button type="button" className="search-close-button" onClick={closeDrawer}>
            <svg focusable="false" width="14" height="14" className="icon icon--close" viewBox="0 0 14 14">
              <path d="M13 13L1 1M13 1L1 13" stroke="currentColor" strokeWidth="2" fill="none"></path>
            </svg>
          </button>
        </div>
        <div className='ecomx-drawer-form'>
        <form onSubmit={handleEditProfile}>
            {/* User profile form inputs */}
            <div className='row'>
              <div className='input'>
                <input type='text' name='firstName' placeholder='First Name' value={profileData.firstName} onChange={handleProfileChange} />
              </div>
              <div className='input'>
                <input type='text' name='lastName' placeholder='Last Name' value={profileData.lastName} onChange={handleProfileChange} />
              </div>
            </div>
            <div className='input'>
              <input type='email' name='email' placeholder='Email' value={profileData.email} onChange={handleProfileChange} />
            </div>
            <div className='input'>
              <input type='text' name='phone_number' placeholder='Phone' value={profileData.phone_number} onChange={handleProfileChange} />
            </div>
            <button type='submit' className='submit-button'>Save Profile</button>
          </form>
        </div>
      </div>
      
      <div className='container col'>
      <div className='ecomx-category-navbar'>
          <ul className='ecomx-category-navbar-list'>
            <li
              className={`ecomx-category-navbar-list-item ${activeCategory === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveCategory('profile')}>
              Profile
            </li>
            <li
              className={`ecomx-category-navbar-list-item ${activeCategory === 'order' ? 'active' : ''}`}
              onClick={() => setActiveCategory('order')}>
              Order
            </li>
          </ul>
        </div>
        {activeCategory === 'profile'? (
        <div className='ecomx-profile'>
        <div className='ecomx-account-header'>
          <h1>Profile</h1>
        </div>
        <div className='ecomx-profile-wrapper'>
          <div className='ecomx-profile-container center row'>
            <div className='col'>
              <span className='ecomx-profile-info-title'>User Details</span>
              <span className='ecomx-profile-info'>{name}</span>
              <span className='ecomx-profile-info'>{email}</span>
              <span className='ecomx-profile-info'>{profileData.phone_number}.</span>
              <div>
                <button onClick={openProfileDrawer}>Edit</button>
              </div>
            </div>
            {address ? (
              <div className='col'>
              <span className='ecomx-profile-info-title'>Address</span>
              <span className='ecomx-profile-info'>{address.address1}</span>
              <span className='ecomx-profile-info'>{address.landmark}</span>
              <span className='ecomx-profile-info'>{address.address2}</span>
              <span className='ecomx-profile-info'>{address.state}</span>
              <span className='ecomx-profile-info'>{address.pincode}</span>
              <div className='row'>
                <button onClick={openDrawer}>Edit</button>
              </div>
            </div>
            ) : (
              <button className='col location-button' onClick={openDrawer}>
                <svg fill="none" focusable="false" width="24" height="24" className="icon icon--picto-address-pin" viewBox="0 0 24 24">
                  <path d="M14 2.27035C13.3656 2.09317 12.6942 2 12 2C7.54045 2 4.01918 5.8447 5.24704 11.1098C6.47491 16.375 12 22 12 22C12 22 17.5252 16.375 18.753 11.1098C18.841 10.7323 18.9046 10.362 18.9453 10" stroke="currentColor" strokeWidth="2"></path>
                  <path d="M14.5 9.37803C14.5 10.8636 13.3472 12.0061 12 12.0061C10.6528 12.0061 9.5 10.8636 9.5 9.37803C9.5 7.89244 10.6528 6.75 12 6.75C13.3472 6.75 14.5 7.89244 14.5 9.37803Z" stroke="currentColor" strokeWidth="2"></path>
                  <path d="M20 0V8M16 4H24" stroke="currentColor" strokeWidth="2"></path>
                </svg>
                <span>Add new address</span>
              </button>
            )}
          </div>
        </div>
        <button className='submit-button' onClick={handleLogout}>Logout</button>
      </div>
      ):
      (
        <Order/>
      )};
        
      </div>
    </div>
  );
}

export default Main;
