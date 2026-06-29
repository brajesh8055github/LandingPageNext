import Image from "next/image";

export default function WhyUs() {
  const leftItems = [
    "Visual Product Configurator",
    "3D Product Configurator",
    "Print on Demand Customizer",
  ];

  const rightItems = [
    "3D Asset Hub",
    "Shopify Product Configurator",
    "Product Personalizer",
  ];

  return (
    // <section className="bg-[#f7f3f6] py-20 px-4">
    <section className="bg-[#f7f3f6] lg:py-8 lg:px-16 p-4">

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="
                font-bold
                text-[30px]
                md:text-[32px]
                lg:text-[36px]
                leading-[42px]
                md:leading-[46px]
                text-[#303030]
              ">
            Why Use Multiple Tools?
          </h2>
          <p className="mt-4 text-gray-600 text-[10px] sm:text-[12px] lg:text-[14px]">
            When One platform powers your online sales Forever.
          </p>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="hidden lg:block absolute left-0 space-y-10 z-10">

            {leftItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-full px-6 py-4 shadow-md"
              >
                <img src="/images/tv.png"></img>
                <span className="font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <div className="relative w-full max-w-[700px] h-[450px] rounded-3xl overflow-hidden">
            <Image
              src="/images/tools.png"
              alt="Product Configurator"
              fill
              className="object-cover"
            />
          </div>

          <div className="hidden lg:block absolute right-0 space-y-10">
            {rightItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white rounded-full px-6 py-4 shadow-md">
                <img src="/images/Icon (24).png"></img>
                <span className="font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:hidden mt-10 grid gap-4">
          {[...leftItems, ...rightItems].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-full px-6 py-4 shadow-md text-center"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}