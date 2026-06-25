import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { EventType, EventStatus, EventDifficulty } from '@/types/event';

interface EventFilterBarProps {
  keyword: string;
  onKeywordChange: (value: string) => void;
  type: EventType | 'all';
  onTypeChange: (value: EventType | 'all') => void;
  status: EventStatus | 'all';
  onStatusChange: (value: EventStatus | 'all') => void;
  difficulty: EventDifficulty | 'all';
  onDifficultyChange: (value: EventDifficulty | 'all') => void;
}

const TYPE_OPTIONS: { value: EventType | 'all'; label: string }[] = [
  { value: 'all', label: '全部类型' },
  { value: 'race', label: '赛事' },
  { value: 'challenge', label: '挑战' },
  { value: 'camp', label: '露营' },
  { value: 'training', label: '培训' },
  { value: 'festival', label: '嘉年华' },
];

const STATUS_OPTIONS: { value: EventStatus | 'all'; label: string }[] = [
  { value: 'all', label: '全部状态' },
  { value: 'registration', label: '报名中' },
  { value: 'upcoming', label: '即将开始' },
  { value: 'ongoing', label: '进行中' },
  { value: 'finished', label: '已结束' },
];

const DIFFICULTY_OPTIONS: { value: EventDifficulty | 'all'; label: string }[] = [
  { value: 'all', label: '全部难度' },
  { value: 'beginner', label: '初级' },
  { value: 'intermediate', label: '中级' },
  { value: 'advanced', label: '高级' },
  { value: 'expert', label: '专家' },
];

export default function EventFilterBar({
  keyword,
  onKeywordChange,
  type,
  onTypeChange,
  status,
  onStatusChange,
  difficulty,
  onDifficultyChange,
}: EventFilterBarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* 搜索框 */}
      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder="搜索活动名称..."
          className="bg-background pl-9"
        />
      </div>

      {/* 筛选下拉 */}
      <div className="flex flex-wrap gap-3">
        <Select value={type} onValueChange={(v) => onTypeChange(v as EventType | 'all')}>
          <SelectTrigger className="w-[130px]">
            <SelectValue placeholder="类型" />
          </SelectTrigger>
          <SelectContent>
            {TYPE_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={(v) => onStatusChange(v as EventStatus | 'all')}>
          <SelectTrigger className="w-[130px]">
            <SelectValue placeholder="状态" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={difficulty} onValueChange={(v) => onDifficultyChange(v as EventDifficulty | 'all')}>
          <SelectTrigger className="w-[130px]">
            <SelectValue placeholder="难度" />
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
    </div>
  );
}
