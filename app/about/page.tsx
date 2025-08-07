import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import me from "../../assets/me.jpg";


const about = () => {
  return (
    <>
      <section className="w-full py-8 md:py-12 lg:py-24  rounded-xl  ">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col gap-8 md:gap-12 lg:flex-row lg:items-center">
            {/* Right side image - centered on all screens */}
            <div className="flex justify-center lg:justify-start lg:w-1/2 lg:ml-10">
              <div className="relative h-[200px] w-[200px] sm:h-[250px] sm:w-[250px] md:h-[300px] md:w-[300px] lg:h-[350px] lg:w-[350px] overflow-hidden rounded-full border-4 border-green-500">
                <Image
                  src={me}
                  alt="Karunesh"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            <div className="flex flex-col space-y-4 text-center lg:text-left lg:w-1/2 lg:ml-12 ">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                  I am{" "}
                  <span className="text-green-500 font-bold">Karunesh</span>
                </h1>
                <h2 className="text-xl font-semibold text-muted-foreground sm:text-2xl">
                  MERN Stack Developer
                </h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground text-sm md:text-base lg:text-lg lg:mx-0">
                  Specialized in building modern web applications using MongoDB,
                  Express.js, React, and Node.js. Creating responsive,
                  user-friendly experiences with clean code and innovative
                  solutions.
                </p>
              </div>
              <div className="flex justify-center space-x-3 lg:justify-start lg:space-x-7 pt-2">
                <Badge variant="outline" className="bg-muted hover:bg-green-500 bg-green-300 lg:h-10 lg:w-20 rounded-full  flex items-center justify-center ">
                  Next Js
                </Badge>

                <Badge variant="outline" className="bg-muted hover:bg-green-500 bg-green-300 lg:h-10 lg:w-20 rounded-full flex items-center justify-center ">
                React Js
                </Badge>
                <Badge variant="outline" className="bg-muted hover:bg-green-500 bg-green-300 lg:h-10 lg:w-20 rounded-full flex items-center justify-center ">
                  Node Js
                </Badge>
                <Badge variant="outline"className="bg-muted hover:bg-green-500 bg-green-300 lg:h-10 lg:w-20 rounded-full flex items-center justify-center ">
                 Express
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default about;
