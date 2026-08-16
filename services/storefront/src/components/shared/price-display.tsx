import { cn, formatPrice } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number;
  className?: string;
}

export function PriceDisplay({ price, compareAtPrice, className }: PriceDisplayProps) {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <span className="font-medium text-foreground">
        {formatPrice(price)}
      </span>
      {compareAtPrice !== undefined && compareAtPrice > price && (
        <span className="text-sm text-muted-foreground line-through">
          {formatPrice(compareAtPrice)}
        </span>
      )}
    </div>
  );
}
