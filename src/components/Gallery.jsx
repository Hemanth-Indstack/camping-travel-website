import { useState } from "react";
import Lightbox from "./Lightbox";

const images = [
  "https://assets.nicepagecdn.com/d2cc3eaa/2625193/images/3.jpg",
  "https://assets.nicepagecdn.com/d2cc3eaa/2625193/images/37.jpg",
  "https://assets.nicepagecdn.com/d2cc3eaa/2625193/images/fd.jpg",
];

export default function Gallery() {
  const [open, setOpen] = useState(null);

  return (
    <section id="gallery" className="py-24">
      <div className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto">
        {images.map((img, i) => (
          <div
            key={i}
            onClick={() => setOpen(img)}
            className="relative cursor-pointer group"
          >
            <div
              className="h-80 bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />
          </div>
        ))}
      </div>

      {open && <Lightbox img={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
