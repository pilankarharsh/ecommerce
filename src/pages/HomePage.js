import React from 'react'
import Banner from '../components/home/Banner'
import Category from '../components/home/Category'
import Collection from '../components/home/Collection'
import NewArrival from '../components/home/NewArrival'
import Header from '../components/Header'
import Footer from '../components/Footer'

function HomePage() {
  return (
    <div>
      <Header/>
      <div className='main' role='main'>
        <Banner/>
        <Category/>
        <Collection/>
        <NewArrival/>
        <Footer/>
      </div>
    </div>
  )
}

export default HomePage