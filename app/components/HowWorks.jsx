"use client";

import { useEffect, useState } from "react";
export default function HowWorks() {
const data = [
    {
        id:"01",
        img:"/images/Icon (11).png",
        title:"Add Your Product",
        description:"Upload it or pick one from your store."
    },
     {
        id:"02",
        img:"/images/Icon (10).png",
        title:"Turn on Customization",
        description:"Let customers add text, images, or change colors the way they want."
    },
     {
        id:"03",
        img:"/images/Icon (9).png",
        title:"See Changes Instantly",
        description:"Whatever they edit shows right away. No guessing. No confusion."
    },
     {
        id:"04",
        img:"/images/Icon (8).png",
        title:"Order Product",
        description:"Upload it or pick one from your store."
    },
     {
        id:"05",
        img:"/images/Icon (9).png",
        title:"See Changes Instantly",
        description:"Whatever they edit shows right away. No guessing. No confusion."
    },
     {
        id:"06",
        img:"/images/Icon (8).png",
        title:"Order Product",
        description:"Upload it or pick one from your store."
    },
     {
        id:"07",
        img:"/images/Icon (9).png",
        title:"See Changes Instantly",
        description:"Whatever they edit shows right away. No guessing. No confusion."
    },
     {
        id:"08",
        img:"/images/Icon (8).png",
        title:"Order Product",
        description:"Upload it or pick one from your store."
    }
]

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === data.length - 4 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [data.length]);


  return (
        // <section className="bg-[#F3F4F5] p-16">
        <section className="bg-[#F3F4F5] lg:px-16 lg:py-8 p-4">


            <h2 className="text-center font-bold
                text-[20px]
                md:text-[24px]
                lg:text-[28px]
                leading-[42px]
                md:leading-[46px]
                text-[#303030]">How KR Customizer Works?</h2>
                <p className="text-[14px] text-[#303030] text-center pb-8">Simple steps. Powerful results.</p>
    <div  className="overflow-x-auto scrollbar-hide [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

      <div className="flex gap-4 transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 316}px)`,
        }}>
            {data.map((item,index)=>(
                <div key={index} className="bg-[#FFFFFF] flex-shrink-0 w-[300px] h-[300px] rounded-2xl py-16 px-8">
                   <div className="flex justify-between">
                    <h2 className="font-bold text-[36px] text-[#655615]">{item.id}</h2>
                    <img src={item.img} className="bg-[#FDE10533] w-[40px] h-[40px] object-contain rounded-2xl p-2"></img>
                    </div>
                    <h3 className="font-medium text-[12px] md:text-[14px] lg:text-[16px] leading-[42px] md:leading-[46px]text-[#303030] font-bold
              ">{item.title}</h3>
                    <p className="text-[12px] text-[#303030]">{item.description}</p>
                    </div>
             ))}
      </div>
    </div>
    </section>
  );
}