import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const Footer = () => {
    return (
        // Footer
        <footer className='bg-[#1c2736] text-white px-6 py-10'>
            <div className='max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10'>

                {/* column one */}

                <div>
                    <h2 className="text-2xl font-bold mb-3">
                        <span className="text-green-400">CRICK</span>
                        <span className="text-yellow-400">PLAYZ</span>
                    </h2>
                    <p className="text-gray-300 text-sm leading-6">
                        India's premier box cricket destination where passion meets professionalism.
                        Experience cricket like never before.
                    </p>
                    {/* social media icons */}

                    <div className="flex gap-3 mt-4">
                        <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white">
                            <FaInstagram size={18} />
                        </div>

                        <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white">
                            <FaFacebook size={18} />
                        </div>

                        <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white">
                            <FaTwitter size={18} />
                        </div>

                        <div className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white">
                            <FaYoutube size={18} />
                        </div>
                    </div>
                </div>

                {/* column 2 - useFull links */}
                <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href=""> About Us</a></li>
            <li><a href="">Facilities</a></li>
            <li><a href="">Book Now</a></li>
            <li><a href="">Contact</a> </li>
            <li><a href="">Gallery</a> </li>
            <li><a href="">Tournaments</a> </li>
          </ul>
        </div>
         {/* Column 3 - Providing services*/}
        <div>
          <h3 className="text-xl font-semibold mb-3">Our Services</h3>
          <ul className="space-y-2 text-gray-300">
            <li className='cursor-pointer'>Box Cricket</li>
            <li className='cursor-pointer'>Equipment Rental</li>
            <li className='cursor-pointer'>Tournament Hosting</li>
            <li className='cursor-pointer'>Corporate Events</li>
            <li className='cursor-pointer'>Birthday Parties</li>
            <li className='cursor-pointer'>Coaching</li>
          </ul>
        </div>
            
            {/* column 4- contact information */}
              <div>
          <h3 className="text-xl font-semibold mb-3">Contact Info</h3>

          <p className="text-gray-300 mb-2">
            📍 123 Cricket Avenue, Sector 15, New Delhi - 110025
          </p>

          <p className="text-gray-300 mb-2">
            📞 +91 98765 43210 <br />
            +91 87654 32109
          </p>

          <p className="text-gray-300 mb-2">
            ✉️ info@howzzat.com
          </p>

          <p className="text-gray-300">
            🕒 Open 24/7
          </p>
        </div>
            </div>
        </footer>
    )
}

export default Footer