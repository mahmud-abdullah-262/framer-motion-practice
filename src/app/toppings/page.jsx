"use client";

import {Button, Description, Label, Radio, RadioGroup} from "@heroui/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { del } from "framer-motion/client";

const radioOptions = [
  { value: "basic", label: "Mshrooms" },
  { value: "premium", label: "Olives" },
  { value: "business", label: "Peepers And Onions" },  
]

const containerVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },

}

const itemVariants = {
  hidden: {
    opacity: 0,
    x: 20,
  },
  visible: {
    x: 0,
    opacity: 1,
   
  },
}



export default function CustomIndicator() {
  return (
    <motion.div 
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    
    className="h-screen w-96 mx-auto flex flex-col items-start justify-start">
      <RadioGroup defaultValue="premium" name="plan-custom-indicator">

      <Label className="text-3xl font-bold text-white">Toppings selection</Label>
      <Description className="text-white">Choose your Toppings</Description>


      {radioOptions.map(option =>  
      <motion.div key={option.value} variants={itemVariants}>
<Radio 
      key={option.value} 
      value={option.value}
      variants={itemVariants}
      >

        <Radio.Control>
          <Radio.Indicator>
            {({isSelected}) =>
              isSelected ? <span className="text-xs leading-none text-background">✓</span> : null
            }
          </Radio.Indicator>
        </Radio.Control>


        <Radio.Content>
          <Label>{option.label}</Label>

        </Radio.Content>
      </Radio>
      </motion.div>  
      )}
   

    

    </RadioGroup>

    <Link className="my-4 self-start" href={'/order'}> <Button>Order</Button> </Link>
    </motion.div>
    
  );
}