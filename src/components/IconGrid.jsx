import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { useRef } from "react";

const items = [
  {
    title: "Trekking",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    title: "Camping",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
  },
  {
    title: "Beach Tents",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    title: "News & Events",
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  },
];

export default function IconGrid() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={ref} className="py-28 overflow-hidden">
      {/* ✅ WIDTH CONTAINER */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const rawY = useTransform(
              scrollYProgress,
              [0, 1],
              [0, 50 + index * 15]
            );

            const y = useSpring(rawY, {
              stiffness: 35,
              damping: 30,
              mass: 1.5,
            });

            return (
              <motion.div
                key={item.title}
                style={{ y }}
                className="relative h-[240px] overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-palette2/80" />

                <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
                  <h4 className="font-serif text-base tracking-wide">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
