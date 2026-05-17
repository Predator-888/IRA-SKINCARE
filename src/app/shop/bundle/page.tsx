import { Metadata } from 'next';
import { BundleBuilderClient } from '@/components/shop/BundleBuilderClient';
import { products } from '@/lib/data/products';

export const metadata: Metadata = {
  title: 'Build Your Bundle | IRA Skincare',
  description: 'Create your custom skincare routine and save 15%. Select your favorite cleanser, serum, and moisturizer.',
};

export default function BundlePage() {
  return <BundleBuilderClient products={products} />;
}
