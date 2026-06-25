import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Flame, MessageCircle, Heart, Bookmark, Share2, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Image } from '@/components/ui/image';
import { MOCK_POSTS } from '@/data/posts';
import type { IPost, PostCategory } from '@/types/post';

const CATEGORIES: { value: PostCategory | 'all'; label: string; icon: typeof Flame }[] = [
  { value: 'all', label: '全部', icon: Flame },
  { value: '攻略', label: '攻略', icon: Flame },
  { value: '测评', label: '测评', icon: Flame },
  { value: '结伴', label: '结伴', icon: Flame },
  { value: '问答', label: '问答', icon: Flame },
];

const HOT_TOPICS = [
  { label: '川西徒步', count: 1280 },
  { label: '轻量化装备', count: 956 },
  { label: '梅里雪山', count: 843 },
  { label: '露营新手', count: 721 },
  { label: '越野跑', count: 658 },
];

const ACTIVE_USERS = [
  { name: '山野行者', posts: 128, avatar: '' },
  { name: '装备控阿杰', posts: 96, avatar: '' },
  { name: '雪山追梦人', posts: 84, avatar: '' },
  { name: '极峰探险家', posts: 72, avatar: '' },
  { name: '露营老炮', posts: 65, avatar: '' },
];

function PostCard({ post, index }: { post: IPost; index: number }) {
  const [liked, setLiked] = useState(post.isLiked ?? false);
  const [favorited, setFavorited] = useState(post.isFavorited ?? false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [favCount, setFavCount] = useState(post.favorites);

  const categoryColorMap: Record<PostCategory, string> = {
    '攻略': 'bg-primary/10 text-primary border-primary/20',
    '测评': 'bg-accent/10 text-accent border-accent/20',
    '结伴': 'bg-success/10 text-success border-success/20',
    '问答': 'bg-info/10 text-info border-info/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="group border-border/60 hover:border-primary/30 hover:shadow-md transition-all duration-300">
        <CardContent className="p-5 md:p-6">
          <div className="flex items-start gap-4">
            {/* 左侧内容区 */}
            <div className="flex-1 min-w-0">
              {/* 作者行 */}
              <div className="flex items-center gap-2 mb-3">
                <Avatar className="size-7 shrink-0">
                  <AvatarFallback className="text-xs bg-primary/10 text-primary font-medium">
                    {post.author.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium text-foreground truncate">{post.author}</span>
                <span className="text-xs text-muted-foreground">{post.createdAt}</span>
              </div>

              {/* 标题 */}
              <h3 className="text-base md:text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>

              {/* 摘要 */}
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                {post.content}
              </p>

              {/* 标签行 */}
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className={`text-xs font-medium border ${categoryColorMap[post.category]}`}
                >
                  {post.category}
                </Badge>
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* 互动栏 */}
              <div className="flex items-center gap-5 mt-4 pt-3 border-t border-border/40">
                <button
                  type="button"
                  onClick={() => {
                    setLiked((prev) => !prev);
                    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
                  }}
                  className={`inline-flex items-center gap-1.5 text-sm transition-colors ${
                    liked ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'
                  }`}
                >
                  <Heart className={`size-4 ${liked ? 'fill-current' : ''}`} />
                  <span>{likeCount}</span>
                </button>

                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MessageCircle className="size-4" />
                  <span>{post.comments.length}</span>
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setFavorited((prev) => !prev);
                    setFavCount((prev) => (favorited ? prev - 1 : prev + 1));
                  }}
                  className={`inline-flex items-center gap-1.5 text-sm transition-colors ${
                    favorited ? 'text-accent' : 'text-muted-foreground hover:text-accent'
                  }`}
                >
                  <Bookmark className={`size-4 ${favorited ? 'fill-current' : ''}`} />
                  <span>{favCount}</span>
                </button>

                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors ml-auto"
                >
                  <Share2 className="size-4" />
                </button>
              </div>
            </div>

            {/* 右侧封面图 */}
            {post.coverImage && (
              <div className="hidden sm:block shrink-0 w-36 md:w-44 h-24 md:h-28 rounded-lg overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CommunitySidebar() {
  return (
    <aside className="space-y-6">
      {/* 发布按钮 */}
      <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-sm">
        发布新帖
      </Button>

      {/* 热门话题 */}
      <Card className="border-border/60">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="size-4 text-accent" />
            <h3 className="text-sm font-semibold text-foreground">热门话题</h3>
          </div>
          <div className="space-y-2.5">
            {HOT_TOPICS.map((topic, i) => (
              <div
                key={topic.label}
                className="flex items-center justify-between text-sm cursor-pointer hover:text-primary transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`shrink-0 size-5 rounded text-[10px] font-bold flex items-center justify-center ${
                      i < 3 ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="truncate">{topic.label}</span>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">{topic.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 活跃用户 */}
      <Card className="border-border/60">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users className="size-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">活跃探险家</h3>
          </div>
          <div className="space-y-3">
            {ACTIVE_USERS.map((user) => (
              <div
                key={user.name}
                className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 rounded-lg p-1.5 -mx-1.5 transition-colors"
              >
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback className="text-xs bg-primary/10 text-primary font-medium">
                    {user.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.posts} 篇帖子</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}

export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState<PostCategory | 'all'>('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredPosts = useMemo(() => {
    let result = MOCK_POSTS;
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchKeyword.trim()) {
      const kw = searchKeyword.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(kw) ||
          p.content.toLowerCase().includes(kw) ||
          p.tags.some((t) => t.toLowerCase().includes(kw))
      );
    }
    return result;
  }, [activeCategory, searchKeyword]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            探险者<span className="text-primary">社区</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            分享旅途故事，交流户外技巧，寻找志同道合的探险伙伴
          </p>
        </motion.div>

        {/* 搜索 + 分类 Tab */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="搜索帖子、话题..."
              className="bg-background pl-9"
            />
          </div>
          <Tabs
            value={activeCategory}
            onValueChange={(v) => setActiveCategory(v as PostCategory | 'all')}
          >
            <TabsList className="bg-muted/60">
              {CATEGORIES.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value} className="text-sm">
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* 主内容区：帖子流 + 侧边栏 */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 帖子流 */}
          <div className="flex-1 min-w-0">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center size-16 rounded-2xl bg-muted mb-4">
                  <Search className="size-7 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">暂无相关帖子</h3>
                <p className="text-sm text-muted-foreground">
                  试试调整筛选条件或搜索其他关键词
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPosts.map((post, i) => (
                  <PostCard key={post.id} post={post} index={i} />
                ))}
              </div>
            )}
          </div>

          {/* 侧边栏 */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="lg:sticky lg:top-24">
              <CommunitySidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
