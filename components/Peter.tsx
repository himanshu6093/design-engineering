"use client"
import React from 'react'

export function cn(...inputs: (string | false | null | undefined)[]) {
    return inputs.filter(Boolean).join(" ");
}

export const Peter = () => {
    return (
        <div className={cn(
            'h-95 w-100 bg-neutral-50 rounded-xl relative mx-auto overflow-hidden',
            "shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]",
            "flex flex-col"
        )}>
            <div className="absolute top-1 left-1 right-1 bottom-25 opacity-80">
                <div
                    className="absolute inset-0 "
                    style={{
                        backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
                        backgroundSize: '10px 10px'
                    }}
                />
            </div>
            {/* Floating glass cards */}

            <div className="absolute top-22 rounded-t-2xl
             left-6 bg-neutral-100  w-72 h-48 border border-gray-200" />
            <div className="absolute top-7 rounded-t-2xl
             left-24 bg-neutral-100  w-68 h-63 border border-gray-200" />

            {/* Front card */}
            {/* <div className="absolute bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 shadow-lg w-80 h-52 translate-x-4 translate-y-2" /> */}



            <div className={cn(
                'h-[1px] w-full bg-neutral-200 absolute top-70 '
            )}>
            </div>
            <div className={cn(
                "absolute bottom-0 left-0 right-0 h-25",
                "bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed")}>
                <div className='p-5 tracking-tight'>
                    <h1 className='text-xl text-neutral-700'>Gain Clarity</h1>
                    <p className='text-xs text-neutral-500'>Access real-time dashboards and insights to spot bottlenecks instantly and make data-driven decisions.</p>
                </div>

            </div>
        </div>
    )
}
