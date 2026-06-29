export default function Ready(){
    return(
        // <section  className="py-12 lg:py-20 bg-[#F6F6FB]">
        <section  className=" p-4 lg:px-16 lg:py-8 bg-[#F6F6FB]">

        <div className="flex flex-col-reverse lg:flex-row  gap-12">
            <div>
            <img alt="ready-img" src="/images/ready.png" className="py-2 rounded"></img>
            <div className="text-white bg-[#655615] p-8 rounded-3xl">
                <p className="font-bold text-[30px]">45%</p>
            <p className="text-[16px] font-medium">Average increase in conversion rate for stores switching from static to KR Customizer.</p>
        </div>
         </div>
        <div>
        <h2  className="
                font-bold
                text-[32px]
                md:text-[36px]
                lg:text-[40px]
                leading-[42px]
                md:leading-[46px]
                text-[#303030]
              ">
            Ready for Something Easier
Than Zakeke? Meet KR
Customizer
        </h2>
        <p className="text-[18px] text-[#303030]">We built KR Customizer because we were tired of tools that felt like they
were designed for engineers, not store owners. Product personalization
shouldn't be a technical hurdle; it should be your biggest competitive
advantage.</p>
<br/>
<p className="text-[18px] text-[#303030] pb-4">Our platform handles the heavy lifting—3D rendering, print-file
preparation, and mobile optimization—so you can focus on what you do
best: designing incredible products and building a brand your customers
love.</p>
<ul className="text-[12px] text-[#303030]" style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                            }}>
    <li className="flex items-center font-bold"><span><img src="/images/Icon (16).png" className="pr-2"></img></span>Zero hidden transaction fees</li>
    <li className="flex items-center my-2 font-bold"><span><img src="/images/Icon (16).png" className="pr-2"></img></span>Blazing fast mobile performance</li>
    <li className="flex items-center font-bold"><span><img src="/images/Icon (16).png" className="pr-2"></img></span>Dedicated onboarding specialist</li>
</ul>
        </div>
        </div>
        </section>
    )
}











// async function timer(){
//     try{
//     const url = await fetch("fveerf")
//     const user = await url.json();
//     console.log(user.name)
// }
// catch(err){
//      console.log("err",err);
// }
// }


// settimout(function(){
//     console.log("there was an error")
// },1000)