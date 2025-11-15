'use client';

import { CustomerDetail } from '@/components/customers/customer-detail';

interface CustomerDetailPageProps {
  params: {
    id: string;
  };
}

export default function CustomerDetailPage({ params }: CustomerDetailPageProps) {
  return <CustomerDetail customerId={params.id} />;
}