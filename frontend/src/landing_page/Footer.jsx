import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-body-tertiary border-top'>
    <div className='container mt-5 px-5'>
      
      <div className="row mb-5 mt-5">

        <div className="col">
          <img src="media/images/logo.svg" style={{width:"50%"}}/>
          <p style={{fontSize: "10px"}} className='py-3'>&copy; 2010 - 2026, Zerodha Broking Ltd. All rights reserved.</p>
          <div className="container d-flex gap-3 fs-5 text-muted">
            <i class="fa-brands fa-twitter"></i>
            <i class="fa-brands fa-facebook"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-linkedin"></i>
            <i class="fa-brands fa-telegram"></i>
          </div>
        </div>
        <div className="col">
          <p>Company</p>
          <a href="#">Open demat account</a><br/>
          <a href="#">Minor demat account</a><br/>
          <a href="#">NRI demat account</a><br/>
          <a href="#">HUF demat account</a><br/>
          <a href="#">Commodity</a><br/>
          <a href="#">Dematerialisation</a><br/>
          <a href="#">Fund transfer</a><br/>
          <a href="#">MTF</a><br/>
        </div>
        <div className="col">
          <p>Support</p>
          <ul>
          <li>Contact</li>
          <li>Support portal</li>
          <li>Z-Connect blog</li>
          <li>list of charges</li>
          <li>Downloads & resources</li>
          </ul>
        </div>
        <div className="col">
          <p>Account</p>
          <ul>
          <li>Open an Account</li>
          <li>Fund transfer</li>
          <li>60 day challenge</li>
          </ul>
        </div>
      </div>
      <div className='text-muted mt-5' style={{fontSize : "13px"}}>
        <p>Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.: IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

        <p >Procedure to file a complaint on SEBI SCORES/SMARTODR: Register on SCORES portal & SMARTOD  Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effecti  Communication, Speedy redressal of grievances</p>

        <p>Smart Online Dispute Resolution | Grievances Redressal Mechanism | Project Jagrook by SEBI
        Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

        <p>Attention investors: 1 Stock brokers can accept securities as margins from clients only   way of pledge in the depository system w.e.f September 01, 2020. 2 Update your e-mail and phone number with your sto  broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to crea  pledge. 3 Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>
        <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
        </div>
      
    </div>
    </footer>
  )
}

export default Footer