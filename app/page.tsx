import Image from "next/image";
import Nav from "@/components/Nav";
import Home from "@/components/Home";
import Hometext from "@/components/Hometext";
import About from "@/components/About";

export default function Main() {
  return (
    <main>
      <Home/>
      <About/>
    </main>
  );
}
