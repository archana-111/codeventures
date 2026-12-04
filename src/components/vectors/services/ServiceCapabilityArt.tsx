import type { CapabilityItem } from '@/data/codeventures-data';
import ServiceWebIsometric from './ServiceWebIsometric';
import ServiceDeepTechIsometric from './ServiceDeepTechIsometric';
import ServiceMobileIsometric from './ServiceMobileIsometric';

export default function ServiceCapabilityArt({
  previewType,
  className = '',
}: {
  previewType: CapabilityItem['previewType'];
  className?: string;
}) {
  switch (previewType) {
    case 'web':
      return <ServiceWebIsometric className={className} />;
    case 'deeptech':
      return <ServiceDeepTechIsometric className={className} />;
    case 'mobile':
      return <ServiceMobileIsometric className={className} />;
    default:
      return <ServiceWebIsometric className={className} />;
  }
}