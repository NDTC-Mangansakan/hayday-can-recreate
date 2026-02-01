import { useEffect, useRef, useState } from "react"

const highlightsImgs = [
    'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761987067/IMG_1409_ts7wuw.jpg',

    'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761987102/IMG_1372_lrmhce.jpg',

    'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761987135/image00001_bnbro2.jpg',

    'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761987171/IMG_5862_zmmzti.jpg',

    'https://res.cloudinary.com/dwwy3zuqg/image/upload/v1761987175/FCE9C13A-E681-45B8-B225-A941A66BF10E_1_tvxqui.jpg'
]

const Highlights = () => {
    const trackRef = useRef(null)
    const pausedRef = useRef(false)
    const [isPaused, setIsPaused] = useState(false)

    useEffect(() => {
        const track = trackRef.current
        if (!track) return

        let x = 0
        const speed = 2 // ⚙️ tuned for smoother motion; adjust as needed
        const totalWidth = track.scrollWidth / 3 // since we duplicate 3x

        const animate = () => {
            if (!pausedRef.current) {
                x -= speed
                // reset position seamlessly when reaching half of total width
                if (Math.abs(x) >= totalWidth) x = 0
                track.style.transform = `translate3d(${x}px, 0, 0)`
            }
            requestAnimationFrame(animate)
        }

        animate()
    }, [])

    // Keep pausedRef synced with isPaused without re-running animation
    useEffect(() => {
        pausedRef.current = isPaused
    }, [isPaused])

    return (
        <div className="overflow-hidden py-15 relative select-none">
            <div
                ref={trackRef}
                className="flex whitespace-nowrap will-change-transform"
            >
                {[...highlightsImgs, ...highlightsImgs, ...highlightsImgs].map((img) => (
                    <>
                        <img src={img} 
                        key={img}
                        alt={img} 
                        className="w-xs aspect-3/4 mx-5"
                            onMouseEnter={() => setIsPaused(true)} 
                            onMouseLeave={() => setIsPaused(false) }/>
                    </>
                ))}
            </div>
        </div>
    )
}

export default Highlights
