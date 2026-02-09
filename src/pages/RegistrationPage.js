import React from 'react'
import Main from '../components/register/Main'
import Header from '../components/Header'
import Footer from '../components/Footer'

function RegistrationPage() {
  return (
    <div>
        <Header/>
        <main className='main'>
            <Main/>
            <Footer/>
        </main>
    </div>
  )
}

export default RegistrationPage