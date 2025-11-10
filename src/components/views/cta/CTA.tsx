import { Button } from "@/components/shared/Button";
import ICON1 from "@/assets/icons/image 9.png";
import ICON2 from "@/assets/icons/image 10.png";
import ICON3 from "@/assets/icons/11.png";
import ICON4 from "@/assets/icons/12.png";
import Image from "next/image";

const icons = [ICON1, ICON2, ICON3, ICON4];

const CTA = () => {
  return (
    <section className="my-20 flex px-20 items-center justify-center ">
      <div className="flex-1 ">
        <h2 className="scroll-m-20  text-3xl font-semibold tracking-tight first:mt-0">
          <span className="text-primary-foreground">Scale with </span>
          <span className="text-Base-300">security</span>
        </h2>
        <p className="leading-7 text-sm max-w-xs">
          zara is audited and certified by industry leading Third Party
          standards.
        </p>
        <div className="flex  items-center gap-x-5 mt-8 ">
          <Button
            className="bg-primary-foreground text-white  dark:text-black rounded-full mx-0"
            variant="default"
          >
            Start for free
          </Button>
          <Button
            className="bg-Base-100 text-primary-foreground  rounded-full mx-o"
            variant="outline"
          >
            Start for free
          </Button>
        </div>
      </div>
      <div className="  flex flex-1 flex-wrap justify-center items-center gap-6  h-full ">
        {icons.map((icon, index) => (
          <Image
            key={index}
            src={icon}
            alt={`icon-${index + 1}`}
            height={50}
            className=" aspect-auto  transition-transform duration-200"
          />
        ))}
      </div>
    </section>
  );
};

export default CTA;
