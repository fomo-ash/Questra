import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="bg-[#0D0F1B]  justify-start flex items-center min-h-screen p-10 overfklow-hidden">
      <img 
      src="/QuestraLanding-2.png"
      alt=""
      className="absolute right-0 top-0 h-full w-full object-cover opacity-25pointer-events-none select-none"></img>

       <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F1B] via-[#0D0F1B]/80 to-transparent" 
       />
       <div className="flex flex-col gap-6 max-w-[684px] py-10 ">

        <motion.h1
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6, delay:0.2}}
        className="text-3xl md:text-5xl font-bold text-white z-10">
          Revolutionize Your Quizzes with AI-Powered Generation
        </motion.h1>

        <motion.p
        initial={{opacity:0, y:20}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.6, delay:0.4}}
        className="text-lg md:text-xl text-gray-300 z-10">
          Adaptive questions, instant feedback, and intelligent insights to help you learn faster and retain more.
        </motion.p>
       </div>
    </div>
  )
}
