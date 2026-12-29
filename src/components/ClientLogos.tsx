"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const CLIENTS = [
  {
    name: "Bain & Company",
    href: "https://www.bain.com/",
    src: "/clients/bain-and-company.svg",
    width: 279,
    height: 31,
    imgClassName: "h-6 w-auto max-w-[10.5rem] sm:h-7 sm:max-w-[12.5rem]",
  },
  {
    name: "Allianz",
    href: "https://www.allianz.com/",
    src: "/clients/allianz.svg",
    width: 400,
    height: 99,
    imgClassName: "h-9 w-auto max-w-[8.5rem] sm:h-10 sm:max-w-[10rem]",
  },
  {
    name: "Booking.com",
    href: "https://www.booking.com/",
    src: "/clients/booking-com.svg",
    width: 500,
    height: 83,
    imgClassName: "h-7 w-auto max-w-[11rem] sm:h-8 sm:max-w-[13rem]",
  },
] as const;

export default function ClientLogos() {
  return (
    <section
      className="border-t border-zinc-800 bg-[#09090b] py-14 md:py-16"
      aria-labelledby="worked-with-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2
          id="worked-with-heading"
          className="mb-10 text-center text-[11px] font-normal uppercase tracking-[0.22em] text-zinc-500"
        >
          Worked with
        </h2>

        <ul className="flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-16 md:gap-24">
          {CLIENTS.map((client, i) => (
            <motion.li
              key={client.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className="flex items-center justify-center"
            >
              <a
                href={client.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${client.name} website (opens in a new tab)`}
                className="inline-flex items-center justify-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                <Image
                  src={client.src}
                  alt=""
                  width={client.width}
                  height={client.height}
                  className={`${client.imgClassName} object-contain opacity-70 brightness-0 invert transition-opacity duration-200 hover:opacity-100`}
                />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
