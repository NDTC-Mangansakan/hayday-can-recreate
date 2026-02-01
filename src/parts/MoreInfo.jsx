import React from 'react'

const MoreInfo = () => {
    return (
        <div className='px-[5%]'>
            <div className="py-10 space-y-10 lg:py-15 bg-main-red text-main-white">

                <div className="flex flex-col gap-10 px-5 lg:flex-row">
                    <div className="flex justify-center lg:w-3/5">
                        <div className="p-3 inline-block mx-auto bg-main-white">
                            <img src="https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761786873/yes-we-can-v2_sjxeve.jpg"
                                alt="image" className='w-full aspect-square -rotate-1' />
                        </div>
                    </div>

                    <div className="flex items-center justify-center lg:w-2/5">
                        <div className="text-center space-y-8">
                            <p className="text-3xl font-extrabold text-center tracking-wider sm:text-4xl lg:text-5xl">
                                YES WE <br />CAN
                            </p>
                            <p className="sm:text-lg lg:text-2xl font-semibold">
                                Our master plan to freshen up a 200-year-old technology for 21st century appetites.
                            </p>

                            <div className="flex justify-center">
                                <button className='bg-main-yellow px-5 lg:px-10 py-3 font-bold text-black shadow-[-8px_-8px_0px_#fffdeb] hover:shadow-none hover:-translate-x-2 hover:-translate-y-2 transition-all duration-200 cursor-pointer'>
                                    WHY CANS?
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-10 px-5 lg:flex-row-reverse">
                    <div className="flex justify-center lg:w-3/5">
                        <div className="p-3 inline-block mx-auto bg-main-white">
                            <img src="https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761786926/all-heyday_jm0wnw.jpg"
                                alt="image" className='w-full aspect-square rotate-1' />
                        </div>
                    </div>

                    <div className="flex items-center justify-center lg:w-2/5">
                        <div className="text-center space-y-8">
                            <p className="text-3xl font-extrabold text-center tracking-wider sm:text-4xl lg:text-5xl">
                                GET COOKIN'!
                            </p>
                            <p className="sm:text-lg lg:text-2xl font-semibold">
                                Beans, soups, & chilis, oh my! It’s a can party and you’re invited. So many flavors, so many meals ready to whip up within minutes!
                            </p>

                            <div className="flex justify-center">
                                <button className='bg-main-yellow px-5 lg:px-10 py-3 font-bold text-black shadow-[-8px_-8px_0px_#fffdeb] hover:shadow-none hover:-translate-x-2 hover:-translate-y-2 transition-all duration-200 cursor-pointer'>
                                    SHOP NOW
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MoreInfo