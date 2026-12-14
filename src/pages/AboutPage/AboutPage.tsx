import React from 'react';
import aboutImage from '../../assets/images/account.webp';
import './AboutPage.scss';
import { PageInfo } from '../../components/PageInfo/PageInfo';
import { Timeline } from '../../components/Timeline/Timeline';
import { SkillsContainer } from '../../components/SkillsContainer/SkillsContainer';
import { skills } from '../../components/SkillsContainer/skills.js';
import { preloadImage } from '../../utils/preloadImage';

preloadImage(aboutImage);
skills.forEach((skill: { image: string }) => preloadImage(skill.image));

const pageInfo = {
  header: 'About',
  text: 'Game client engineer and rendering lead at SportData since July 2024. I ship PixiJS and Spine slot clients.',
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
