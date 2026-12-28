import React from 'react'

const Stats = () => {
  return (
    <div className='container mt-5 p-5 mb-5'>
      <div className="row p-5">

        <div className="col-4 mt-5">
          <h3 className='mb-5'>Trust with confidence</h3>
          <div className="mt-5">
            <h5>Customer-first always</h5>
            <p className='text-muted'>That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
          </div>

          <div className="mt-5">
            <h5>No spam or gimmicks</h5>
            <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a href='#' className='text-decoration-none'>Our philosophies</a>.</p>
          </div>

          <div className="mt-5">
            <h5>The Zerodha universe</h5>
            <p className='text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
          </div>

          <div className="mt-5">
            <h5>Do better with money</h5>
            <p className='text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
          </div>

        </div>

        <div className="col mt-5">
          <img src='media/images/ecosystem.png' style={{width: "90%"}} className='mx-5'/>
          <div className='p-4 mx-5 text-center'>
            <a className='mx-5 text-decoration-none' href="#">Explore our products <i class='fa fa-long-arrow-right' aria-hidden="true"></i></a>
            <a className='mx-5 text-decoration-none' href='#'>Try Kite demo<i class='fa fa-long-arrow-right' aria-hidden="true"></i></a>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Stats