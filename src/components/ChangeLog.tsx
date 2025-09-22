"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const changelog = [
  { 
    step: 1, 
    title: "Create Study", 
    desc: "Quickly set up a new study on any topic with AI-powered assistance.", 
    img: "/Step1.png" 
  },
  {
    step: 2,
    title: "Add Questions",
    desc: "Automatically generate or add custom questions tailored to your study.",
    img: "/Step2.png",
  },
  {
    step: 3,
    title: "Launch Survey",
    desc: "Activate your study and share it instantly through a secure survey link.",
    img: "/Step3.png",
  },
  {
    step: 4,
    title: "View Analytics",
    desc: "Analyze responses with word clouds, charts, and filters for clear insights.",
    img: "/Step4.png",
  },
];


export default function Changelog() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative w-full mx-auto py-20">
      {/* Vertical line */}
      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="absolute left-1/2 top-0 w-1 h-full bg-gray-300 origin-top"
      />

      <div className="grid grid-cols-2 justify-between gap-y-[20rem] gap-x-[5rem] relative z-10 w-full">
        {changelog.map((item, i) => {
          const isEven = i % 2 === 0;
          return (
            <div key={i} className="contents">
              <motion.div
                initial={{ opacity: 0, y: -50 }} // start above
                whileInView={{ opacity: 1, y: 0 }} // animate down into place
                exit={{ opacity: 0, y: -50 }} // optional exit animation
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }} // triggers every time in view
                className={cn(
                  "w-full flex items-center",
                  isEven ? "justify-end" : "justify-start"
                )}
              >
                {isEven ? (
                  <div>
                    <h3 className="text-2xl font-bold font-lato">
                      Step {item.step}
                    </h3>
                    <p className="font-semibold text-lg mt-3">{item.title}</p>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                ) : (
                  <div className="w-[80vw] bg-white rounded-2xl shadow-md">
                    <Image
                      src={item.img}
                      alt={`Step ${item.step}`}
                      width={300}
                      height={300}
                      className="w-full border border-black/20 shadow-xl rounded-md"
                    />
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.3 }}
                className={cn(
                  "w-full flex items-center",
                  isEven ? "justify-end" : "justify-start"
                )}
              >
                {isEven ? (
                  <div className="w-[80vw] bg-white rounded-2xl shadow-md">
                    <Image
                      src={item.img}
                      alt={`Step ${item.step}`}
                      width={300}
                      height={300}
                      className="w-full border border-black/20 shadow-xl rounded-md"
                    />
                  </div>
                ) : (
                  <div>
                    <h3 className="text-2xl font-bold font-lato">
                      Step {item.step}
                    </h3>
                    <p className="font-semibold text-lg mt-3">{item.title}</p>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
