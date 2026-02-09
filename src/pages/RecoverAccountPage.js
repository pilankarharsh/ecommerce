import React from 'react'
import Header from '../components/Header'
import Main from '../components/recoverAccount/Main'
import Footer from '../components/Footer'

function RecoverAccountPage() {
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

export default RecoverAccountPage