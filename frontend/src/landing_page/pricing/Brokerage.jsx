import React from 'react'

const Brokerage = () => {
  return (
    <div className='container mt-5'>
      <div className="row  border-top mt-5 p-4">
        <div className="col-8 p-4">
          <p className='fs-4 text-center'><a href='#' className='text-decoration-none'>Brokerage caluclator</a></p>
          <ul className='small text-muted' style={{lineHeight : "2.3"}}>
            <li >Call & trade: Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.</li>
            <li >Pledging charges: ₹30 + GST per pledge request per ISIN.</li>
            <li >Corporate action order charges: ₹20 plus GST will be charged for OFS / buyback / takeover orders placed through Console.</li>
            <li >Physical CMR request: First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</li>
            <li >Payment gateway charges: ₹9 + GST (Not levied on transfers done via UPI)</li>
            <li >Delayed Payment Charges: Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account.</li>
          </ul>
        </div>
        <div className="col-4 p-4">
          <p className='fs-4 text-center'><a href='#' className='text-decoration-none'>List of charges</a></p>
        </div>
      </div>
    </div>
  )
}

export default Brokerage