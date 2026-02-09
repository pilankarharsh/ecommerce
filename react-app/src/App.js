import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './assests/styles/animation.css'
import './assests/styles/master.css'
import HomePage from './pages/HomePage';
import AccountPage from './pages/AccountPage'
import RecoverAccountPage from './pages/RecoverAccountPage'
import SearchPage from './pages/SearchPage'
import RegistrationPage from './pages/RegistrationPage';
import ProductPage from './pages/ProductPage'
function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<HomePage/>} />
        <Route path="/product/:productId" element={<ProductPage />} />
        <Route path="/account" element={<AccountPage/>} />
        <Route path='/account/recover' element={<RecoverAccountPage/>}/>
        <Route path="/search" element={<SearchPage/>} />
        <Route path='/register' element={<RegistrationPage/>}/>
      </Routes>
    </Router>
  )
}

export default App