import React from 'react'
import {Bookmark} from 'lucide-react'


function Card({img,company,postedTime,title,tags,price,location}){
  return (
    <>

      <div className='card'>
        {/* Top */}
        <div className="top">
          <img src={img} alt="" />
          <button>Save <Bookmark /></button>
        </div>
        {/*Center */}
        <div className="center">
          <h3>{company} <span>{postedTime}</span></h3>
          <h2>{title}</h2>
          <div className='tag'>
            {
                tags.map((tag,i)=>
                (
                    <h4 className="role" key={i}>{tag}</h4>
                ))
            }
          </div>
        </div>
        {/* Bottom */}
        <div className="bottom">
          <div>
                <h3>{price}</h3>
                <p>{location}</p>
          </div>
          <button>Apply Now</button>
          </div>
      </div>
    </>
  )
}

export default Card
