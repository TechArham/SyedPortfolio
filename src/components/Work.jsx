import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import portfolio_1 from "../app/img/6.png";
import portfolio_2 from "../app/img/1.png";
import portfolio_3 from "../app/img/3.png";
import portfolio_4 from "../app/img/4.png";
import portfolio_5 from "../app/img/employee.png";
import enterprise_1 from "../app/img/Skills/EnterprisePlatforms/image (1).png";
import enterprise_2 from "../app/img/Skills/EnterprisePlatforms/image (2).png";
import enterprise_3 from "../app/img/Skills/EnterprisePlatforms/image (3).png";
import enterprise_4 from "../app/img/Skills/EnterprisePlatforms/image (4).png";
import { GoArrowRight } from "react-icons/go";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Work = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const tabs = [
    {
      label: "All",
      content: (
        <div className="relative">
          <div className="portfolio-item">
            <Image src={portfolio_2} alt="portfolio" className="" />

            <Link href={`https://nprintandgraph.com/`} target="_blank">
              <div className="content-box  ">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[25px] lg:text-[30px] leading-[1.2] font-bold text-white">
                      New Print & Graph
                    </h2>
                    <p className="text-[16px] leading-[24px] text-[#dddddd]">
                      NPrint and Graph provides printing and graphic services
                      with a focus on quality and customization.
                    </p>
                  </div>
                  <GoArrowRight className="work_icon text-3xl lg:text-[34px] rotate-[-45deg] text-white" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      ),
    },
    {
      label: "UI/UX",
      content: (
        <div className="relative">
          <div className="portfolio-item">
            <Image src={portfolio_3} alt="portfolio" className=" rounded-md" />

            <Link
              href={`https://kachabazar-store-nine.vercel.app/`}
              target="_blank"
            >
              <div className="content-box ">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[25px] lg:text-[30px] leading-[1.2] font-bold text-white">
                      Kasa Bazar
                    </h2>
                    <p className="text-[16px] leading-[24px] text-[#dddddd]">
                      KachaBazar Store offers a streamlined shopping experience
                      with diverse product selections.
                    </p>
                  </div>
                  <GoArrowRight className="work_icon text-3xl lg:text-[34px] rotate-[-45deg] text-white" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      ),
    },
    {
      label: "Web Development",
      content: (
        <div className="relative">
          <div className="portfolio-item">
            <Image src={portfolio_5} alt="portfolio" className="  rounded-md" />

            <Link href={`https://employeeapp.corsult.com/`}>
              <div className="content-box ">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[25px] lg:text-[30px] leading-[1.2] font-bold text-white">
                      Employee Management Application
                    </h2>
                    <p className="text-[16px] leading-[24px] text-[#dddddd]">
                      EmployeeApp by Corsult offers streamlined solutions for
                      employee management and communication.
                    </p>
                  </div>
                  <GoArrowRight className="work_icon text-3xl lg:text-[34px] rotate-[-45deg] text-white" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      ),
    },
    // {
    //   label: "Web Development",
    //   content: (
    //     <div className="relative">
    //       <div className="portfolio-item">
    //         <Image src={portfolio_1} alt="portfolio" className="  rounded-md" />

    //         <Link href={`https://fastdrivingtestbooking.co.uk/`}>
    //           <div className="content-box ">
    //             <div className="flex items-center justify-between">
    //               <div>
    //                 <h2 className="text-[25px] lg:text-[30px] leading-[1.2] font-bold text-white">
    //                   FDT Booking
    //                 </h2>
    //                 <p className="text-[16px] leading-[24px] text-[#dddddd]">
    //                   Project was about precision and information.
    //                 </p>
    //               </div>
    //               <GoArrowRight className="work_icon text-3xl lg:text-[34px] rotate-[-45deg] text-white" />
    //             </div>
    //           </div>
    //         </Link>
    //       </div>
    //     </div>
    //   ),
    // },

    {
      label: "Project Management",
      content: (
        <div className="relative">
          <div className="portfolio-item">
            <Image src={portfolio_4} alt="portfolio" className=" rounded-md" />

            <Link href={`https://haircutexpressllc.com/`} target="_blank">
              <div className="content-box ">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-[25px] lg:text-[30px] leading-[1.2] font-bold text-white">
                      HairCuts Express
                    </h2>
                    <p className="text-[16px] leading-[24px] text-[#dddddd]">
                      Haircut Express LLC provides efficient and professional
                      hair care services.
                    </p>
                  </div>
                  <GoArrowRight className="work_icon text-3xl lg:text-[34px] rotate-[-45deg] text-white" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      ),
    },
    {
      label: "Enterprise Systems & Platforms",
      slides: [
        {
          image: enterprise_1,
          title: "PeopleSoft Financials & ERP",
          description: "Experience in implementing and managing PeopleSoft financial modules and ERP solutions for enterprise operations.",
          link: "#"
        },
        {
          image: enterprise_2,
          title: "ServiceNow Platform",
          description: "Expertise in ServiceNow workflow automation, incident management, and service catalog implementation.",
          link: "#"
        },
        {
          image: enterprise_3,
          title: "Fleet Management Systems",
          description: "Implementation and management of FleetWave and Holman Fleet systems for vehicle and asset tracking.",
          link: "#"
        },
        {
          image: enterprise_4,
          title: "SharePoint & Collaboration",
          description: "SharePoint administration, workflow automation, and collaboration platform management.",
          link: "#"
        }
      ]
    },
  ];

  const handlePrevSlide = () => {
    const activeTabData = tabs[activeTab];
    if (activeTabData.slides) {
      setCurrentSlide((prev) =>
        prev === 0 ? activeTabData.slides.length - 1 : prev - 1
      );
    }
  };

  const handleNextSlide = () => {
    const activeTabData = tabs[activeTab];
    if (activeTabData.slides) {
      setCurrentSlide((prev) =>
        prev === activeTabData.slides.length - 1 ? 0 : prev + 1
      );
    }
  };

  return (
    <section id="work" className="bg-[#0f0715] py-20 w-full relative">
      <div className="container mx-auto">
        <h1 className="text_gradient text-center text-[30px] lg:text-[45px] leading-[1.2] mb-[10px] lg:mb-[15px] font-bold">
          My Recent Works
        </h1>
        <p className="text-[16px] leading-[24px] text-[#dddddd] text-center lg:px-[22rem]">
          We put your ideas and thus your wishes in the form of a unique web
          project that inspires you and you customers.
        </p>
        <span className="portfolio-box"></span>
        {/* portfolio button start  */}


        <div className="my-20 flex justify-center px-4 relative z-20">
          <div className="bg-[#050709] md:rounded-full rounded-2xl py-4 px-6 max-w-4xl w-full relative z-20">
            <div className="flex items-center justify-center gap-x-3 gap-y-4 flex-wrap">
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setActiveTab(index);
                    setCurrentSlide(0);
                  }}
                  type="button"
                  className={`text-white text-[14px] py-[10px] px-[20px] bg-transparent 
                transition-all 
            duration-300 
              rounded-[40px] whitespace-nowrap z-10 relative ${activeTab === index ? "portfolio_hover_bg" : ""
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>



        </div>

        <div className="relative">
          {activeTab === 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {tabs.map((tab, index) => (
                index < tabs.length - 1 && tab.content && <div key={index}>{tab.content}</div>
              ))}
            </div>
          ) : tabs[activeTab].slides ? (
            // Slider for Enterprise Systems tab
            <div className="relative max-w-5xl mx-auto">
              <div className="relative h-[500px] lg:h-[600px]">
                <div className="portfolio-item h-full">
                  <Image
                    src={tabs[activeTab].slides[currentSlide].image}
                    alt={tabs[activeTab].slides[currentSlide].title}
                    className="rounded-md h-full object-cover"
                  />
                  <Link href={tabs[activeTab].slides[currentSlide].link}>
                    <div className="content-box">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-[25px] lg:text-[30px] leading-[1.2] font-bold text-white">
                            {tabs[activeTab].slides[currentSlide].title}
                          </h2>
                          <p className="text-[16px] leading-[24px] text-[#dddddd]">
                            {tabs[activeTab].slides[currentSlide].description}
                          </p>
                        </div>
                        <GoArrowRight className="work_icon text-3xl lg:text-[34px] rotate-[-45deg] text-white" />
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-4 pointer-events-none">
                <button
                  onClick={handlePrevSlide}
                  className="pointer-events-auto bg-[#8750f7] hover:bg-[#a06cf7] text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                  aria-label="Previous slide"
                >
                  <FaChevronLeft className="text-xl" />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="pointer-events-auto bg-[#8750f7] hover:bg-[#a06cf7] text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                  aria-label="Next slide"
                >
                  <FaChevronRight className="text-xl" />
                </button>
              </div>

              {/* Slide Indicators */}
              <div className="flex justify-center gap-2 mt-6">
                {tabs[activeTab].slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${currentSlide === index
                        ? 'bg-[#8750f7] w-8'
                        : 'bg-[#8750f7]/30 hover:bg-[#8750f7]/50'
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              <div>{tabs[activeTab].content}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Work;
