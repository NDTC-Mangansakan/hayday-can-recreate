import { RiRemixLine } from "@remixicon/react"
import { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import logo from '../assets/HEYDAY.svg'

const footerLinks = [
    'SHOP', 'ABOUT', 'FAQS', 'PRESS', 'WHOLESALE', 'STORE LOCATOR', 'BLOG', 'INSTAGRAM', 'TIKTOK'
]

const Footer = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 640px)" });
    const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
    const [sizeCheck, setSizeCheck] = useState(isMobile ? 50 : isTablet ? 100 : 130)

    useEffect(() => {
        setSizeCheck(isMobile ? 50 : isTablet ? 100 : 150);
    }, [isMobile, isTablet])


    return (
        <footer className='py-10 px-[5%] lg:py-15 bg-main-yellow'>

            <div className="flex flex-col lg:flex-row lg:items-start lg:gap-10">

                <div className="flex flex-col mx-auto lg:mx-0 gap-10 lg:w-2/3">
                    <div className="flex items-center gap-3">
                        <span className="text-main-green self-start">
                            <RiRemixLine size={sizeCheck} />
                        </span>
                        <div className="space-y-3">
                            <p className="text-main-green font-semibold sm:text-2xl lg:text-3xl">
                                Shelfies, pantry pick-me-ups and <br className="hidden sm:block" />weeknight dinner inspo in your inbox
                            </p>
                            <input type="email" className="w-full max-w-xs bg-main-white text-main-green placeholder:text-main-green placeholder:font-bold sm:placeholder:text-xl px-2 outline-none py-3 sm:py-5" placeholder="Your Email" />
                            <p className="text-main-green text-xs sm:text-base">
                                Say hey at shaqerzz.prog@gmail.com
                            </p>
                        </div>
                    </div>
                    <div className="lg:w-1/2"></div>
                </div>

                <div className="grid grid-cols-2 text-main-green font-bold gap-y-3 sm:text-lg lg:w-1/3">
                    {footerLinks.map(link => (
                        <a href={`#${link}`} className="text-center lg:text-start">{link}</a>
                    ))}
                </div>
            </div>

            <div className="mt-10">
                <img src={logo} alt="logo" className="w-full" />
            </div>
        </footer>
    )
}

export default Footer