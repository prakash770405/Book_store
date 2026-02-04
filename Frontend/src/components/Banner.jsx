import React from 'react'
import banner from '../../public/Banner.jpg'

function Banner() {
    return (
        <>
            <div className="max-w-screen-2xl container mx-auto md:px-14 px-7 flex flex-col md:flex-row">
                <div className='order-2 md:order-1 w-full md:w-1/2 mt-12 md:mt-26'>
                    <div className='space-y-7'>
                        <h1 className='text-4xl font-bold'>Hello, Welcome here to learn something <span className='text-pink-500'>new everyday!!!</span></h1><br />
                        <p className='text-xl '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi deleniti velit adipisci reprehenderit,
                            eius molestias. Reprehenderit odio natus
                            placeat libero alias iusto officiis corrupti laborum. Nostrum reiciendis aspernatur deserunt quo?</p>
                    </div>
    
                    <label className="input validator w-full mt-4">
                        <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                            </g>
                        </svg>
                        <input type="email" placeholder="mail@site.com" required />
                    </label>
                    <br />
                    <button className="btn btn-active btn-secondary mt-4 ">Secondary</button>
                    <div className="validator-hint hidden">Enter valid email address</div>
                </div>
                <div className='order-1 w-full md:w-1/2'>
                <img src={banner} alt="" />
                </div>
            </div>
        </>
    )
}

export default Banner
