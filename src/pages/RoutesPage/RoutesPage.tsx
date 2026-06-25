import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Clock, ArrowUp, MapPin, Compass, SearchX } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import RouteFilterBar from './RouteFilterBar';
import type { RouteFilterValues } from './RouteFilterBar';
import { MOCK_ROUTES } from '@/data/routes';
import type { IRoute } from '@/types/route';

const DIFFICULTY_MAP: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  easy: { label: '★☆☆', variant: 'secondary' },
  moderate: { label: '★★☆', variant: 'secondary' },
  hard: { label: '★★★', variant: 'default' },
  expert: { label: '★★★★', variant: 'destructive' },
};

const DIFFICULTY_LABELS: Record<string, string> = {
  easy: '初级',
  moderate: '中级',
  hard: '高级',
  expert: '专家',
};

function extractDays(duration: string): number {
  const match = duration.match(/^(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export default function RoutesPage() {
  const [filters, setFilters] = useState<RouteFilterValues>({
    keyword: '',
    difficulty: 'all',
    type: 'all',
    duration: 'all',
    priceRange: 'all',
  });

  const [selectedRoute, setSelectedRoute] = useState<IRoute | null>(null);
  const [detailTab, setDetailTab] = useState('itinerary');

  const filteredRoutes = useMemo(() => {
    return MOCK_ROUTES.filter((route) => {
      if (filters.keyword) {
        const kw = filters.keyword.toLowerCase();
        const targets = [route.title, route.location, route.province, route.subtitle];
        if (!targets.some((t) => t.toLowerCase().includes(kw))) return false;
      }
      if (filters.difficulty !== 'all' && route.difficulty !== filters.difficulty) return false;
      if (filters.type !== 'all' && route.type !== filters.type) return false;
      if (filters.duration !== 'all') {
        const days = extractDays(route.duration);
        if (filters.duration === '7+') {
          if (days < 7) return false;
        } else {
          const [min, max] = filters.duration.split('-').map(Number);
          if (days < min || days > max) return false;
        }
      }
      if (filters.priceRange !== 'all') {
        if (filters.priceRange === '5000+') {
          if (route.price < 5000) return false;
        } else {
          const [min, max] = filters.priceRange.split('-').map(Number);
          if (route.price < min || route.price > max) return false;
        }
      }
      return true;
    });
  }, [filters]);

  const handleOpenDetail = (route: IRoute) => {
    setSelectedRoute(route);
    setDetailTab('itinerary');
  };

  const handleCloseDetail = () => {
    setSelectedRoute(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="space-y-8 md:space-y-12">
        {/* Page Header Banner */}
        <section className="w-full bg-primary py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-3">
                <Compass className="size-8 text-accent" />
                <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground tracking-tight">
                  探险路线
                </h1>
              </div>
              <p className="text-primary-foreground/75 text-lg max-w-2xl">
                甄选全球优质户外探险路线，提供详尽的行程规划与专业攻略，让每一次出发都充满未知与惊喜。
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter + List */}
        <section className="w-full py-8">
          <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-8">
            <RouteFilterBar
              filters={filters}
              onFiltersChange={setFilters}
              resultCount={filteredRoutes.length}
            />

            {filteredRoutes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <SearchX className="size-16 text-muted-foreground/40 mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">未找到匹配路线</h3>
                <p className="text-muted-foreground max-w-md">
                  试试调整筛选条件或搜索关键词，发现更多精彩路线
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() =>
                    setFilters({
                      keyword: '',
                      difficulty: 'all',
                      type: 'all',
                      duration: 'all',
                      priceRange: 'all',
                    })
                  }
                >
                  清除全部筛选
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredRoutes.map((route, i) => {
                    const diff = DIFFICULTY_MAP[route.difficulty] ?? DIFFICULTY_MAP.moderate;
                    return (
                      <motion.div
                        key={route.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      >
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(route)}
                          className="group block w-full text-left rounded-xl border border-border/60 bg-card overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300 cursor-pointer"
                        >
                          {/* Cover Image */}
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <Image
                              src={route.coverImage}
                              alt={route.title}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                            <div className="absolute top-3 left-3 flex items-center gap-2">
                              <Badge
                                variant="secondary"
                                className="bg-white/90 text-foreground text-xs font-medium backdrop-blur-sm"
                              >
                                {route.duration}
                              </Badge>
                              {route.featured && (
                                <Badge className="bg-accent text-accent-foreground text-xs font-semibold">
                                  精选
                                </Badge>
                              )}
                            </div>

                            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                              <div className="flex items-center gap-1.5 text-white/90 text-xs">
                                <MapPin className="size-3 shrink-0" />
                                <span className="truncate">{route.location}</span>
                              </div>
                              <div className="flex items-center gap-1 text-white/90 text-xs">
                                <ArrowUp className="size-3 shrink-0" />
                                <span>{route.maxAltitude}</span>
                              </div>
                            </div>
                          </div>

                          {/* Card Body */}
                          <div className="p-4 space-y-3">
                            <h3 className="font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                              {route.title}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {route.subtitle}
                            </p>

                            <div className="flex items-center justify-between pt-1">
                              <div className="flex items-center gap-3">
                                <Badge variant={diff.variant} className="text-xs font-medium">
                                  {diff.label}
                                </Badge>
                                <div className="flex items-center gap-1 text-sm">
                                  <Star className="size-3.5 fill-accent text-accent" />
                                  <span className="font-semibold text-foreground">{route.rating}</span>
                                  <span className="text-muted-foreground text-xs">
                                    ({route.reviewCount})
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="size-3 shrink-0" />
                                <span>{route.distance}</span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-border/50">
                              <div className="flex items-baseline gap-1">
                                <span className="text-xs text-muted-foreground">¥</span>
                                <span className="text-xl font-bold text-accent">
                                  {route.price.toLocaleString()}
                                </span>
                                <span className="text-xs text-muted-foreground">/人起</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                {route.tags.slice(0, 2).map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Detail Dialog */}
      <Dialog open={!!selectedRoute} onOpenChange={(open) => { if (!open) handleCloseDetail(); }}>
        {selectedRoute && (
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 gap-0">
            {/* Cover Image */}
            <div className="relative aspect-[21/9] overflow-hidden rounded-t-lg">
              <Image
                src={selectedRoute.coverImage}
                alt={selectedRoute.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {selectedRoute.title}
                </h2>
                <p className="text-white/80 text-sm">{selectedRoute.subtitle}</p>
              </div>
            </div>

            {/* Info Bar */}
            <div className="px-6 py-4 flex flex-wrap items-center gap-3 border-b border-border/60">
              <Badge variant={DIFFICULTY_MAP[selectedRoute.difficulty]?.variant ?? 'secondary'} className="text-sm font-medium">
                {DIFFICULTY_LABELS[selectedRoute.difficulty] ?? selectedRoute.difficulty}
                {' '}
                {DIFFICULTY_MAP[selectedRoute.difficulty]?.label ?? ''}
              </Badge>
              <div className="flex items-center gap-1 text-sm">
                <Star className="size-4 fill-accent text-accent" />
                <span className="font-semibold text-foreground">{selectedRoute.rating}</span>
                <span className="text-muted-foreground">({selectedRoute.reviewCount}条评价)</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="size-4" />
                <span>{selectedRoute.location}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="size-4" />
                <span>{selectedRoute.duration}</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <ArrowUp className="size-4" />
                <span>{selectedRoute.maxAltitude}</span>
              </div>
              <div className="ml-auto flex items-baseline gap-1">
                <span className="text-xs text-muted-foreground">¥</span>
                <span className="text-2xl font-bold text-accent">
                  {selectedRoute.price.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground">/人起</span>
              </div>
            </div>

            {/* Highlights */}
            <div className="px-6 py-4">
              <div className="flex flex-wrap gap-2">
                {selectedRoute.highlights.map((h) => (
                  <Badge key={h} variant="secondary" className="text-sm font-normal">
                    {h}
                  </Badge>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                {selectedRoute.description}
              </p>
            </div>

            {/* Detail Tabs */}
            <div className="px-6 pb-6">
              <Tabs value={detailTab} onValueChange={setDetailTab}>
                <TabsList className="w-full grid grid-cols-4 h-11 mb-6">
                  <TabsTrigger value="itinerary" className="text-xs sm:text-sm gap-1.5">
                    <MapPin className="size-3.5" />
                    <span className="hidden sm:inline">行程</span>
                  </TabsTrigger>
                  <TabsTrigger value="pricing" className="text-xs sm:text-sm gap-1.5">
                    <Star className="size-3.5" />
                    <span className="hidden sm:inline">费用</span>
                  </TabsTrigger>
                  <TabsTrigger value="gear" className="text-xs sm:text-sm gap-1.5">
                    <Compass className="size-3.5" />
                    <span className="hidden sm:inline">装备</span>
                  </TabsTrigger>
                  <TabsTrigger value="reviews" className="text-xs sm:text-sm gap-1.5">
                    <Star className="size-3.5" />
                    <span className="hidden sm:inline">评价</span>
                  </TabsTrigger>
                </TabsList>

                {/* Itinerary */}
                <TabsContent value="itinerary">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <MapPin className="size-5 text-primary" />
                        行程安排
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-border" />
                        <div className="space-y-6">
                          {selectedRoute.itinerary.map((day) => (
                            <div key={day.day} className="relative flex gap-4">
                              <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                                {day.day}
                              </div>
                              <div className="flex-1 min-w-0 pt-1">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <h4 className="font-semibold text-foreground">
                                    Day {day.day}：{day.title}
                                  </h4>
                                  <Badge variant="outline" className="text-xs">
                                    <Clock className="size-3 mr-1" />
                                    {day.distance}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    <ArrowUp className="size-3 mr-1" />
                                    {day.altitude}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {day.description}
                                </p>
                                {day.highlights.length > 0 && (
                                  <div className="flex flex-wrap gap-1.5">
                                    {day.highlights.map((h) => (
                                      <Badge key={h} variant="secondary" className="text-xs font-normal">
                                        {h}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Pricing */}
                <TabsContent value="pricing">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg text-success">
                          费用包含
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2.5">
                          {selectedRoute.included.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm">
                              <span className="size-5 shrink-0 rounded-full bg-success/10 text-success flex items-center justify-center mt-0.5">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                              </span>
                              <span className="text-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg text-destructive">
                          费用不含
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2.5">
                          {selectedRoute.excluded.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm">
                              <span className="size-5 shrink-0 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mt-0.5">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                              </span>
                              <span className="text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                {/* Gear */}
                <TabsContent value="gear">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Compass className="size-5 text-primary" />
                        推荐装备清单
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {selectedRoute.gearRecommended.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-3 p-3 rounded-lg border border-border/60 bg-card hover:bg-muted/50 transition-colors"
                          >
                            <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
                              <Compass className="size-4 text-primary" />
                            </div>
                            <span className="text-sm font-medium text-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Reviews */}
                <TabsContent value="reviews">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        用户评价
                        <Badge variant="secondary" className="ml-1">
                          {selectedRoute.reviewCount}
                        </Badge>
                      </CardTitle>
                      <div className="flex items-center gap-1.5">
                        <Star className="size-5 text-accent fill-accent" />
                        <span className="text-lg font-bold text-foreground">
                          {selectedRoute.rating}
                        </span>
                        <span className="text-sm text-muted-foreground">/ 5.0</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {selectedRoute.reviews.length === 0 ? (
                        <p className="text-center text-muted-foreground py-8">暂无评价</p>
                      ) : (
                        <div className="space-y-4">
                          {selectedRoute.reviews.map((review) => (
                            <div key={review.id} className="p-4 rounded-lg border border-border/60">
                              <div className="flex items-center gap-3 mb-2">
                                <Avatar className="size-9">
                                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                                    {review.userName.slice(0, 2)}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold text-foreground truncate">
                                      {review.userName}
                                    </span>
                                    <span className="text-xs text-muted-foreground shrink-0">
                                      {review.date}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-0.5 mt-0.5">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`size-3.5 ${
                                          i < review.rating
                                            ? 'text-accent fill-accent'
                                            : 'text-border'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {review.comment}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Bottom CTA */}
            <div className="sticky bottom-0 px-6 py-4 border-t border-border/60 bg-card/95 backdrop-blur-sm rounded-b-lg flex items-center justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-xs text-muted-foreground">¥</span>
                <span className="text-2xl font-bold text-accent">
                  {selectedRoute.price.toLocaleString()}
                </span>
                <span className="text-xs text-muted-foreground">/人起</span>
              </div>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                立即预订
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
