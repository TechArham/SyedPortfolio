import React from "react";
import { IoLogoJavascript, IoLogoHtml5 } from "react-icons/io5";
import { FaPython, FaCss3Alt, FaTruck, FaSalesforce, FaHubspot, FaServer, FaJira, FaChalkboardTeacher } from "react-icons/fa";
import { TbBrandMysql, TbBrandNextjs } from "react-icons/tb";
import { SiAnaconda, SiPandas, SiTailwindcss, SiMongodb } from "react-icons/si";
import { MdBusiness, MdBugReport, MdChangeCircle, MdCloudQueue } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { HiOutlineCloud } from "react-icons/hi";
import { BsGear, BsDiagram3 } from "react-icons/bs";
import { AiOutlineTeam, AiOutlineCloud } from "react-icons/ai";
import { VscProject } from "react-icons/vsc";

const SkillCard = ({ icon: Icon, label }) => (
  <div className="flex flex-col group cursor-pointer">
    <div className="bg-[#1a0f2e] p-4 mb-2 flex justify-center items-center text-white hover:text-[#8750f7] transition-all duration-300 rounded-2xl border border-[#8750f7]/20 hover:border-[#8750f7] hover:shadow-lg hover:shadow-[#8750f7]/20 hover:scale-105 transform">
      <Icon className="h-[2.5rem] w-[2.5rem]" />
    </div>
    <h4 className="text-center text-[#dddddd] group-hover:text-[#8750f7] transition-colors duration-300 font-medium text-xs">{label}</h4>
  </div>
);

const CategorySection = ({ title, children, gridCols = "lg:grid-cols-5" }) => (
  <div className="bg-gradient-to-br from-[#140c1c] to-[#0F0715] p-6 rounded-3xl border border-[#8750f7]/10 hover:border-[#8750f7]/30 transition-all duration-300">
    <div className="flex items-center justify-center mb-6">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8750f7]/30"></div>
      <h2 className="text-[20px] font-semibold text-[#8750f7] px-4">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8750f7]/30"></div>
    </div>
    <div className={`grid grid-cols-2 gap-5 md:grid-cols-3 ${gridCols}`}>
      {children}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skills" className="bg-[#0F0715] w-full py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <h1 className="text_gradient text-center text-[30px] lg:text-[45px] leading-[1.2] mb-[10px] lg:mb-[15px] font-bold">
          Skills & Technologies
        </h1>
        <p className="text-[16px] leading-[24px] text-[#dddddd] text-center lg:px-[22rem] mb-4">
          A comprehensive overview of my technical expertise across programming, enterprise systems, automation, and project management.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-[#8750f7] to-[#2a1454] mx-auto rounded-full mb-16"></div>

        <div className="mt-16 space-y-16">
          {/* Programming & Scripting */}
          <CategorySection title="Programming & Scripting" gridCols="lg:grid-cols-5">
            <SkillCard icon={TbBrandMysql} label="SQL" />
            <SkillCard icon={IoLogoJavascript} label="JavaScript" />
            <SkillCard icon={FaPython} label="Python (Basic)" />
            <SkillCard icon={SiAnaconda} label="Anaconda" />
            <SkillCard icon={SiPandas} label="Pandas" />
          </CategorySection>

          {/* Web Development */}
          <CategorySection title="Web Development" gridCols="lg:grid-cols-4">
            <SkillCard icon={TbBrandNextjs} label="Next.js" />
            <SkillCard icon={SiTailwindcss} label="Tailwind CSS" />
            <SkillCard icon={IoLogoHtml5} label="HTML" />
            <SkillCard icon={FaCss3Alt} label="CSS" />
          </CategorySection>

          {/* Enterprise Systems & Platforms */}
          <CategorySection title="Enterprise Systems & Platforms" gridCols="lg:grid-cols-6">
            <SkillCard icon={MdBusiness} label="PeopleSoft ERP" />
            <SkillCard icon={FaTruck} label="FleetWave" />
            <SkillCard icon={MdCloudQueue} label="ServiceNow" />
            <SkillCard icon={HiOutlineCloud} label="SharePoint" />
            <SkillCard icon={FaTruck} label="Holman Fleet" />
            <SkillCard icon={FaTruck} label="Samsara" />
          </CategorySection>

          {/* Databases & Data Management */}
          <CategorySection title="Databases & Data Management" gridCols="lg:grid-cols-4">
            <SkillCard icon={TbBrandMysql} label="SQL Server" />
            <SkillCard icon={SiMongodb} label="MongoDB" />
          </CategorySection>

          {/* Automation & CI/CD Tools */}
          <CategorySection title="Automation & CI/CD Tools" gridCols="lg:grid-cols-6">
            <SkillCard icon={FaGithub} label="GitHub Actions" />
            <SkillCard icon={BsGear} label="N8N" />
            <SkillCard icon={MdBusiness} label="GoHighLevel" />
            <SkillCard icon={FaHubspot} label="HubSpot" />
            <SkillCard icon={FaSalesforce} label="Salesforce" />
            <SkillCard icon={FaServer} label="VPS Hosting" />
          </CategorySection>

          {/* Project Management & Collaboration */}
          <CategorySection title="Project Management & Collaboration" gridCols="lg:grid-cols-4">
            <SkillCard icon={FaJira} label="Jira" />
            <SkillCard icon={BsDiagram3} label="Confluence" />
            <SkillCard icon={HiOutlineCloud} label="SharePoint" />
            <SkillCard icon={AiOutlineTeam} label="Teams" />
          </CategorySection>

          {/* Other Skills */}
          <CategorySection title="Other Skills" gridCols="lg:grid-cols-5">
            <SkillCard icon={MdBugReport} label="System Testing" />
            <SkillCard icon={BsDiagram3} label="Business Process" />
            <SkillCard icon={VscProject} label="Automation" />
            <SkillCard icon={FaChalkboardTeacher} label="End-User Training" />
            <SkillCard icon={MdChangeCircle} label="Change Management" />
          </CategorySection>
        </div>
      </div>
    </section>
  );
};

export default Skills;
