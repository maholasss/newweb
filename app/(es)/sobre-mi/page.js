import { Shell } from '@/components/ui';
import { About } from '@/components/pages';
import { alternates } from '@/lib/site';

export const metadata = {
  title: 'Sobre Mahola, creadora de contenido en Valencia',
  description: 'Mahola, creadora de contenido en Valencia y bailarina graduada en la Escuela Nacional de Arte de Cuba. Más de 60 campañas de beauty, moda y perfume.',
  alternates: alternates('/sobre-mi', '/en/about', 'es'),
};
export default function Page() {
  return <Shell lang="es" other="/en/about"><About lang="es" /></Shell>;
}
