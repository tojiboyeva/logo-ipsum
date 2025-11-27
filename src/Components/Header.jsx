import React from 'react'
import Hero from "../assets/Hero3D.png"

export default function Header() {
  return (
    <div>
      <header className='container flex justify-between items-center mt-[100px]'>
<div className='max-w-[462px] w-full'>
<h1 className='text-[80px] fond-bold mb-[30px] leading-[77px]'>Grow your
subscription
business</h1>
<p className='text-[20px] mb-[50px] fond-normal text-[#696871]'>Outcome-centered products that reduce churn, optimize pricing, 
    and grow your subscription business end-to-end.</p>
<button className='py-[19px] px-[60px] bg-[#5454D4] text-[#FFFFFF] rounded-md'>Get Started</button>
</div>
<div className='max-w-[580px] max-h-[644px]'>
<img className='w-full h-full object-cover' src={Hero} alt="" />
</div>
      </header>
    </div>
  )
}
