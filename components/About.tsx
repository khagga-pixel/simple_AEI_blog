"use client";
import Image from "next/image";


export default function About() {
  return (
    <section id="about" className="w-full py-16 px-6 md:px-16 bg-white text-black">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Image */}
        <div className="flex justify-center">
          <Image 
            src="/assets/aei_device.png" 
            width={300}
            height={400}
            alt="AEI Technology"
            className="rounded-2xl shadow-lg w-80 md:w-96"
          />
        </div>

        {/* Text Section */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-red-500">AEI</span>
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong className="text-red-500">AEI (Automatic Edging Intelligence)</strong> is a technology 
            initiative focused on bringing real intelligence directly to devices — 
            without relying on the cloud. We combine automation, artificial 
            intelligence, and edge computing to build systems that think and make 
            decisions <em>where data is created</em>, not where it is sent.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            Our mission is simple: 
            <strong className="text-red-500"> make AI faster, safer, and more efficient by moving it closer to 
            the real world.</strong> By running intelligence on-device, AEI reduces 
            latency, improves privacy, increases reliability, and lowers energy 
            consumption.
          </p>

          <p className="text-gray-700 leading-relaxed">
            We believe the future is <strong className="text-red-500">distributed intelligence</strong> — 
            a world where every machine, sensor, and device can learn, adapt, and 
            automate on its own. AEI exists to make that future accessible to 
            everyone, from developers to businesses and everyday users.
          </p>
        </div>

      </div>
    </section>
  );
}
