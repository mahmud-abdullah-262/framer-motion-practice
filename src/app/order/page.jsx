'use client'
import { Button } from '@heroui/react';
import Link from 'next/link';
import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
const page = () => {
  const [open, setOpen] = useState(true);

  
  return (
    <div className='w-full h-screen flex flex-col justify-center items-center'>
      <h1>Thak you for your Order</h1>

      <motion.div 
      className='w-24 h-12 flex justify-center items-center bg-white rounded-2xl' 
      drag dragConstraints={{left: -80, right: 80, top: -80, bottom: 80}}
      dragElastic={.2}
      >

        <Link href='/'> <Button>Home</Button></Link>
      </motion.div>

      <motion.div className='flex flex-col justify-center items-center'>
        <button className='my-2 py-2 px-4 bg-gray-300 rounded-2xl text-gray-700 font-bold' onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'}</button>
        <AnimatePresence>
          {open &&  <motion.div 
        initial={{opacity: 0, y: -10}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -10}}
        transition={{duration: 0.2}}

        className='bg-red-500 text-white font-bold px-24 py-1 rounded flex justify-center items-center'
        >
          <h1>Alert</h1>
        </motion.div>} 
        </AnimatePresence>
       
       
      </motion.div>
    </div>
  );
};

export default page;