"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Moon, Sun, Menu, Download } from "lucide-react";
import { useTheme } from "next-themes";




export default function Navbar() {
  
   
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/services" },
  ];

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <nav className="w-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
          <div className="flex h-24 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0 space-x-6">
              <Link href="/" className="text-2xl font-bold text-primary">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9e942lkslobZmqVx52quhR-37wo8EjRVXoQ&s"
                  alt="Logo"
                  className="w-10 h-10 mr-2 inline-block border-2 border-green-500 rounded-full"
                />
                <span>Karunesh</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="px-3 py-2 text-md hover:text-green-400 font-bold text-muted-foreground transition-colors "
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-6 mr-5">
              <Button
                variant="outline"
                asChild
                className="bg-green-500 px-3 py-3 rounded-full text-white hover:bg-green-400 hover:text-white"
              >
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="mr-0.2 h-4 w-4" />
                  Resume
                </Link>
              </Button>

              <Button variant="outline" size="sm" onClick={toggleTheme}>
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>

              <Button
                asChild
                className="bg-green-500 hover:bg-green-400 px-5 text-white rounded-full"
              >
                <Link href="/login">Login</Link>
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open main menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <div className="flex flex-col space-y-4 mt-8">
                    {navItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-3 py-2 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}

                    <div className="border-t pt-4 space-y-4">
                      <Button
                        variant="outline"
                        className="w-full justify-start"
                        asChild
                      >
                        <Link
                          href="/resume.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Resume
                        </Link>
                      </Button>

                      <Button
                        variant="outline"
                        className="w-full justify-start"
                        onClick={toggleTheme}
                      >
                        <Sun className="mr-2 h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute ml-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                        <span className="ml-6">Toggle theme</span>
                      </Button>

                      <Button className="w-full" asChild>
                        <Link href="/login">Login</Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>


      
     

     



    </>
  );
}
