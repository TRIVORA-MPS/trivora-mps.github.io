import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrivalManifestoFallback } from './ArrivalManifestoFallback';

const DesktopArrivalManifesto = lazy(() =>
  import('./ArrivalManifestoExperience').then(({ ArrivalManifestoExperience }) => ({
    default: ArrivalManifestoExperience,
  }))
);

function prefersStaticExperience() {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function ResponsiveArrivalExperience() {
  const [useStaticExperience, setUseStaticExperience] = useState(prefersStaticExperience);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateExperience = () =>
      setUseStaticExperience(mobileQuery.matches || reducedMotionQuery.matches);

    mobileQuery.addEventListener('change', updateExperience);
    reducedMotionQuery.addEventListener('change', updateExperience);

    return () => {
      mobileQuery.removeEventListener('change', updateExperience);
      reducedMotionQuery.removeEventListener('change', updateExperience);
    };
  }, []);

  if (useStaticExperience || !enable3D) {
    return (
      <ArrivalManifestoFallback
        onEnable3D={useStaticExperience ? undefined : () => setEnable3D(true)}
      />
    );
  }

  return (
    <Suspense fallback={<ArrivalManifestoFallback />}>
      <DesktopArrivalManifesto />
    </Suspense>
  );
}
