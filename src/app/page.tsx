import FAQ from "@/sections/FAQ";
import { Footer } from "@/sections/Footer";
import Hero from "@/sections/Hero";
import HTU from "@/sections/HTU";
import Navbar from "@/sections/Navbar";
import Solution from '@/sections/solution'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero/>
      <Solution/>
      <HTU/>
      <FAQ/>
      <Footer/>
    </>
  );
}
