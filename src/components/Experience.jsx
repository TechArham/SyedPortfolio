import React from "react";

const Experience = () => {
  return (
    <section id="exp" className="bg-[#050709] w-full py-20">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 md:gap-x-10 lg:gap-x-40">
          {/* Experience section start  */}
          <div className="Experienct_grid_start">
            <h1 className="mb-[50px] text_gradient text-[30px] lg:text-[45px] font-bold leading-[1.2]">
              My Experience
            </h1>
            <div className="flex flex-col ">
              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  Feb 2023 - Present
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Project Coordinator
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  Corsult, New York, USA
                </p>
              </div>

              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  Mar 2022 - Jan 2023
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Software Development Coordinator
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  Axzon Homecare, Valley Stream, NY
                </p>
              </div>

              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  Jun 2017 - Nov 2020
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Training Coordinator
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  ICT Division Projects, BD
                </p>
              </div>

              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  Jun 2016 - May 2017
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Website Developer Intern
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  Digita Interactive, BD
                </p>
              </div>

              {/* 
              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  2012 - 2016
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Project Coordinator
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  ICT Division Projects, Bangladesh
                </p>
              </div> */}
            </div>
          </div>
          {/* Education section start  */}
          <div className="Education_grid_start">
            <h1 className="mb-[50px] text_gradient text-[30px] lg:text-[45px] font-bold leading-[1.2]">
              My Education
            </h1>
            <div className="flex flex-col ">
              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  2017 - 2021
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Computer Science & Engineering{" "}
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  Metropolitan University Sylhet{" "}
                </p>
              </div>
              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  2012 - 2015
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  diploma in computer science and engineering
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  Madan Mohan College, Sylhet
                </p>
              </div>
              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  2012 - 2015
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Cisco Networking Academy
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">SUST</p>
              </div>
              <div className="resume-item text-[#8750f7] hover:text-white transition-all duration-300">
                <h3 className="text-[15px] lg:text-[20px] font-extrabold mb-[8px]">
                  2010 - 2011
                </h3>
                <h2 className="text-[18px] text-white font-bold lg:text-[25px] lg:mb-[8px] uppercase leading-[1.2]">
                  Web Design and Development
                </h2>
                <p className="text-[#dddddd] font-normal text-[16px] ">
                  Skills for Employment Investment Program SEIP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
