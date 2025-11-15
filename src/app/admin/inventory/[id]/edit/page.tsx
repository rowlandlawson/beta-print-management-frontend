'use client';

import { InventoryForm } from '@/components/inventory/inventory-form';

interface EditInventoryPageProps {
  params: {
    id: string;
  };
}

export default function EditInventoryPage({ params }: EditInventoryPageProps) {
  return <InventoryForm itemId={params.id} mode="edit" />;
}