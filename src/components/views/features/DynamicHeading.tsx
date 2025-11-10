const DynamicHeading = ({
  heading1,
  heading2,
  description,
}: {
  heading1: string;
  heading2: string;
  description: string;
}) => {
  return (
    <div className="pt-20 ">
      <div className="flex gap-x-5 items-start ">
        <div>
          <h2 className=" h-full text-3xl font-bold tracking-tight first:mt-0">
            <span className="text-Base-400  dark:text-black">{heading1} </span>{" "}
            <span className="text-Base-100  dark:text-black">{heading2}</span>
          </h2>
          <p className="leading-7 [&:not(:first-child)]:mt-6 max-w-sm text-sm text-Base-200  dark:text-black">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DynamicHeading;
