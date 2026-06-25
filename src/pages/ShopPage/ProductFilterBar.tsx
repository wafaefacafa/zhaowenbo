import { Search, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import type { IProductCategory } from '@/types/product';

interface ProductFilterBarProps {
  categories: IProductCategory[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  searchKeyword: string;
  onSearchChange: (keyword: string) => void;
}

export default function ProductFilterBar({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchKeyword,
  onSearchChange,
}: ProductFilterBarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* 左侧：分类筛选 + 搜索 */}
      <div className="flex flex-1 items-center gap-3 flex-wrap">
        {/* 分类 Select */}
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[140px] h-10 border-border bg-card text-sm">
            <SlidersHorizontal className="mr-2 size-4 text-muted-foreground" />
            <SelectValue placeholder="全部分类" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* 搜索框 */}
        <div className="relative flex-1 min-w-[200px] max-w-[360px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={searchKeyword}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索装备名称或品牌..."
            className="bg-card pl-9 h-10 border-border"
          />
        </div>
      </div>

      {/* 右侧：排序 */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground whitespace-nowrap">排序：</span>
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="w-[130px] h-10 border-border bg-card text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">综合推荐</SelectItem>
            <SelectItem value="price-asc">价格从低到高</SelectItem>
            <SelectItem value="price-desc">价格从高到低</SelectItem>
            <SelectItem value="rating">评分最高</SelectItem>
            <SelectItem value="sales">销量最多</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
