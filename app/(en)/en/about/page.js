import { Shell } from '@/components/ui';
import { About } from '@/components/pages';
import { alternates } from '@/lib/site';

export const metadata = {
  title: 'About Mahola, content creator and dancer',
  description: 'Mahola, a content creator in Valencia and a dancer trained at Cuba’s National School of Art. More than 60 beauty, fashion and fragrance campaigns.',
  alternates: alternates('/sobre-mi', '/en/about', 'en'),
};
export default function Page() {
  return <Shell lang="en" other="/sobre-mi"><About lang="en" /></Shell>;
}
