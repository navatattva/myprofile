import {
  Box,
  Cloud,
  Code2,
  Compass,
  CreditCard,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Hexagon,
  Layers,
  Network,
  Server,
  ShoppingBag,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';
import {
  siAngular,
  siApacheairflow,
  siAstro,
  siBootstrap,
  siCodeigniter,
  siDeepseek,
  siExpress,
  siFastapi,
  siFastify,
  siGeopandas,
  siGo,
  siGooglepubsub,
  siGraphql,
  siJavascript,
  siJira,
  siLaravel,
  siLeaflet,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siOdoo,
  siPhp,
  siPostgresql,
  siPrisma,
  siPython,
  siQdrant,
  siReact,
  siShopify,
  siSpringboot,
  siTypescript,
  siVuedotjs,
  siWhatsapp,
  type SimpleIcon,
} from 'simple-icons';

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  'Node.js': siNodedotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  NestJS: siNestjs,
  Express: siExpress,
  Fastify: siFastify,
  Python: siPython,
  FastAPI: siFastapi,
  PHP: siPhp,
  Laravel: siLaravel,
  CodeIgniter: siCodeigniter,
  Golang: siGo,
  'Java Spring Boot': siSpringboot,
  'React.js': siReact,
  'Next.js': siNextdotjs,
  'Vue.js': siVuedotjs,
  'Nuxt.js': siNuxt,
  Astro: siAstro,
  Angular: siAngular,
  Bootstrap: siBootstrap,
  GraphQL: siGraphql,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Qdrant: siQdrant,
  Prisma: siPrisma,
  'Apache Airflow': siApacheairflow,
  'Google Pub/Sub': siGooglepubsub,
  'Leaflet.js': siLeaflet,
  GeoPandas: siGeopandas,
  'DeepSeek LLM': siDeepseek,
  'WhatsApp Meta API': siWhatsapp,
  Odoo: siOdoo,
  Shopify: siShopify,
  Jira: siJira,
};

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = 'h-3.5 w-3.5 shrink-0' }: TechIconProps) {
  const brandIcon = SIMPLE_ICON_MAP[name];

  if (brandIcon) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d={brandIcon.path} />
      </svg>
    );
  }

  switch (name) {
    case 'Visual Basic 6':
      return <Terminal aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'AWS Redshift':
    case 'Spatial Databases':
      return <Database aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'AWS ECS':
    case 'ECR':
      return <Box aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'EC2':
      return <Server aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'S3':
      return <HardDrive aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'Lambda':
      return <Zap aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'CloudFront':
      return <Cloud aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'KrakenD API Gateway':
      return <Network aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'GeoServer':
      return <Globe aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'Shapely':
      return <Hexagon aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'Rasterio':
      return <Layers aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'GPS & Satellite Imagery':
      return <Compass aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'DOKU Direct API':
      return <CreditCard aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'FashnAI':
      return <Cpu aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'Sunfish':
      return <Users aria-hidden="true" className={className} strokeWidth={1.75} />;
    case 'Magento':
      return <ShoppingBag aria-hidden="true" className={className} strokeWidth={1.75} />;
    default:
      return <Code2 aria-hidden="true" className={className} strokeWidth={1.75} />;
  }
}
