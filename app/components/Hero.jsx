export default function Hero(){
    return(
        // <section className="py-8 px-16  bg-[#F6F6FB]">
        <section className="p-4 lg:py-8 lg:px-16 bg-[#F6F6FB]">
            <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
        <div className="hero">
            <button className="font-[#655615] bg-[#FFE8AB] p-2 rounded-3xl fond-medium mb-2">The Better alternative to zakeke</button>
            <h1 className="font-semibold text-[40px] md:text-[36px] lg:text-[38px] leading-[42px] md:leading-[46px] text-[#303030]
                ">Think Zakeke is your only choice? See what KR Customizer can do.</h1>
            {/* <p className="text-[16px] tracking-normal font-weight: 500 text-[#303030]"> */}
            <p className="text-[16px] tracking-normal font-medium text-[#303030]">
                Want to make product customization easy and powerful? KR
Customizer is here. Unlike Zakeke, we make it easy for anyone to
create, sell, and manage customizable products without any
headaches.</p>
<br/>
{/* <p className="text-[18px] text-[#655615]"> */}
<p className="text-[14px] text-[#655615]">
    Your customers want to personalize products. You want to make it easy and profitable. KR Customizer gives you both.</p>
<div>
    <button  className="bg-[#FDE105] hover:bg-yellow-400 text-black font-semibold px-8 py-4  rounded-lg transition md:[ml-2] mr-2 cursor-pointer">Start Free Trail</button>
    <button className=" bg-gray-200 text-[#180F4F] font-semibold px-8 py-4 rounded-lg mt-2 lg:m-4 transition cursor-pointer">See Live Demo</button>
</div>
        </div>
        <div> 
            <img alt="hero-img" src="/images/hero.png"></img>
        </div>
        </div>
        </section>
    )
}