import ValueContainer from "./ValueContainer";
import ValueHeading from "./ValueHeading";
import ValueTestimonial from "./ValueTestimonial";
import TESTMONIAL_IMAGE from "@/assets/icons/Avatar.png";

const ValueMainComponent = () => {
  return (
    <section className="mt-16 px-16">
      <ValueHeading
        heading1={"A CRM created"}
        heading2={"to be your own."}
        description={
          "Tweak anything and everything to ensure Attio fits your business, not the other way around."
        }
      />
      <ValueContainer />
      <ValueTestimonial
        IMAGE={TESTMONIAL_IMAGE}
        testimonial={`My team loves Attio’s reporting system because it’s so dynamic. We can splice our data in so many different ways and combinations.`}
        author={`DeGrasse Schrader`}
        role={"Chief of Staff, Pallet"}
      />
    </section>
  );
};

export default ValueMainComponent;
