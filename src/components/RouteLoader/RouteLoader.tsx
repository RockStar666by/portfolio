import React from 'react';
import ReactDOM from 'react-dom';
import './RouteLoader.scss';

export const RouteLoader: React.FC = () => {
  if (typeof document === 'undefined') return null;

  return ReactDOM.createPortal(
    <div className="route-loader" role="progressbar" aria-label="Loading page">
      <span className="route-loader-bar" />
    </div>,
    document.body
  );
};
