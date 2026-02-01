import { RiCloseFill, RiMenuFill, RiShoppingCartFill } from '@remixicon/react';
import { useEffect, useState } from 'react';

const navLinks = [
    {
        name: 'ABOUT',
        link: '#about',
    },
    {
        name: 'BLOG',
        link: '#blog',
    },
    {
        name: 'STORE LOCATOR',
        link: '#stlo',
    }
]

const Navbar = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isAtTop, setIsAtTop] = useState(true);
    const [openNav, setOpenNav] = useState(false);

    // 👇 Handle scroll show/hide + color change
    useEffect(() => {
        const handleScroll = () => {
            const currentScroll = window.scrollY;

            // Hide on scroll down, show on scroll up
            if (currentScroll > lastScrollY) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            // Detect if at top
            setIsAtTop(currentScroll <= 0);

            setLastScrollY(currentScroll);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    // 👇 Lock/unlock scrolling when nav opens/closes
    useEffect(() => {
        if (openNav) {
            document.body.style.overflow = 'hidden'; // disable scroll
        } else {
            document.body.style.overflow = 'auto'; // enable scroll
        }

        // cleanup (in case component unmounts)
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [openNav]);

    const handleNavClick = () => {
        setOpenNav(!openNav);
    };

    const handleNavContentColorChange = () => {
        if(isAtTop){
            return 'text-main-white bg-transparent';
        }
        else{
            if(openNav){
                return 'text-main-white bg-transparent';
            }
            else{
                return 'text-main-green bg-main-white';
            }
        }
    }

    return (
        <nav
            className={`fixed top-0 left-0 w-full py-3 ${isVisible ? 'translate-y-0' : '-translate-y-full'
                } transition-transform duration-300 z-50 flex items-center justify-between px-[5%] ${handleNavContentColorChange()} ${isAtTop && 'border-b-2 border-main-white'}`}
        >
            <div className="lg:hidden cursor-pointer z-100" onClick={handleNavClick}>
                {openNav ? <RiCloseFill size={30} /> : <RiMenuFill size={30} />}
            </div>

            <div className="hidden lg:flex items-center gap-10 lg:w-1/3">
                <a href="#shop" className='font-extrabold transition-colors duration-200 hover:text-green-900 hidden lg:block'>
                    SHOP
                </a>
                <a href="#about" className='font-extrabold transition-colors duration-200 hover:text-green-900 hidden lg:block'>
                    ABOUT
                </a>
                <a href="#blog" className='font-extrabold transition-colors duration-200 hover:text-green-900 hidden lg:block'>
                    BLOG
                </a>
            </div>

            <div className="cursor-pointer z-100 text-center lg:w-1/3">
                <a
                    href="#"
                    className="inline-block font-extrabold text-3xl lg:text-4xl text-center transition-colors duration-200 hover:text-green-900"
                >
                    HEYDAY <br /> CANNINGS
                </a>
            </div>

            <div className="lg:flex items-center justify-end gap-10 cursor-pointer z-100 lg:w-1/3">
                <a href="#stlo" className='font-extrabold transition-colors duration-200 hover:text-green-900 hidden lg:block'>
                    STORE LOCATOR
                </a>
                <a href="#acc" className='font-extrabold transition-colors duration-200 hover:text-green-900 hidden lg:block'>
                    ACCOUNT
                </a>
                <a href="#cart" className='transition-colors duration-200 hover:text-green-900'>
                    <RiShoppingCartFill size={30} />
                </a>
            </div>

            {/* NAVIGATION MENU for below lg screens*/}
            <div
                id="navigation"
                className={`fixed top-0 left-0 w-full h-screen bg-main-red transition-transform duration-300 pt-[13vh] flex flex-col lg:hidden ${openNav ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                {navLinks.map((link, i) => (
                    <a key={link.name} href={link.link} className='text-6xl font-extrabold text-main-white pt-10 pb-2 border-y border-main-white px-[5%]'>
                        {link.name}
                    </a>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
