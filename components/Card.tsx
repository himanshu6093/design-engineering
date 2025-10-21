"use client"
import { Icon24Hours, Icon360View, Icon3dCubeSphere, IconMessage, IconPlus, IconX } from '@tabler/icons-react';
import Image from 'next/image';
import React, { useState } from 'react'
import { AnimatePresence, easeInOut, motion } from 'motion/react';

export function cn(...inputs: (string | false | null | undefined)[]) {
  return inputs.filter(Boolean).join(" ");
}

export const Card = () => {
  const [open, setOpen] = useState(true)
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.98
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)'
            }}
            exit={{
              opacity: 0,
              scale: 0.98,
              filter: 'blur(10px)'
            }}
            transition={{
              duration: 0.4,
              ease: "easeInOut"
            }}


            className={cn("w-72 min-h-[26rem] h-[27rem] rounded-xl bg-neutral-50",
              "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
              "p-6 flex flex-col"
            )}>

            <h2 className='font-bold text-[10px]'>Aceternity UI Components</h2>
            <p className='text-neutral-600 mt-2 text-[10px]'>A collection of beautiful UI components, let's get on with it.</p>

            <div className='flex items-center justify-center'>
              <button
                onClick={() => setOpen(false)}
                className={cn('flex items-center gap-1 text-[10px]',
                  "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
                  "rounded-md px-2 py-1")}>
                <Image
                  src="/photos/aceternity.png"
                  height={50}
                  width={50}
                  className='h-4 w-4'
                  alt='logo'
                />
                Aceternity
                <IconX className='h-3 w-3 text-neutral-400'></IconX>
              </button>
            </div>
            <motion.div
              initial={{ backgroundColor: "#f3f4f6" }} // bg-gray-100
              whileHover={{ backgroundColor: "#ffffff" }} // bg-white
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex-1 mt-4 rounded-lg border border-dashed border-neutral-200 overflow-hidden relative"
            >

              {/* //motion div starts here */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.98,
                  filter: 'blur(10px)'
                }}

                whileHover={{
                  opacity: 1,
                  scale: 1.05,
                  filter: "blur(0px)",
                }}

                transition={{
                  type: "spring",
                  damping: 15,
                  stiffness: 100
                }}
                className="absolute inset-0 h-full w-full bg-white rounded-lg  divide-y divide-neutral-200">
                <div className='flex gap-2 p-4 '>
                  <div className='h-7 w-7 flex shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md items-center justify-center'>
                    <IconMessage className='h-4 w-4 text-neutral-50-600' />
                  </div>
                  <div className='flex flex-col'>
                    <p className='text-[8px] font-bold text-neutral-600'>
                      Aceternity UI components
                    </p>
                    <p className='text-neutral-400 text-[8px] mt-1'>
                      A collection of UI components
                    </p>
                  </div>
                </div>
                <div className='flex gap-2 p-4 '>
                  <div className='h-7 w-7 flex shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md items-center justify-center'>
                    <Icon24Hours className='h-4 w-4 text-neutral-50-600' />
                  </div>
                  <div className='flex flex-col'>
                    <p className='text-[8px] font-bold text-neutral-600'>
                      24 Hours turnaround
                    </p>
                    <p className='text-neutral-400 text-[8px] mt-1'>
                      Super fast delivery at warp speed
                    </p>
                  </div>
                </div>
                <div className='flex gap-2 p-4 '>
                  <div className='h-7 w-7 flex shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md items-center justify-center'>
                    <Icon360View className='h-4 w-4 text-neutral-50-600' />
                  </div>
                  <div className='flex flex-col'>
                    <p className='text-[8px] font-bold text-neutral-600'>
                      360 days all around
                    </p>
                    <p className='text-neutral-400 text-[8px] mt-1'>
                      We're here to help you 24/7
                    </p>
                  </div>
                </div>
                <div className='flex gap-2 p-4 '>
                  <div className='h-7 w-7 flex shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md items-center justify-center'>
                    <Icon3dCubeSphere className='h-4 w-4 text-neutral-50-600' />
                  </div>
                  <div className='flex flex-col'>
                    <p className='text-[8px] font-bold text-neutral-600'>
                      See 3D view of products
                    </p>
                    <p className='text-neutral-400 text-[8px] mt-1'>
                      Provides user a better perspective
                    </p>
                  </div>
                </div>

                <div className='flex gap-2 p-4 items-center justify-center'>
                  <div className='h-4 w-4 flex shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md items-center  justify-center'>
                    <IconPlus className='h-3 w-3 text-neutral-600' />
                  </div>
                  <div className='flex flex-col'>
                    <p className='text-neutral-400 text-[8px] mt-1'>Create Project</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* motion div ends here */}
          </motion.div >
        )}
      </AnimatePresence>
    </>

  )
}
