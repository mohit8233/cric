import React from 'react'

const HeroSection = () => {
  return (
    <>
     <section className='relative w-full h-[100vh] flex items-center justify-center overflow-hidden ' id='home'>
         {/* background image container */}
       <div className="absolute inset-0">
        
        <img src="https://img.magnific.com/free-photo/cricket-equipment-digital-art_23-2151761264.jpg?semt=ais_hybrid&w=740&q=80" alt=""  
         className="w-full h-full object-cover"/>
         <div className='absolute inset-0 bg-black/60'></div>
       </div>

       <div className='relative z-10 text-center px-4 max-w-4xl'>
           <h1 className='text-white font-bold leading-tight text-3xl sm:text-4xl lg:text-6xl md:text-5xl'>
            Experience the Ultimate{" "}
            <span className='text-green-400'>Multi-Sport</span> 
            Adventure
           </h1>
            <p className="mt-4 text-gray-200 text-sm sm:text-base md:text-lg">
          Cricket • Football • Premium Facilities • Professional Experience
        </p>
         
         <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
          
          {/* Primary Button */}
          <button className="bg-green-500 hover:bg-green-600 transition px-6 py-3 rounded-lg text-white font-semibold w-full sm:w-auto">
            ▶ Book Your Game
          </button>

          {/* Secondary Button */}
          <button className="border border-white/70 hover:bg-white hover:text-black transition px-6 py-3 rounded-lg text-white font-semibold w-full sm:w-auto">
            👁 Virtual Tour
          </button>
        </div>
       </div>
     </section>
     
    </>
  )
}

export default HeroSection