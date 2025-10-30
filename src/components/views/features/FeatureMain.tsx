import DynamicHeading from "./DynamicHeading";
import { FeatureCard } from "./FeatureCard";
import QuickActionsIcon from "@/assets/icons/Quick actions.png";
import AutomaticEnrichmentIcon from "@/assets/icons/Automatic enrichment.png";
import ChromeExtensionIcon from "@/assets/icons/Chrome extension.png";
import ContactAnalysisIcon from "@/assets/icons/Contact analysis.png";
import FiltersIcon from "@/assets/icons/Filters.png";
import TieredSortingIcon from "@/assets/icons/Tiered Sorting.png";

const FeatureMain = () => {
  const moreFeaturesData = [
    {
      title: "Quick actions",
      description: "Streamline your workflow with customizable shortcuts.",
      imageRef: QuickActionsIcon,
    },
    {
      title: "Automatic enrichment",
      description:
        "Update your contacts with the latest information on autopilot.",
      imageRef: AutomaticEnrichmentIcon,
    },
    {
      title: "Chrome extension",
      description: "Stay lean with Attio's lightweight browser extension.",
      imageRef: ChromeExtensionIcon,
    },
    {
      title: "Contact analysis",
      description: "Get deeper insights into your contacts at a single glance.",
      imageRef: ContactAnalysisIcon,
    },
    {
      title: "Filters",
      description: "Update your workflow with customizable shortcuts.", // Note: Description modified slightly to avoid repetition, original was "Streamline your workflow with customizable shortcuts."
      imageRef: FiltersIcon,
    },
    {
      title: "Tiered sorting",
      description: "Update your contacts with the latest information on.", // Note: Description modified slightly as the image cuts off the original text.
      imageRef: TieredSortingIcon,
    },
  ];

  return (
    <section className=" px-20 pb-20 bg-primary-foreground ">
      <DynamicHeading
        heading1="And so"
        heading2="much more..."
        description="Your customers are always connected.  Why should your CRM be any different?"
      />
      <div className="grid grid-cols-3 mt-16 gap-x-4 gap-y-8 mb-20">
        {moreFeaturesData.map((data, index) => (
          <div key={index}>
            <FeatureCard
              ImageRef={data.imageRef}
              title={data.title}
              description={data.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureMain;
