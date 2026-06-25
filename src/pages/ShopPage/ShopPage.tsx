import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Star,
  ShoppingCart,
  Heart,
  ChevronDown,
  X,
  Package,
  Tent,
  Shirt,
  Footprints,
  Grid3X3,
  ArrowUpDown,
  Flame,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { MOCK_PRODUCTS, MOCK_PRODUCT_CATEGORIES } from '@/data/products';
import type { IProduct } from '@/types/product';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Package,
  Tent,
  Shirt,
  Footprints,
  Grid3X3,
};

const SORT_OPTIONS = [
  { value: 'default', label: '默认排序' },
  { value: 'price-asc', label: '价格从低到高' },
  { value: 'price-desc', label: '价格从高到低' },
  { value: 'rating', label: '评分最高' },
  { value: 'sales', label: '销量最高' },
];

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const starSize = size === 'md' ? 'size-4' : 'size-3.5';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${starSize} ${
            star <= Math.floor(rating)
              ? 'fill-accent text-accent'
              : star - 0.5 <= rating
                ? 'fill-accent/50 text-accent'
                : 'fill-muted text-muted'
          }`}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, onSelect }: { product: IProduct; onSelect: (p: IProduct) => void }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card
        className="group cursor-pointer overflow-hidden border-border/60 hover:border-primary/30 hover:shadow-md transition-all duration-300"
        onClick={() => onSelect(product)}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Tags */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.isNew && (
              <Badge className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-0.5">
                <Sparkles className="size-3 mr-0.5" />
                新品
              </Badge>
            )}
            {product.isHot && (
              <Badge variant="secondary" className="text-xs font-semibold px-2 py-0.5">
                <Flame className="size-3 mr-0.5" />
                热卖
              </Badge>
            )}
            {discount > 0 && (
              <Badge variant="destructive" className="text-xs font-semibold px-2 py-0.5">
                -{discount}%
              </Badge>
            )}
          </div>
          {/* Wishlist */}
          <Button
            size="icon"
            variant="secondary"
            className="!absolute right-3 top-3 z-20 h-8 w-8 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            onClick={(e) => {
              e.stopPropagation();
              toast.success('已加入收藏');
            }}
            aria-label="收藏"
          >
            <Heart className="size-4" />
          </Button>
        </div>

        <CardContent className="p-4 space-y-2.5">
          {/* Brand + Category */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs text-muted-foreground">{product.brand}</span>
            <span className="text-xs text-border">·</span>
            <span className="text-xs text-muted-foreground truncate">
              {MOCK_PRODUCT_CATEGORIES.find((c) => c.id === product.category)?.name ?? product.category}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-semibold text-sm leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} />
            <span className="text-xs text-muted-foreground">
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-lg font-bold text-accent tabular-nums">
              ¥{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through tabular-nums">
                ¥{product.originalPrice}
              </span>
            )}
          </div>

          {/* Sales */}
          <p className="text-xs text-muted-foreground">已售 {product.sales.toLocaleString()} 件</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function ProductDetailDialog({
  product,
  open,
  onClose,
}: {
  product: IProduct | null;
  open: boolean;
  onClose: () => void;
}) {
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Image Gallery */}
        <div className="relative aspect-[16/9] bg-muted overflow-hidden rounded-t-xl">
          <Image
            src={product.images[activeImage] ?? product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`size-2.5 rounded-full transition-all ${
                    i === activeImage
                      ? 'bg-accent w-6'
                      : 'bg-white/60 hover:bg-white/80'
                  }`}
                  aria-label={`查看第 ${i + 1} 张图片`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <DialogHeader className="space-y-3 text-left">
            <div className="flex items-center gap-2 flex-wrap">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {discount > 0 && (
                <Badge variant="destructive" className="text-xs">-{discount}%</Badge>
              )}
            </div>
            <DialogTitle className="text-xl font-bold">{product.name}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </DialogDescription>
          </DialogHeader>

          {/* Price + Actions */}
          <div className="flex items-center justify-between flex-wrap gap-4 p-4 bg-muted/50 rounded-xl">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-accent tabular-nums">¥{product.price}</span>
              {product.originalPrice && (
                <span className="text-base text-muted-foreground line-through tabular-nums">
                  ¥{product.originalPrice}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                库存 {product.stock} 件 · 已售 {product.sales.toLocaleString()} 件
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              size="lg"
              className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              onClick={() => toast.success('已加入购物车')}
            >
              <ShoppingCart className="size-4 mr-2" />
              加入购物车
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold"
              onClick={() => toast.success('已收藏')}
            >
              <Heart className="size-4 mr-2" />
              收藏
            </Button>
          </div>

          <Separator />

          {/* Rating Summary */}
          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} size="md" />
            <span className="text-sm font-semibold">{product.rating}</span>
            <span className="text-sm text-muted-foreground">({product.reviewCount} 条评价)</span>
          </div>

          {/* Specs */}
          <div>
            <h4 className="text-sm font-semibold mb-3">产品规格</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(product.specs).map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between items-center px-3 py-2 rounded-lg bg-muted/50 text-sm"
                >
                  <span className="text-muted-foreground">{key}</span>
                  <span className="font-medium text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          {product.reviews.length > 0 && (
            <>
              <Separator />
              <div>
                <h4 className="text-sm font-semibold mb-3">用户评价</h4>
                <div className="space-y-3">
                  {product.reviews.map((review) => (
                    <div key={review.id} className="p-3 rounded-lg border border-border/60 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="size-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                            {review.userName.charAt(0)}
                          </div>
                          <span className="text-sm font-medium">{review.userName}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{review.date}</span>
                      </div>
                      <StarRating rating={review.rating} />
                      <p className="text-sm text-foreground/80 leading-relaxed">{review.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function ShopPage() {
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [keyword, setKeyword] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...MOCK_PRODUCTS];

    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(kw) ||
          p.brand.toLowerCase().includes(kw) ||
          p.tags.some((t) => t.toLowerCase().includes(kw)),
      );
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'sales':
        result.sort((a, b) => b.sales - a.sales);
        break;
    }

    return result;
  }, [category, sortBy, keyword]);

  const handleSelectProduct = (product: IProduct) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="space-y-0">
        {/* Page Header */}
        <section className="w-full bg-gradient-to-br from-primary/8 via-background to-accent/5 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                装备<span className="text-primary">商城</span>
              </h1>
              <p className="mt-3 text-muted-foreground text-lg max-w-xl">
                严选专业户外装备品牌，100% 正品保障，为探险提供坚实的安全后盾
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content: Filter + Grid */}
        <section className="w-full py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filter — Desktop */}
              <aside className="hidden lg:block w-56 shrink-0">
                <div className="sticky top-24 space-y-6">
                  {/* Search */}
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="search"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="搜索装备..."
                      className="bg-background pl-9"
                    />
                  </div>

                  {/* Categories */}
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">商品分类</h3>
                    <div className="space-y-1">
                      {MOCK_PRODUCT_CATEGORIES.map((cat) => {
                        const IconComp = CATEGORY_ICONS[cat.icon] ?? Grid3X3;
                        const isActive = category === cat.id;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => setCategory(cat.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                              isActive
                                ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                                : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                            }`}
                          >
                            <IconComp className="size-4 shrink-0" />
                            <span className="flex-1 text-left">{cat.name}</span>
                            <span
                              className={`text-xs tabular-nums ${
                                isActive ? 'text-primary-foreground/70' : 'text-muted-foreground'
                              }`}
                            >
                              {cat.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sort */}
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">排序方式</h3>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {SORT_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </aside>

              {/* Mobile Filter Bar */}
              <div className="lg:hidden space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="搜索装备..."
                    className="bg-background pl-9"
                  />
                </div>

                {/* Category Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {MOCK_PRODUCT_CATEGORIES.map((cat) => {
                    const IconComp = CATEGORY_ICONS[cat.icon] ?? Grid3X3;
                    const isActive = category === cat.id;
                    return (
                      <Button
                        key={cat.id}
                        variant={isActive ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setCategory(cat.id)}
                        className="shrink-0 gap-1.5"
                      >
                        <IconComp className="size-3.5" />
                        {cat.name}
                      </Button>
                    );
                  })}
                </div>

                {/* Sort */}
                <div className="flex items-center gap-2">
                  <ArrowUpDown className="size-4 text-muted-foreground shrink-0" />
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SORT_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Product Grid */}
              <div className="flex-1 min-w-0">
                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Package className="size-16 text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground text-lg font-medium">暂无符合条件的商品</p>
                    <p className="text-muted-foreground/60 text-sm mt-1">试试调整筛选条件或搜索关键词</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => {
                        setCategory('all');
                        setKeyword('');
                        setSortBy('default');
                      }}
                    >
                      重置筛选
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <p className="text-sm text-muted-foreground">
                        共 <span className="font-semibold text-foreground">{filtered.length}</span> 件商品
                      </p>
                    </div>
                    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                      <AnimatePresence mode="popLayout">
                        {filtered.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onSelect={handleSelectProduct}
                          />
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Detail Dialog */}
      <ProductDetailDialog
        product={selectedProduct}
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setSelectedProduct(null);
        }}
      />
    </div>
  );
}
