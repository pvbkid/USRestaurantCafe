import { ImageWithFallback } from "../ImageWithFallback";
import { Wheat, Heart, Users, Sprout } from "lucide-react";

export function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[400px]">
        <ImageWithFallback
          src="/images/StoryHead.avif"
          alt="Story heading"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30 flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl text-white text-center px-4">Our Story</h1>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl text-[#5a4a3a] mb-6 tracking-tight">
            ANCIENT RECIPES. FRESH INGREDIENTS. ONE PASSION.
          </h2>
          <p className="text-xl text-[#8b7355] mb-6 leading-relaxed">
            Since 2010, Masala Grove has been serving authentic Indian food rooted in generations-old
            family recipes. What started as a small family-run kitchen in Chicago has grown into a
            cherished dining destination celebrating bold, soulful flavors.
          </p>
          <p className="text-xl text-[#8b7355] leading-relaxed">
            But our story isn't just about food — it's about culture, community, and the belief that a
            great meal shared together can bridge every distance.
          </p>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-[#5a4a3a] text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Wheat className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Organic</h3>
              <p className="text-[#8b7355]">
                We use organic, locally-sourced ingredients whenever possible to support sustainable farming
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Honest</h3>
              <p className="text-[#8b7355]">
                No artificial additives, no shortcuts—just real food made with care and integrity
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Community</h3>
              <p className="text-[#8b7355]">
                Our communal tables bring people together, transforming meals into meaningful connections
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Sprout className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Sustainable</h3>
              <p className="text-[#8b7355]">
                From reclaimed wood tables to eco-friendly packaging, we're committed to our planet
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Communal Table */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="overflow-hidden rounded-2xl">
              <ImageWithFallback
                src="/images/FamilyTable.avif"
                alt="Family table"
                className="w-full h-96 object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl text-[#5a4a3a] mb-6">The Family Table Philosophy</h2>
              <p className="text-lg text-[#8b7355] mb-4">
                At the heart of every Masala Grove is the spirit of the Indian family dining table —
                generous, warm, and full of life. Food here isn't just fuel; it's a celebration.
              </p>
              <p className="text-lg text-[#8b7355] mb-4">
                Sitting side by side with family, friends, and new faces, sharing curries and conversation,
                we create moments of genuine human connection over plates meant to be passed around.
              </p>
              <p className="text-lg text-[#8b7355]">
                Every dish carries a memory — a grandmother's secret masala, a roadside dhaba recipe from
                Jaipur, a festive biryani from Hyderabad. We bring those stories to your table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl text-[#5a4a3a] text-center mb-12">Our Journey</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="text-2xl text-[#8b7355] w-20 flex-shrink-0">2010</div>
              <div>
                <h3 className="text-xl text-[#5a4a3a] mb-2">The Beginning</h3>
                <p className="text-[#8b7355]">
                  Masala Grove opens its first kitchen in Chicago, Illinois, with a simple mission:
                  serve honest Indian food made from family recipes passed down through generations
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-2xl text-[#8b7355] w-20 flex-shrink-0">2015</div>
              <div>
                <h3 className="text-xl text-[#5a4a3a] mb-2">Growing Community</h3>
                <p className="text-[#8b7355]">
                  Expansion across the Midwest as more food lovers discover the joy of authentic
                  Indian flavors served with warmth and care
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-2xl text-[#8b7355] w-20 flex-shrink-0">2020</div>
              <div>
                <h3 className="text-xl text-[#5a4a3a] mb-2">New Roots</h3>
                <p className="text-[#8b7355]">
                  Launch of our catering service and online ordering, bringing the Masala Grove
                  experience directly to homes, offices, and events
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-2xl text-[#8b7355] w-20 flex-shrink-0">2026</div>
              <div>
                <h3 className="text-xl text-[#5a4a3a] mb-2">Today</h3>
                <p className="text-[#8b7355]">
                  Multiple locations across the US, still cooking the same family recipes with the
                  same freshly ground spices, still believing in the power of food to bring people together
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}