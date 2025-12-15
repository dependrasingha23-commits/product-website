"use client"

import { useState, useEffect } from "react"
import { ArrowUpDown, Filter, ChevronDown, Gift, Check } from "lucide-react"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { ProductCard } from "@/components/product-card"
import { SkeletonList } from "@/components/skeleton-card"
import { FilterSheet } from "@/components/filter-sheet"
import { products, categories } from "@/lib/store"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [filterOpen, setFilterOpen] = useState(false)
  const [displayProducts, setDisplayProducts] = useState(products)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const handleFilter = (filters: { sortBy: string; priceRange: [number, number] }) => {
    let sorted = [...products]

    // Filter by price
    sorted = sorted.filter((p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1])

    // Sort
    switch (filters.sortBy) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        sorted.sort((a, b) => b.price - a.price)
        break
      case "newest":
        sorted.reverse()
        break
    }

    setDisplayProducts(sorted)
  }

  return (
    <div className="max-w-md mx-auto bg-card min-h-screen relative shadow-2xl pb-20">
      <Header />

      {/* Filter Bar */}
      <div className="flex items-center justify-between px-2 py-2 bg-card border-t border-border overflow-x-auto hide-scrollbar sticky top-[108px] z-30">
        <button
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-1 px-3 py-1.5 border border-border rounded-md text-xs font-medium text-muted-foreground tap-effect whitespace-nowrap"
        >
          <ArrowUpDown className="h-3 w-3" /> Sort
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 border border-border rounded-md text-xs font-medium text-muted-foreground tap-effect whitespace-nowrap mx-2">
          Category <ChevronDown className="h-3 w-3" />
        </button>
        <button className="flex items-center gap-1 px-3 py-1.5 border border-border rounded-md text-xs font-medium text-muted-foreground tap-effect whitespace-nowrap mr-2">
          Gender <ChevronDown className="h-3 w-3" />
        </button>
        <button
          onClick={() => setFilterOpen(true)}
          className="flex items-center gap-1 px-3 py-1.5 border border-border rounded-md text-xs font-medium text-muted-foreground tap-effect whitespace-nowrap"
        >
          <Filter className="h-3 w-3" /> Filters
        </button>
      </div>

      <main className="bg-muted min-h-screen">
        {/* Promo Banner */}
        <div className="p-3">
          <div className="relative w-full h-40 rounded-xl overflow-hidden bg-gradient-to-r from-green-100 to-green-50 border border-green-200 shadow-sm flex items-center justify-between px-5">
            <div className="z-10">
              <p className="text-xs text-green-700 font-bold tracking-widest mb-1">WELCOME OFFER</p>
              <h2 className="text-xl font-bold text-foreground">₹85 OFF</h2>
              <p className="text-sm text-muted-foreground">On your 1st Order</p>
              <div className="mt-2 bg-green-600 text-white text-xs px-2 py-1 rounded inline-flex items-center gap-1">
                Code: NEW85 <Check className="h-3 w-3" />
              </div>
            </div>
            <Gift className="h-24 w-24 text-green-300 opacity-50" />

            {/* Dots */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-200" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-200" />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="px-3 mb-2">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-semibold text-foreground">Categories</h3>
            <span className="text-xs text-primary font-medium cursor-pointer">View All</span>
          </div>
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
            {categories.map((cat) => (
              <div key={cat.id} className="flex flex-col items-center gap-1 min-w-[70px] tap-effect cursor-pointer">
                <div className={cn("w-16 h-16 rounded-full flex items-center justify-center border", cat.color)}>
                  <span className="text-2xl">{cat.icon}</span>
                </div>
                <span className="text-xs text-muted-foreground">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="p-2 grid grid-cols-2 gap-2 mb-4">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && displayProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20">
            <Filter className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-medium">No products found</p>
            <button
              onClick={() => setDisplayProducts(products)}
              className="mt-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <FilterSheet open={filterOpen} onOpenChange={setFilterOpen} onApply={handleFilter} />
      <BottomNav />
    </div>
  )
}
