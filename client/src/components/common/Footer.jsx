const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 w-full">
    <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
      <div className="md:col-span-2 space-y-6">
        <h2 className="text-2xl font-bold text-white">WorkIntel</h2>
        <p className="max-w-md leading-relaxed">
          AI-powered freelancing for the modern world. Transparent, fair, and
          intelligent — build your future today.
        </p>
        <div className="flex gap-4">
          {["Twitter", "LinkedIn", "Dribbble"].map((social) => (
            <a
              key={social}
              href="#"
              className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-emerald-500/20 transition-all"
            >
              <span className="text-sm">{social[0]}</span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-white mb-4">Product</h3>
        <ul className="space-y-2">
          {["Features", "Pricing", "Security"].map((item) => (
            <li key={item}>
              <a href="#" className="hover:text-white transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-white mb-4">Company</h3>
        <ul className="space-y-2">
          {["About Us", "Careers", "Blog", "Contact"].map((item) => (
            <li key={item}>
              <a href="#" className="hover:text-white transition-colors">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
      © {new Date().getFullYear()} WorkIntel, Inc. All rights reserved.
    </div>
  </footer>
);

export default Footer