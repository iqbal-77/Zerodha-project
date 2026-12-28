import React from 'react'
import Hero from './Hero.jsx'
import Award from './Award.jsx'
import Pricing from './Pricing.jsx'
import Education from './Education.jsx'
import Stats from './Stats.jsx'
import OpenAccount from '../OpenAccount.jsx'

const HomePage = () => {
  return (
    <>
    <Hero/>
    <Award/>
    <Stats/>
    <Pricing/>
    <Education/>
    <OpenAccount/>
    </>
  )
}

export default HomePage