import Image from "next/image";
import BOX from "@/assets/icons/Group.svg";

const ValueHeading = ({
  heading1,
  heading2,
  description,
}: {
  heading1: string;
  heading2: string;
  description: string;
}) => {
  return (
    <div>
      <div className="flex gap-x-5 items-start ">
        <Image src={BOX} alt="Box" />
        <div>
          <h2 className=" h-full text-3xl font-bold tracking-tight first:mt-0 dark:text-white">
            {heading1} <br /> {heading2}
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6 max-w-sm text-sm dark:text-white">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ValueHeading;
