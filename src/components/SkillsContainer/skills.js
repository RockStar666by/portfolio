import git from '../../assets/images/skills/git.webp';
import jest from '../../assets/images/skills/jest.webp';
import js from '../../assets/images/skills/js.webp';
import mongodb from '../../assets/images/skills/mongodb.webp';
import nestjs from '../../assets/images/skills/nestjs.webp';
import nodejs from '../../assets/images/skills/nodejs.webp';
import postgres from '../../assets/images/skills/postgres.webp';
import react from '../../assets/images/skills/react.webp';
import ts from '../../assets/images/skills/ts.webp';

const names = [
  'PixiJS v5',
  'PixiJS v8',
  'WebGL',
  'Canvas',
  'Spine',
  'Blend-run batching',
  'Draw-call profiling',
  'Texture pooling',
  'TypeScript',
  'JavaScript',
  'XState',
  'React',
  'Svelte',
  'Vue.js',
  'Lottie',
  'GSAP',
  'Node.js',
  'Express.js',
  'Nest.js',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
  'Firebase',
  'Figma',
  'Zeplin',
  'Photoshop',
  'Jira',
  'Git',
  'Docker',
  'FontForge',
  'Jest',
  'Cypress',
  'WebSocket',
  'REST API',
  'Claude',
  'Cursor',
  'Codex',
];

const icons = {
  TypeScript: ts,
  JavaScript: js,
  React: react,
  'Node.js': nodejs,
  'Nest.js': nestjs,
  PostgreSQL: postgres,
  MongoDB: mongodb,
  Git: git,
  Jest: jest,
};

export const skills = names.map((name, index) => ({
  id: index + 1,
  name,
  image: icons[name],
}));
