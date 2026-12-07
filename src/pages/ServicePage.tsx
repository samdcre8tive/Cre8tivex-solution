import { Navigate, useParams } from 'react-router-dom';
import ServicePageTemplate from '@/pages/ServicePageTemplate';
import { SERVICES } from '@/data/site';

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/#solutions" replace />;

  return <ServicePageTemplate service={service} />;
}
