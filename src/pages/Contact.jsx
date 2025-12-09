import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contact = () => {
  return (
    <>
    <div className='my-0 sm:my-10 flex flex-col items-center sm:px-4'>
      <div className='text-2xl font-semibold text-center'>

      <Title text1={'CONTACT'} text2={'US'}/>
      </div>
      <div className='my-0 sm:my-10 mb-5 sm:mb-28 flex w-full flex-col md:flex-row lg:w-[80%] items-center gap-3 sm:gap-10'>
        <img className='w-full md:w-100' src={assets.contact_img} alt="img" />
         <div className='flex flex-col gap-3 sm:gap-7'>
          <h1 className='font-semibold text-gray-700 text-2xl'>Our Store</h1>
          <p className='text-gray-600 font-semibold'>54709 Willms Station <br /> Suite 350, Washington, USA</p>
          <p className='text-gray-600 font-semibold'>Tel: (415) 555-0132 <br /> Email: admin@forever.com</p>
          <h1 className='text-gray-700 font-semibold text-2xl'>Careers at Forever</h1>
          <p className='text-gray-600 font-semibold'>Learn more about our teams and job openings.</p>
          <button className='px-5 py-3 border w-fit cursor-pointer hover:bg-black hover:text-white transition-all ease-in'>Explore jobs</button>
        </div>
      </div>
      
    </div> 
    <NewsLetterBox />
    </>
  )
}

export default Contact
