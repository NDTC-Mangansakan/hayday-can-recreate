import { useEffect, useRef } from "react"

const SwiperWords = () => {
    const trackRef = useRef(null)
    const words = ["FLAVOR!", "FUN!", "CANS!", "SOUPS!", "BEANS!"]

    useEffect(() => {
        const track = trackRef.current
        let x = 0
        const speed = 3 // pixels per frame (adjust this for speed)
        const totalWidth = track.scrollWidth / 3 // because we duplicate 3x

        function animate() {
            x -= speed
            if (Math.abs(x) >= totalWidth) x = 0
            track.style.transform = `translateX(${x}px)`
            requestAnimationFrame(animate)
        }

        animate()
    }, [])

    return (
        <div className="overflow-hidden py-15 relative">
            <div
                ref={trackRef}
                className="flex whitespace-nowrap will-change-transform"
                style={{
                    transform: "translateX(0)",
                }}
            >
                {[...words, ...words, ...words].map((word, i) => (
                    <div
                        key={i}
                        className="text-red-200 px-10 py-5 font-bold text-6xl lg:text-9xl select-none"
                    >
                        {word}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SwiperWords
