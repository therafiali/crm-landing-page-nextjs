import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image, { ImageProps } from "next/image";

const ValueTestimonial = ({
  IMAGE,
  testimonial,
  author,
  role,
}: {
  IMAGE: StaticImport;
  testimonial: String;
  author: String;
  role: String;
}) => {
  return (
    <div className="mt-8 max-w-md mx-auto  flex flex-col justify-center items-center">
      <Image src={IMAGE} alt="TESTMONIAL_IMAGE" className="" />
      <div>
        <blockquote className="mt-6 border-l-2 pl-6  dark:text-white ">
          &quot;{testimonial}&quot;
        </blockquote>
      </div>
      <div className="mt-8">
        <p className="text-sm text-center font-medium dark:text-white  ">{author}</p>
        <p className="text-xs text-center dark:text-white ">{role}</p>
      </div>
    </div>
  );
};

export default ValueTestimonial;
