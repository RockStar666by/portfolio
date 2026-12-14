import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from '../../pages/HomePage/HomePage';
import { RouteLoader } from '../RouteLoader/RouteLoader';
import {
  getLoadedPage,
  isRouteReady,
  preloadRoute,
  registerPage,
} from './loadRoute';

registerPage('/', HomePage);

const ResolvedPage: React.FC<{ pageKey: string }> = ({ pageKey }) => {
  const Page = getLoadedPage(pageKey);
  if (!Page) return null;
  return <Page />;
};

export const AppRouter: React.FC = () => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [pending, setPending] = useState(
    () => !isRouteReady(location.pathname)
  );

  useEffect(() => {
    let cancelled = false;

    if (!isRouteReady(location.pathname)) {
      setPending(true);
    }

    preloadRoute(location.pathname)
      .then(() => {
        if (cancelled) return;
        setDisplayLocation(location);
        setPending(false);
      })
      .catch(() => {
        if (!cancelled) setPending(false);
      });

    return () => {
      cancelled = true;
    };
  }, [location]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [displayLocation.pathname]);

  return (
    <>
      {pending ? <RouteLoader /> : null}
      <Routes location={displayLocation}>
        <Route path="/" element={<HomePage />} />
        <Route path="about" element={<ResolvedPage pageKey="/about" />} />
        <Route path="projects" element={<ResolvedPage pageKey="/projects" />} />
        <Route path="contacts" element={<ResolvedPage pageKey="/contacts" />} />
        <Route path="my-cv" element={<ResolvedPage pageKey="/my-cv" />} />
        <Route path="*" element={<ResolvedPage pageKey="*" />} />
      </Routes>
    </>
  );
};
