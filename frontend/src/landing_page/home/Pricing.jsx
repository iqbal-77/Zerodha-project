import React from 'react'

const Pricing = () => {
  return (
    <div className='container p-5'>
      <div className="row p-5">
        <div className="col-4">
          <h3 className='mb-5'>Unbeatable pricing</h3>
          <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <a className='text-decoration-none' href='#'>See pricing <i class='fa fa-long-arrow-right' aria-hidden="true"></i></a>
        </div>
        <div className="col-2"></div>

        <div className="col-6">

          <div className="row text-center">
            <div className="col p-5 border">
              <h2 className='mb-3'>₹0</h2>
              <p>Free equity delivery and direct mutual funds</p>
          </div>
          <div className="col p-5 border">
            <h2 className='mb-3'>₹20</h2>
              <p>Intraday andF&O</p>
          </div>
          </div>

         
        </div>
      </div>
    </div>
  )
}

export default Pricing