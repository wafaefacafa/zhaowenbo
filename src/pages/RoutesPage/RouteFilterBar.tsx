import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { DifficultyLevel, RouteType } from '@/types/route';

export interface RouteFilterValues {
  keyword: string;
  difficulty: DifficultyLevel | 'all';
  type: RouteType | 'all';
  duration: string;
  priceRange: string;
}

interface RouteFilterBarProps {
  filters: RouteFilterValues;
  onFiltersChange: (filters: RouteFilterValues) => void;
  resultCount: number;
}

const DIFFICULTY_OPTIONS: { value: DifficultyLevel | 'all'; label: string }[] = [
  { value: 'all', label: '全部难度' },
  { value: 'easy', label: '★ 初级' },
  { value: 'moderate', label: '★★ 中级' },
  { value: 'hard', label: '★★★ 高级' },
  { value: 'expert', label: '★★★★ 专家' },
];

const TYPE_OPTIONS: { value: RouteType | 'all'; label: string }[] = [
  { value: 'all', label: '全部类型' },
  { value: 'hiking', label: '徒步' },
  { value: 'camping', label: '露营' },
  { value: 'climbing', label: '登山' },
  { value: 'kayaking', label: '皮划艇' },
  { value: 'cycling', label: '骑行' },
  { value: 'skiing', label: '滑雪' },
];

const DURATION_OPTIONS = [
  { value: 'all', label: '全部时长' },
  { value: '1-2', label: '1-2天' },
  { value: '3-4', label: '3-4天' },
  { value: '5-7', label: '5-7天' },
  { value: '7+', label: '7天以上' },
];

const PRICE_OPTIONS = [
  { value: 'all', label: '全部价格' },
  { value: '0-1000', label: '¥1000以下' },
  { value: '1000-3000', label: '¥1000-3000' },
  { value: '3000-5000', label: '¥3000-5000' },
  { value: '5000+', label: '¥5000以上' },
];

export default function RouteFilterBar({
  filters,
  onFiltersChange,
  resultCount,
}: RouteFilterBarProps) {
  const [showMore, setShowMore] = useState(false);

  const activeCount =
    [
      filters.difficulty !== 'all',
      filters.type !== 'all',
      filters.duration !== 'all',
      filters.priceRange !== 'all',
      filters.keyword !== '',
    ].filter(Boolean).length;

  const handleChange = <K extends keyof RouteFilterValues>(
    key: K,
    value: RouteFilterValues[K],
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handleClearAll = () => {
    onFiltersChange({
      keyword: '',
      difficulty: 'all',
      type: 'all',
      duration: 'all',
      priceRange: 'all',
    });
  };

  return (
    <div className="w-full space-y-4">
      {/* Search + Toggle Row */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={filters.keyword}
            onChange={(e) => handleChange('keyword', e.target.value)}
            placeholder="搜索路线名称、地点..."
            className="bg-background pl-9 pr-9"
          />
          {filters.keyword && (
            <Button
              size="icon"
              variant="ghost"
              className="!absolute right-1.5 top-1/2 z-20 h-7 w-7 -translate-y-1/2"
              onClick={() => handleChange('keyword', '')}
              aria-label="清除搜索"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowMore((prev) => !prev)}
          className="gap-1.5 shrink-0"
        >
          <SlidersHorizontal className="size-4" />
          <span className="hidden sm:inline">筛选</span>
          {activeCount > 0 && (
            <Badge variant="secondary" className="ml-1 h-5 min-w-5 px-1 text-xs">
              {activeCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Expanded Filters */}
      {showMore && (
        <div className="rounded-xl border border-border/60 bg-card p-4 space-y-4">
          {/* Top row: clear + count */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              共 <span className="font-semibold text-foreground">{resultCount}</span> 条路线
            </span>
            {activeCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAll}
                className="h-auto py-1 text-xs text-muted-foreground hover:text-foreground"
              >
                清除全部筛选
              </Button>
            )}
          </div>

          {/* Filter Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Difficulty */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">难度</label>
              <Select
                value={filters.difficulty}
                onValueChange={(v) => handleChange('difficulty', v as DifficultyLevel | 'all')}
              >
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DIFFICULTY_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Type */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">类型</label>
              <Select
                value={filters.type}
                onValueChange={(v) => handleChange('type', v as RouteType | 'all')}
              >
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">时长</label>
              <Select
                value={filters.duration}
                onValueChange={(v) => handleChange('duration', v)}
              >
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DURATION_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">价格</label>
              <Select
                value={filters.priceRange}
                onValueChange={(v) => handleChange('priceRange', v)}
              >
                <SelectTrigger className="h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRICE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
