import React from 'react'
import HeroSection from '../sections/HeroSection'
import BookingSection from '../sections/BookingSection'
import Facilities from '../sections/Facilities'
import AboutSection from '../sections/AboutSection'
import ContactUs from '../sections/ContactUs'

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <BookingSection/>
      <Facilities/>
      <AboutSection/>
      <ContactUs/>
    </div>
  )
}

export default Home