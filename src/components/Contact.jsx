import { motion } from "framer-motion";
import { container, fadeUp } from "../motion/variants";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url(https://assets.nicepagecdn.com/d2cc3eaa/2625193/images/contact.jpg)",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 text-white"
      >
        {/* Left */}
        <motion.div variants={fadeUp}>
          <h2 className="font-serif text-4xl">
            Contact Us
          </h2>

          <p className="mt-6 text-gray-200">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>

          <a className="inline-block mt-10 border-2 border-white px-8 py-3 rounded-full">
            Contact Us
          </a>
        </motion.div>

        {/* Right Form */}
        <motion.form
          variants={fadeUp}
          className="space-y-6"
        >
          <input
            type="text"
            placeholder="Name"
            className="w-full bg-transparent border-b border-white py-2 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border-b border-white py-2 outline-none"
          />
          <textarea
            placeholder="Message"
            rows="4"
            className="w-full bg-transparent border-b border-white py-2 outline-none"
          />
          <button className="border-2 border-white px-8 py-3 rounded-full">
            Submit
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
}
