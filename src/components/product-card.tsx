
import Image from 'next/image';
import type { Product } from '@/lib/products';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === product.imageId);

  return (
    <Link href="/download">
      <Card className="group overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 w-full h-full bg-muted/20">
        {image && (
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted/10 animate-pulse">
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110 opacity-0 transition-opacity"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              data-ai-hint={image.imageHint}
              onLoad={(e) => {
                e.currentTarget.classList.remove('opacity-0');
                e.currentTarget.parentElement?.classList.remove('animate-pulse');
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 p-4 w-full translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <h3 className="text-white font-bold text-lg drop-shadow-md">{product.name}</h3>
            </div>
          </div>
        )}
      </Card>
    </Link>
  );
}
