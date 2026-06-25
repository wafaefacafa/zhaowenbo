import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, ArrowUp, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Image } from '@/components/ui/image';
import type { IRoute } from '@/types/route';

const DIFFICULTY_MAP: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  easy: { label: '★☆☆', variant: 'secondary' },
  moderate: { label: '★★☆', variant: 'secondary' },
  hard: { label: '★★★', variant: 'default' },
  expert: { label: '★★★★', variant: 'destructive' },
};

interface RouteCardProps {
  route: IRoute;
}

export default memo(function RouteCard({ route }: RouteCardProps) {
  const diff = DIFFICULTY_MAP[route.difficulty] ?? DIFFICULTY_MAP.moderate;

  return (
    <Link
      to={`/routes/${route.id}`}
      className="group block rounded-xl border border-border/60 bg-card overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-300"
    >
      {/* Cover Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={route.coverImage}
          alt={route.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <Badge variant="secondary" className="bg-white/90 text-foreground text-xs font-medium backdrop-blur-sm">
            {route.duration}
          </Badge>
          {route.featured && (
            <Badge className="bg-accent text-accent-foreground text-xs font-semibold">
              精选
            </Badge>
          )}
        </div>

        {/* Bottom info overlay */}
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
        {/* Title */}
        <h3 className="font-semibold text-foreground text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {route.title}
        </h3>

        {/* Subtitle */}
        <p className="text-sm text-muted-foreground line-clamp-1">
          {route.subtitle}
        </p>

        {/* Meta row */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            {/* Difficulty */}
            <Badge variant={diff.variant} className="text-xs font-medium">
              {diff.label}
            </Badge>

            {/* Rating */}
            <div className="flex items-center gap-1 text-sm">
              <Star className="size-3.5 fill-accent text-accent" />
              <span className="font-semibold text-foreground">{route.rating}</span>
              <span className="text-muted-foreground text-xs">({route.reviewCount})</span>
            </div>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3 shrink-0" />
            <span>{route.distance}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-muted-foreground">¥</span>
            <span className="text-xl font-bold text-accent">{route.price.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground">/人起</span>
          </div>

          {/* Tags */}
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
    </Link>
  );
});
