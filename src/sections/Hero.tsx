"use client";
import { buttonVariants } from "@/components/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";
import ChatBox from "@/components/Chat";
import { GridPattern } from "@/components/grid-pattern";

function HeroTitles() {
  return (
    <div className="flex w-full max-w-2xl flex-col space-y-4 overflow-hidden pt-8 z-40">
      <motion.h1
        className="text-center text-4xl font-medium leading-tight text-foreground sm:text-5xl md:text-6xl text-shadow-lg"
        initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          staggerChildren: 0.2,
        }}
      >
        {["Surveys,", "powered", "by AI", "simplicity"].map((text, index) => (
          <motion.span
            key={index}
            className="inline-block px-1 md:px-2 text-balance font-semibold font-lato"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
          >
            {text}
          </motion.span>
        ))}
      </motion.h1>
      <motion.p
        className="mx-auto max-w-xl text-center text-lg leading-7 font-merriweather text-gray-400 sm:text-xl sm:leading-9 text-balance"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.6,
          duration: 0.8,
        }}
      >
        No matter what insights you seek, Enspeek turns your ideas into surveys
        that deliver answers fast.
      </motion.p>
    </div>
  );
}

function HeroCTA() {
  return (
    <>
      <motion.div
        className="mx-auto mt-6 flex w-full max-w-2xl flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 z-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <Link
          href="/signup"
          className={cn(
            buttonVariants({ variant: "default" }),
            "w-full sm:w-auto text-background flex gap-2"
          )}
        >
          Get started for free
        </Link>
      </motion.div>
    </>
  );
}

const Hero = () => {
  return (
    <main>
      <section id="hero">
        <div className="relative flex w-full flex-col items-center justify-start px-4 py-32 sm:px-6 sm:py-24 md:py-32 lg:px-8">
          <GridPattern
            className={cn(
              "absolute h-screen z-10",
              "[mask-image:linear-gradient(to_bottom,white,white,transparent)] "
            )}
            width={20}
            height={20}
          />
          <div className="flex flex-col xl:flex-row items-center space-y-12 xl:space-y-0 justify-around w-full z-40">
            <div>
              <HeroTitles />
              <HeroCTA />
            </div>
            <ChatBox />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;
