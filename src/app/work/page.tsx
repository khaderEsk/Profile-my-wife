"use client"

import { motion } from "framer-motion";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper"
import "swiper/css";

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
} from '@/components/ui/tooltip';

import { BsArrowUpRight, BsGithub } from "react-icons/bs"
import Link from "next/link";
import Image from "next/image";
import WorkSlideBtn from "@/components/WorkSlideBtn";

const projects = [
    {
        num: "01",
        category: "BackEnd",
        title: "project 1",
         description: [
            "Built a full restaurant system using Laravel & Blade with menu display, order booking, and responsive design.",
            "Integrated a reservation system with MySQL database support.",
            "Designed a clean, responsive UI using Bootstrap.",
            "Focused on performance, usability, and maintainable backend structure."
        ],
        stack: [
            { name: "php" },
            { name: "laravel" },
            { name: "MySql" },
            { name: "REST APIs" },
        ],
        image: '/assets/work/photo3.jpg',
    }, {
        num: "02",
        category: "Full Stack",
        title: "project 2",
        description:[ "Developed a booking app and admin panel using Laravel.",
            "Managed trips, drivers, and customers with a dynamic dashboard.",
            "Implemented role-based access control for different users."],
        stack: [
            { name: "Blade" },
            { name: "php" },
            { name: "laravel" },
            { name: "MySql" },
        ],
        image: '/assets/work/photo2.jpg',
    }, {
        num: "03",
        category: "Backend",
        title: "project 3",
        description: [
            "Built a web platform connecting volunteers, organizations, and opportunities.",
            "Implemented features for posting opportunities, volunteer registration, and application management.",
            "Developed backend services with structured API handling.",
            "Applied hybrid architecture, service layer, validation, and role-based access control."
        ],
        stack: [
            { name: "Php" },
            { name: "Laravel" },
            { name: "MySQL" },
            { name: "Filament" },
            { name: "REST APIs" },
            
        ],
        image: '/assets/work/photo.jpg',
    },
]

const Work = () => {
    const [project, SetProject] = useState(projects[0]);
    const handleSlideChange = (swiper: SwiperType) => {
        const currentIndex = swiper.activeIndex;
        SetProject(projects[currentIndex])
    }
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[80vh] flex flex-col justify-center items-center py-12 xl:py-0"
        >
            <div className="container mx-auto">
                <div className="flex flex-col xl:flex-row xl:gap-[30px]">
                    <div className="w-full xl:w-[50%] h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
                        <div className="flex flex-col gap-[30px] h-[50%]">
                            <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                                {project.num}
                            </div>
                            <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize"> {project.category} Project</h2>
                            <p className="text-white/60"> {project.description}</p>
                            <ul className="flex gap-4">
                                {project.stack.map((item, index) => {
                                    return (
                                        <li key={index} className="text-xl text-accent">
                                            {item.name}
                                            {index !== project.stack.length - 1 && ","}
                                        </li>
                                    )
                                })}
                            </ul>
                            <div className="border border-white/20"></div>
                            <div className="flex items-center gap-4">
                            </div>
                        </div>
                    </div>
                    <div className="w-full xl:w-[50%]">
                        <Swiper
                            spaceBetween={30}
                            slidesPerView={1}
                            className="xl:h-[560px] mb-12"
                            onSlideChange={handleSlideChange}
                        >

                            {projects.map((project, index) => {
                                return (
                                    <SwiperSlide key={index} className="w-full">

                                        <div className="h-[460px] group relative flex justify-center items-center bg-pink-50/20">
                                            <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                                            <div className="relative w-full h-full">
                                                <Image src={project.image} fill className="object-cover" alt="" />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                )
                            })}
                            <WorkSlideBtn
                                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_30px)] xl:bottom-3 z-20 w-full xl:w-max justify-between xl:justify-none"
                                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
                            />
                        </Swiper>
                    </div>
                </div>
            </div>
        </motion.section>
    )
}

export default Work