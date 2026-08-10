import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  ChevronDown,
  Flame,
  RotateCcw,
  Headphones,
  X,
  ChevronRight,
  Grid,
  Check,
  Sparkles,
} from 'lucide-react';
import { Category, CategoryId } from '../types';

interface NavbarProps {
  categories: Category[];
  selectedCategory: CategoryId;
  selectedSubcategory: string;
  onSelectCategory: (catId: CategoryId, subId?: string) => void;
  onOpenPolicy: () => void;
  onOpenLiveChat: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  categories,
  selectedCategory,
  selectedSubcategory,
  onSelectCategory,
  onOpenPolicy,
  onOpenLiveChat,
}) => {
  const [activeCat, setActiveCat] = useState<CategoryId | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<CategoryId | null>(null);

  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setActiveCat(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMouseEnter = (catId: CategoryId) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveCat(catId);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveCat(null);
    }, 150);
  };

  const handleCategoryClick = (catId: CategoryId, hasSubcategories: boolean) => {
    if (hasSubcategories) {
      // Toggle menu if clicking the same, or select category directly
      if (activeCat === catId) {
        setActiveCat(null);
      } else {
        setActiveCat(catId);
      }
    }
    onSelectCategory(catId, '');
  };

  const handleSubcategoryClick = (catId: CategoryId, subId: string) => {
    onSelectCategory(catId, subId);
    setActiveCat(null);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      ref={navContainerRef}
      className="bg-slate-900 text-slate-100 text-xs font-medium border-b border-slate-800 sticky top-[72px] z-30 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          {/* Mobile Category Drawer Toggle Button */}
          <div className="flex md:hidden items-center justify-between w-full">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-3.5 py-1.5 rounded-lg font-bold text-xs"
            >
              <Menu className="w-4 h-4" />
              <span>ক্যাটাগরি মেন্যু</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  isMobileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Quick Active Category Badge on Mobile */}
            {selectedCategory !== 'all' && (
              <span className="text-[11px] font-bold text-amber-400 truncate max-w-[180px] bg-slate-800 px-2.5 py-1 rounded-md border border-slate-700">
                {categories.find((c) => c.id === selectedCategory)?.name || selectedCategory}
              </span>
            )}
          </div>

          {/* Desktop Categories Horizontal Nav Bar */}
          <div className="hidden md:flex items-center gap-1 overflow-x-auto py-1 scrollbar-none h-full">
            {/* All Category Button */}
            <button
              onClick={() => {
                onSelectCategory('all');
                setActiveCat(null);
              }}
              className={`px-3.5 py-2 rounded-lg font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-200 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>সব ক্যাটাগরি</span>
            </button>

            {/* Individual Category Buttons */}
            {categories.map((cat) => {
              const isCatSelected = selectedCategory === cat.id;
              const hasSubcats = cat.subcategories.length > 0;
              const activeSubcatObj = cat.subcategories.find(
                (s) => s.id === selectedSubcategory
              );

              return (
                <div
                  key={cat.id}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter(cat.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onClick={() => handleCategoryClick(cat.id, hasSubcats)}
                    className={`px-3 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-all ${
                      isCatSelected
                        ? 'bg-indigo-600 text-white font-bold shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {hasSubcats && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                          activeCat === cat.id ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    )}
                  </button>

                  {/* Subcategories Dropdown Flyout */}
                  {hasSubcats && activeCat === cat.id && (
                    <div className="absolute top-full left-0 pt-1.5 w-56 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 py-2 divide-y divide-slate-100">
                        {/* All in this category option */}
                        <div className="px-1 pb-1">
                          <button
                            onClick={() => {
                              onSelectCategory(cat.id, '');
                              setActiveCat(null);
                            }}
                            className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-colors flex items-center justify-between ${
                              isCatSelected && !selectedSubcategory
                                ? 'bg-indigo-50 text-indigo-700'
                                : 'text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            <span>সকল {cat.name}</span>
                            {isCatSelected && !selectedSubcategory && (
                              <Check className="w-3.5 h-3.5 text-indigo-600" />
                            )}
                          </button>
                        </div>

                        {/* List of subcategories */}
                        <div className="pt-1 px-1 space-y-0.5">
                          {cat.subcategories.map((sub) => {
                            const isSubSelected =
                              isCatSelected && selectedSubcategory === sub.id;
                            return (
                              <button
                                key={sub.id}
                                onClick={() =>
                                  handleSubcategoryClick(cat.id, sub.id)
                                }
                                className={`w-full text-left px-3 py-2 text-xs rounded-lg font-medium transition-colors flex items-center justify-between ${
                                  isSubSelected
                                    ? 'bg-indigo-600 text-white font-bold'
                                    : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                                }`}
                              >
                                <span>{sub.name}</span>
                                {isSubSelected && (
                                  <Check className="w-3.5 h-3.5 text-white" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Highlights & Service Links */}
          <div className="hidden lg:flex items-center gap-4 text-slate-300 text-xs shrink-0 pl-4 border-l border-slate-800">
            <button
              onClick={() => onSelectCategory('all')}
              className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors"
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>অফার ধামাকা</span>
            </button>
            <button
              onClick={onOpenPolicy}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
              <span>৭ দিনের রিটার্ন</span>
            </button>
            <button
              onClick={onOpenLiveChat}
              className="flex items-center gap-1.5 text-indigo-400 font-semibold hover:text-indigo-300 transition-colors"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>২৪/৭ লাইভ চ্যাট</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Accordion Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 p-4 space-y-2 max-h-[80vh] overflow-y-auto animate-in fade-in slide-in-from-top-2">
          {/* All Category option */}
          <button
            onClick={() => {
              onSelectCategory('all');
              setIsMobileMenuOpen(false);
            }}
            className={`w-full text-left p-3 rounded-xl font-bold flex items-center justify-between text-xs ${
              selectedCategory === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Grid className="w-4 h-4" />
              <span>সব ক্যাটাগরি (All Products)</span>
            </div>
            {selectedCategory === 'all' && <Check className="w-4 h-4" />}
          </button>

          {/* Category List */}
          {categories.map((cat) => {
            const isCatActive = selectedCategory === cat.id;
            const isExpanded = expandedMobileCat === cat.id;
            const hasSub = cat.subcategories.length > 0;

            return (
              <div
                key={cat.id}
                className="bg-slate-800/80 border border-slate-700/60 rounded-xl overflow-hidden"
              >
                <div className="flex items-center justify-between p-3">
                  <button
                    onClick={() => {
                      onSelectCategory(cat.id, '');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`font-bold text-xs flex items-center gap-2 text-left flex-1 ${
                      isCatActive ? 'text-indigo-400 font-black' : 'text-slate-200'
                    }`}
                  >
                    <span>{cat.name}</span>
                  </button>

                  {hasSub && (
                    <button
                      onClick={() =>
                        setExpandedMobileCat(isExpanded ? null : cat.id)
                      }
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Subcategories list in mobile accordion */}
                {hasSub && isExpanded && (
                  <div className="bg-slate-950/60 p-2 border-t border-slate-700/50 space-y-1">
                    {cat.subcategories.map((sub) => {
                      const isSubSelected =
                        isCatActive && selectedSubcategory === sub.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => handleSubcategoryClick(cat.id, sub.id)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                            isSubSelected
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <span>{sub.name}</span>
                          {isSubSelected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </nav>
  );
};
