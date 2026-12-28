import React from 'react'

const LeftSection = ({imageUrl, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}) => {
  return (
    <div className='container mt-5'>
      <div className="row p-5">
        <div className="col">
          <img src={imageUrl} />
        </div>
        <div className="col p-5 mx-5">
          <h2 className='text-muted fs-3 mt-5 py-2'>{productName}</h2>
          <p style={{lineHeight:"1.8"}} className='mb-4'>{productDescription}</p>
          <div>
            <a href={tryDemo} className='text-decoration-none' >
            Try Demo <i class='fa fa-long-arrow-right' aria-hidden="true"></i></a>
          <a href={learnMore} className='text-decoration-none mx-4'>
            Learn More <i class='fa fa-long-arrow-right' aria-hidden="true"></i></a>
          </div>
          <div className="mt-3">
            <a href={googlePlay} ><img src="media/images/googlePlayBadge.svg"/></a>
          <a href={appStore}><img src="media/images/appstoreBadge.svg"  className=' mx-3' /></a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LeftSection