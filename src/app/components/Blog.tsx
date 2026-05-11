import { ImageWithFallback } from "../ImageWithFallback";
import { Calendar, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    title: "The Art of Sourdough: A Baker's Journey",
    excerpt: "Discover the centuries-old tradition of sourdough bread-making and why we've stayed true to this method for over 30 years.",
    date: "April 28, 2026",
    category: "Baking",
    image: "https://images.unsplash.com/photo-1767065888075-59d3bf3f02d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Spring Harvest: Seasonal Ingredients Guide",
    excerpt: "Explore the fresh, vibrant ingredients that inspire our spring menu and learn how to incorporate them at home.",
    date: "April 15, 2026",
    category: "Seasonal",
    image: "https://images.unsplash.com/photo-1758721218560-aec50748d450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Sustainability in Every Bite",
    excerpt: "From farm to table, learn about our commitment to sustainable practices and how we minimize our environmental impact.",
    date: "April 2, 2026",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1760533535904-9fe667530c3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "The Story Behind Our Communal Tables",
    excerpt: "Why we chose reclaimed wood and what the communal table means to our philosophy of sharing food and building community.",
    date: "March 20, 2026",
    category: "Community",
    image: "https://images.unsplash.com/photo-1744217083335-8b57ec3826ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Chef's Corner: Creating Better Choices",
    excerpt: "Meet our nutritionist and head chef as they discuss the collaboration behind our health-focused menu items.",
    date: "March 8, 2026",
    category: "Health",
    image: "https://images.unsplash.com/photo-1762631383628-77f92d18b184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    title: "Wood-Fired Flatbreads: Ancient Technique, Modern Flavor",
    excerpt: "The secret to our perfectly crispy, flavorful flatbreads lies in the traditional wood-fired oven method.",
    date: "February 22, 2026",
    category: "Baking",
    image: "https://images.unsplash.com/photo-1772758632338-ca0310eed3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
];

export function Blog() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#f9f7f4] py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl text-[#5a4a3a] mb-4">Stories & Inspiration</h1>
          <p className="text-xl text-[#8b7355] max-w-2xl mx-auto">
            Recipes, sustainability insights, and the stories behind our food
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-[#f9f7f4] rounded-2xl overflow-hidden">
            <div className="overflow-hidden">
              <ImageWithFallback
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                className="w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-8">
              <div className="inline-block bg-[#8b7355] text-white px-3 py-1 rounded-full text-sm mb-4">
                Featured
              </div>
              <h2 className="text-3xl text-[#5a4a3a] mb-4">{blogPosts[0].title}</h2>
              <div className="flex items-center gap-2 text-[#8b7355] mb-4">
                <Calendar size={16} />
                <span>{blogPosts[0].date}</span>
              </div>
              <p className="text-lg text-[#8b7355] mb-6">{blogPosts[0].excerpt}</p>
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors">
                Read Article
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-[#5a4a3a] mb-8">Recent Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-block bg-[#e8dcc8] text-[#5a4a3a] px-3 py-1 rounded-full text-sm mb-3">
                    {post.category}
                  </div>
                  <h3 className="text-xl text-[#5a4a3a] mb-2 group-hover:text-[#8b7355] transition-colors">
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-[#8b7355] mb-3">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <p className="text-[#8b7355] mb-4">{post.excerpt}</p>
                  <button className="inline-flex items-center gap-2 text-[#8b7355] hover:text-[#5a4a3a] transition-colors">
                    Read more
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center bg-[#5a4a3a] text-white rounded-2xl p-12">
          <h2 className="text-3xl mb-4">Stay Inspired</h2>
          <p className="text-lg text-[#d4cec0] mb-6">
            Subscribe to our newsletter for seasonal recipes, sustainability tips, and behind-the-scenes stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
            />
            <button className="px-6 py-3 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}