import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"

import "swiper/css"
import { useEffect, useState } from "react"
import { useMediaQuery } from "react-responsive"

import { RiArrowLeftLongLine, RiArrowRightLongLine } from "@remixicon/react"

const swiperImgSoup = [
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714014/corn-chowder_bhyyba.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714225/hover-corn-chowder_xi13sf.jpg',
        hoverImgColor: 'bg-main-red',
        info: 'A fully plant-based chowder packed with suuuuper sweet yellow corn, Yukon Gold potatoes, and a hint of zesty lime. It’s creamy, coconutty, and delightfully corny!'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714055/lemon-parm_xoc2ga.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714248/hover-lemon-parm_jxk0ft.jpg',
        hoverImgColor: 'bg-main-yellow',
        info: 'A noodle soup that’s creamy, rich, and oh-so-zesty! Curly noodles and cherry tomatoes mingle in broth made from parmesan, ricotta, lemon, and roasted fennel.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714080/sweet-potato-chili_ojgrnt.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714287/hover-sweet-potato_yiz6gn.jpg',
        hoverImgColor: 'bg-main-green',
        info: 'A roasty toasty veggie chili that tastes like it was cooked over a campfire! Packed with sweet potatoes, corn, red bell peppers, and re-roasted green chiles.'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714104/tomato-soup_tweiqi.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714292/hover-tomato_da87zk.jpg',
        hoverImgColor: 'bg-main-red',
        info: 'We’ll be honest… there’s no intact grilled cheese sandwich inside this can. There is, however, the *essence* of grilled cheese: sharp cheddar and buttery sourdough pureed with classic creamy tomato soup. Perfectly cheesy, tomatoey, and toasty!'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714136/lentil-stew_sw0pcc.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714407/hover-lentil-stew_djvxw3.jpg',
        hoverImgColor: 'bg-main-yellow',
        info: 'Lentils are simmered until deliciously tender with Diaspora Co. spices, sweet coconut milk, and golden butternut squash. Perfectly warming and nourishing, like a hug in a bowl!'
    },
    {
        mainImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714146/mole-chili_le9mi5.png',
        hoverImg: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761714333/hover-mole-chili_ehl93k.jpg',
        hoverImgColor: 'bg-main-green',
        info: 'The flavors of Mexican mole take center stage in this veggie chili with a warming blend of chocolate, chili, tomatillos, cinnamon, and clove.'
    }
]


const Soups = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 640px)" });
    const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
    const [itemCount, setItemCount] = useState(isMobile ? 1 : isTablet ? 2 : 3)
    const [arrowSize, setArrowSize] = useState(isTablet ? 30 : 50)

    useEffect(() => {
        setItemCount(isMobile ? 1 : isTablet ? 2 : 3);
        setArrowSize(isTablet ? 30 : 50)
    }, [isMobile, isTablet])
    
    return (
        <div className='py-10 lg:py-20 px-[5%] relative'>
            <p className='text-3xl font-extrabold text-center tracking-wider text-main-green sm:text-4xl lg:text-5xl'>
                MEET OUR SOUPS
            </p>

            <div className="absolute top-25 lg:top-20 left-0 right-0 flex items-center justify-center gap-10 lg:gap-150">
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
                {swiperImgSoup.map((img, index) => (
                    <SwiperSlide key={index} className="relative group">
                        {({isActive}) => (
                            <>
                                <img
                                    src={img.mainImg}
                                    alt={`swiper image ${index + 1}`}
                                    className={`aspect-auto mx-auto w-[200px] lg:w-full lg:max-w-xs ${isActive ? 'scale-100' : 'scale-70'} transition-transform duration-300`}
                                />

                                <div className={`hidden ${isActive ? 'lg:block' : 'hidden'} absolute top-1/2  p-3 -rotate-25 ${img.hoverImgColor} opacity-0 group-hover:opacity-100 group-hover:-translate-y-1/2 transition-all duration-300`}>
                                    <img src={img.hoverImg} alt="hover img" className="w-15 aspect-auto" />
                                </div>

                                <div className={`${isActive ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-10 '} transition-all duration-300`}>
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

export default Soups