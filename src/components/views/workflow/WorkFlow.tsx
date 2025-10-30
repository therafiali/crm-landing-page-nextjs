import TESTMONIAL_IMAGE from "@/assets/icons/AvatarMEN.png";
import ValueHeading from "../value-proposition/ValueHeading";
import ValueContainer from "../value-proposition/ValueContainer";
import ValueTestimonial from "../value-proposition/ValueTestimonial";

const WorkFlow = () => {
  return (
    <section className="mt-16 px-16">
      <ValueHeading
        heading1={"Modeled around your"}
        heading2={"data and workflows."}
        description={
          "A CRM should go beyond deals. Attio is built for any business process."
        }
      />

      <ValueTestimonial
        IMAGE={TESTMONIAL_IMAGE}
        testimonial={`Attio is an incredibly flexible product, you can build anything on it. It gives you the tools you need to build a CRM that’s exactly right to your business, your data, and your processes.`}
        author={`Filip Mark`}
        role={"Chief of Staff, Passionfroot"}
      />
    </section>
  );
};

export default WorkFlow;
