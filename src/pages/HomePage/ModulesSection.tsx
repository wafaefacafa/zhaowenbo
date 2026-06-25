import { motion } from 'framer-motion';
import { Compass, ShoppingBag, MessageSquare, Trophy, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface IModuleItem {
  icon: typeof Compass;
  title: string;
  description: string;
  link: string;
  linkLabel: string;
  color: string;
  bgColor: string;
}

const MODULES: IModuleItem[] = [
  {
    icon: Compass,
    title: '探险路线',
    description:
      '甄选全球优质户外探险路线，提供详尽的行程规划与专业攻略，让每一次出发都充满未知与惊喜。',
    link: '/routes',
    linkLabel: '探索路线',
    color: 'text-primary',
    bgColor: 'bg-primary/8',
  },
  {
    icon: ShoppingBag,
    title: '装备商城',
    description:
      '严选专业户外装备品牌，从基础穿戴到极限防护，100%正品保障，为探险提供坚实的安全后盾。',
    link: '/shop',
    linkLabel: '选购装备',
    color: 'text-accent',
    bgColor: 'bg-accent/8',
  },
  {
    icon: MessageSquare,
    title: '社区论坛',
    description:
      '汇聚全球户外爱好者，分享旅途见闻与经验，实时互动交流，轻松寻找志同道合的伙伴结伴同行。',
    link: '/community',
    linkLabel: '加入社区',
    color: 'text-primary',
    bgColor: 'bg-primary/8',
  },
  {
    icon: Trophy,
    title: '活动赛事',
    description:
      '定期举办丰富多样的户外挑战赛与主题活动，提供专业赛事报名通道，激发潜能，见证荣誉时刻。',
    link: '/events',
    linkLabel: '查看活动',
    color: 'text-accent',
    bgColor: 'bg-accent/8',
  },
  {
    icon: MapPin,
    title: '地图导航',
    description:
      '内置高精度离线地图与实时轨迹追踪功能，即使在无信号区域也能精准导航，确保户外出行安全。',
    link: '/events',
    linkLabel: '开启导航',
    color: 'text-primary',
    bgColor: 'bg-primary/8',
  },
];

export default function ModulesSection() {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            五大核心功能模块
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            融合科技力量与自然探索，构建全方位、一站式的户外生态服务平台
          </p>
        </motion.div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((mod, i) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <Card className="group h-full border-border/60 hover:border-primary/30 hover:shadow-md transition-shadow duration-300">
                  <CardContent className="p-6 md:p-8 flex flex-col h-full">
                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-xl ${mod.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`size-7 ${mod.color}`} />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {mod.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                      {mod.description}
                    </p>

                    {/* Link */}
                    <Link
                      to={mod.link}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      {mod.linkLabel}
                      <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold px-8"
          >
            <Link to="/routes">
              立即探索
              <ArrowRight className="size-4 ml-1.5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
