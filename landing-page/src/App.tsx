import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShoppingBag } from 'lucide-react';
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
  EntranceFilterModal,
  type UserGaragePrefs
} from './components/EntranceFilterModal';
import {
  WhatsAppCartDrawer,
  type CartEntry
} from './components/WhatsAppCartDrawer';

const PREFS_STORAGE_KEY = 'jtosta_lp_garage_prefs_v1';

interface AddedToastState {
  visible: boolean;
  title: string;
  tag: string;
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [heroIdx, setHeroIdx] = useState<number>(0);

  // Entrance Garage Filter Modal — opens immediately before browsing (or anytime on click)
  const [filterModalOpen, setFilterModalOpen] = useState<boolean>(true);
  const [garagePrefs, setGaragePrefs] = useState<UserGaragePrefs>(() => {
    try {
      const saved = localStorage.getItem(PREFS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as UserGaragePrefs;
      }
    } catch {
      // ignore storage errors
    }
    return {
      vehicleId: 'todos',
      customVehicleText: '',
      categoryId: 'todos',
      profile: 'particular'
    };
  });

  // Catalog filter state
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>(garagePrefs.categoryId);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleFilterId>(garagePrefs.vehicleId);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // WhatsApp Cart state
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [cartPulse, setCartPulse] = useState<boolean>(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [addedToast, setAddedToast] = useState<AddedToastState>({
    visible: false,
    title: '',
    tag: ''
  });
  const toastTimerRef = useRef<number | null>(null);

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

  const handleApplyGaragePrefs = (prefs: UserGaragePrefs, scrollToCatalog: boolean) => {
    setGaragePrefs(prefs);
    setSelectedCategory(prefs.categoryId);
    setSelectedVehicle(prefs.vehicleId);
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
    setFilterModalOpen(false);
    if (scrollToCatalog) {
      setTimeout(() => scrollToSection('catalogo'), 140);
    }
  };

  const handleExploreCategory = (cat: CategoryId) => {
    setSelectedCategory(cat);
    scrollToSection('catalogo');
  };

  const triggerCartFeedback = (item?: CatalogItem) => {
    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 300);

    if (item) {
      setRecentlyAddedId(item.id);
      setTimeout(() => {
        setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
      }, 1100);

      setAddedToast({
        visible: true,
        title: item.title,
        tag: item.tag
      });
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setAddedToast((prev) => ({ ...prev, visible: false }));
      }, 3400);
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
    // Continuous shopping flow: user stays on catalog and gets subtle toast + live badge!
    triggerCartFeedback(item);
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
    triggerCartFeedback();
    setTimeout(() => setDrawerOpen(true), 420);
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

  // Active vehicle label shown in Navbar pill
  const navbarVehicleLabel = useMemo(() => {
    if (garagePrefs.customVehicleText) return garagePrefs.customVehicleText;
    if (selectedVehicle !== 'todos') {
      return VEHICLE_FILTERS.find((v) => v.id === selectedVehicle)?.short || 'Meu Carro';
    }
    return 'Filtrar Carro';
  }, [garagePrefs.customVehicleText, selectedVehicle]);

  // Active filter + garage profile tags sent automatically to WhatsApp
  const activeFilterTags = useMemo(() => {
    const tags: string[] = [];
    if (garagePrefs.profile === 'app') tags.push('#CLUBE-RATOS-DA-PISTA');
    if (garagePrefs.profile === 'socorro') tags.push('#SOS-BA099');
    if (garagePrefs.profile === 'particular') tags.push('#CLIENTE-OFICINA');

    const cat = CATEGORY_FILTERS.find((c) => c.id === selectedCategory);
    if (cat && selectedCategory !== 'todos') tags.push(cat.tag);

    const veh = VEHICLE_FILTERS.find((v) => v.id === selectedVehicle);
    if (veh && selectedVehicle !== 'todos') {
      tags.push(`#${veh.short.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`);
    } else if (garagePrefs.customVehicleText) {
      tags.push(`#${garagePrefs.customVehicleText.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`);
    }
    return tags;
  }, [garagePrefs, selectedCategory, selectedVehicle]);

