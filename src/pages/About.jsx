import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";

const About = () => {

  const array = [
     {
      title: "Quality Assurance:",
      text: "We meticulously select and vet each product to ensure it meets our stringent quality standards."
     },
     {
      title: "Convenience:",
      text: "With our user-friendly interface and hassle-free ordering process, shopping has never been easier."
     },
     {
      title: "Exceptional Customer Service:",
      text: "Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority."
     }
  ]
  return (
     <>
    <div className='my-0 sm:my-10 flex flex-col items-center'>
      <div className='text-2xl font-semibold text-center'>

      <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='my-0 sm:my-10 mb-5 sm:mb-28 flex w-full items-center gap-5 sm:gap-10 flex-col md:flex-row text-sm md:text-base'>
        <img className='w-full md:h-[500px] lg:h-auto  md:w-[40vw] lg:w-[30vw]' src={assets.about_img} alt="img" />
         <div className='flex flex-col gap-5 sm:gap-[2vw]'>
          <p className="text-gray-600 font-semibold">Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.</p>
          <p className='text-gray-600 font-semibold'>Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.</p>
          <h1 className='text-gray-800 font-semibold text-xl'>Our Mission</h1>
          <p className='text-gray-600 font-semibold'>Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
         
        </div>
      </div>
      
    </div> 
    <div>
      <div className="font-semibold text-2xl max-[400px]:text-xl">
      <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className="grid grid-cols-2 max-[400px]:grid-cols-1 md:grid-cols-3 gap-2 sm:my-10 mb-15 text-sm">
        { array.map((item, index)=>(

        <div key={index} className="flex flex-col gap-[2vw] max-[400px]:p-[10vw] p-[5vw] border border-gray-300">
          <h1 className="font-semibold">{item.title}</h1>
          <p className="text-gray-700">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
    <NewsLetterBox />
    </>
  );
};

export default About;
