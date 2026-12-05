'use client';

import React from 'react';
import { SectionWrapper } from './SectionWrapper';
import { Tip } from './ui/tip/Tip';
import { WorkCard } from './WorkCard';
import experiences from '@/constants/experience';
import site from '@/data/site.json';

export default function Work() {
  return (
    <SectionWrapper>
      <div
        className="mt-8 flex justify-center items-center flex-col md:py-8"
        id="work"
      >
        <div className="text-green-300/95 text-3xl md:text-8xl font-bold font-grotesk md:before:content-['<>'] before:h-[300px] before:text-[250px] before:text-green-300/30 before:font-[700] before:-z-10 before:select-none before:translate-x-[-280%] before:translate-y-[-10%] webkit_text_stroke before:opacity-[0.25] before:tracking-[-0.1em] before:absolute text-[65px] md:text-[96px] relative" />
        <Tip tip="there's more trust me" className="self-center">
          <h1 className="font-jetbrain text-center text-3xl sm:text-4xl md:text-5xl mb-10 sm:mb-14 md:mb-16">
            <span className="text-white">code</span>
            <span className="text-green-300">:</span>
            <span className="text-green-300">work</span>
          </h1>
        </Tip>
        <div className="w-full flex justify-center items-center flex-col">
          {experiences.map((exp, index) => (
            <WorkCard key={index} {...exp} />
          ))}
        </div>
        {site.education && (
          <div className="w-full max-w-full lg:max-w-[800px] border border-green-300/35 bg-black/80 rounded-xl px-5 sm:px-8 py-5 mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow-[2px_4px_0px_1px_#86efac] md:shadow-[4px_4px_0px_1px_#86efac]">
            <div>
              <span className="font-jetbrain text-xs text-green-300 uppercase tracking-wider">
                education
              </span>
              <h3 className="font-grotesk text-lg sm:text-xl text-white mt-0.5">
                {site.education.degree}
              </h3>
              <p className="font-jetbrain text-xs sm:text-sm text-white/75 mt-0.5">
                {site.education.institution}
              </p>
            </div>
            <span className="font-jetbrain text-xs sm:text-sm text-green-300 shrink-0">
              {site.education.startDate} - {site.education.endDate}
            </span>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
