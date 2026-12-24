import React from "react";
import Link from "next/link";

export default function HomeBelow() {
  return (
    <section className="py-12 px-4 sm:px-8 max-w-5xl mx-auto space-y-8 text-zinc-700 font-sans leading-relaxed">

      {/* Section 1: Service Overview & How to Book */}
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-[#d62860]">
          Independent Companions in Pune &amp; PCMC
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
          Anjali Escort Service connects clients with independent companions for dinner dates, corporate events, and hotel outcalls across Pune and Pimpri-Chinchwad. Browse our{" "}
          <Link href="/product" className="text-[#d62860] hover:underline font-medium">
            companions gallery
          </Link>
          , choose a profile, and reach out directly via WhatsApp or phone (+91 9930508064) to confirm availability.
        </p>
      </div>

      {/* Section 2: Coverage Across Pune & PCMC */}
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-[#d62860]">
          Service Areas Across Pune
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
          Outcall service is available across major residential, IT, and transit hubs including{" "}
          <Link href="/location/koregaon-park" className="text-[#d62860] hover:underline font-medium">Koregaon Park</Link>,{" "}
          <Link href="/location/kalyani-nagar" className="text-[#d62860] hover:underline font-medium">Kalyani Nagar</Link>,{" "}
          <Link href="/location/viman-nagar" className="text-[#d62860] hover:underline font-medium">Viman Nagar</Link>,{" "}
          <Link href="/location/hinjewadi" className="text-[#d62860] hover:underline font-medium">Hinjewadi</Link>,{" "}
          <Link href="/location/wakad" className="text-[#d62860] hover:underline font-medium">Wakad</Link>,{" "}
          <Link href="/location/baner" className="text-[#d62860] hover:underline font-medium">Baner</Link>,{" "}
          <Link href="/location/balewadi" className="text-[#d62860] hover:underline font-medium">Balewadi</Link>,{" "}
          <Link href="/location/kharadi" className="text-[#d62860] hover:underline font-medium">Kharadi</Link>,{" "}
          <Link href="/location/magarpatta-city" className="text-[#d62860] hover:underline font-medium">Magarpatta City</Link>,{" "}
          <Link href="/location/hadapsar" className="text-[#d62860] hover:underline font-medium">Hadapsar</Link>,{" "}
          <Link href="/location/kothrud" className="text-[#d62860] hover:underline font-medium">Kothrud</Link>,{" "}
          <Link href="/location/shivajinagar" className="text-[#d62860] hover:underline font-medium">Shivajinagar</Link>,{" "}
          <Link href="/location/aundh" className="text-[#d62860] hover:underline font-medium">Aundh</Link>,{" "}
          <Link href="/location/camp-pune" className="text-[#d62860] hover:underline font-medium">Pune Camp</Link>,{" "}
          <Link href="/location/pune-railway-station" className="text-[#d62860] hover:underline font-medium">Pune Railway Station</Link>,{" "}
          <Link href="/location/swargate" className="text-[#d62860] hover:underline font-medium">Swargate</Link>, and{" "}
          <Link href="/location/pimpri-chinchwad" className="text-[#d62860] hover:underline font-medium">Pimpri-Chinchwad (PCMC)</Link>.
        </p>
      </div>

      {/* Section 3: Privacy & Payment Standards */}
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-[#d62860]">
          Privacy &amp; Payment Standards
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
          All inquiries are handled confidentially with no upfront advance payment required—settlement is made directly in person. For full details on data handling and service terms, please review our{" "}
          <Link href="/privacyPolicy" className="text-[#d62860] hover:underline font-medium">Privacy Policy</Link> and{" "}
          <Link href="/terms-conditions" className="text-[#d62860] hover:underline font-medium">Terms &amp; Conditions</Link>.
        </p>
      </div>

    </section>
  );
}