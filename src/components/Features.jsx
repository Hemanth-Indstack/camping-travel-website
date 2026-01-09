import { motion } from "framer-motion";
import { container, fadeUp } from "../motion/variants";

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-6 text-center"
      >
        <motion.h2
          variants={fadeUp}
          className="font-serif text-4xl"
        >
          Outdoor Recreation
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-2xl mx-auto text-gray-600"
        >
          Sample text. Click to select the text box. Click again or double click
          to start editing the text.
        </motion.p>
      </motion.div>
    </section>
  );
}
