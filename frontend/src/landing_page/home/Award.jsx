import React from 'react'

const Award = () => {
  return (
    <div className='container mt-5 mb-5'>
      <div className='row mt-5'>
        <div className='col'>
          <img src="media/images/largestBroker.svg"/>
        </div>

        <div className='col'>
          <h1 className='mt-3'>Largest Stock broker in India</h1>
          <p className='mb-4'>2+ million Zerodha clients contrubute to over 15% of all retail order volumes in Inida by trading and investing in:</p>
          <div className="row mb-3">
            <div className="col">
              <ul>
                <li><p>Future and Options</p></li>
                <li><p>Currency derivatives</p></li>
                <li><p>Commodity derivatives</p></li>
              </ul>
            </div>
            <div className="col">
              <ul>
                <li><p>Stocks and IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li>Bonds and Government</li>
              </ul>
            </div>
          </div>

          <img src='media/images/pressLogos.png' style={{width : "80%"}} />
        </div>
       
      </div>

    </div>
  )
}

export default Award