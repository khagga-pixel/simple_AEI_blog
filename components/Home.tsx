import Nav from "@/components/Nav";
import Hometext from "@/components/Hometext";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Nav/>
    <div className="flex items-center justify-center h-screen w-full max-md:flex-col ">
      <div className="relative flex items-center justify-center max-w-2/5 ">
      <div className="absolute inset-0 flex justify-center items-center -z-10 pr-30 pb-30">
        <div className="w-40 h-40 bg-black rounded-full"></div>
      </div>
      <div className="absolute inset-0 flex justify-center items-center -z-10 pl-30 pt-30">
        <div className="w-40 h-40 bg-red-500 rounded-full"></div>
      </div>
        <Image src="/assets/ai_head.png" className="-scale-x-100 relative z-10" alt=""  width={300} height={400}/>
      </div>
      <Hometext/>
    </div>
    </main>
  );
}