import React from 'react'

const Hero = () => {
  return (
    <section className='container-fluid' id='supportHero'>
      <div className="p-5" id='supportWrapper'>
        <h4>Support Portal</h4>
        <a href='#' id='supportLink'>Track Tickets</a>
      </div>
       
      <div className="row p-5" id='supportWrapper'>
        <div className="col-6">
          <h3>Search for an answer or browse help topics to create a ticket</h3>
          <input placeholder='Eg: how do i activate F&O, why is my order getting rejected..' 
          className='p-4 mt-3 mb-3' 
          style={{width: "90%", borderRadius: "10px", border : "none"}}
          />
          <br/>
          <a href='#' id='supportLink'>Track account opening</a> 
          <a href='#' id='supportLink'>Track segment activation</a>
          <a href='#' id='supportLink'>Intraday</a>
          <a href='#' id='supportLink'>margins</a>
          <a href='#' id='supportLink'>Kite user manual</a>
        </div>
        <div className="col-2"></div>
        <div className="col">
          <h3 >Featured</h3>
          <ol>
            <li className='p-2'><a href='#' id='supportLink'>Current Takeovers and Delisting - January 2024</a></li>
            <li className='p-2'><a href='#' id='supportLink'>Latest Intrady leverages - MIS & CO</a></li>
          </ol>
        </div>

      </div>


    </section>
  )
}

export default Hero