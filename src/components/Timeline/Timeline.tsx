import React from 'react';
import './Timeline.scss';

export const Timeline: React.FC = () => {
  return (
    <div className="timeline-wrapper">
      <div className="timeline-container">
        <div className="post">
          <div className="title big">2024 – now</div>
          <div className="body">
            <p>
              Game client engineer and rendering lead at SportData since July
              2024. I ship PixiJS and Spine slot clients.
            </p>
            <a className="link" href="https://promatic.com">
              Game demos
            </a>
          </div>
        </div>
        <div className="post">
          <div className="title">2022 – 2026</div>
          <div className="body">
            <p>
              Mentor at The Rolling Scopes School from May 2022 to September
              2026, part-time and remote. Reviewed student work and ran
              technical interviews.
            </p>
          </div>
        </div>
        <div className="post">
          <div className="title">2022 – 2024</div>
          <div className="body">
            <p>
              Frontend developer at AIBY / BP Mobile from May 2022 to July 2024.
              Product UI and internal tools in React, Svelte, Vue, and Node.js.
            </p>
          </div>
        </div>
        <div className="post">
          <div className="title">2021</div>
          <div className="body">
            <p>Completed The Rolling Scopes School React course (2021 Q3).</p>
            <a
              className="link"
              href="https://app.rs.school/certificate/ith7gxcc"
            >
              View certificate
            </a>
          </div>
        </div>
        <div className="post">
          <div className="title">2021</div>
          <div className="body">
            <p>
              Completed The Rolling Scopes School JavaScript/Front-end
              certificate.
            </p>
            <a
              className="link"
              href="https://app.rs.school/certificate/2faovg51"
            >
              View certificate
            </a>
          </div>
        </div>
        <div className="post">
          <div className="title">2012 – 2017</div>
          <div className="body">
            <p>
              Graduated from Belarusian National Technical University with a
              bachelor&apos;s degree in Power Engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
