import React from 'react'

export const Hero = () => {
    return (
        <div className='my-40 flex flex-col items-center w-full '>
            <h1 className='text-center text-6xl font-bold tracking-tight max-w-2xl leading-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500'>
                Unleash the power of intuitive finance
            </h1>
            <p className='mt-8 mx-auto text-neutral-400 max-w-3xl  text-center text-xl selection:bg-white'>
                Say goodbye to the outdated <span className='text-sky-500'>financial</span> tools. Every small business owner, regardless of the background, can now manage their <span className='text-sky-500'>business</span> like a pro. Simple. Intuitive. And never boring.
            </p>
            <div className='mt-8 flex justify-center'>
                <button className='relative rounded-xl border border-neutral-700 px-4 py-2 cursor-pointer text-white '>
                    <div className='absolute inset-x-0 
                    -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-400 to-transparent'>
                    </div>
                    Join Waitlist
                </button>
            </div>
        </div>
    )
}
