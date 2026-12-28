import React from 'react'

const Team = () => {
  return (
    <div className='container mb-5'>
      <div className="row text-center">
        <h2 className='mb-5'>People</h2>
      </div>
      <div className="row">
        <div className="col-1"></div>
        <div className="col text-center">
          <img src="media/images/nithinKamath.jpg" style={{width:"50%", borderRadius :'50%'}}/>
          <h3 className='p-3 fs-4'>Nithin Kamath</h3>
          <p>Founder, CEO</p>
        </div>
        <div className="col" style={{lineHeight : "1.5"}}>
          <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
          <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
          <p>Playing basketball is his zen.</p>
          <p>Connect on <a className='text-decoration-none' href='#'>Homepage</a> / <a className='text-decoration-none' href='#'>TradingQnA</a> / <a  className='text-decoration-none' href='#'>Twitter</a></p>
        </div>
        <div className="col-1"></div>
      </div>
    </div>
  )
}

export default Team