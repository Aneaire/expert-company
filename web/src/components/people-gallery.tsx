'use client'

import { motion } from "framer-motion"
import Image from "next/image"

const images = [
  {
    src: "/images/blog/pexels-fauxels-3184292.jpg",
    alt: "Team collaborating on business strategy and data analysis",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/images/blog/pexels-divinetechygirl-1181717.jpg",
    alt: "Two professionals in a productive conversation at the office",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/blog/pexels-divinetechygirl-1181675.jpg",
    alt: "Developer coding across multiple monitors",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/blog/pexels-jopwell-2422280.jpg",
    alt: "Colleagues having a collaborative discussion in modern workspace",
    className: "col-span-1 row-span-2",
  },
  {
    src: "/images/blog/pexels-quang-nguyen-vinh-222549-2159065.jpg",
    alt: "People working together in a creative workspace",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/images/blog/pexels-savvas-stavrinos-270619-814544.jpg",
    alt: "Business partnership handshake representing trust and collaboration",
    className: "col-span-2 row-span-1",
  },
]

export function PeopleGallery() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-lg">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our People</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Powered by talented people worldwide
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-sm">
            3,201+ professionals across 19+ countries working together to deliver exceptional results for your business.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] sm:auto-rows-[240px] lg:auto-rows-[280px] gap-3 sm:gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/10 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
