import React from "react";

const RightSection = ({
  imageUrl,
  productName,
  productDescription,
  learnMore,
}) => {
  return (
    <div className="container">
      <div className="row ">
        <div className="col-1"></div>
        <div className="col mt-5 py-5">
          <h2 className="text-muted fs-3 mt-5 py-3">{productName}</h2>
          <p style={{ lineHeight: "1.8" }} className="mb-4">
            {productDescription}
          </p>
          <div>
            <a href={learnMore} className="text-decoration-none">
              Learn more
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
        <div className="col-1"></div>
        <div className="col-6">
          <img src={imageUrl} />
        </div>
        <div className="col-1"></div>
      </div>
    </div>
  );
};

export default RightSection;
