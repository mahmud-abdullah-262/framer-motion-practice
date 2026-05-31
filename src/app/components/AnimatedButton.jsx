import React from 'react';
import { hover, motion, scale } from "framer-motion";
const AnimatedButton = ({
  children,
  damping = 15,
  stiffness = 300
}) => {
  return (
 <motion.button
   className="p-4 border-2 border-white rounded-2xl my-2 cursor-pointer"
   whileHover={{backgroundColor: '#ff9925', color: '#ffffff'}}
   whileTap={{scale: 0.9}}
   transition={{type: 'spring', stiffness, damping}}
   >
    {children}
   </motion.button>
  );
};

export default AnimatedButton;