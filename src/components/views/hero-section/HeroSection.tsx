import { Button } from "@/components/shared/Button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import HeroLight from "@/assets/Hero.png";
import HeroDark from "@/assets/Graphic.png";

const HeroSection = () => {
  return (
    <>
      <section className="mt-8">
        <div className="bg-Dark-100 w-4/12 border rounded-3xl mx-auto group max-w-xl">
          <div className="flex items-center">
            <div className="bg-Base-600 border rounded-2xl w-16 h-8 m-1">
              <p className="text-Base-100 text-sm font-bold flex items-center justify-center h-full">
                New
              </p>
            </div>
            <p className="text-sm flex justify-evenly items-center w-full">
              How Pallet uses zara to power their GTM{" "}
              <span>
                <ArrowUpRight
                  className="group-hover:rotate-45 duration-200 hover:transition-transform"
                  size={16}
                />
              </span>
            </p>
          </div>
        </div>

        <div>
          <h1 className="scroll-m-20 text-center text-6xl font-bold mt-8 tracking-tight text-balance text-primary-foreground">
            Customer <br /> relationship magic.
          </h1>
          <p className="max-w-md mx-auto leading-7 mt-6 text-primary-foreground text-base text-center">
            Powerful, flexible and data-driven, zara makes it easy to build the
            exact CRM your business needs.
          </p>
        </div>

        <div className="flex justify-center items-center gap-x-5 mt-8">
          <Button
            className="bg-primary-foreground text-white dark:text-black rounded-full"
            variant="default"
          >
            Start for free
          </Button>
          <Button
            className="bg-Base-100 text-primary-foreground rounded-full"
            variant="outline"
          >
            Start for free
          </Button>
        </div>
      </section>

      {/* Image changes automatically based on dark/light mode */}
      <section>
        <div className="mx-auto w-full">
          <div className="mx-auto mt-8 w-fit mask-corners">
            <Image
              src={HeroLight}
              alt="Hero light image"
              className="cursor-pointer rounded-3xl block dark:hidden"
              width={1000}
            />
            <Image
              src={HeroDark}
              alt="Hero dark image"
              className="cursor-pointer rounded-3xl hidden dark:block"
              width={1000}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
