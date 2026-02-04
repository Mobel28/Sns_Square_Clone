"use client";

import { useState } from "react";
import Hero from "./hero";
import IndustryTabs from "./industryTab";
import UseCaseGrid from "./usecasegrid";

export default function UseCasesPage() {
  const [activeIndustry, setActiveIndustry] = useState("Information Technology");

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />
      <IndustryTabs
        active={activeIndustry}
        setActive={setActiveIndustry}
      />
      <UseCaseGrid active={activeIndustry} />  
    </main>
  );
}