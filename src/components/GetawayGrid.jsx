import { motion } from "framer-motion";
import { fadeUp } from "../motion/variants";

const images = [
  {
    src: "https://s1.cdn.autoevolution.com/images/news/tiny-japanese-kei-camper-has-everything-you-need-for-that-van-life-163832_1.jpg",
    from: { x: -40, rotate: -1.5 },
  },
  {
    src: "https://assets.thehansindia.com/h-upload/2019/12/27/248830-worldtour.jpg",
    from: { y: 40, scale: 0.96 },
  },
  {
    src: "https://khaleejmag.com/wp-content/uploads/2022/05/Traveling-the-World.jpg",
    from: { x: 40, rotate: 1.5 },
  },
];

export default function GetawayGrid() {
  return (
    <section className="py-32 bg-palette2 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="font-serif text-[56px] leading-tight text-center"
         >
          Find your next getaway
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-8 max-w-4xl mx-auto text-center text-lg text-white/90"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua.
        </motion.p>

        {/* Images */}
        <div className="mt-24 flex flex-col md:flex-row gap-14 items-end">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, ...img.from }}
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
              }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`w-full md:w-1/3 ${
                i === 1 ? "md:-mt-10" : ""
              }`}
            >
              <img
                src={img.src}
                alt="Getaway"
                className="w-full h-auto object-cover"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
