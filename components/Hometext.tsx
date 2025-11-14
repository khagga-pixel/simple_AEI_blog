"use client"

import React, { useEffect } from "react"

export default function Hometext(){
    const text = "AEI— Where automation meets intelligence at the edge."
    const [firstTyped, setFirstTyped] = React.useState("")
    const [secondTyped, setSecondTyped] = React.useState("")


    useEffect(()=>{
        let i = 0
        const timeInterval = setInterval(()=>{
            if(i > 3){
                setSecondTyped(text.slice(3,i))
            }else{
            setFirstTyped(text.slice(0,i))}

            i++
            if (i > text.length) clearInterval(timeInterval);
        }, 50)
        
    }, [])

    return(
        <div className="flex w-full text-center md:text-left md:w-3/5 text-black text-3xl font-semibold typing shrink whitespace-normal">
            <h1 className="text-red-500">{firstTyped}</h1>
            {secondTyped}
        </div>
    )
}