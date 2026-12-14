import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { HomePage } from '../../pages/HomePage/HomePage';

const AboutPage = lazy(() =>
  import('../../pages/AboutPage/AboutPage').then((module) => ({
    default: module.AboutPage,
  }))
);
const ProjectsPage = lazy(() =>
  import('../../pages/ProjectsPage/ProjectsPage').then((module) => ({
    default: module.ProjectsPage,
  }))
);
const ContactsPage = lazy(() =>
  import('../../pages/ContactsPage/ContactsPage').then((module) => ({
    default: module.ContactsPage,
  }))
);
const CVPage = lazy(() =>
  import('../../pages/CVPage/CVPage').then((module) => ({
    default: module.CVPage,
  }))
);
const NotFound = lazy(() =>
  import('../../pages/NotFound/NotFound').then((module) => ({
    default: module.NotFound,
  }))
);

export const AppRouter: React.FC = () => {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="my-cv" element={<CVPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
