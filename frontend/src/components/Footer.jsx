import React from 'react'
import { assets } from '../assets/admin_assets/assets'

const Footer = () => {
  return (
    <div>
    <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
      <div>
        <img src={assets.logo} className='mb-5 w-32' alt=''/>
        <p className='w-full md:w-2/3 text-gray-600'>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ullam, libero, provident natus cupiditate cum porro officia amet magnam facilis minus corrupti, dicta nulla modi exercitationem nam alias optio aliquid veniam?
        </p>
      </div>
      <div>
        <p className='text-xl font-medium mb-5'>COMPANY</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Contact Us</li>
        </ul>
      </div>
      <div>
        <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
        <ul className='flex flex-col gap-1 text-gray-600'>
            <li>+91-987-XXX-XXXX</li>
            <li>aashishmalik3105@gmail.com</li>
        </ul>
      </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center'>&copy; Copyright 2025 @aashish_malik- All Rigts Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
