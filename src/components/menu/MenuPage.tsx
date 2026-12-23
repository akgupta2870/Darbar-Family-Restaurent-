import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, ShoppingBag, ArrowRight, Crown, Flame } from 'lucide-react';
import { MenuItem, FoodCategory, MENU_CATEGORIES } from '../../types';
import { FoodCard } from './FoodCard';
import { useCart } from '../../context/CartContext';

interface MenuPageProps {
  menuItems: MenuItem[];
  onSelectForDetails: (item: MenuItem) => void;
  onProceedToCheckout?: () => void;
}

const slugify = (cat: string) =>
  'cat-' + cat.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const MenuPage: React.FC<MenuPageProps> = ({
  menuItems,
  onSelectForDetails,
}) => {
  const { totalItemsCount, grandTotal, setIsCartOpen } = useCart();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | FoodCategory>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | FoodCategory>('All');
  const [typeFilter, setTypeFilter] = useState<'all' | 'veg' | 'non-veg'>('all');

  const navScrollRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) {
        return false;
      }
      if (typeFilter !== 'all' && item.type !== typeFilter) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        return (
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.subGroup || '').toLowerCase().includes(q) ||
          (item.description || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menuItems, categoryFilter, typeFilter, searchQuery]);

  // Group items preserving exact MENU_CATEGORIES order
  const groupedSections = useMemo(() => {
    const groups: Array<{ category: FoodCategory; items: MenuItem[] }> = [];
    MENU_CATEGORIES.forEach((cat) => {
      const catItems = filteredItems.filter((i) => i.category === cat);
      if (catItems.length > 0) {
        groups.push({ category: cat, items: catItems });
      }
    });
    const knownSet = new Set<string>(MENU_CATEGORIES);
    const extras = filteredItems.filter((i) => !knownSet.has(i.category));
    if (extras.length > 0) {
      const extraMap = new Map<string, MenuItem[]>();
      extras.forEach((i) => {
        const arr = extraMap.get(i.category) || [];
        arr.push(i);
        extraMap.set(i.category, arr);
      });
      extraMap.forEach((items, cat) => {
        groups.push({ category: cat as FoodCategory, items });
      });
    }
    return groups;
  }, [filteredItems]);

  // Highlight active category on scroll when viewing all categories
  useEffect(() => {
    if (categoryFilter !== 'All' || searchQuery.trim() !== '') return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 190;
      let current: 'All' | FoodCategory = 'All';
      for (const group of groupedSections) {
        const el = document.getElementById(slugify(group.category));
        if (el && el.offsetTop <= scrollPos) {
          current = group.category;
        }
      }
      setActiveCategory(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [groupedSections, categoryFilter, searchQuery]);

  const handleCategoryClick = (cat: 'All' | FoodCategory) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setCategoryFilter('All');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (categoryFilter !== 'All') {
      setCategoryFilter(cat);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(slugify(cat));
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 148;
      window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
    }
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setActiveCategory('All');
    setTypeFilter('all');
  };

  return (
    <div className="pb-28 bg-[#fdfbf7]">
      {/* Menu Header & Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#b87d14] mb-1.5">
              <Crown className="w-4 h-4" />
              <span>Darbar Cafe &amp; Restaurant · Complete Menu</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2c1d13]">
              Explore Our Menu
            </h1>
            <p className="text-sm text-[#5c4636] mt-1.5">
              {menuItems.length} freshly prepared dishes across {MENU_CATEGORIES.length} categories. Choose portions, adjust quantities, and order easily on WhatsApp.
            </p>
          </div>

          {/* Search & Dietary Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-80">
              <Search className="w-4 h-4 text-[#b87d14] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Mandi, Paneer, Momos, Biryani..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#e5d8c5] focus:border-[#b87d14] text-sm text-[#2c1d13] placeholder-[#8f7a64] focus:outline-none transition-colors shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#755c47] hover:text-[#2c1d13] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Veg / Non-Veg Segmented Control */}
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-[#e5d8c5] shrink-0 shadow-xs">
              <button
                type="button"
                onClick={() => setTypeFilter('all')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  typeFilter === 'all'
                    ? 'bg-[#b87d14] text-white'
                    : 'text-[#5c4636] hover:text-[#2c1d13]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('veg')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  typeFilter === 'veg'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-400'
                    : 'text-[#5c4636] hover:text-emerald-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                Veg
              </button>
              <button
                type="button"
                onClick={() => setTypeFilter('non-veg')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  typeFilter === 'non-veg'
                    ? 'bg-rose-50 text-rose-800 border border-rose-400'
                    : 'text-[#5c4636] hover:text-rose-700'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
                Non-Veg
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Horizontal Category Navigation */}
      <div className="sticky top-[68px] z-30 bg-[#f8f3ea]/95 backdrop-blur-md border-y border-[#e5d8c5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-3">
          {/* Category Filter Dropdown */}
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => {
              const val = e.target.value as 'All' | FoodCategory;
              setCategoryFilter(val);
              setActiveCategory(val);
              if (val === 'All') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="hidden sm:block shrink-0 px-3 py-2 rounded-xl bg-white border border-[#e5d8c5] text-xs font-medium text-[#2c1d13] focus:outline-none focus:border-[#b87d14] cursor-pointer"
          >
            <option value="All">All Categories ({menuItems.length})</option>
            {MENU_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div
            ref={navScrollRef}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-1"
          >
            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === 'All' && categoryFilter === 'All'
                  ? 'bg-[#b87d14] text-white font-semibold'
                  : 'bg-white text-[#5c4636] border border-[#e5d8c5] hover:border-[#c99732] hover:text-[#2c1d13]'
              }`}
            >
              All
            </button>
            {MENU_CATEGORIES.map((cat) => {
              const isActive =
                categoryFilter === cat || (categoryFilter === 'All' && activeCategory === cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#b87d14] text-white font-semibold'
                      : 'bg-white text-[#5c4636] border border-[#e5d8c5] hover:border-[#c99732] hover:text-[#2c1d13]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-14">
        {groupedSections.length === 0 ? (
          <div className="py-20 text-center space-y-4 max-w-md mx-auto">
            <h3 className="text-2xl font-serif font-bold text-[#2c1d13]">No dishes found</h3>
            <p className="text-sm text-[#5c4636]">
              We couldn't find any dishes matching your current search or filter.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-6 py-2.5 rounded-xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          groupedSections.map(({ category, items }) => {
            const isMandi = category === 'Darbar Special Mandi';
            const isKabab = category === 'Kababs' || category === 'Tandoori Non-Veg';
            return (
              <section
                key={category}
                id={slugify(category)}
                className="scroll-mt-36 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#e5d8c5]">
                  <div>
                    {(isMandi || isKabab) && (
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#b87d14] mb-1">
                        {isMandi ? <Crown className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
                        <span>
                          {isMandi ? 'Freshly Prepared · Please Allow Time' : 'Clay Tandoor Specialty'}
                        </span>
                      </div>
                    )}
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2c1d13]">
                      {category}
                    </h2>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-[#755c47]">
                    {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                  </span>
                </div>

                <div
                  className={`grid gap-5 ${
                    isMandi
                      ? 'grid-cols-1 md:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  }`}
                >
                  {items.map((item) => (
                    <FoodCard
                      key={item.id}
                      item={item}
                      onSelectForDetails={onSelectForDetails}
                    />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Floating Cart Button with Live Item Count */}
      {totalItemsCount > 0 && (
        <aside
          aria-label="Floating shopping cart summary"
          className="fixed bottom-[68px] md:bottom-6 left-4 right-4 max-w-lg mx-auto z-30"
        >
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#b87d14] hover:bg-[#9f6a0e] text-white shadow-xl shadow-[#3e2a0c]/25 flex items-center justify-between transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white text-[#2c1d13] flex items-center justify-center font-bold text-xs font-mono tabular-nums">
                {totalItemsCount}
              </div>
              <div className="text-left leading-tight">
                <div className="text-xs sm:text-sm font-bold">
                  {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'} in Cart
                </div>
                <div className="text-[11px] font-mono tabular-nums text-amber-50">
                  Total: ₹{grandTotal}
                </div>
              </div>
            </div>

            <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold">
              <ShoppingBag className="w-4 h-4" />
              <span>View Cart</span>
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </aside>
      )}
    </div>
  );
};
