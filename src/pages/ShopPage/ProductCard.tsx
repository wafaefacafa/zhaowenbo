import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import type { IProduct } from '@/types/product';

interface ProductCardProps {
  product: IProduct;
}

export default memo(function ProductCard({ product }: ProductCardProps) {
  const discountPercent = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Card className="group overflow-hidden border-border/60 bg-card transition-shadow hover:shadow-md">
      {/* 图片区域 */}
      <Link to={`/shop/${product.id}`} className="relative block overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* 标签叠加层 */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNew && (
            <Badge className="bg-accent text-accent-foreground text-xs font-semibold">
              新品
            </Badge>
          )}
          {product.isHot && (
            <Badge variant="destructive" className="text-xs font-semibold">
              热卖
            </Badge>
          )}
          {discountPercent > 0 && (
            <Badge variant="secondary" className="text-xs font-semibold">
              -{discountPercent}%
            </Badge>
          )}
        </div>
      </Link>

      <CardContent className="p-4 space-y-3">
        {/* 品牌 + 分类 */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-primary">{product.brand}</span>
          <span className="text-border">|</span>
          <span>{product.category === 'backpack' ? '背包' : product.category === 'tent' ? '帐篷' : product.category === 'clothing' ? '服装' : '鞋靴'}</span>
        </div>

        {/* 商品名称 */}
        <Link to={`/shop/${product.id}`} className="block">
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 transition-colors group-hover:text-primary">
            {product.name}
          </h3>
        </Link>

        {/* 评分 */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'fill-accent text-accent'
                    : 'fill-muted text-muted'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* 价格 + 购买按钮 */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-accent">
              ¥{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ¥{product.originalPrice}
              </span>
            )}
          </div>
          <Button
            size="sm"
            className="h-8 gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
            aria-label={`购买 ${product.name}`}
          >
            <ShoppingCart className="size-3.5" />
            <span className="text-xs">购买</span>
          </Button>
        </div>

        {/* 销量 */}
        <p className="text-xs text-muted-foreground">
          已售 {product.sales >= 1000 ? `${(product.sales / 1000).toFixed(1)}k` : product.sales} 件
        </p>
      </CardContent>
    </Card>
  );
});
