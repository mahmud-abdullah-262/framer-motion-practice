'use client'
import { Button } from "@heroui/react";
import { hover, motion, scale } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import AnimatedButton from "./components/AnimatedButton";

export default function Home() {
  return (
   <>
   <motion.div 
   initial={{opacity: 0, y: -100 }}
   animate={{opacity: 1, y: 0 }}
   transition={{duration: 0.8, ease: 'easeIn'}}
   className="h-screen w-full flex flex-col justify-center items-center">

     <motion.h1 animate={{color: '#ff9925'}} className="text-3xl">
      pizza joint </motion.h1>
   < motion.h1  >Welcome to pizza joint</motion.h1>
   <Link href={'/base'}>
   <AnimatedButton>Create Your Pizza</AnimatedButton>
   </Link>
    <motion.div className="flex flex-col gap-2" g>
    <div className="collapse bg-base-100 border border-base-300">
  <input type="checkbox" />
  <div className="collapse-title font-semibold text-black">How do I create an account?</div>
  <div className="collapse-content text-sm text-black">
    Click the Sign Up button in the top right corner and follow the registration process.
  </div>
</div>
 <div className="collapse bg-base-100 border border-base-300">
  <input type="checkbox" />
  <div className="collapse-title font-semibold text-black">How do I create an account?</div>
  <div className="collapse-content text-sm text-black">
    Click the Sign Up button in the top right corner and follow the registration process.
  </div>
</div>
 <div className="collapse bg-base-100 border border-base-300">
  <input type="checkbox" />
  <div className="collapse-title font-semibold text-black">How do I create an account?</div>
  <div className="collapse-content text-sm text-black">
    Click the Sign Up button in the top right corner and follow the registration process.
  </div>
</div>
  </motion.div>
   </motion.div>
 
   
   </>
  );
}
