import React from 'react'
import list from '../../public/list.json'
function Freebook() {
    const Filterdata=list.filter((data)=>data.category==="Free");
    console.log(Filterdata);
  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-14 px-7  my-4'>
        <h3 className='font-bold'>Free Offered Courses Book</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
         Eligendi deleniti velit adipisci reprehenderit,adipisci reprehenderit, deserunt eius molestias. Reprehenderit </p>
      </div>
    </>
  )
}

export default Freebook
