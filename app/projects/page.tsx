
"use client"

import React from 'react'

import { ProjectCard } from "@/component/projectCard";



const project = () => {

  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website showcasing my skills and projects with a modern design.",
      technologies: [{ name: "Next.js" }, { name: "React" }, { name: "Tailwind CSS" }],
      image: "https://plus.unsplash.com/premium_photo-1681666713641-8d722b681edc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2Vic2l0ZXxlbnwwfHwwfHx8MA%3D%3D",

      buttonText: "View Project",
      buttonHref: "#",
    },
    {
      title: "E-commerce Platform",
      description: "A full-featured online store with product listings, cart functionality, and secure checkout.",
      technologies: [{ name: "Next.js" }, { name: "React" }, { name: "MongoDB" }, { name: "Stripe" }],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlYnNpdGV8ZW58MHx8MHx8fDA%3D",

      buttonText: "View Project",
      buttonHref: "#",
    },
    {
      title: "Task Management App",
      description: "A productivity application for managing tasks, projects, and team collaboration.",
      technologies: [{ name: "React" }, { name: "MongoDB" }, { name: "Express.js" }, { name: "Node.js" }],
      image: "https://media.istockphoto.com/id/1048725490/photo/internet-symbol.webp?a=1&b=1&s=612x612&w=0&k=20&c=j6mM8aqkU40LMPm0OtxbbLnfnMWU8EoBgLibldG91ws=",

      buttonText: "View Project",
      buttonHref: "#",
    },
  ]
  return (
    <>
    <main className="container mx-auto py-12 px-4 ">
      <h1 className="text-3xl font-bold mb-8 bg-green-300 w-fit px-3 py-1 rounded-xl"> Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            image={project.image}
            buttonText={project.buttonText}
            buttonHref={project.buttonHref}

          />
        ))}
      </div>
    </main>
    </>
  )
}

export default project
