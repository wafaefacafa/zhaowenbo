import { useState, memo } from 'react';
import { Heart, MessageCircle, Bookmark, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Image } from '@/components/ui/image';
import type { IPost } from '@/types/post';

interface PostCardProps {
  post: IPost;
  onLike?: (id: string) => void;
  onFavorite?: (id: string) => void;
  onClick?: (id: string) => void;
}

const CATEGORY_STYLES: Record<string, string> = {
  '攻略': 'bg-primary/10 text-primary border-primary/20',
  '测评': 'bg-accent/10 text-accent border-accent/20',
  '结伴': 'bg-blue-50 text-blue-600 border-blue-200',
  '问答': 'bg-muted text-muted-foreground border-border',
};

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export default memo(function PostCard({ post, onLike, onFavorite, onClick }: PostCardProps) {
  const [liked, setLiked] = useState(post.isLiked ?? false);
  const [favorited, setFavorited] = useState(post.isFavorited ?? false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    setLikeCount((prev) => (next ? prev + 1 : prev - 1));
    onLike?.(post.id);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !favorited;
    setFavorited(next);
    onFavorite?.(post.id);
  };

  return (
    <article
      onClick={() => onClick?.(post.id)}
      className="group cursor-pointer rounded-xl border border-border/60 bg-card overflow-hidden hover:shadow-md transition-shadow duration-200"
    >
      {/* Cover Image */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <Badge
          variant="outline"
          className={`absolute top-3 left-3 z-10 text-xs font-medium ${CATEGORY_STYLES[post.category] || 'bg-muted text-muted-foreground'}`}
        >
          {post.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-semibold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {post.content}
        </p>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-block px-2 py-0.5 text-xs rounded-md bg-secondary text-secondary-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Author + Meta + Interactions */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40">
          <div className="flex items-center gap-2 min-w-0">
            <div className="size-7 rounded-full bg-muted flex items-center justify-center shrink-0">
              {post.avatar ? (
                <Image
                  src={post.avatar}
                  alt={post.author}
                  className="size-7 rounded-full object-cover"
                />
              ) : (
                <User className="size-3.5 text-muted-foreground" />
              )}
            </div>
            <span className="text-xs text-muted-foreground truncate">{post.author}</span>
            <span className="text-xs text-muted-foreground/60 shrink-0">·</span>
            <span className="text-xs text-muted-foreground/60 shrink-0">{post.createdAt}</span>
          </div>

          {/* Interaction Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 text-xs transition-colors ${
                liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-400'
              }`}
              aria-label={liked ? '取消点赞' : '点赞'}
            >
              <Heart className={`size-3.5 ${liked ? 'fill-current' : ''}`} />
              <span>{formatCount(likeCount)}</span>
            </button>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <MessageCircle className="size-3.5" />
              <span>{post.comments.length}</span>
            </span>
            <button
              onClick={handleFavorite}
              className={`flex items-center gap-1 text-xs transition-colors ${
                favorited ? 'text-accent' : 'text-muted-foreground hover:text-accent'
              }`}
              aria-label={favorited ? '取消收藏' : '收藏'}
            >
              <Bookmark className={`size-3.5 ${favorited ? 'fill-current' : ''}`} />
              <span>{formatCount(post.favorites)}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});
