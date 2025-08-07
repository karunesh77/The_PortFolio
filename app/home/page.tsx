import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail } from "lucide-react"
import designer2 from "../../assets/designer2.png"


const Home = () => {
  return (
    <>
        <section className="w-full py-8 md:py-12 lg:py-24 ">
        <div className="container px-4 md:px-6">
            <div className="flex flex-col gap-8 md:gap-12 lg:flex-row lg:items-center">
            {/* Left side content - stacks on mobile, side by side on larger screens */}
            <div className="flex flex-col space-y-4 text-center lg:text-left lg:w-1/2 lg:ml-12 ">
                <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">hello <span className="text-green-500">Coder's</span></h1>
                <h2 className="text-xl font-semibold text-muted-foreground sm:text-2xl">MERN Stack Developer</h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground text-sm md:text-base lg:text-lg lg:mx-0">
                    Specialized in building modern web applications using MongoDB, Express.js, React, and Node.js. Creating
                    responsive, user-friendly experiences with clean code and innovative solutions.
                </p>
                </div>
                <div className="flex justify-center lg:justify-start space-x-4 pt-2">
                <Link
                    href="https://github.com"
                    className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-500 text-white transition-colors hover:bg-green-600"
                    aria-label="GitHub"
                >
                    <Github className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                <Link
                    href="https://linkedin.com"
                    className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-500 text-white transition-colors hover:bg-green-600"
                    aria-label="LinkedIn"
                >
                    <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                <Link
                    href="https://twitter.com"
                    className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-500 text-white transition-colors hover:bg-green-600"
                    aria-label="Twitter"
                >
                    <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                <Link
                    href="mailto:contact@example.com"
                    className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-green-500 text-white transition-colors hover:bg-green-600"
                    aria-label="Email"
                >
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
                </div>
            </div>

            {/* Right side image - centered on all screens */}
            <div className="flex justify-center lg:justify-end lg:w-1/2">
                <div className="relative h-[200px] w-[200px] sm:h-[250px] sm:w-[250px] md:h-[300px] md:w-[300px] lg:h-[350px] lg:w-[350px] overflow-hidden rounded-full border-4 border-green-500">
                <Image
                    src={designer2}
                    alt="Karunesh"
                    fill
                    className="object-cover"
                    priority
                />
                </div>
            </div>
            </div>
        </div>
        </section>
    </>
  )
}

export default Home
