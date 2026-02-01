import { Swiper, SwiperSlide } from 'swiper/react';
import { useEffect, useState } from 'react';

import { useMediaQuery } from 'react-responsive';

import 'swiper/css';

const dishImgs = [
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761725886/rfirkser-heyday-tostadas-vertical_2_1_d9513f63-5f7d-40c2-bbb5-312e8333903c_edjmdz.png',
        text: 'Whip up Enchilada Black Bean tostadas!',
        zIndex: 1,
        transformPorperties: '-rotate-25'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761725889/corn_chowder_rojsib.png',
        text: 'Enjoy a hot cup of chowder!',
        zIndex: 2,
        transformPorperties: 'mt-10'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761725896/grow_1_bwcybs.png',
        text: 'Create Tomato Alla Vodka spaghetti!',
        zIndex: 3,
        transformPorperties: '-rotate-15'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761725900/crowded_kitchen_harissa_lemon_chickpea_chopped_salad_1_w15p3i.png',
        text: 'Chop up a Harissa Lemon Chickpea salad!',
        zIndex: 4,
        transformPorperties: 'mt-10 rotate-15'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761725903/IMG_5649_2_i01d2c.png',
        text: 'Zhuzh up some lettuce wraps, presto pronto!',
        zIndex: 5,
        transformPorperties: 'rotate-15'
    },
    {
        img: 'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761728464/grilled_cheese_wy0sa8.png',
        text: 'Perchance a freshly-herbed tomato soup?',
        zIndex: 6,
        transformPorperties: '-rotate-10 mt-10'
    }

]

const DinnerPlan = () => {

    const isMobile = useMediaQuery({ query: "(max-width: 640px)" });
    const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
    const [itemCount, setItemCount] = useState(isMobile ? 2 : isTablet ? 3 : 6)
    const [isCentered, setIsCentered] = useState(true)  

    useEffect(() => {
        setItemCount(isMobile ? 2 : isTablet ? 3 : 6)
        setIsCentered(!isTablet || !isMobile ? false : true)
    }, [isMobile, isTablet])

    return (
        <div className='px-[5%] relative'>
            <div className='pt-20 pb-30 bg-main-green'>
                <p className='text-2xl font-extrabold text-center tracking-wider text-main-white sm:text-4xl lg:text-5xl'>
                    Tonight's Dinner Plan? <br className='hidden lg:block'/> Open This Can!
                </p>

                <Swiper
                    slidesPerView={itemCount}
                    spaceBetween={20}
                    grabCursor={!isTablet ? false : true}
                    centeredSlides={isCentered}
                    className="mt-28 overflow-visible!"
                >
                    {dishImgs.map(i => (
                        <SwiperSlide key={i.text} className='w-full'>
                            <div className={`p-3 bg-main-white inline-block relative ${i.transformPorperties} scale-130 lg:scale-140`}>
                                <img src={i.img} alt="Dish" className={`relative! ${i.zIndex} w-full mx-auto aspect-square lg:hover:z-50!`} />
                                <div className="mt-5">
                                    <p className='text-center font-semibold text-sm lg:text-base'>{i.text}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default DinnerPlan