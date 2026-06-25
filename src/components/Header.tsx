import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Mountain } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NAV_ITEMS = [
  { path: '/', label: '首页' },
  { path: '/routes', label: '探索路线' },
  { path: '/shop', label: '装备商城' },
  { path: '/community', label: '社区论坛' },
  { path: '/events', label: '活动赛事' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-primary/85 backdrop-blur-lg border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 shrink-0" aria-label="WildTrack 首页">
          <Mountain className="size-7 text-accent" />
          <span className="text-lg font-bold text-primary-foreground tracking-wide">
            WildTrack
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? pathname === '/'
                : pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive: linkActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    linkActive
                      ? 'bg-white/15 text-primary-foreground'
                      : 'text-primary-foreground/75 hover:text-primary-foreground hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            立即探索
          </Button>
        </div>

        {/* Mobile Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-primary-foreground hover:bg-white/10"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-primary/20 bg-primary/95 backdrop-blur-lg">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.path === '/'
                  ? pathname === '/'
                  : pathname === item.path || pathname.startsWith(`${item.path}/`);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive: linkActive }) =>
                    `block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      linkActive
                        ? 'bg-white/15 text-primary-foreground'
                        : 'text-primary-foreground/75 hover:text-primary-foreground hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
            <Button
              className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              size="sm"
              onClick={() => setMobileOpen(false)}
            >
              立即探索
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
