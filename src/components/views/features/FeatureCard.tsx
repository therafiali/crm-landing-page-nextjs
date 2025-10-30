import Image, { StaticImageData } from "next/image";

export const FeatureCard = ({
  ImageRef,
  title,
  description,
}: {
  ImageRef: StaticImageData;
  title: string;
  description: string;
}) => {
  return (
    <div className="border border-Base-500 p-1 rounded-3xl m-1 h-full">
      <div className="border border-Base-400 rounded-[20px] p-8 h-full">
        <Image src={ImageRef} alt="demo" />
        <h4 className="text-Base-100">{title}</h4>
        <p className="text-Base-300 text-sm max-w-48 mt-2">{description}</p>
      </div>
    </div>
  );
};
