import React from "react";

const Universe = () => {
  return (
    <div className="container mt-5">
      <div className="row p-5 ">
        <div className="text-center">
          <h2>The Zerodha Universe</h2>
          <p>
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>

        <div className="col-4 mt-5 px-5 text-center">
          <img src="media/images/zerodhaFundhouse.png" style={{height: "55px"}}/>
          <p className="text-small text-muted p-3">
            Our asset management venturethat is creating simple and transparent
            indexfunds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5 px-5 text-center">
          <img src="media/images/sensibullLogo.svg" style={{height: "35px"}}/>
          <p className="text-small text-muted p-3">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 mt-5 px-5 text-center">
          <img src="media/images/goldenpiLogo.png" style={{height: "55px"}}/>
          <p className="text-small text-muted p-3">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        <div className="col-4 mt-5 px-5 text-center">
          <img src="media/images/smallcaseLogo.png" style={{height: "55px"}} />
          <p className="text-small text-muted p-3">
            Our asset management venturethat is creating simple and transparent
            indexfunds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 mt-5 px-5 text-center">
          <img src="media/images/streakLogo.png" style={{height: "55px"}}/>
          <p className="text-small text-muted p-3">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 mt-5 px-5 text-center">
          <img src="media/images/dittoLogo.png" style={{height: "55px"}} />
          <p className="text-small text-muted p-3">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
       <button className='p-3 rounded text-white bg-primary border-0 fs-5 mb-5 mt-5' style={{width : "20%", margin: "0 auto"}}>Sign up for free</button>
      </div>
    </div>
  );
};

export default Universe;
