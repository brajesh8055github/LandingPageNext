export default function Footer(){
    return(
        <section className="lg:py-8 lg:px-16 p-4 bg-gradient-to-br from-[#f7f7f7] to-[#e9e9e9]">
        <div className="flex flex-col lg:flex-row items-center gap-12"> 
            <div>
                <button className="bg-white px-4 py-2 my-6 rounded-lg flex"><img src="/images/Icon (19).png" className="pr-2 object-contain"></img>LIVE PREVIEW</button>
            <h1 className="
                font-medium
                text-[32px]
                md:text-[36px]
                lg:text-[40px]
                leading-[42px]
                md:leading-[46px]
                text-[#303030]
              "
    >Ready to transform Your <span className="text-[#655615]">Customization</span><br/>
Workflow?</h1>
<p className="text-[18px] text-[#303030]">Elevate your e-commerce presence with KR
Customizer. Boost sales by 40% and simplify the
design experience for your customers with our
premium editorial interface.</p>

<button className="bg-white px-4 py-2 mx-4 my-6 rounded-lg flex "><img src="/images/Icon (20).png" className="pr-2"></img>AUTOMATION</button>
        </div>
        <div className="bg-gray-100 p-8 rounded-2xl shadow-lg">
             <div>
                <h4 className="
                font-bold
                text-[18px]
                md:text-[20px]
                lg:text-[24px]
                leading-[42px]
                md:leading-[46px]
                text-[#303030]
              ">Start Your Journey</h4>
                <p>Experience the future of customization today.</p>
                <label className="font-bold text-gray-800">
                    FULL NAME
                </label>
                <input type="text" placeholder="John Doe" className="w-full py-3 px-3 my-2  rounded-lg bg-white"></input>
                <label className="font-bold text-gray-800">
                    EMAIL ADDRESS
                </label>
                <input type="text" placeholder="john@gmail.com" className="w-full py-4 px-4 my-2 rounded-lg bg-white"></input>
                <label className="font-bold text-gray-800">
                    WEBSITE URL
                </label>
                <input type="text" className="w-full py-4 px-4  my-2 rounded-lg bg-white"></input>
                <button className="bg-[#655615] text-[#180F4F] font-semibold px-8 py-4 mb-6 rounded-lg transition text-white w-full cursor-pointer ">Start Free Trail</button>
                <div className="flex items-center justify-around text-center">
                    <div className="flex items-center">
                        <img src="/images/Icon (17).png" className="pr-2"></img>
                        <small>NO CREDIT CARD</small>
                    </div>
                    <div className="flex items-center">
                        <img src="/images/Icon (18).png" className="pr-2"></img>
                <small>14 DAY TRIAL</small>
                </div>
                </div>
             </div>
        </div>
        </div>
        </section>
    )
}




// import {useEffect, useState} from "react"
// export default function Home(){
//     const[users, setUsers] = useState([])

//     useEffect(()=>{
//         function fetchUser(){
//             const data = fetch('url')
//             const result = data.json();
//             setUsers(result);
//         }
//         fetchUser()
//     },[])

//     return(
//         <div>
//             {users.map((data)>(
//                 <p>{data.name}</p>
//             ))}
//         </div>
//     )

// }