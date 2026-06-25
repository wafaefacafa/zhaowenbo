import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';

const HERO_IMAGE =
  '/spark/app/app_178wfrmwypz/runtime/api/v1/storage/object/bucket_aadkhuwbomsjo_static/static%2Faadkht5d7mifi_ve_miaoda';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* 全屏大图背景 */}
      <Image
        src={HERO_IMAGE}
        alt="雪山徒步探险"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* 渐变蒙层：底部深绿渐变，顶部透明 */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/15 to-primary/80" />

      {/* 内容层 */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground tracking-tight leading-tight">
            奔赴山海，
            <br />
            探索未知的边界
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-base sm:text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed"
        >
          精选全球顶级户外路线，为探险者提供专业的出行方案与装备支持
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base px-8 py-6 h-auto rounded-xl shadow-lg shadow-accent/25"
          >
            立即探索
            <ArrowRight className="ml-2 size-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-medium text-base px-8 py-6 h-auto rounded-xl backdrop-blur-sm"
          >
            了解更多
          </Button>
        </motion.div>

        {/* 底部滚动提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16"
        >
          <div className="inline-flex flex-col items-center gap-2 text-primary-foreground/50">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-px h-8 bg-gradient-to-b from-primary-foreground/40 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
