import { MapPin, Phone, Mail, Clock } from "lucide-react";

const locations = [
  {
    city: "Chicago - Lincoln Park",
    address: "2145 N Clark St, Chicago, IL 60614",
    phone: "+1 (312) 555-0192",
    hours: "Mon-Fri: 11am - 10pm, Sat-Sun: 10am - 11pm",
  },
  {
    city: "New York - Midtown",
    address: "540 Lexington Ave, New York, NY 10022",
    phone: "+1 (212) 555-0348",
    hours: "Mon-Fri: 11am - 10pm, Sat-Sun: 10am - 11pm",
  },
  {
    city: "Houston - Westheimer",
    address: "5830 Westheimer Rd, Houston, TX 77057",
    phone: "+1 (713) 555-0761",
    hours: "Mon-Fri: 11am - 10pm, Sat-Sun: 10am - 11pm",
  },
  {
    city: "San Jose - Little India",
    address: "1105 Story Rd, San Jose, CA 95122",
    phone: "+1 (408) 555-0534",
    hours: "Mon-Fri: 11am - 10pm, Sat-Sun: 10am - 11pm",
  },
];

export function Contact() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-[#f9f7f4] py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl text-[#5a4a3a] mb-4">Visit Us</h1>
          <p className="text-xl text-[#8b7355] max-w-2xl mx-auto">
            Find a location near you and experience our communal table
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-[#f9f7f4] rounded-xl p-8">
              <h2 className="text-3xl text-[#5a4a3a] mb-6">Get in Touch</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-[#5a4a3a] mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white border border-[#e8e3d9] rounded focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-[#5a4a3a] mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white border border-[#e8e3d9] rounded focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-[#5a4a3a] mb-2">Phone (optional)</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-white border border-[#e8e3d9] rounded focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                    placeholder="+1"
                  />
                </div>
                <div>
                  <label className="block text-[#5a4a3a] mb-2">Subject</label>
                  <select className="w-full px-4 py-3 bg-white border border-[#e8e3d9] rounded focus:outline-none focus:ring-2 focus:ring-[#8b7355]">
                    <option>General Inquiry</option>
                    <option>Catering Request</option>
                    <option>Feedback</option>
                    <option>Careers</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[#5a4a3a] mb-2">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-white border border-[#e8e3d9] rounded focus:outline-none focus:ring-2 focus:ring-[#8b7355]"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>
                <button className="w-full px-6 py-3 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl text-[#5a4a3a] mb-6">Contact Information</h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#e8dcc8] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#5a4a3a]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#5a4a3a] mb-1">Email</h3>
                    <a href="mailto:info@masalagrove.com" className="text-[#8b7355] hover:text-[#5a4a3a]">
                      info@masalagrove.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#e8dcc8] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#5a4a3a]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#5a4a3a] mb-1">General Inquiries</h3>
                    <a href="tel:+13125551234" className="text-[#8b7355] hover:text-[#5a4a3a]">
                      +1 (312) 555-1234
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#e8dcc8] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#5a4a3a]" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg text-[#5a4a3a] mb-1">Headquarters</h3>
                    <p className="text-[#8b7355]">
                      2145 N Clark St<br />
                      Chicago, IL 60614, USA
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#f9f7f4] rounded-xl p-6">
                <h3 className="text-xl text-[#5a4a3a] mb-4">Join Our Team</h3>
                <p className="text-[#8b7355] mb-4">
                  We're always looking for passionate people who share our values of community,
                  sustainability, and honest food.
                </p>
                <button className="px-6 py-2 border-2 border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white rounded transition-colors">
                  View Careers
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 px-4 bg-[#f9f7f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl text-[#5a4a3a] mb-8 text-center">Our Locations Across the US</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {locations.map((location, index) => (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl text-[#5a4a3a] mb-4">{location.city}</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-[#8b7355]">
                    <MapPin size={20} className="flex-shrink-0 mt-1" />
                    <span>{location.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#8b7355]">
                    <Phone size={20} className="flex-shrink-0" />
                    <a href={`tel:${location.phone}`} className="hover:text-[#5a4a3a]">
                      {location.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3 text-[#8b7355]">
                    <Clock size={20} className="flex-shrink-0 mt-1" />
                    <span>{location.hours}</span>
                  </div>
                </div>
                <button className="mt-4 w-full px-4 py-2 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors">
                  Get Directions
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-[#d4cec0] flex items-center justify-center">
        <div className="text-center text-[#5a4a3a]">
          <MapPin size={48} className="mx-auto mb-4" />
          <p className="text-lg">Interactive map would be displayed here</p>
        </div>
      </section>
    </div>
  );
}
