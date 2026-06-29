 const data = [
        {
            img:"/images/Icon.png",
            title:"Faster Setup With No Confusion",
            description:"Launch your customized product lines inminutes, not days. Our onboarding is designed for speed."
        },
        {
            img:"/images/Icon (1).png",
            title:"Restricted-Free Products",
            description:"No arbitrary limits on how many variants or products you can host. Scale your inventory freely."
        },
        {
            img:"/images/Icon (2).png",
            title:"Live Previews Build Confidence",
            description:"Real-time 3D rendering that shows every stitch and color shift instantly, reducing cart abandonment."
        },
        {
            img:"/images/Icon (3).png",
            title:"Automation that Saves Time",
            description:"Print-ready file generation and order syncing that removes manual data entry entirely."
        },
        {
            img:"/images/Icon (4).png",
            title:"Easy Integration",
            description:"Native Shopify, WooCommerce, and BigCommerce plugins that work right out of the box."
        },
        {
            img:"/images/Icon (5).png",
            title:"Simple Pricing that Makes Sense",
            description:"No hidden fees or per-transaction taxes. One flat monthly rate to grow yourbusiness."
        }
    ];
export default function WhyChooseUs(){
    return(
        <div className="bg-[#F3F4F5] p-4 lg:py-8 lg:px-16">
            {/* <h2 className="text-center text-[#303030] text-[24px] font-medium pb-4">Why Are More Companies Moving From<br/>
Zakeke to KR Customizer?</h2> */}
{/* <h2 className="font-medium text-center pb-4 text-[28px] md:text-[30px] lg:text-[32px] leading-[42px] md:leading-[46px] text-[#303030]"> */}
<h2 className="font-semibold text-center pb-4 text-[xx-large] leading-[42px] md:leading-[46px] text-[#303030]">

                    Why Are More Companies Moving From<br/>
Zakeke to KR Customizer?</h2>
              <div className=" grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
                {data.map((item,index)=>(
                    //  <div key={index} className="bg-[#FFFFFF]  py-16 px-8 rounded-2xl shadow-lg">
                     <div key={index} className="bg-[#FFFFFF]  py-16 px-8 rounded-2xl ">
                        <img src={item.img}></img>
                        <h4 className="text-[#303030] font-bold my-2"> {item.title}</h4>
                        <p className="text-[12px] md:text-[14px] lg:text-[16px] text-[#303030] ">{item.description}</p>
                       
                     </div>
                ))}
              </div>
        </div>
    )
}