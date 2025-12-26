'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute start-4 md:start-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2" />

      <div className="space-y-12">
        {events.map((event, index) => (
          <motion.div
            key={event.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={cn(
              'relative grid md:grid-cols-2 gap-8 md:gap-16',
              index % 2 === 0 ? '' : 'md:text-end'
            )}
          >
            {/* Timeline dot */}
            <div className="absolute start-4 md:start-1/2 w-4 h-4 bg-brand-yellow rounded-full transform -translate-x-1/2 border-4 border-white shadow" />

            {/* Content */}
            <div
              className={cn(
                'ps-12 md:ps-0',
                index % 2 === 0 ? 'md:pe-16 md:text-end' : 'md:col-start-2 md:ps-16 md:text-start'
              )}
            >
              <div className="inline-block px-3 py-1 bg-brand-yellow/10 text-brand-yellow font-bold rounded-full text-sm mb-3">
                {event.year}
              </div>
              <h3 className="text-xl font-bold text-neutral-dark mb-2">
                {event.title}
              </h3>
              <p className="text-neutral-gray">
                {event.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
