export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4">Dadi Ki Booti</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              Premium specialty foods from heritage recipes. Authentic, organic, and naturally fresh.
            </p>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium">Facebook</a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium">Instagram</a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium">Twitter</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Home</a></li>
              <li><a href="/products" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Products</a></li>
              <li><a href="/about" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">About Us</a></li>
              <li><a href="/cart" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Cart</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Pulses</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Rajma</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Organic</a></li>
              <li><a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium text-sm">Grains</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Contact Info</h4>
            <div className="space-y-4 text-sm">
              <p className="text-slate-400">
                <strong className="text-white font-semibold">Email</strong><br />
                info@dadikibooti.com
              </p>
              <p className="text-slate-400">
                <strong className="text-white font-semibold">Phone</strong><br />
                +91 12345 67890
              </p>
              <p className="text-slate-400">
                <strong className="text-white font-semibold">Location</strong><br />
                Delhi, India
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm font-medium">&copy; 2024 Dadi Ki Booti. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors font-medium">Return Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}