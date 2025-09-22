"use client";
import { Button } from "@/components/button";
import { cn } from "@/lib/utils";
import React, { useEffect } from "react";
import { twMerge } from "tailwind-merge";

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [showBackground, setShowBackground] = React.useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 50) {
        setShowBackground(true);
      } else {
        setShowBackground(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav>
      <section className="fixed w-full top-0 z-50">
        <div className="container max-w-full">
          <div
            className={cn(
              " transition duration-500 border-black/15",
              !showBackground
                ? "bg-transparent"
                : "border-b bg-background/50 backdrop-blur"
            )}
          >
            <div className="grid grid-cols-2 p-2 px-4 md:px-16 items-center">
              <span className="font-bold text-xl font-lato">Enspeek</span>
              <div className="flex justify-end gap-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="feather feather-menu block md:hidden"
                  onClick={() => setIsOpen((prev) => !prev)}
                >
                  <line
                    x1="3"
                    y1="12"
                    x2="21"
                    y2="12"
                    className={twMerge("transition", isOpen && "opacity-0")}
                  ></line>
                  <line
                    x1="3"
                    y1="6"
                    x2="21"
                    y2="6"
                    className={twMerge(
                      "origin-left transition",
                      isOpen && "rotate-45 -translate-y-1"
                    )}
                  ></line>
                  <line
                    x1="3"
                    y1="18"
                    x2="21"
                    y2="18"
                    className={twMerge(
                      "origin-left transition",
                      isOpen && "-rotate-45 translate-y-1"
                    )}
                  ></line>
                </svg>
                <Button
                  size={"sm"}
                  className="hidden md:inline-flex items-center bg-primary text-black hover:bg-black/50 border border-black/20"
                >
                  Log In
                </Button>
                <Button
                  size={"sm"}
                  className="hidden md:inline-flex items-center"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </nav>
  );
};

export default Navbar;
