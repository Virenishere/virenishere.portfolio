import React from 'react';
import { Javascript } from '@/assets/logos/javascript';
import { Typescript } from '@/assets/logos/typescript';
import { Python } from '@/assets/logos/python';
import { Fastapi } from '@/assets/logos/fastapi';
import { React as ReactIcon } from '@/assets/logos/react';
import { Next } from '@/assets/logos/next';
import { Nodejs } from '@/assets/logos/nodejs';
import { Express } from '@/assets/logos/express';
import { Ai } from '@/assets/logos/ai';
import { Aws } from '@/assets/logos/aws';
import { Cloudflare } from '@/assets/logos/cloudfare';
import { Vercel } from '@/assets/logos/vercel';
import { Docker } from '@/assets/logos/docker';
import { Mongodb } from '@/assets/logos/mongodb';
import { Postgressql } from '@/assets/logos/postgressql';
import { Redis } from '@/assets/logos/redis';
import { Bash } from '@/assets/logos/bash';
import { Git } from '@/assets/logos/git';
import { Convex } from '@/assets/logos/convex';
import { CiCd } from '@/assets/logos/cicd';

export type Skill = {
  name: string;
  logo: React.ReactNode;
};

export type SkillRow = {
  shadow: string;
  minWidth: string;
  skills: Skill[];
};

// 20 skills arranged as an inverted pyramid: 6 → 5 → 4 → 3 → 2
// Python, FastAPI, Node.js first, followed by the rest of the stack.
export const skillRows: SkillRow[] = [
  {
    shadow: '#86efac',
    minWidth: 'min-w-[90px] md:min-w-[115px]',
    skills: [
      { name: 'Python', logo: <Python /> },
      { name: 'FastAPI', logo: <Fastapi /> },
      { name: 'Node.js', logo: <Nodejs /> },
      { name: 'TypeScript', logo: <Typescript /> },
      { name: 'React', logo: <ReactIcon /> },
      { name: 'Next.js', logo: <Next /> },
    ],
  },
  {
    shadow: '#bbf7d0',
    minWidth: 'min-w-[100px] md:min-w-[130px]',
    skills: [
      { name: 'Express', logo: <Express /> },
      { name: 'JavaScript', logo: <Javascript /> },
      { name: 'AI / LLM', logo: <Ai /> },
      { name: 'Postgres', logo: <Postgressql /> },
      { name: 'MongoDB', logo: <Mongodb /> },
    ],
  },
  {
    shadow: '#a7f3d0',
    minWidth: 'min-w-[115px] md:min-w-[150px]',
    skills: [
      { name: 'Redis', logo: <Redis /> },
      { name: 'Convex', logo: <Convex /> },
      { name: 'Docker', logo: <Docker /> },
      { name: 'AWS', logo: <Aws /> },
    ],
  },
  {
    shadow: '#86efac',
    minWidth: 'min-w-[130px] md:min-w-[170px]',
    skills: [
      { name: 'CI/CD', logo: <CiCd /> },
      { name: 'Cloudflare', logo: <Cloudflare /> },
      { name: 'Vercel', logo: <Vercel /> },
    ],
  },
  {
    shadow: '#ffffff',
    minWidth: 'min-w-[150px] md:min-w-[200px]',
    skills: [
      { name: 'Bash', logo: <Bash /> },
      { name: 'Git', logo: <Git /> },
    ],
  },
];
