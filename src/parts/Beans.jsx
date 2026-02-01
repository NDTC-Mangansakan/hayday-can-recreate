import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"

import "swiper/css"
import { useEffect, useState } from "react"
import { useMediaQuery } from "react-responsive"

import { RiArrowLeftLongLine, RiArrowRightLongLine } from "@remixicon/react"

const swiperImgBeans = [
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785441/can-tomato_1e3921a5-f4b7-4192-bb0a-110adf7674db_znejyk.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785470/TAV-hover_l7igsv.jpg',
        hoverImgColor: 'bg-main-red',
        info: 'These buttery cannellini beans are simmered in a supremely creamy (and sneakily vegan, even Nonna won’t know the difference!) tomato vodka sauce accented with garlic and a hint of crushed red pepper.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785476/can-coconut_c6db1a79-14ba-48a7-bf7e-df6bdbb02b5a_oqu3od.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785502/CCC-hover_lu1fn4.jpg',
        hoverImgColor: 'bg-main-yellow',
        info: 'This chickpea recipe is a nod to delectable Malaysian curries, featuring heaps of aromatic ginger, galangal, lemongrass, and warm spices, plus coconut milk and Makrut lime.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785507/can-harissa_b8aafc04-fb1d-4f81-8325-fbecf7bbfd65_hy9c1e.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785519/HL-hover_xiywvd.jpg',
        hoverImgColor: 'bg-main-green',
        info: 'These chickpeas are zhuzhed up with harissa paste, a big squeeze of lemon, and a blend of toasty spices to create a sauce that is warm and smoky with a just-right citrusy zip.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785546/can-enchilada_7e8fbe03-34c6-49cd-afbc-53d6e4866270_dr1uvk.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785565/EBB-hover_zyzkim.jpg',
        hoverImgColor: 'bg-main-red',
        info: 'These full-of-spice-but-not-spicy black beans get their savory flavor from a blend of dried chilis, tomato paste, apple cider vinegar, and spices. Perfect for making veggie enchiladas and so much more.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785579/can-kimchi_12ff69cf-0213-4cbf-be81-114ad67baa2a_ktwskl.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785592/KS-hover_bjt5m2.jpg',
        hoverImgColor: 'bg-main-yellow',
        info: 'These black beans are simmered with the bold, tangy, and umami-rich flavors of kimchi, garlic, ginger, and a touch of sesame oil for a Korean-inspired twist.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785609/can-apricot_3266563e-7235-4c3b-b60c-2e6364e2c973_aqvzhv.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761785615/AG-hover_fb6rti.jpg',
        hoverImgColor: 'bg-main-green',
        info: 'These fruity, jammy navy beans are our take on a classic. The tangy combo of peak-season apricot, apple cider vinegar, and savory spices come together like a ray of sunshine in a can.'
    }
]


const Beans = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 640px)" });
    const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
    const [itemCount, setItemCount] = useState(isMobile ? 1 : isTablet ? 2 : 3)
    const [arrowSize, setArrowSize] = useState(isTablet ? 30  : 50)

    useEffect(() => {
        setItemCount(isMobile ? 1 : isTablet ? 2 : 3);
        setArrowSize(isTablet ? 30 : 50)
    }, [isMobile, isTablet])

    return (
        <div className='py-10 lg:py-20 px-[5%] relative'>
            <p className='text-3xl font-extrabold text-center tracking-wider text-main-green sm:text-4xl lg:text-5xl'>
                MEET OUR BEANS
            </p>

            <div className="absolute top-25 lg:top-21 left-0 right-0 flex items-center justify-center gap-10 lg:gap-150">
                <button
                    className="swiper-prev cursor-pointer text-main-green"
                >
                    <RiArrowLeftLongLine size={arrowSize} />
                </button>
                <button
                    className="swiper-next cursor-pointer text-main-green"
                >
                    <RiArrowRightLongLine size={arrowSize} />
                </button>
            </div>

            <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={40}
                slidesPerView={itemCount}
                loop={true}
                centeredSlides={true}
                initialSlide={2}
                grabCursor={true}
                autoplay={{
                    delay: 3000, // 3 seconds
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                navigation={{
                    nextEl: ".swiper-next",
                    prevEl: ".swiper-prev",
                }}
                className="mt-20 lg:mt-10"
            >
                {swiperImgBeans.map((img, index) => (
                    <SwiperSlide key={index} className="relative group">
                        {({ isActive }) => (
                            <>
                                <img
                                    src={img.mainImg}
                                    alt={`swiper image ${index + 1}`}
                                    className={` aspect-auto mx-auto ${isActive ? 'scale-100' : 'scale-70'} w-[200px] lg:w-full lg:max-w-xs transition-transform duration-300`}
                                />

                                <div className={`hidden ${isActive? 'lg:block' : 'hidden'} absolute top-1/2  p-3 -rotate-25 ${img.hoverImgColor} opacity-0 group-hover:opacity-100 group-hover:-translate-y-1/2 transition-all duration-300`}>
                                    <img src={img.hoverImg} alt="hover img" className="w-15 aspect-auto" />
                                </div>

                                <div className={`${isActive ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-10'} transition-all duration-300 `}>
                                    <p className={`relative mt-5 text-center px-5 sm:text-lg lg:text-xl`}>
                                        {img.info}
                                    </p>

                                    <div className="mt-5 flex justify-center">
                                        <a href="#" className="text-main-red font-semibold border-b-3 border-main-red lg:text-xl">SHOP NOW</a>
                                    </div>
                                </div>
                            </>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>


        </div>
    )
}

export default Beans