import React, { useEffect, useMemo, useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  VEHICLE_FILTERS,
  formatBRL,
  type CatalogItem,
  type CategoryId,
  type VehicleFilterId
} from './data/catalog';
import { Navbar, type SectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InsideSection } from './components/InsideSection';
import { CatalogSection } from './components/CatalogSection';
import { KitBuilderSection } from './components/KitBuilderSection';
import { LocationRescueSection } from './components/LocationRescueSection';
import {
  WhatsAppCartDrawer,
  type CartEntry
} from './components/WhatsAppCartDrawer';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [heroIdx, setHeroIdx] = useState<number>(0);

  // Catalog filter state
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todos');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleFilterId>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // WhatsApp Cart state
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [cartPulse, setCartPulse] = useState<boolean>(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Track active section on scroll for sliding pill navbar & adaptive light/dark chrome
  useEffect(() => {
    const ids: SectionId[] = ['hero', 'inside', 'catalogo', 'revisao'];
    const handleScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightSection = activeSection === 'inside' || activeSection === 'catalogo';

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreCategory = (cat: CategoryId) => {
    setSelectedCategory(cat);
    scrollToSection('catalogo');
  };

  const triggerCartPulse = (itemId?: string) => {
    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 300);
    if (itemId) {
      setRecentlyAddedId(itemId);
      setTimeout(() => {
        setRecentlyAddedId((prev) => (prev === itemId ? null : prev));
      }, 1100);
    }
  };

  const handleAddItem = (item: CatalogItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, qty: e.qty + 1 } : e
        );
      }
      return [...prev, { item, qty: 1 }];
    });
    triggerCartPulse(item.id);
  };

  const handleAddKit = (kitItems: CatalogItem[]) => {
    setCart((prev) => {
      const next = [...prev];
      for (const item of kitItems) {
        const idx = next.findIndex((e) => e.item.id === item.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        } else {
          next.push({ item, qty: 1 });
        }
      }
      return next;
    });
    triggerCartPulse();
    setTimeout(() => setDrawerOpen(true), 450);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((e) => (e.item.id === id ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((e) => e.item.id !== id));
  };

  const cartCount = cart.reduce((s, e) => s + e.qty, 0);
  const cartTotal = cart.reduce((s, e) => s + e.item.price * e.qty, 0);

  const cartQtyMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of cart) {
      map[e.item.id] = e.qty;
    }
    return map;
  }, [cart]);

  // Active filter tags sent along with the WhatsApp order!
  const activeFilterTags = useMemo(() => {
    const tags: string[] = [];
    const cat = CATEGORY_FILTERS.find((c) => c.id === selectedCategory);
    if (cat && selectedCategory !== 'todos') tags.push(cat.tag);
    const veh = VEHICLE_FILTERS.find((v) => v.id === selectedVehicle);
    if (veh && selectedVehicle !== 'todos') {
      tags.push(`#${veh.short.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`);
    }
    return tags;
  }, [selectedCategory, selectedVehicle]);

  return (
    <div className="min-h-screen bg-tosta-obsidian text-slate-100">
      <Navbar
        activeSection={activeSection}
        isLightSection={isLightSection}
        cartCount={cartCount}
        cartPulse={cartPulse}
        onNavigate={scrollToSection}
        onOpenSaldao={() => handleExploreCategory('saldao')}
        onOpenCart={() => setDrawerOpen(true)}
      />

      <main>
        <HeroSection
          activeIdx={heroIdx}
          onSelectLine={setHeroIdx}
          onExploreCategory={handleExploreCategory}
          onQuickAdd={handleAddItem}
          recentlyAddedId={recentlyAddedId}
        />

        <InsideSection onSelectCategory={handleExploreCategory} />

        <CatalogSection
          selectedCategory={selectedCategory}
          selectedVehicle={selectedVehicle}
          searchQuery={searchQuery}
          onChangeCategory={setSelectedCategory}
          onChangeVehicle={setSelectedVehicle}
          onChangeSearch={setSearchQuery}
          onAddItem={handleAddItem}
          cartQtyMap={cartQtyMap}
          recentlyAddedId={recentlyAddedId}
        />

        <KitBuilderSection onAddKit={handleAddKit} />

        <LocationRescueSection />
      </main>

      {/* Mobile Floating Bottom WhatsApp Summary Bar (appears automatically once cart has items!) */}
      {cartCount > 0 && !drawerOpen && (
        <div className="fixed bottom-4 inset-x-4 z-40 sm:left-auto sm:right-6 sm:w-auto">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="jt-press w-full sm:w-auto px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl border border-emerald-400/40 flex items-center justify-between gap-5"
          >
            <span className="flex items-center gap-2.5 text-xs font-extrabold">
              <span className="w-6 h-6 rounded-full bg-white text-emerald-700 font-mono text-xs font-black flex items-center justify-center">
                {cartCount}
              </span>
              <span>Ver Pedido WhatsApp</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-sm font-black">
              {formatBRL(cartTotal)}
              <MessageCircle className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Floating Quick Cart Pill when empty on mobile */}
      {cartCount === 0 && !drawerOpen && (
        <button
          type="button"
          onClick={() => scrollToSection('catalogo')}
          aria-label="Ir ao catálogo"
          className="jt-press sm:hidden fixed bottom-4 right-4 z-40 px-4 py-3 rounded-full bg-tosta-navy border border-tosta-gold/60 text-tosta-gold text-xs font-extrabold shadow-2xl flex items-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Ver Catálogo</span>
        </button>
      )}

      <WhatsAppCartDrawer
        open={drawerOpen}
        items={cart}
        activeFilterTags={activeFilterTags}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onQuickAdd={handleAddItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;