  return (
    <div className="min-h-screen bg-tosta-obsidian text-slate-100">
      <Navbar
        activeSection={activeSection}
        isLightSection={isLightSection}
        cartCount={cartCount}
        cartPulse={cartPulse}
        vehicleLabel={navbarVehicleLabel}
        onNavigate={scrollToSection}
        onOpenGarageFilter={() => setFilterModalOpen(true)}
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
          garagePrefs={garagePrefs}
          onChangeCategory={setSelectedCategory}
          onChangeVehicle={(veh) => {
            setSelectedVehicle(veh);
            setGaragePrefs((prev) => ({ ...prev, vehicleId: veh, customVehicleText: '' }));
          }}
          onChangeSearch={setSearchQuery}
          onOpenGarageFilter={() => setFilterModalOpen(true)}
          onAddItem={handleAddItem}
          cartQtyMap={cartQtyMap}
          recentlyAddedId={recentlyAddedId}
        />

        <KitBuilderSection onAddKit={handleAddKit} />

        <LocationRescueSection />
      </main>

      {/* Interruptible Sonner-style Add-to-Cart Toast (stays out of the way so user keeps shopping!) */}
      <div
        aria-live="polite"
        className={`fixed z-40 left-4 right-4 sm:left-auto sm:right-6 transition-[transform,opacity] duration-300 pointer-events-none ${
          cartCount > 0 && !drawerOpen ? 'bottom-20' : 'bottom-6'
        } ${
          addedToast.visible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionTimingFunction: 'var(--ease-drawer)' }}
      >
        <div className="pointer-events-auto sm:max-w-sm ml-auto p-3.5 rounded-2xl bg-[#0D1526]/95 backdrop-blur-md border border-tosta-gold/50 shadow-2xl flex items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-white truncate">
                {addedToast.title}
              </div>
              <div className="font-mono text-[10px] text-tosta-gold truncate">
                Salvo com {addedToast.tag} • Continue comprando
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setAddedToast((prev) => ({ ...prev, visible: false }));
              setDrawerOpen(true);
            }}
            className="jt-press px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold shrink-0 inline-flex items-center gap-1"
          >
            <span>Carrinho</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Floating Bottom WhatsApp Summary Bar (always 1 tap away when cart has items!) */}
      {cartCount > 0 && !drawerOpen && !filterModalOpen && (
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
              <span>Finalizar no WhatsApp</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono text-sm font-black">
              {formatBRL(cartTotal)}
              <MessageCircle className="w-4 h-4" />
            </span>
          </button>
        </div>
      )}

      {/* Floating Quick Filter Pill when empty on mobile */}
      {cartCount === 0 && !drawerOpen && !filterModalOpen && (
        <button
          type="button"
          onClick={() => setFilterModalOpen(true)}
          aria-label="Filtrar para meu carro"
          className="jt-press sm:hidden fixed bottom-4 right-4 z-40 px-4 py-3 rounded-full bg-tosta-navy border border-tosta-gold/60 text-tosta-gold text-xs font-extrabold shadow-2xl flex items-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Filtrar p/ Meu Carro</span>
        </button>
      )}

      {/* Entrance Filter Modal ("Sua Garagem J. Tosta") */}
      <EntranceFilterModal
        open={filterModalOpen}
        initialPrefs={garagePrefs}
        onApply={handleApplyGaragePrefs}
        onSkip={() => setFilterModalOpen(false)}
      />

      {/* Slide-in WhatsApp Order Drawer */}
      <WhatsAppCartDrawer
        open={drawerOpen}
        items={cart}
        activeFilterTags={activeFilterTags}
        garagePrefs={garagePrefs}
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
