"use client"
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
function Navigation() {
  return (
    <>
     <div className='flex flex-row justify-between p-1 bg-gradient-to-b from-[#1a1a1a] to-[#1c1c1c] text-white text-white'>
    <Image
     src='/logo.png'
     alt='logo'
     width={60}
     height={20}
     className='rounded-4xl'
    ></Image>
   
    <div >
      <h1 className='font-bold p-3.5 text-2xl'>Anvi Electricals</h1>
    </div>
     </div>
    </>
   
  )
}

export default Navigation
