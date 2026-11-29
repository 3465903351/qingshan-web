'use client';

import { useState } from 'react';
import { ResourceManager } from './ResourceManager';

export function SkillsAdmin() {
  const [version, setVersion] = useState(0);
  return (
    <>
      <ResourceManager resource="skill-categories" onChanged={() => setVersion((v) => v + 1)} />
      <ResourceManager resource="skills" refreshKey={version} />
    </>
  );
}
