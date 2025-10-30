import Image from "next/image";
import BOX from "@/assets/icons/Group.svg";
import DEMO from "@/assets/Graphic.png";

const ValueContainer = () => {
  const featuresData = [
    {
      title: "Build",
      description:
        "Create your dream CRM with powerful, flexible templates for every use case.",
    },
    {
      title: "Refine",
      description:
        "Use Attio's intuitive UI and ultra-customizable blocks to craft your ideal workflows.",
      iconKey: "Sparkles", // Represents the "Refine" or customization icon
    },
    {
      title: "Work",
      description:
        "Help your business scale with enriched data, custom attributes, and integrations.",
      iconKey: "Trello", // Represents the "Work" or task management icon
    },
    {
      title: "Report",
      description:
        "Analyze, track and share reports built on real-time data from across your workspace.",
      iconKey: "FileText", // Represents the "Report" or document icon
    },
  ];

  return (
    <div className="border-4 rounded-3xl border-Base-200 px-2 mt-8">
      <div className="flex mt-8 justify-evenly px-8">
        {featuresData.map((data, index) => (
          <div
            key={index}
            className="max-w-48 group text-Base-300 hover:text-primary-foreground"
          >
            <h1 className="flex gap-x-2">
              <Image
                className="text-black"
                src={BOX}
                alt="Box"
                width={20}
                height={20}
              />
              <span>{data.title}</span>
            </h1>
            <p className="text-xs text-left font-medium">{data.description}</p>
          </div>
        ))}
      </div>
      <div className="mt-20 mx-auto w-full  ">
        <Image src={DEMO} alt="demo" className=" mx-auto " />
      </div>
    </div>
  );
};

export default ValueContainer;
