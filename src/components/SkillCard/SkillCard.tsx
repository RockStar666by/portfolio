import React from 'react';

import './SkillCard.scss';

import { SkillCardInt } from '../../interfaces/skillCard';

export const SkillCard: React.FC<SkillCardInt> = (props: SkillCardInt) => {
  return (
    <div className="skill-card">
      {props.image ? (
        <img className="skill-card-image" src={props.image} alt="" />
      ) : null}
      <h3
        className={
          props.image ? 'skill-card-header' : 'skill-card-header is-visible'
        }
      >
        {props.name}
      </h3>
    </div>
  );
};
