import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation } from "swiper/modules"
import 'swiper/css'

import { useEffect, useState } from "react"
import { useMediaQuery } from "react-responsive"

import { RiArrowLeftLongLine, RiArrowRightLongLine } from "@remixicon/react"

const shelfLifeData = [
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761985714/Harissa_Feta_pkyu3j.jpg',
        text: 'Lukas Volger for Heyday: Baked Harissa Lemon Chickpeas with Feta',
        bottom: '-bottom-30'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761985726/IMG_6168_mqup8p.jpg',
        text: 'Zesty Lemon Parmesan Noodle Soup',
        bottom: '-bottom-15'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761985738/Heyday_Salad-1_ddvftn.jpg',
        text: 'Crowded Kitchen for Heyday: Harissa Lemon Chickpea Chopped Salad',
        bottom: undefined
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761985749/rfirkser-heyday-tostadas-vertical_saionp.jpg',
        text: 'Heyday Before Payday: Enchilada Bean Tostadas With Charred Scallion Salsa',
        bottom: undefined
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761985766/rfirkser-heyday-curry-chickpea-sweetpots-vertical_gydx7v.jpg',
        text: 'Heyday Before Payday: Coconut Curry Chickpeas & Tender Sweet Potatoes',
        bottom: undefined
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761985771/rfirkser-vodka-beans-and-greens_1_nvnmcs.jpg',
        text: 'Rebecca Firkser for Heyday Canning: Vodka Beans & Greens With Garlic Bread',
        bottom: undefined
    },
]

const ShelfLife = () => {
    const isMobile = useMediaQuery({ query: "(max-width: 640px)" });
    const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
    const [itemCount, setItemCount] = useState(isMobile ? 1 : isTablet ? 3 : 4)
    const [arrowSize, setArrowSize] = useState(isTablet ? 30 : 50)
    

    useEffect(() => {
        setItemCount(isMobile ? 1 : isTablet ? 3 : 4);
        setArrowSize(isTablet ? 30 : 50)
    }, [isMobile, isTablet])


    return (
        <div className='py-10 lg:py-15 px-[5%] relative bg-[rgb(161,174,209)]'>
            <p className='text-3xl font-extrabold text-center tracking-wider text-main-green sm:text-4xl lg:text-6xl'>
                SHELF LIFE
            </p>
            <p className='text-xl font-semibold text-center tracking-wider text-main-green sm:text-2xl lg:text-3xl mt-5'>
                What we're dishing out
            </p>

            <div className="absolute top-11 left-0 right-0 flex items-center justify-center gap-50 sm:gap-70 lg:gap-120 lg:top-17">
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
                slidesPerView={itemCount}
                speed={1500}
                loop={true}
                spaceBetween={30}
                grabCursor={true}
                autoplay={{
                    delay: 3000
                }}
                navigation={{
                    nextEl: ".swiper-next",
                    prevEl: ".swiper-prev",
                }}
                className="mt-10 lg:mt-20">
                {shelfLifeData.map(data => (
                    <SwiperSlide key={data.text} className="relative">
                        <img src={data.img} alt={data.text} className="w-full aspect-3/4" />
                        <p className="mt-10 px-5 sm:px-0 text-xl sm:text-base lg:text-2xl font-semibold text-main-green lg:px-5">{data.text}</p>
                        <button className={`absolute ${data.bottom !== undefined ? `${data.bottom}` : 'bottom-25'} sm:bottom-25 lg:bottom-40 left-5 bg-main-red px-5 py-2 -rotate-3 font-bold text-main-white transition-opacity duration-200 hover:opacity-80 cursor-pointer`}>
                            RECIPES
                        </button>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default ShelfLife