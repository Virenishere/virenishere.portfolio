'use client';

import React from 'react';
import ReachMe from './ReachMe';
import { SectionWrapper } from './SectionWrapper';
import { DiscordPresence } from './ui/discord/DiscordPresence';
import { Tip } from './ui/tip/Tip';
import { CardContainer, CardItem } from './ui/3d-card/ThreeDCard';
import Image from 'next/image';
import profilepic from '@/assets/images/pfp.jpg';
import site from '@/data/site.json';

export default function Introduction() {
  return (
    <SectionWrapper>
      <div className="flex flex-col py-6" id="home">
        <div className="flex w-full justify-between items-center gap-6 mb-12 md:mb-24">
          <ReachMe />
          <div className="relative animate-float hidden md:flex flex-col items-center mr-0 lg:mr-8 shrink-0">
            <CardContainer className="cursor-default">
              <CardItem>
                <Image
                  src={profilepic}
                  alt="profile"
                  width={400}
                  height={400}
                  sizes="(min-width: 1024px) 400px, 300px"
                  className="rounded-[3rem] select-none pointer-events-none w-[260px] h-[260px] lg:w-[400px] lg:h-[400px] object-cover"
                  draggable={false}
                  priority
                />
              </CardItem>
            </CardContainer>
          </div>
        </div>
        <div className="flex justify-between items-stretch w-full flex-col md:flex-row gap-8">
          <div className="md:w-[50%] w-full min-w-0">
            <p className="font-jetbrain mb-4 text-2xl text-green-300 md:hidden">
              activity
            </p>
            <DiscordPresence
              userId={
                process.env.NEXT_PUBLIC_DISCORD_USER_ID ||
                site.discord.userId ||
                ''
              }
              username={site.discord.username}
              containerClass="bg-transparent px-0 px-2"
              activityClass="text-green-300"
              detailContainerClass="gap-1"
              detailsClass="text-white"
              progressBarClass="bg-green-300"
              stateClass="text-green-200/80"
              userClass="text-green-300"
              timeClass="text-green-300"
            />
          </div>
          <div className="md:w-[50%] w-full min-w-0" id="bio">
            <p className="font-jetbrain mb-4 text-2xl text-green-300 md:hidden">
              bio
            </p>
            <div className="md:ml-6 relative">
              <div
                aria-hidden
                className="absolute -inset-px rounded-2xl bg-[radial-gradient(60%_120%_at_50%_0%,rgba(134,239,172,0.22),transparent_70%)] opacity-80 blur-md -z-10"
              />
              <div className="relative px-5 py-5 md:px-6 md:py-6 rounded-2xl border border-green-300/40 bg-green-950/15 backdrop-blur-sm shadow-[0_0_30px_rgba(134,239,172,0.08)]">
                <div className="flex items-center gap-2 mb-3 font-jetbrain text-xs text-green-300/90">
                  <span className="h-2 w-2 rounded-full bg-green-300 inline-block" />
                  <span>~/about.md</span>
                </div>
                <div className="font-grotesk text-base md:text-lg leading-[1.75rem] text-white/80 select-none">
                  Hey, I&apos;m{' '}
                  <span className="text-white font-medium">Virender</span> — an{' '}
                  <Tip name="AI & Full-Stack Engineer" tip="1.5+ years exp" />{' '}
                  from India,{' '}
                  <Tip
                    name="open to new opportunities"
                    tip="let's build together"
                  />
                  . Previously at{' '}
                  <Tip name="Binaire Pvt. Ltd." tip="IRIX Photo Editor v3" />. I
                  specialize in{' '}
                  <span className="text-green-300 font-jetbrain">
                    Python, FastAPI, Node.js, TypeScript &amp; React
                  </span>
                  , shipping AI-powered apps, SaaS platforms, and event-driven
                  backend systems.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
