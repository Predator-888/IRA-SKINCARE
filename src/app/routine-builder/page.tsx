import { Metadata } from 'next';
import { RoutineBuilderClient } from '@/components/routine/RoutineBuilderClient';
import { products } from '@/lib/data/products';

export const metadata: Metadata = {
  title: 'Routine Builder | IRA Skincare',
  description: 'Build your personalized AM/PM skincare routine tailored to your unique skin type and concerns.',
};

export default function RoutineBuilderPage() {
  return <RoutineBuilderClient products={products} />;
}
