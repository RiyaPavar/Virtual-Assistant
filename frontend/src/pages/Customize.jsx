import React from 'react'
import Card from '../components/Card'
import image1 from "../assets/image1.jpg"
import image2 from "../assets/image2.png"
import image3 from "../assets/image3.png"
import image4 from "../assets/image4.png"
import image5 from "../assets/image5.png"
import image6 from "../assets/image6.jpg"
import image7 from "../assets/image7.png"
import { RiImageAddLine } from "react-icons/ri";

function Customize() {
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] 
    to-[#030353] flex justify-center items-center flex-col'>

      <div className='w-full max-w-[60%] flex justify-center items-baseline
      flex-wrap gap-[15px]'>

       <Card image={image1}/>
       <Card image={image2}/>
       <Card image={image3}/>
       <Card image={image4}/>
       <Card image={image5}/>
       <Card image={image6}/>
       <Card image={image7}/>

<div className='w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#020220] 
    border-2 border-[#0000ff66] rounded-2xl overflow-hidden
     hover:shadow-2xl hover:shadow-blue-950 cursor-pointer
      hover:border-4 hover:border-white'>
      <RiImageAddLine className='text-white w-[25px] h-[25px] ' />
       
    </div>
       </div>
    </div>
   
  )
}

export default Customize
// function Customize() {
//   return (
//     <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col'>
//       <div className='w-[90%] max-w-[60%] flex justify-center items-baseline
//       flex-wrap'>
//       <Card image={image1}/>
//     </div>
//     </div>
//   )
// }

// export default Customize