import React from 'react'

const Hero = () => {
  return (
    <div className='container mt-5 mb-5 '>
      <div className="row border-bottom">
        <div className='mt-5 mb-5 text-center fs-5 text-muted'>
          <h1>Charges</h1>
          <p>List of all charges and taxes</p>
        </div>
        </div>
        <div className="row mt-5 ">
        <div className="col text-center">
          <img src="media/images/pricing0.svg" style={{width : "70%"}} />
          <h2>Free equity delivery</h2>
          <p className='text-muted px-2 mt-4'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className="col text-center">
          <img src="media/images/intradayTrades.svg" style={{width : "70%"}} />
          <h2>Intraday and F&O trades</h2>
          <p className='text-muted px-2 mt-4'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className="col text-center">
          <img src="media/images/pricingMF.svg" style={{width : "70%"}} />
          <h2>Free equity delivery</h2>
          <p className='text-muted px-2 mt-4'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>
  )
}

export default Hero