'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Clipboard, Github, Mail, Twitter, User } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';
import AboutMe from '@/constants/aboutme';

const gmailCompose =
  'https://mail.google.com/mail/?view=cm&fs=1&to=virender288@gmail.com';
const icons = [
  {
    name: 'github',
    icon: <Github className="w-5 h-5 sm:w-6 sm:h-6" />,
    handler: () => {
      window.open(
        'https://github.com/virenishere',
        '_blank',
        'noopener,noreferrer'
      );
    },
  },
  {
    name: 'email',
    icon: <Mail className="w-5 h-5 sm:w-6 sm:h-6" />,
    handler: () => {
      window.open(gmailCompose, '_blank', 'noopener,noreferrer');
    },
  },
  {
    name: 'twitter',
    icon: <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />,
    handler: () => {
      window.open('https://x.com/virentwt', '_blank', 'noopener,noreferrer');
    },
  },
  {
    name: "Yup, that's me",
    icon: <User className="w-5 h-5 sm:w-6 sm:h-6" />,
    handler: () => {
      window.open('#');
    },
  },
];

export default function ReachMe() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const springConfig = { stiffness: 100, damping: 5 };
  const x = useMotionValue(0);
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );
  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );

  return (
    <div className="w-full min-w-0">
      <h1 className="text-green-300 drop-shadow-[0_0_24px_rgba(134,239,172,0.18)] font-bold font-grotesk md:before:content-['///'] before:h-[300px] before:text-[175px] before:text-green-300/30 before:font-[700] before:-z-10 before:select-none before:translate-x-[-100%] before:translate-y-[-20%] webkit_text_stroke before:opacity-[0.25] before:tracking-[-0.1em] before:absolute text-[44px] xs:text-[52px] sm:text-6xl md:text-7xl lg:text-8xl relative break-words leading-[1.05]">
        {AboutMe.FirstName}
      </h1>
      <div className="flex flex-col gap-2.5 sm:gap-3 mt-4 sm:mt-5 md:px-3">
        <h3 className="font-jetbrain text-base sm:text-lg md:text-2xl text-white">
          <span className="text-green-300 mr-2">&gt;</span>
          {AboutMe.Role}.
        </h3>
        <h3 className="font-jetbrain text-sm sm:text-base md:text-xl text-green-200/80">
          {AboutMe.ShortIntro}
        </h3>
      </div>
      <div className="flex gap-4 sm:gap-5 md:gap-8 pl-1 sm:pl-3 mt-5 sm:mt-6 md:mt-8 mb-5 sm:mb-6">
        {icons.map((icon, index) => (
          <div
            key={index}
            className="relative group"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {hoveredIndex === index && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                  },
                }}
                exit={{ opacity: 0, scale: 0.6 }}
                style={{
                  translateX: translateX,
                  rotate: rotate,
                  zIndex: 1000,
                  whiteSpace: 'nowrap',
                }}
                className="flex justify-center items-center"
              >
                <div className="border-solid border-2 shadow-2xl border-green-200 flex justify-center items-center px-4 absolute top-[-60px] z-[10] bg-green-300 rounded-xl ml-[1px]">
                  <span className="text-black font-grotesk text-base">
                    {icon.name}
                  </span>
                  <div className="w-0 h-0 absolute top-[30px] left-1/2 transform -translate-x-1/2 border-l-[10px] border-l-transparent border-t-[15px] border-t-green-300 border-r-[10px] border-r-transparent"></div>
                </div>
              </motion.div>
            )}
            <motion.div
              className="cursor-pointer z-[9] text-green-200/90 hover:text-green-300 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => icon?.handler()}
            >
              {icon.icon}
            </motion.div>
          </div>
        ))}
      </div>
      <div className="w-full border-solid border-[1px] border-green-300/35 bg-black/80 max-w-full relative flex items-center justify-start h-[60px] sm:h-[70px] rounded-2xl gap-4 sm:gap-8 mt-4 md:mx-3 pr-12">
        <div className="w-[10%] min-w-[32px] h-full bg-green-300 rounded-tl-2xl rounded-bl-2xl shrink-0" />
        <h4 className="text-base sm:text-xl md:text-2xl text-green-300 font-jetbrain truncate">
          npx virenishere
        </h4>
        <Clipboard
          className="cursor-pointer text-green-300 p-2 w-fit h-fit absolute right-2 md:right-4 rounded-xl border-solid border-[1px] border-green-300/35 hover:bg-green-300/10 transition"
          size={20}
          onClick={() => {
            navigator.clipboard.writeText('npx virenishere');
            toast.success('Copied to clipboard', {
              description: 'Make sure you run this in your terminal <3',
            });
          }}
        />
      </div>
    </div>
  );
}
