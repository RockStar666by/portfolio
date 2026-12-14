import type { ComponentType } from 'react';

type PageComponent = ComponentType;

const loaded = new Map<string, PageComponent>();
const inflight = new Map<string, Promise<PageComponent>>();

const pageLoaders: Record<string, () => Promise<PageComponent>> = {
  '/about': () =>
    import('../../pages/AboutPage/AboutPage').then(
      (module) => module.AboutPage
    ),
  '/projects': () =>
    import('../../pages/ProjectsPage/ProjectsPage').then(
      (module) => module.ProjectsPage
    ),
  '/contacts': () =>
    import('../../pages/ContactsPage/ContactsPage').then(
      (module) => module.ContactsPage
    ),
  '/my-cv': () =>
    import('../../pages/CVPage/CVPage').then((module) => module.CVPage),
};

const loadNotFound = (): Promise<PageComponent> =>
  import('../../pages/NotFound/NotFound').then((module) => module.NotFound);

const normalizePath = (pathname: string): string => {
  if (!pathname) return '/';
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
};

const keyFor = (pathname: string): string => {
  const path = normalizePath(pathname);
  if (path === '/' || path in pageLoaders) return path;
  return '*';
};

export const registerPage = (key: string, page: PageComponent): void => {
  loaded.set(key, page);
};

export const isRouteReady = (pathname: string): boolean =>
  loaded.has(keyFor(pathname));

export const getLoadedPage = (pageKey: string): PageComponent | null =>
  loaded.get(pageKey) ?? null;

export const preloadRoute = (pathname: string): Promise<PageComponent> => {
  const key = keyFor(pathname);
  const ready = loaded.get(key);
  if (ready) return Promise.resolve(ready);

  const pending = inflight.get(key);
  if (pending) return pending;

  const load = key === '/' ? null : pageLoaders[key] ?? loadNotFound;
  if (!load) {
    return Promise.reject(new Error('Home page is not registered'));
  }

  const promise = load()
    .then((page) => {
      loaded.set(key, page);
      inflight.delete(key);
      return page;
    })
    .catch((error: unknown) => {
      inflight.delete(key);
      throw error;
    });

  inflight.set(key, promise);
  return promise;
};
