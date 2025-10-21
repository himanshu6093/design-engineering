import React from 'react'

import { GeistSans } from "geist/font/sans";
import { Card } from './Card';
import { Peter } from './Peter';

export function cn(...inputs: (string | false | null | undefined)[]) {
  return inputs.filter(Boolean).join(" ");
}

export const Content = () => {
  return (
    <div className={cn(
        GeistSans.className,
        "h-screen flex items-center justify-center bg-gray-100"
    )}>
        <Peter/>
    </div>
  )
}
