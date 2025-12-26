'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface GetInTouchProps {
  locale: string;
}

export default function GetInTouch({ locale }: GetInTouchProps) {
  return (
    <section className="relative">
      <div className="grid lg:grid-cols-2">
        {/* Map Side */}
        <div className="h-[400px] lg:h-[500px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3711.5!2d39.2156553!3d21.4319777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDI1JzU1LjEiTiAzOcKwMTInNTYuNCJF!5e0!3m2!1sen!2s!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale"
          />
          {/* Custom Marker Overlay */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-full">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-success-green" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Contact Info Side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-success-green text-white p-8 lg:p-12 relative overflow-hidden"
        >
          {/* Decorative Leaf */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <ellipse cx="70" cy="30" rx="40" ry="25" transform="rotate(45 70 30)" />
            </svg>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold mb-8 italic">
            Get In Touch
          </h2>

          {/* Address */}
          <div className="flex gap-4 mb-6">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-2">Address</h3>
              <p className="text-white/90">
                Binzagr CO-RO<br />
                Al Mahjar, Jeddah 22423,<br />
                Saudi Arabia
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="flex gap-4 mb-6">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-2">Contact</h3>
              <p className="text-white/90">
                Telephone: <a href="tel:+966122202501" className="hover:underline">+966-12-220-2501</a><br />
                Fax: +966 12 638 0242<br />
                Email: <a href="mailto:info@binzcoro.com" className="hover:underline">info@binzcoro.com</a>
              </p>
            </div>
          </div>

          {/* Office Timing */}
          <div className="flex gap-4 mb-8">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-2">Office Timing</h3>
              <p className="text-white/90">
                Sunday to Thursday<br />
                8:30 am to 5:30 pm
              </p>
            </div>
          </div>

          {/* Get Directions Button */}
          <a
            href="https://maps.google.com/?q=21.4319777,39.2156553"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-yellow text-neutral-dark font-semibold px-6 py-3 rounded-full hover:bg-yellow-400 transition-colors"
          >
            Get Directions
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
