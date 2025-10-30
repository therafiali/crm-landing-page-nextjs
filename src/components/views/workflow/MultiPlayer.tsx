import TESTMONIAL_IMAGE from "@/assets/icons/AvatarBoy.png";
import ValueHeading from "../value-proposition/ValueHeading";
import ValueTestimonial from "../value-proposition/ValueTestimonial";

const MultiPlayer = () => {
  return (
    <section className="mt-16 px-16">
      <ValueHeading
        heading1={"Designed for"}
        heading2={"multiplayer."}
        description={
          "The first trully multiplayer CRM. After all, the best work doesn’t come from silos."
        }
      />

      <ValueTestimonial
        IMAGE={TESTMONIAL_IMAGE}
        testimonial={`Attio has played a crucial role in scaling, building out and evolving our go-to-market model. It allows my team to easily stay on top of everything.`}
        author={`Alon Bartur`}
        role={"Co-founder & CEO, Dopt"}
      />
    </section>
  );
};

export default MultiPlayer;
