"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const CLIENTS = [
  {
    name: "Bain & Company",
    src: "/clients/bain-and-company.svg",
    width: 279,
    height: 31,
    imgClassName: "h-7 w-auto max-w-[11.5rem] md:h-8 md:max-w-[13.5rem]",
  },
  {
    name: "Allianz",
    src: "/clients/allianz.svg",
    width: 400,
    height: 99,
    imgClassName: "h-10 w-auto max-w-[9.5rem] md:h-11 md:max-w-[11rem]",
  },
  {
    name: "Booking.com",
    src: "/clients/booking-com.svg",
    width: 500,
    height: 83,
    imgClassName: "h-8 w-auto max-w-[12rem] md:h-9 md:max-w-[14rem]",
  },
] as const;

export default function ClientLogos() {
  return (
    <section
      className="border-t border-zinc-800 py-24 bg-[#18181b]"
      aria-labelledby="worked-with-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs tracking-[0.2em] uppercase text-zinc-600">
            Worked with
          </span>
          <h2
            id="worked-with-heading"
            className="text-3xl md:text-4xl text-white mt-3"
            style={{ fontWeight: 300, letterSpacing: "0.05em" }}
          >
            Trusted by teams at
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-px border border-zinc-800 bg-zinc-800">
          {CLIENTS.map((client, i) => (
            <motion.li
              key={client.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#09090b] card-glow border border-transparent"
            >
              <figure className="flex flex-col items-center justify-center px-8 py-10 md:py-12 min-h-[9.5rem]">
                <div className="flex h-16 w-full items-center justify-center rounded-sm bg-zinc-100 px-6">
                  <Image
                    src={client.src}
                    alt={`${client.name} logo`}
                    width={client.width}
                    height={client.height}
                    className={`${client.imgClassName} object-contain`}
                  />
                </div>
                <figcaption className="mt-5 text-xs tracking-[0.14em] uppercase text-zinc-500">
                  {client.name}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
