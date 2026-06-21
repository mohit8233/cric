import  { useState } from 'react'

const Header = () => {
    const [open, setOpen ] = useState(false);
    return (
        <>
            <nav className='w-full shadow-md bg-white px-4 py-3'>
                <div className='max-w-7xl mx-auto flex items-center justify-between'>

                    {/* logo */}
                    <div className='text-2xl font-bold'>
                        <span className='text-green-300'>CRICK</span>
                        <span className='text-yellow-400'>PLAYZ</span>
                    </div>

                    <ul className='hidden md:flex items-center gap-16 text-gray-400 font-medium'>

                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#home">Home</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#book">Book</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#facilities">Facilities</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#about">About</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#contact">Contact</a>

                        </li>
                    </ul>

                    <button
                        className="md:hidden text-2xl"
                        onClick={() => setOpen(!open)}
                    >
                        ☰
                    </button>

                </div>

                {open && (
                    <ul className='md:hidden mt-3 flex flex-col gap-3 text-gray-700 font-medium'>
                       <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#home">Home</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#book">Book</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#facilities">Facilities</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#about">About</a>

                        </li>
                        <li className='hover:text-green-400 cursor-pointer'>
                            <a href="#contact">Contact</a>

                        </li>
                    </ul>
                )}
            </nav>
        </>
    )
}

export default Header;