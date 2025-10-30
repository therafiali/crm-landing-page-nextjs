import { Button } from "@/components/shared/Button";
import ICON1 from "@/assets/icons/Graphic-CTA.png";
import Image from "next/image";

const SECONDCTA = () => {
  return (
    <section className=" flex px-20 items-center justify-center bg-Blue-600  ">
      <div className="flex-1 ">
        <h2 className="scroll-m-20  text-4xl font-bold tracking-tight first:mt-0">
          <span className="text-Blue-300">Ready to build your </span>
          <br />
          <span className="text-Blue-300">team's </span>
          <span className="text-Base-100">dream CRM?</span>
        </h2>
        {/* <p className="leading-7 text-sm max-w-xs">
          Attio is audited and certified by industry leading Third Party
          standards.
        </p> */}
        <div className="flex  items-center gap-x-5 mt-8 ">
          <Button
            className="bg-Blue-500 text-white rounded-full mx-0"
            variant="default"
          >
            Start for free
          </Button>
          <Button
            className="bg-transparent text-Blue-100 outline-Blue-400  rounded-full mx-o"
            variant="outline"
          >
            Start for free
          </Button>
        </div>
      </div>
      <div className="  flex flex-1 flex-wrap justify-center items-center gap-6  h-full ">
        <Image
          src={ICON1}
          alt={`icon`}
          
          className=" aspect-auto  transition-transform duration-200"
        />
      </div>
    </section>
  );
};

export default SECONDCTA;
