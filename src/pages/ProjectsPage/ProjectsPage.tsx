import React from 'react';
import projectImage from '../../assets/images/project.webp';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import './ProjectsPage.scss';
import { PageInfo } from '../../components/PageInfo/PageInfo';
import { projects } from './projects.js';
import { preloadImage } from '../../utils/preloadImage';

preloadImage(projectImage);
projects.forEach((project: { image: string }) => preloadImage(project.image));

const pageInfo = {
  header: 'Projects',
  text: 'Selected work.',
  image: projectImage,
};

export const ProjectsPage: React.FC = () => {
  return (
    <section className="projects-page-container">
      <PageInfo {...pageInfo} />
      <div className="projects-container">
        {projects.map((project) => {
          return <ProjectCard key={project.id} {...project} />;
        })}
      </div>
    </section>
  );
};
