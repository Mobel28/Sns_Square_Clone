import UseCaseCard from "./usecasecard";

export default function UseCaseGrid({ active }) {
  const cases = [
    {
      title: "AI-Powered Planning",
      description:
        "From data to decisions—smarter planning for modern software teams. Agentic AI...",
      industry: "Information Technology",
      image: "/usecases/plan.webp",
      tags: ["Planning", "Timelines", "Alignment"],
    },
    {
      title: "AI Data Preparation",
      description:
        "Essential data preparation is the process of turning messy, scattered and incomplete...",
      industry: "Information Technology",
      image: "/usecases/preparation.webp",
      tags: ["Data", "Quality", "Lineage"],
    },
    {
      title: "AI Development Platform",
      description:
        "Built with Agentic AI to transform how businesses build and scale software. Our...",
      industry: "Information Technology",
      image: "/usecases/development.webp",
      tags: ["Low code", "Automation", "Scalable"],
    },
    {
      title: "Jira AI Agents",
      description:
        "Jira AI Agents transforms traditional project management into a high-perfomance,...",
      industry:"Information Technology",
      image: "/usecases/jira.webp",
      tags: ["Automation", "Workflows", "Agile"],
    },
    {
        title: "AI Test Automation",
        description:"Our Agentic AI-powered Test Automation Platform makes testing simple, fast,and...",
        industry:"Information Technology",
        image:"/usecases/test.webp",
        tags: ["Testing", "Automation", "CI/CD"],
    },
    {
        title:"Deployment Automation",
        description:"Software deployment has become a cornerstone of modern engineering, shapin...",
        industry:"Information Technology",
        image:"/usecases/deploy.webp",
        tags:["Deploy","Autonomous","Rollout"],
    },
    {
        title:"Patient Flow Optimization",
        description:"Smarter patient movement from admission to discharge-reduced wait times improves..",
        industry:"Healthcare",
        image:"/usecases/patient.webp",
        tags:["Deploy","Autonomous","Rollout"],
    },
    {
        title:"AI Hospital Billing",
        description:"Stop leakage, speed up claims and ensure accurate revenue without manual errors.",
        industry:"Healthcare",
        image:"/usecases/hospital.webp",
        tags:["Billing","Claims","Revenue"]
    },
    {
        title:"Agentic AI Procurement",
        description:"Source automation for soucing, approvals, and suppliers-no complexity just results...",
        image:"/usecases/procurement.webp",
        industry:"FMCG",
        tags:["Sourcing","Approvals","Suppliers"]
    },
    {
        title:"AI Pricing Intelligence",
        description:"Supply chain pricing is contantly shifting, shaped by raw material costs, logistics,...",
        industry:"FMCG",
        image:"/usecases/pricing.webp",
        tags:["Pricing","Forecasting","Cost Control"]
    },
    {
        title:"AI Logistics SOlutions",
        description:"Logistic companies face rising costs, delays, and inefficienies due to limited visibility,...",
        industry:"FMCG",
        image:"/usecases/logistics.webp",
        tags:["Routing","Tracking","Maintenance"]
    },
    {
        title:"AI Inventory Control",
        description:"Traditional inventory practices can't keep pace with today's dynamic supply chains...",
        industry:"FMCG",
        image:"/usecases/inventory.webp",
        tags:["Stock","Optimization","Demand Forecasting"]
    },
    {
        title:"AI Talent Acquisition",
        description:"Streamline recuirement with AI-driven screening, candidate...",
        industry:"HR",
        image:"/usecases/talent.webp",
        tags:["Hiring","Screening","Fit"]
    },
    {
        title:"Perfomance & Growth In...",
        description:"Unlock data-driven perfomance insights, automated evaluations, and personalized...",
        image:"/usecases/perfomance.webp",
        industry:"HR",
        tags:["Perfomance","Growth","Insights"]
    }
  ];
  console.log("Active:", active);

  const filtered = cases.filter(
    (item) => item.industry === active
  );
    // const filtered = cases;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
      {filtered.map((item, i) => (
        <UseCaseCard key={i} {...item} />
      ))}
    </section>
  );
}
