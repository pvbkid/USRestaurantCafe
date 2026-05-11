import { ImageWithFallback } from "../ImageWithFallback";
import { Clock, Users, Truck, CheckCircle } from "lucide-react";

export function Catering() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[500px]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1568225506863-23b410f4d5c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Catering spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl mb-4">Catering Services</h1>
            <p className="text-xl md:text-2xl max-w-2xl mx-auto">
              Bringing wholesome, honest food to your team and events
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl text-[#5a4a3a] mb-6">
            Nourish Your Team with Quality Meals
          </h2>
          <p className="text-xl text-[#8b7355] leading-relaxed">
            Whether you're hosting a corporate lunch, planning a special event, or simply want to
            treat your team, Masala Grove catering brings our signature Indian flavors directly to
            you. Available across the US with reliable, on-time delivery.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-[#5a4a3a] text-center mb-12">Why Choose Our Catering</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">On-Time Delivery</h3>
              <p className="text-[#8b7355]">
                Punctual, reliable service so your event runs smoothly
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Quality Guaranteed</h3>
              <p className="text-[#8b7355]">
                Fresh, organic ingredients prepared with care every time
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Flexible Options</h3>
              <p className="text-[#8b7355]">
                Customizable menus for any group size or dietary need
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#e8dcc8] rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-[#5a4a3a]" size={32} />
              </div>
              <h3 className="text-xl text-[#5a4a3a] mb-2">Stress-Free</h3>
              <p className="text-[#8b7355]">
                We handle everything from preparation to delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Options */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl text-[#5a4a3a] text-center mb-12">Catering Menu Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#f9f7f4] rounded-xl p-8">
              <h3 className="text-2xl text-[#5a4a3a] mb-4">Breakfast</h3>
              <ul className="space-y-3 text-[#8b7355]">
                <li>• Assorted fresh pastries & croissants</li>
                <li>• Artisan bread basket with spreads</li>
                <li>• Seasonal fruit platter</li>
                <li>• Yogurt parfaits with granola</li>
                <li>• Fresh pressed juices & coffee</li>
              </ul>
              <p className="mt-6 text-[#5a4a3a]">From €12/person</p>
            </div>
            <div className="bg-[#f9f7f4] rounded-xl p-8">
              <h3 className="text-2xl text-[#5a4a3a] mb-4">Lunch</h3>
              <ul className="space-y-3 text-[#8b7355]">
                <li>• Gourmet sandwich platters</li>
                <li>• Seasonal salad bowls</li>
                <li>• Soup selections</li>
                <li>• Flatbreads & croques</li>
                <li>• Dessert assortment</li>
              </ul>
              <p className="mt-6 text-[#5a4a3a]">From €18/person</p>
            </div>
            <div className="bg-[#f9f7f4] rounded-xl p-8">
              <h3 className="text-2xl text-[#5a4a3a] mb-4">Events</h3>
              <ul className="space-y-3 text-[#8b7355]">
                <li>• Custom menu planning</li>
                <li>• Hot & cold appetizers</li>
                <li>• Buffet-style spreads</li>
                <li>• Dietary accommodations</li>
                <li>• Full beverage service</li>
              </ul>
              <p className="mt-6 text-[#5a4a3a]">Custom pricing</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-[#5a4a3a] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Ready to Book Your Catering?</h2>
          <p className="text-xl text-[#d4cec0] mb-8">
            Contact our catering team to discuss your needs and receive a customized quote.
            We typically require 48 hours notice for orders.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors">
              Request Quote
            </button>
            <button className="px-8 py-3 bg-white text-[#5a4a3a] hover:bg-[#f5f2ed] rounded transition-colors">
              Download Menu PDF
            </button>
          </div>
          <p className="mt-8 text-[#d4cec0]">
            Questions? Email us at <a href="mailto:catering@masalagrove.com" className="underline">catering@masalagrove.com</a> or call +1 (312) 555-1234
          </p>
        </div>
      </section>
    </div>
  );
}