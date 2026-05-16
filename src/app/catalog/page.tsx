'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products } from '@/data/products';
import ProductGrid from '@/components/catalog/ProductGrid';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const fragranceFamilies = ['Floral', 'Woody', 'Citrus', 'Fresh', 'Spicy', 'Sweet', 'Herbal'];
const candleTypes = ['Jar Candle', 'Tin Candle', 'Pillar Candle', 'Wax Melt', 'Gift Set'];
const moods = ['Relax', 'Focus', 'Sleep', 'Romance', 'Fresh Home', 'Calm'];

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="bg-background min-h-screen pt-32 flex items-center justify-center">
        <p className="text-muted-foreground animate-pulse">Loading collection...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedFamilies, setSelectedFamilies] = useState<string[]>(
    searchParams.get('family')?.split(',') || []
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    searchParams.get('type')?.split(',') || []
  );
  const [selectedMoods, setSelectedMoods] = useState<string[]>(
    searchParams.get('mood')?.split(',') || []
  );
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedFamilies.length) params.set('family', selectedFamilies.join(','));
    if (selectedTypes.length) params.set('type', selectedTypes.join(','));
    if (selectedMoods.length) params.set('mood', selectedMoods.join(','));
    if (sortBy !== 'featured') params.set('sort', sortBy);
    
    // Use replace to avoid bloating history
    // router.replace(`/catalog?${params.toString()}`, { scroll: false });
  }, [searchQuery, selectedFamilies, selectedTypes, selectedMoods, sortBy]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             product.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFamily = selectedFamilies.length === 0 || selectedFamilies.includes(product.fragranceFamily);
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(product.type);
        const matchesMood = selectedMoods.length === 0 || product.mood.some(m => selectedMoods.includes(m));
        const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
        
        return matchesSearch && matchesFamily && matchesType && matchesMood && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'newest') return a.isNew ? -1 : 1;
        if (sortBy === 'best-sellers') return a.isBestSeller ? -1 : 1;
        return 0; // featured
      });
  }, [searchQuery, selectedFamilies, selectedTypes, selectedMoods, priceRange, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedFamilies([]);
    setSelectedTypes([]);
    setSelectedMoods([]);
    setPriceRange([0, 5000]);
    setSortBy('featured');
  };

  const FilterContent = () => (
    <div className="space-y-8">
      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Fragrance Family</h4>
        <div className="space-y-3">
          {fragranceFamilies.map((family) => (
            <div key={family} className="flex items-center space-x-2">
              <Checkbox 
                id={`family-${family}`} 
                checked={selectedFamilies.includes(family)}
                onCheckedChange={(checked) => {
                  setSelectedFamilies(prev => 
                    checked ? [...prev, family] : prev.filter(f => f !== family)
                  );
                }}
              />
              <Label htmlFor={`family-${family}`} className="text-sm font-medium cursor-pointer">
                {family}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Candle Type</h4>
        <div className="space-y-3">
          {candleTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox 
                id={`type-${type}`} 
                checked={selectedTypes.includes(type)}
                onCheckedChange={(checked) => {
                  setSelectedTypes(prev => 
                    checked ? [...prev, type] : prev.filter(t => t !== type)
                  );
                }}
              />
              <Label htmlFor={`type-${type}`} className="text-sm font-medium cursor-pointer">
                {type}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Mood</h4>
        <div className="space-y-3">
          {moods.map((mood) => (
            <div key={mood} className="flex items-center space-x-2">
              <Checkbox 
                id={`mood-${mood}`} 
                checked={selectedMoods.includes(mood)}
                onCheckedChange={(checked) => {
                  setSelectedMoods(prev => 
                    checked ? [...prev, mood] : prev.filter(m => m !== mood)
                  );
                }}
              />
              <Label htmlFor={`mood-${mood}`} className="text-sm font-medium cursor-pointer">
                {mood}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-sm font-bold uppercase tracking-wider">Price Range</h4>
          <span className="text-xs font-medium text-primary">LKR {priceRange[0]} - {priceRange[1]}</span>
        </div>
        <Slider
          defaultValue={[0, 5000]}
          max={5000}
          step={100}
          value={priceRange}
          onValueChange={(val) => setPriceRange(Array.isArray(val) ? [...val] : [val])}
          className="py-4"
        />
      </div>

      <Button variant="ghost" onClick={clearFilters} className="w-full text-xs underline">
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="bg-secondary/30 pt-32 pb-16">
        <div className="container-wide px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Our Collection</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explore our range of hand-poured candles, crafted to bring scent and light into your most precious moments.
          </p>
        </div>
      </div>

      <div className="container-wide px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32">
              <h3 className="text-xl font-heading mb-8">Filters</h3>
              <FilterContent />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-grow">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search candles..."
                  className="pl-12 h-12 rounded-full bg-secondary/50 border-none focus-visible:ring-primary/20"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between w-full md:w-auto gap-4">
                {/* Mobile Filter Trigger */}
                <Sheet>
                  <SheetTrigger render={
                    <Button variant="outline" className="lg:hidden rounded-full px-6 h-12">
                      <SlidersHorizontal className="mr-2 h-4 w-4" /> Filters
                    </Button>
                  } />
                  <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                    <SheetHeader className="text-left mb-8">
                      <SheetTitle className="text-2xl font-heading">Filters</SheetTitle>
                    </SheetHeader>
                    <div className="h-[calc(100vh-120px)] overflow-y-auto pr-2">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground hidden sm:inline whitespace-nowrap">Sort by:</span>
                  <Select value={sortBy} onValueChange={(val) => setSortBy(val || 'featured')}>
                    <SelectTrigger className="w-[160px] h-12 rounded-full bg-secondary/50 border-none">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="best-sellers">Best Sellers</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedFamilies.length > 0 || selectedTypes.length > 0 || selectedMoods.length > 0 || searchQuery) && (
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedFamilies.map(f => (
                  <Badge key={f} variant="secondary" className="rounded-full px-3 py-1 flex items-center gap-1">
                    {f} <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedFamilies(prev => prev.filter(x => x !== f))} />
                  </Badge>
                ))}
                {selectedTypes.map(t => (
                  <Badge key={t} variant="secondary" className="rounded-full px-3 py-1 flex items-center gap-1">
                    {t} <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedTypes(prev => prev.filter(x => x !== t))} />
                  </Badge>
                ))}
                {selectedMoods.map(m => (
                  <Badge key={m} variant="secondary" className="rounded-full px-3 py-1 flex items-center gap-1">
                    {m} <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedMoods(prev => prev.filter(x => x !== m))} />
                  </Badge>
                ))}
                {searchQuery && (
                  <Badge variant="secondary" className="rounded-full px-3 py-1 flex items-center gap-1">
                    Search: {searchQuery} <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                  </Badge>
                )}
                <Button variant="ghost" onClick={clearFilters} className="text-xs h-7 px-2">Clear all</Button>
              </div>
            )}

            <div className="mb-6 flex justify-between items-center">
              <p className="text-sm text-muted-foreground font-medium">
                Showing <span className="text-foreground font-bold">{filteredProducts.length}</span> products
              </p>
            </div>

            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Minimal Badge for inline use if not imported
const Badge = ({ children, variant, className, ...props }: any) => (
  <div className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 ${className}`} {...props}>
    {children}
  </div>
);
