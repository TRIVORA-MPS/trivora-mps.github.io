import {
  Cpu,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
  Compass,
  LayoutGrid,
  Rocket,
} from 'lucide-react';
import type { ServiceIconId } from '../data/services';

interface ServiceIconProps {
  id: ServiceIconId;
  className?: string;
}

export function ServiceIcon({ id, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (id) {
    case 'custom-software':
      return <Cpu className={className} strokeWidth={1.5} />;
    case 'website':
      return <Globe className={className} strokeWidth={1.5} />;
    case 'web-app':
      return <Layers className={className} strokeWidth={1.5} />;
    case 'mobile':
      return <Smartphone className={className} strokeWidth={1.5} />;
    case 'ai':
      return <Sparkles className={className} strokeWidth={1.5} />;
    case 'ui-ux':
      return <Compass className={className} strokeWidth={1.5} />;
    case 'management':
      return <LayoutGrid className={className} strokeWidth={1.5} />;
    case 'mvp':
      return <Rocket className={className} strokeWidth={1.5} />;
  }
}
