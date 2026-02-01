import React from 'react'

const Hero = () => {
  return (
    <div className="min-h-[50vh] bg-cover bg-center bg-no-repeat relative space-y-10 pt-[20vh] pb-10 px-[5%]"
      style={{
        backgroundImage:
          "url('https://res.cloudinary.com/dwwy3zuqg/image/upload/q_auto,f_auto/v1761189600/Corn_Chowder_Horizontal_Tablescape_1_1_nscj20.png')",
      }}>
      <div className='space-y-3 text-main-green text-6xl sm:text-7xl xl:text-8xl font-extrabold'>
        <span className='inline-block pl-1 pr-5 pt-3 bg-main-yellow'>Hey,</span><br />
        <span className='inline-block pl-1 pr-5 pt-3 bg-main-yellow'>Dinner’s</span><br />
        <span className='inline-block pl-1 pr-5 pt-3 bg-main-yellow'>Almost</span><br />
        <span className='inline-block pl-1 pr-5 pt-3 bg-main-yellow'>Ready!</span>
      </div>

      <button className='bg-main-red px-5 py-3 font-bold text-main-white shadow-[-8px_-8px_0px_#fffdeb] hover:shadow-none hover:-translate-x-2 hover:-translate-y-2 transition-all duration-200 cursor-pointer'>
        STOCK YOUR PANTRY
      </button>
    </div>
  )
}

export default Hero