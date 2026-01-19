"use client";

import Navbar from "@/components/Navbar";

export function AppLayout({children}: {
    children: React.ReactNode
}){
    return(
        
        <div className="">
            <Navbar/>
            {children}
        </div>
    )
}