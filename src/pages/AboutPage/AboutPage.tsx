import React from 'react';
import aboutImage from '../../assets/images/account.webp';
import './AboutPage.scss';
import { PageInfo } from '../../components/PageInfo/PageInfo';
import { Timeline } from '../../components/Timeline/Timeline';
import { SkillsContainer } from '../../components/SkillsContainer/SkillsContainer';

const pageInfo = {
  header: 'About',
  text: 'Game client engineer and rendering lead. I ship PixiJS and Spine clients: round architecture, skeletal animation, and 60 FPS budgets on low-end Android. React and Svelte are the lobby and tools shell, not the game loop.\n\nRendering lead at SportData since July 2024. I also mentor at The Rolling Scopes School. Based in Minsk. Russian — native. English — B2.',
  image: aboutImage,
};

export const AboutPage: React.FC = () => {
  return (
    <section className="about-page-container">
      <PageInfo {...pageInfo}></PageInfo>
      <Timeline />
      <SkillsContainer />
    </section>
  );
};
