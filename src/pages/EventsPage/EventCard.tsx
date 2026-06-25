import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Image } from '@/components/ui/image';
import type { IEvent } from '@/types/event';

const STATUS_MAP: Record<IEvent['status'], { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  upcoming: { label: '即将开始', variant: 'secondary' },
  registration: { label: '报名中', variant: 'default' },
  ongoing: { label: '进行中', variant: 'default' },
  finished: { label: '已结束', variant: 'outline' },
  cancelled: { label: '已取消', variant: 'destructive' },
};

const DIFFICULTY_LABEL: Record<IEvent['difficulty'], string> = {
  beginner: '初级',
  intermediate: '中级',
  advanced: '高级',
  expert: '专家',
};

interface EventCardProps {
  event: IEvent;
  index: number;
}

function EventCard({ event, index }: EventCardProps) {
  const navigate = useNavigate();
  const statusCfg = STATUS_MAP[event.status];
  const progressPercent = event.maxParticipants > 0
    ? Math.round((event.currentParticipants / event.maxParticipants) * 100)
    : 0;
  const isFull = event.currentParticipants >= event.maxParticipants;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <Card
        className="overflow-hidden cursor-pointer border-border/60 hover:border-primary/30 transition-colors"
        onClick={() => navigate(`/events/${event.id}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate(`/events/${event.id}`);
          }
        }}
      >
        {/* Cover Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={event.coverImage}
            alt={event.title}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
          {/* Status Badge — top-left overlay */}
          <div className="absolute left-3 top-3 z-10">
            <Badge variant={statusCfg.variant} className="text-xs font-medium shadow-sm">
              {statusCfg.label}
            </Badge>
          </div>
          {/* Difficulty Badge — top-right overlay */}
          <div className="absolute right-3 top-3 z-10">
            <Badge variant="outline" className="bg-background/80 backdrop-blur-sm text-xs font-medium">
              {DIFFICULTY_LABEL[event.difficulty]}
            </Badge>
          </div>
        </div>

        <CardContent className="p-4 space-y-3">
          {/* Title */}
          <h3 className="font-semibold text-foreground line-clamp-2 leading-snug">
            {event.title}
          </h3>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="size-3.5 shrink-0" />
              {event.dateRange}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5 shrink-0" />
              {event.location}
            </span>
          </div>

          {/* Participants + Progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <Users className="size-3.5 shrink-0" />
                {event.currentParticipants}/{event.maxParticipants} 人
              </span>
              {isFull && (
                <Badge variant="destructive" className="text-[10px] px-1.5 py-0 leading-normal">
                  已满
                </Badge>
              )}
            </div>
            <Progress value={progressPercent} className="h-1.5" />
          </div>

          {/* Bottom Row: Price + Rating */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-lg font-bold text-accent tabular-nums">
              ¥{event.price}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="size-3.5 fill-accent text-accent" />
              {event.rating}
              <span className="text-muted-foreground/60">({event.reviewCount})</span>
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default memo(EventCard);
