'use client';

import { Receipt } from '@/components/payments/receipt';

interface ReceiptPageProps {
  params: {
    id: string;
  };
}

export default function ReceiptPage({ params }: ReceiptPageProps) {
  return <Receipt paymentId={params.id} userRole="worker" />;
}