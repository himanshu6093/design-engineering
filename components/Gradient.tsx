import React from 'react'

export function cn(...inputs: (string | false | null | undefined)[]) {
    return inputs.filter(Boolean).join(" ");
}


export const Gradient = () => {
    return (
        <div className={cn(
            "h-screen w-full ",
            "bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed")}>
            
        </div>

    )
}
