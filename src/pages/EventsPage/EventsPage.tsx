import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Star, Clock, Filter, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Image } from '@/components/ui/image';
import { MOCK_EVENTS } from '@/data/events';
import type { IEvent, EventType, EventStatus, EventDifficulty } from '@/types/event';

const TYPE_LABELS: Record<EventType, string> = {
  race: '赛事',
  challenge: '挑战',
  camp: '露营',
  training: '培训',
  festival: '嘉年华',
};

const STATUS_LABELS: Record<EventStatus, string> = {
  upcoming: '即将开始',
  registration: '报名中',
  ongoing: '进行中',
  finished: '已结束',
  cancelled: '已取消',
};

const STATUS_VARIANTS: Record<EventStatus, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  upcoming: 'secondary',
  registration: 'default',
  ongoing: 'default',
  finished: 'outline',
  cancelled: 'destructive',
};

const DIFFICULTY_LABELS: Record<EventDifficulty, string> = {
  beginner: '初级',
  intermediate: '中级',
  advanced: '高级',
  expert: '专家',
};

const DIFFICULTY_STARS: Record<EventDifficulty, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
  expert: 4,
};

export default function EventsPage() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const filteredEvents = useMemo(() => {
    let result = [...MOCK_EVENTS];

    if (searchKeyword.trim()) {
      const kw = searchKeyword.trim().toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(kw) ||
          e.location.toLowerCase().includes(kw) ||
          e.tags.some((t) => t.toLowerCase().includes(kw))
      );
    }

    if (typeFilter !== 'all') {
      result = result.filter((e) => e.type === typeFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter((e) => e.status === statusFilter);
    }

    if (difficultyFilter !== 'all') {
      result = result.filter((e) => e.difficulty === difficultyFilter);
    }

    switch (sortBy) {
      case 'date':
        result.sort((a, b) => a.dateRange.localeCompare(b.dateRange));
        break;
      case 'price':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        result.sort((a, b) => b.currentParticipants - a.currentParticipants);
        break;
    }

    return result;
  }, [searchKeyword, typeFilter, statusFilter, difficultyFilter, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <main className="space-y-8 md:space-y-12">
        {/* Hero Banner */}
        <section className="w-full bg-gradient-to-br from-primary via-primary/90 to-primary/80 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl md:text-5xl font-bold text-primary-foreground tracking-tight"
            >
              活动赛事
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-primary-foreground/75 text-lg max-w-xl mx-auto"
            >
              从越野挑战到星空露营，发现并参与最精彩的户外活动
            </motion.p>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="w-full">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <Card>
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col gap-4">
                  {/* Search + Sort Row */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="search"
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        placeholder="搜索活动名称、地点或标签..."
                        className="bg-background pl-9"
                      />
                    </div>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full sm:w-[160px] shrink-0">
                        <SelectValue placeholder="排序方式" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date">按日期</SelectItem>
                        <SelectItem value="price">按价格</SelectItem>
                        <SelectItem value="rating">按评分</SelectItem>
                        <SelectItem value="popular">按热度</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Filter Row */}
                  <div className="flex flex-wrap gap-3">
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger className="w-full sm:w-[140px]">
                        <Filter className="size-3.5 mr-1.5 text-muted-foreground" />
                        <SelectValue placeholder="活动类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部类型</SelectItem>
                        <SelectItem value="race">赛事</SelectItem>
                        <SelectItem value="challenge">挑战</SelectItem>
                        <SelectItem value="camp">露营</SelectItem>
                        <SelectItem value="training">培训</SelectItem>
                        <SelectItem value="festival">嘉年华</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-full sm:w-[140px]">
                        <SelectValue placeholder="活动状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="upcoming">即将开始</SelectItem>
                        <SelectItem value="registration">报名中</SelectItem>
                        <SelectItem value="ongoing">进行中</SelectItem>
                        <SelectItem value="finished">已结束</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                      <SelectTrigger className="w-full sm:w-[140px]">
                        <SelectValue placeholder="难度等级" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部难度</SelectItem>
                        <SelectItem value="beginner">初级</SelectItem>
                        <SelectItem value="intermediate">中级</SelectItem>
                        <SelectItem value="advanced">高级</SelectItem>
                        <SelectItem value="expert">专家</SelectItem>
                      </SelectContent>
                    </Select>

                    {(typeFilter !== 'all' || statusFilter !== 'all' || difficultyFilter !== 'all' || searchKeyword) && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setTypeFilter('all');
                          setStatusFilter('all');
                          setDifficultyFilter('all');
                          setSearchKeyword('');
                        }}
                        className="text-muted-foreground"
                      >
                        清除筛选
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Event List */}
        <section className="w-full pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            {filteredEvents.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-20"
              >
                <Calendar className="size-16 mx-auto text-muted-foreground/30" />
                <p className="mt-4 text-muted-foreground text-lg">没有找到匹配的活动</p>
                <Button
                  variant="ghost"
                  className="mt-2"
                  onClick={() => {
                    setTypeFilter('all');
                    setStatusFilter('all');
                    setDifficultyFilter('all');
                    setSearchKeyword('');
                  }}
                >
                  清除所有筛选条件
                </Button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function EventCard({ event, index }: { event: IEvent; index: number }) {
  const progressPercent = Math.round((event.currentParticipants / event.maxParticipants) * 100);
  const isFull = event.currentParticipants >= event.maxParticipants;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Link to={`/events/${event.id}`} className="block group">
        <Card className="h-full overflow-hidden border-border/60 hover:border-primary/30 hover:shadow-md transition-all duration-300">
          {/* Cover Image */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={event.coverImage}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Status Badge */}
            <Badge
              variant={STATUS_VARIANTS[event.status]}
              className="!absolute left-3 top-3 z-20 text-xs font-medium"
            >
              {STATUS_LABELS[event.status]}
            </Badge>

            {/* Type Badge */}
            <Badge
              variant="outline"
              className="!absolute right-3 top-3 z-20 text-xs bg-background/80 backdrop-blur-sm border-border/40"
            >
              {TYPE_LABELS[event.type]}
            </Badge>

            {/* Bottom overlay info */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-primary-foreground text-sm">
              <div className="flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                <span className="truncate max-w-[160px]">{event.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="size-3.5 fill-accent text-accent" />
                <span className="font-semibold">{event.rating}</span>
                <span className="text-primary-foreground/60">({event.reviewCount})</span>
              </div>
            </div>
          </div>

          <CardContent className="p-4 space-y-3">
            {/* Title */}
            <h3 className="font-semibold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
              {event.title}
            </h3>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="size-3.5" />
                <span>{event.dateRange}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="size-3.5" />
                <span>{DIFFICULTY_LABELS[event.difficulty]}</span>
              </div>
            </div>

            {/* Difficulty Stars */}
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-xs ${i < DIFFICULTY_STARS[event.difficulty] ? 'text-accent' : 'text-border'}`}
                >
                  ★
                </span>
              ))}
            </div>

            {/* Participants Progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="size-3.5" />
                  <span>
                    {event.currentParticipants}/{event.maxParticipants} 人
                  </span>
                </div>
                {isFull && (
                  <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                    已满
                  </Badge>
                )}
              </div>
              <Progress value={progressPercent} className="h-1.5" />
            </div>

            {/* Price + CTA */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-baseline gap-0.5">
                <span className="text-lg font-bold text-accent">¥{event.price}</span>
                <span className="text-xs text-muted-foreground">/人</span>
              </div>
              <Button
                size="sm"
                disabled={isFull || event.status === 'finished' || event.status === 'cancelled'}
                className="font-semibold"
              >
                {event.status === 'finished'
                  ? '已结束'
                  : event.status === 'cancelled'
                    ? '已取消'
                    : isFull
                      ? '名额已满'
                      : '立即报名'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
