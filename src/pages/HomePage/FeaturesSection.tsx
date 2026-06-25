import { motion } from 'framer-motion';
import { MapPin, ShoppingBag, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const FEATURES = [
  {
    icon: MapPin,
    title: '热门目的地',
    description: '解锁川西秘境、梅里雪山等经典徒步路线，实时更新路况信息。',
    link: '/routes',
    linkLabel: '探索路线',
    color: 'bg-primary/10 text-primary',
    hoverColor: 'group-hover:bg-primary/15',
  },
  {
    icon: ShoppingBag,
    title: '精选装备库',
    description: '专业测评筛选，提供轻量化、高防护的户外装备一站式选购服务。',
    link: '/shop',
    linkLabel: '选购装备',
    color: 'bg-accent/10 text-accent',
    hoverColor: 'group-hover:bg-accent/15',
  },
  {
    icon: Users,
    title: '探险者社区',
    description: '分享旅途故事，交流户外技巧，汇聚志同道合的探险伙伴。',
    link: '/community',
    linkLabel: '加入社区',
    color: 'bg-primary/10 text-primary',
    hoverColor: 'group-hover:bg-primary/15',
  },
];

export default function FeaturesSection() {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            探索 <span className="text-primary">WildTrack</span> 的世界
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            从路线规划到装备选购，从社区交流到活动参与，一站式满足你的户外探险需求
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <Card className="group h-full border-border/60 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div
                      className={`inline-flex items-center justify-center size-14 rounded-xl ${feature.color} ${feature.hoverColor} transition-colors duration-300 mb-4`}
                    >
                      <Icon className="size-7" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-foreground">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <CardDescription className="text-muted-foreground text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                    <Link
                      to={feature.link}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors mt-auto"
                    >
                      {feature.linkLabel}
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
