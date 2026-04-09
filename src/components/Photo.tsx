"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const Photo = () => {
return ( <div className="w-full h-full relative">
<motion.div
initial={{ opacity: 0 }}
animate={{
opacity: 1,
transition: { delay: 2.4, duration: 0.4, ease: "easeInOut" }
}}
className="relative flex items-center justify-center"
>
{/* Image */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4 , ease: "easeInOut" } }}
  className="w-[250px] h-[250px] xl:w-[450px] xl:h-[498px] -translate-x-[15%] mix-blend-lighten absolute"
>
  <Image
    src="/assets/rawan4.jpg"
    fill
    priority
    quality={100}
    alt="profile"
    className="object-contain bg-transparent"
  />
</motion.div>

            {/* Circle */}
            <motion.svg
                className="w-[300px] xl:w-[560px] h-[300px] xl:h-[560px]"
                fill="transparent"
                viewBox="0 0 506 506"
                xmlns="http://www.w3.org/2000/svg"
            >
                <motion.circle
                    cx="253"
                    cy="253"
                    r="260"
                    stroke="#00ff99"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: "24 10 0 0" }}
                    animate={{
                        strokeDasharray: ["15 120 25 25", "16 25 92 72", "4 250 22 22"],
                        rotate: [120, 360],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                />
            </motion.svg>
        </motion.div>
    </div>
    
)

}

export default Photo
