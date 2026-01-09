import { motion } from "framer-motion";
import { container, fadeUp } from "../motion/variants";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url(https://assets.nicepagecdn.com/d2cc3eaa/2625193/images/3.jpg)",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto px-6 pt-44 pb-24"
      >
        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          className="font-serif text-4xl md:text-6xl text-center"
        >
          Where Can I Camp?
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          variants={fadeUp}
          className="mt-8 text-lg md:text-xl max-w-4xl mx-auto text-center leading-relaxed"
        >
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
          ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit.
        </motion.p>

        {/* Buttons – NICEPAGE STYLE (split layout) */}
        <motion.div
          variants={fadeUp}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          <div className="md:text-right">
            <a
              href="#"
              className="inline-block border-2 border-white bg-palette2 text-white px-10 py-3 rounded-full"
            >
              Why Camp?
            </a>
          </div>

          <div className="md:text-left">
            <a
              href="#"
              className="inline-block border-2 border-white px-10 py-3 rounded-full hover:bg-white hover:text-black transition"
            >
              How to Camp
            </a>
          </div>
        </motion.div>

        {/* Image Credit */}
        <motion.p
          variants={fadeUp}
          className="mt-16 text-sm text-center"
        >
          Images from{" "}
          <a
            href="https://www.freepik.com/photos/nature"
            target="_blank"
            className="border-b border-white"
          >
            Freepik
          </a>
        </motion.p>
      </motion.div>
    </section>
  );
}
