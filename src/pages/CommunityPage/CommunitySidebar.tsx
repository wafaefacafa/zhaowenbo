import { useState } from 'react';
import { Flame, TrendingUp, User, MessageCircle, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface HotTopic {
  id: string;
  tag: string;
  posts: number;
  trending: 'up' | 'down' | 'hot';
}

interface ActiveUser {
  id: string;
  name: string;
  posts: number;
  badge: string;
}

const HOT_TOPICS: HotTopic[] = [
  { id: 't1', tag: '川西徒步', posts: 1256, trending: 'hot' },
  { id: 't2', tag: '梅里雪山', posts: 892, trending: 'up' },
  { id: 't3', tag: '露营装备', posts: 756, trending: 'up' },
  { id: 't4', tag: '四姑娘山', posts: 634, trending: 'hot' },
  { id: 't5', tag: '皮划艇', posts: 421, trending: 'down' },
  { id: 't6', tag: '骑行青海湖', posts: 389, trending: 'up' },
  { id: 't7', tag: '户外摄影', posts: 312, trending: 'up' },
  { id: 't8', tag: '生存技能', posts: 278, trending: 'down' },
];

const ACTIVE_USERS: ActiveUser[] = [
  { id: 'u1', name: '山野行者', posts: 328, badge: '探险家' },
  { id: 'u2', name: '装备控阿杰', posts: 256, badge: '测评达人' },
  { id: 'u3', name: '雪山追梦人', posts: 198, badge: '攀登者' },
  { id: 'u4', name: '极峰探险家', posts: 175, badge: '攻略大师' },
  { id: 'u5', name: '露营老炮', posts: 142, badge: '露营达人' },
];

function getTrendingIcon(trending: HotTopic['trending']) {
  if (trending === 'hot') {
    return <Flame className="size-3.5 text-accent" />;
  }
  if (trending === 'up') {
    return <TrendingUp className="size-3.5 text-success" />;
  }
  return <TrendingUp className="size-3.5 rotate-180 text-muted-foreground" />;
}

export default function CommunitySidebar() {
  const [topics] = useState<HotTopic[]>(HOT_TOPICS);
  const [users] = useState<ActiveUser[]>(ACTIVE_USERS);

  return (
    <aside className="space-y-6">
      {/* 热门话题 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Flame className="size-4 text-accent" />
            热门话题
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {topics.map((topic) => (
            <div
              key={topic.id}
              className="flex items-center justify-between rounded-md px-2 py-1.5 hover:bg-muted/60 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-medium text-muted-foreground w-5 shrink-0">
                  {topics.indexOf(topic) + 1}
                </span>
                <span className="text-sm font-medium truncate">#{topic.tag}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs text-muted-foreground">{topic.posts}</span>
                {getTrendingIcon(topic.trending)}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 活跃用户 */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Award className="size-4 text-accent" />
            活跃用户
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {users.map((user, index) => (
            <div
              key={user.id}
              className="flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-muted/60 cursor-pointer transition-colors"
            >
              <div className="relative shrink-0">
                <Avatar className="size-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                    {user.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                {index < 3 && (
                  <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                    {index + 1}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium truncate">{user.name}</span>
                  <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4 leading-none">
                    {user.badge}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MessageCircle className="size-3" />
                  <span>{user.posts} 篇帖子</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* 发帖引导 */}
      <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10">
        <CardContent className="pt-6 pb-6 text-center space-y-3">
          <User className="size-8 mx-auto text-primary" />
          <div>
            <p className="text-sm font-semibold text-foreground">分享你的户外故事</p>
            <p className="text-xs text-muted-foreground mt-1">
              发布攻略、测评或结伴信息，与全球探险者交流
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            立即发帖
          </button>
        </CardContent>
      </Card>
    </aside>
  );
}
