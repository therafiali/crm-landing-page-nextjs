import Image from "next/image";
import ICON1 from "@/assets/icons/coca.webp";
import ICON2 from "@/assets/icons/flat.webp";
import ICON3 from "@/assets/icons/gra.webp";
import ICON4 from "@/assets/icons/modal.webp";
import ICON5 from "@/assets/icons/replicate.webp";
import ICON6 from "@/assets/icons/union.webp";

const icons = [ICON1, ICON2, ICON3, ICON4, ICON5, ICON6];

const ProvenIcons = () => {
  return (
    <section className="flex flex-wrap justify-center items-center gap-6 p-6 mt-8">
      {icons.map((icon, index) => (
        <Image
          key={index}
          src={icon}
          alt={`icon-${index + 1}`}
          width={150}
          height={150}
          className="rounded-lg hover:scale-105 transition-transform duration-200 dark:bg-white"
        />
      ))}
    </section>
  );
};

export default ProvenIcons;
