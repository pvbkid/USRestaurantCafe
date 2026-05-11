import Link from "next/link";
import { ImageWithFallback } from "../ImageWithFallback";
import { ArrowRight, Leaf, Coffee, Users } from "lucide-react";

export function Home() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex-shrink-0">
        <ImageWithFallback
          src="/images/Indianrecipe.avif"
          alt="Indian food spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl mb-6 font-light tracking-tight">
              Bold Spices. Warm Hospitality.
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-light text-[#f5f2ed]">
              Authentic Indian flavors crafted with love, served fresh at Masala Grove.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/menu"
                className="px-8 py-3 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors text-lg"
              >
                View Menu
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3 bg-white text-[#5a4a3a] hover:bg-[#f5f2ed] rounded transition-colors text-lg"
              >
                Find a Location
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-4 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-2xl text-[#5a4a3a] mb-4">Freshly Ground Spices</h3>
              <p className="text-[#8b7355]">
                Every spice blend is freshly ground in-house daily — no shortcuts, no pre-mixes, just authentic aroma and flavor.
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-6">
                <Coffee className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-2xl text-[#5a4a3a] mb-4">Cooked Fresh Daily</h3>
              <p className="text-[#8b7355]">
                Every dish is prepared fresh to order — from slow-cooked curries to hand-rolled naan straight from the tandoor.
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-2xl text-[#5a4a3a] mb-4">Family Style Dining</h3>
              <p className="text-[#8b7355]">
                Indian food is meant to be shared. Pull up a chair and enjoy generous plates with family, friends, and great company.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl text-[#5a4a3a] mb-6 tracking-tight">
                Our Story Begins with Spice
              </h2>
              <p className="text-lg text-[#8b7355] mb-6 leading-relaxed">
                Since 2010, Masala Grove has been crafting authentic Indian food using time-honored recipes and freshly ground spices. What started as a family kitchen in Chicago has grown into a beloved dining destination, but our commitment to bold, honest flavors remains unchanged.
              </p>
              <p className="text-lg text-[#8b7355] mb-8 leading-relaxed">
                We believe food should tell a story — of tradition, warmth, and togetherness. That's why our chefs start early every morning, tempering spices and slow-cooking curries the old-fashioned way.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#8b7355] hover:text-[#5a4a3a] font-medium transition-colors text-lg"
              >
                Discover Our Story <ArrowRight size={20} />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="/images/AboutStory.avif" 
                alt="Indian food spread"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}