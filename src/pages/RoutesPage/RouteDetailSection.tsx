import { useState } from 'react';
import { Star, MapPin, Clock, ArrowUp, Check, X as XIcon, ChevronRight, Package, Shield, MessageSquare } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { IRoute } from '@/types/route';

interface RouteDetailSectionProps {
  route: IRoute;
}

const DIFFICULTY_LABELS: Record<string, string> = {
  easy: '初级',
  moderate: '中级',
  hard: '高级',
  expert: '专家',
};

const DIFFICULTY_COLORS: Record<string, string> = {
  easy: 'bg-green-100 text-green-700',
  moderate: 'bg-blue-100 text-blue-700',
  hard: 'bg-orange-100 text-orange-700',
  expert: 'bg-red-100 text-red-700',
};

export default function RouteDetailSection({ route }: RouteDetailSectionProps) {
  const [activeTab, setActiveTab] = useState('itinerary');

  return (
    <section className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full max-w-md mx-auto mb-8 grid grid-cols-4 h-11">
            <TabsTrigger value="itinerary" className="text-xs sm:text-sm gap-1.5">
              <MapPin className="size-3.5" />
              <span className="hidden sm:inline">行程</span>
            </TabsTrigger>
            <TabsTrigger value="pricing" className="text-xs sm:text-sm gap-1.5">
              <Shield className="size-3.5" />
              <span className="hidden sm:inline">费用</span>
            </TabsTrigger>
            <TabsTrigger value="gear" className="text-xs sm:text-sm gap-1.5">
              <Package className="size-3.5" />
              <span className="hidden sm:inline">装备</span>
            </TabsTrigger>
            <TabsTrigger value="reviews" className="text-xs sm:text-sm gap-1.5">
              <MessageSquare className="size-3.5" />
              <span className="hidden sm:inline">评价</span>
            </TabsTrigger>
          </TabsList>

          {/* 行程安排 */}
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
                  {/* Timeline line */}
                  <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-border" />

                  <div className="space-y-6">
                    {route.itinerary.map((day, idx) => (
                      <div key={day.day} className="relative flex gap-4">
                        {/* Timeline dot */}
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
                                <Badge
                                  key={h}
                                  variant="secondary"
                                  className="text-xs font-normal"
                                >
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

          {/* 费用说明 */}
          <TabsContent value="pricing">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Check className="size-5 text-success" />
                    费用包含
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {route.included.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <Check className="size-4 text-success shrink-0 mt-0.5" />
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <XIcon className="size-5 text-destructive" />
                    费用不含
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {route.excluded.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm">
                        <XIcon className="size-4 text-destructive shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* 装备推荐 */}
          <TabsContent value="gear">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Package className="size-5 text-primary" />
                  推荐装备清单
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {route.gearRecommended.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 p-3 rounded-lg border border-border/60 bg-card hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10">
                        <Package className="size-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 用户评价 */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageSquare className="size-5 text-primary" />
                  用户评价
                  <Badge variant="secondary" className="ml-1">
                    {route.reviewCount}
                  </Badge>
                </CardTitle>
                <div className="flex items-center gap-1.5">
                  <Star className="size-5 text-accent fill-accent" />
                  <span className="text-lg font-bold text-foreground">{route.rating}</span>
                  <span className="text-sm text-muted-foreground">/ 5.0</span>
                </div>
              </CardHeader>
              <CardContent>
                {route.reviews.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">暂无评价</p>
                ) : (
                  <div className="space-y-4">
                    {route.reviews.map((review) => (
                      <div
                        key={review.id}
                        className="p-4 rounded-lg border border-border/60"
                      >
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

                {route.reviews.length > 0 && (
                  <div className="mt-4 text-center">
                    <Button variant="outline" size="sm" className="gap-1.5">
                      查看全部 {route.reviewCount} 条评价
                      <ChevronRight className="size-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
