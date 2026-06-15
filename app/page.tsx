'use client';
import Header from '../src/components/Header';
export default function Home() {
  return (
    <div className="min-h-screen animate-fadeInUp">
      <Header />
      <section className="pt-32 pb-20 bg-gradient-to-br from-cyan-50 via-white to-blue-100">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">✈️ PROFESSIONAL TRAVEL AGENCY</span>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight mb-6"><span className="text-cyan-600">Yathri</span> Holidays</h1>
              <p className="text-xl text-gray-600 mb-8">Professional travel agency offering complete tour and travel solutions for domestic and international destinations. Holiday packages, hotel bookings, flight tickets, visa services, and customized travel planning.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+919922509759" className="bg-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-700 text-center">📞 +91 99225 09759</a>
                <a href="https://wa.me/919922509759" className="bg-green-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 text-center">💬 WhatsApp</a>
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl p-8 shadow-2xl text-center text-white">
              <div className="text-8xl mb-4">✈️</div>
              <h2 className="text-2xl font-bold mb-2">Travel Solutions</h2>
              <p className="text-cyan-100">Explore the World with Us</p>
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our <span className="text-cyan-600">Services</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🏨', title: 'Hotel Bookings', desc: 'Best hotel deals worldwide' },
              { icon: '✈️', title: 'Flight Tickets', desc: 'Affordable flight bookings' },
              { icon: '🎒', title: 'Holiday Packages', desc: 'Customized tour packages' },
              { icon: '📋', title: 'Visa Services', desc: 'Visa assistance & support' },
              { icon: '🚗', title: 'Car Rentals', desc: 'Vehicle rental services' },
              { icon: '🚌', title: 'Bus Rentals', desc: 'Group travel solutions' },
              { icon: '🏖️', title: 'Honeymoon', desc: 'Special honeymoon trips' },
              { icon: '🎯', title: 'Corporate Tours', desc: 'Business travel packages' },
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="text-5xl mb-3">{s.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="testimonials" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Customer <span className="text-cyan-600">Feedback</span></h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { video: '/videos/1000206191 (1).mp4', name: 'Customer Testimonial 1' },
              { video: '/videos/VID-20260613-WA0031.mp4', name: 'Customer Testimonial 3' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
                <video 
                  className="w-full aspect-video bg-gray-300 object-cover" 
                  controls
                >
                  <source src={item.video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="p-4">
                  <p className="text-gray-600 text-sm font-semibold">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Get in <span className="text-cyan-600">Touch</span></h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-cyan-50 p-6 rounded-lg">
                <p className="text-lg font-bold text-gray-800 mb-2">📞 Phone</p>
                <a href="tel:+919922509759" className="text-cyan-600 font-semibold text-xl">+91 99225 09759</a>
              </div>
              <div className="bg-cyan-50 p-6 rounded-lg">
                <p className="text-lg font-bold text-gray-800 mb-2">📍 Location</p>
                <p className="text-gray-600">Vasai-Virar, Maharashtra</p>
              </div>
              <a href="https://wa.me/919922509759" className="inline-block bg-green-600 text-white px-8 py-3 rounded-full font-bold hover:bg-green-700">💬 WhatsApp</a>
            </div>
            <div className="bg-cyan-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Enquire Now</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border rounded-lg" required />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-2 border rounded-lg" required />
                <input type="tel" placeholder="Your Phone" className="w-full px-4 py-2 border rounded-lg" required />
                <textarea placeholder="Message" rows={4} className="w-full px-4 py-2 border rounded-lg" required></textarea>
                <button type="submit" className="w-full bg-cyan-600 text-white py-3 rounded-lg font-bold hover:bg-cyan-700">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4">Yathri Holidays</h3>
              <p className="text-sm">Professional travel agency offering complete tour and travel solutions for domestic and international destinations.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-cyan-400">Home</a></li>
                <li><a href="#services" className="hover:text-cyan-400">Services</a></li>
                <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Our Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-cyan-400">Holiday Packages</a></li>
                <li><a href="#" className="hover:text-cyan-400">Flight Bookings</a></li>
                <li><a href="#" className="hover:text-cyan-400">Visa Services</a></li>
                <li><a href="#" className="hover:text-cyan-400">Hotel Bookings</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact Info</h4>
              <p className="text-sm mb-2">📞 Phone</p>
              <a href="tel:+919922509759" className="text-cyan-400 font-semibold hover:text-cyan-300">+91 99225 09759</a>
              <p className="text-sm mt-4 mb-2">📍 Location</p>
              <p className="text-sm">G-04, Global City, Poonam Imperial, near Siddhivinayak Temple, Evershine Globe City, Dongarpada, Customjee Global City, Virar West, Vasai-Virar, Maharashtra 401303</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm">
            <p>© 2026 Yathri Holidays. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
