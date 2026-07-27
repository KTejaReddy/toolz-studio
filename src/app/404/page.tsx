import NotFound from '@/app/not-found';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Page Not Found | AI Tools Directory',
  description: 'The requested page could not be found.',
  robots: 'noindex, nofollow',
};

export default function Custom404Page() {
  return <NotFound />;
}
