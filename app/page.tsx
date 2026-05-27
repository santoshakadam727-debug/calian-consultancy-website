export default function CalianConsultancyServices() {
  const services = [
    {
      title: 'SAP S/4HANA Transformation',
      desc: 'End-to-end SAP S/4HANA implementation, migration, brownfield and greenfield transformation programs.'
    },
    {
      title: 'SAP AMS & Support',
      desc: '24x7 Application Management Support with SLA-driven operations, incident handling and optimization.'
    },
    {
      title: 'SAP Digital Transformation',
      desc: 'Enterprise transformation programs integrating SAP with analytics, automation and cloud technologies.'
    },
    {
      title: 'SAP Finance & Controlling',
      desc: 'SAP FI/CO consulting, Central Finance, group reporting and financial process optimization.'
    },
    {
      title: 'SAP Supply Chain',
      desc: 'Integrated SAP MM, SD, PP, EWM and procurement transformation for global organizations.'
    },
    {
      title: 'SAP Integration & Analytics',
      desc: 'SAP CPI, PI/PO, Power BI, SAP Analytics Cloud and enterprise integration services.'
    }
  ]

  const industries = [
    'Manufacturing',
    'Retail & Consumer Goods',
    'Oil & Gas',
    'Automotive',
    'Healthcare',
    'Pharmaceuticals',
    'Logistics',
    'Energy & Utilities'
  ]

  const stats = [
    { value: '18+', label: 'Years SAP Experience' },
    { value: '150+', label: 'SAP Consultants' },
    { value: '40+', label: 'Global Projects' },
    { value: '98%', label: 'Client Satisfaction' }
  ]

  const solutions = [
    'SAP S/4HANA Cloud',
    'SAP ECC to S/4 Migration',
    'SAP Ariba',
    'SAP SuccessFactors',
    'SAP IBP',
    'SAP EWM',
    'SAP BTP',
    'SAP Analytics Cloud'
  ]

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-2xl font-bold">
              C
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">Calian Consultancy Services</h1>
              <p className="text-sm text-slate-400">Global SAP Consulting Partner</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-blue-400 transition">Services</a>
            <a href="#solutions" className="hover:text-blue-400 transition">Solutions</a>
            <a href="#industries" className="hover:text-blue-400 transition">Industries</a>
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </nav>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2 rounded-xl font-semibold shadow-lg shadow-blue-600/30">
            Talk to Experts
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-36 pb-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-700/30 via-slate-950 to-cyan-500/10"></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full"></div>

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-slate-900 border border-blue-600/30 rounded-full px-4 py-2 text-sm text-blue-300 mb-6">
              Trusted SAP Transformation Partner
            </div>

            <h2 className="text-5xl lg:text-7xl font-black leading-tight mb-8">
              Accelerate Your
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300"> SAP Digital </span>
              Transformation
            </h2>

            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              Calian Consultancy Services delivers enterprise-grade SAP consulting, implementation,
              migration, AMS and transformation services for global organizations across industries.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <button className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-2xl font-semibold text-lg transition shadow-2xl shadow-blue-600/40">
                Schedule Consultation
              </button>

              <button className="border border-slate-600 hover:border-blue-400 hover:bg-slate-900 px-7 py-4 rounded-2xl font-semibold text-lg transition">
                View Case Studies
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 text-center backdrop-blur">
                  <div className="text-3xl font-black text-blue-400">{stat.value}</div>
                  <div className="text-sm text-slate-400 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-[32px] p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-5">
                <div className="bg-blue-600 rounded-3xl p-6 h-52 flex flex-col justify-between">
                  <div className="text-sm font-medium opacity-80">Enterprise ERP</div>
                  <div>
                    <div className="text-4xl font-black">SAP</div>
                    <div className="text-lg">S/4HANA</div>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 h-52 flex flex-col justify-between">
                  <div className="text-sm text-slate-400">Cloud Migration</div>
                  <div>
                    <div className="text-5xl font-black text-cyan-300">95%</div>
                    <div className="text-sm text-slate-400 mt-2">Improved Process Efficiency</div>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 h-52 flex flex-col justify-between col-span-2">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-lg font-semibold">Global Delivery Model</div>
                      <div className="text-sm text-slate-400 mt-1">USA • Europe • India • Middle East</div>
                    </div>
                    <div className="w-16 h-16 rounded-2xl bg-blue-500/20 border border-blue-500/30"></div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="bg-slate-900 rounded-xl p-3 text-center">
                      <div className="font-bold text-blue-300">SAP FI/CO</div>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-3 text-center">
                      <div className="font-bold text-blue-300">SAP SD</div>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-3 text-center">
                      <div className="font-bold text-blue-300">SAP MM</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="text-center text-slate-400 mb-8 text-sm uppercase tracking-[0.3em]">
            Trusted by Global Enterprises
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {['Fortune 500', 'Manufacturing', 'Retail', 'Healthcare', 'Energy'].map((item, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl py-6 text-center text-lg font-semibold text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="text-blue-400 font-semibold uppercase tracking-[0.25em] mb-4">
              Our Services
            </div>
            <h3 className="text-5xl font-black mb-6">Comprehensive SAP Consulting Services</h3>
            <p className="text-xl text-slate-400 leading-relaxed">
              We help enterprises modernize ERP landscapes, optimize business processes and accelerate digital transformation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-blue-500/50 transition duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-6 flex items-center justify-center text-2xl font-bold text-blue-400">
                  0{idx + 1}
                </div>

                <h4 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition">
                  {service.title}
                </h4>

                <p className="text-slate-400 leading-relaxed mb-6">
                  {service.desc}
                </p>

                <button className="text-blue-400 font-semibold hover:text-blue-300 transition">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-24 px-6 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-blue-400 font-semibold uppercase tracking-[0.25em] mb-4">
              SAP Solutions
            </div>
            <h3 className="text-5xl font-black mb-6">Enterprise Solutions Built for Scale</h3>
            <p className="text-xl text-slate-400 leading-relaxed mb-10">
              From cloud ERP to analytics and supply chain transformation, we deliver scalable SAP ecosystems.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {solutions.map((solution, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 hover:border-blue-500/50 transition">
                  <div className="font-semibold text-slate-200">{solution}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/20 border border-slate-700 rounded-[32px] p-10">
            <div className="space-y-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">SAP Implementation</span>
                  <span className="text-blue-300">98%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full w-[98%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Cloud Migration</span>
                  <span className="text-blue-300">95%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3">
                  <div className="bg-cyan-400 h-3 rounded-full w-[95%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">AMS Support</span>
                  <span className="text-blue-300">99%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3">
                  <div className="bg-blue-400 h-3 rounded-full w-[99%]"></div>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-slate-950 border border-slate-800 rounded-3xl p-8">
              <div className="text-4xl font-black text-blue-400 mb-2">24/7</div>
              <div className="text-xl font-semibold mb-2">Global Delivery Support</div>
              <div className="text-slate-400">
                Dedicated SAP experts ensuring seamless business continuity and optimization.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="text-blue-400 font-semibold uppercase tracking-[0.25em] mb-4">
              Industry Expertise
            </div>
            <h3 className="text-5xl font-black mb-6">Industry-Focused SAP Transformation</h3>
            <p className="text-xl text-slate-400 leading-relaxed">
              We deliver tailored SAP solutions aligned with industry-specific operational and compliance requirements.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500/50 hover:-translate-y-1 transition duration-300">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 mb-6"></div>
                <div className="text-2xl font-bold mb-3">{industry}</div>
                <div className="text-slate-400 text-sm leading-relaxed">
                  SAP transformation programs optimized for enterprise-scale operations.
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-blue-400 font-semibold uppercase tracking-[0.25em] mb-4">
              Why Choose Us
            </div>
            <h3 className="text-5xl font-black mb-8">Enterprise SAP Expertise with Business Impact</h3>

            <div className="space-y-6">
              {[
                'Certified SAP consultants with global implementation experience',
                'Proven SAP Activate methodology and governance framework',
                'Strong expertise across Finance, Supply Chain and Analytics',
                'Scalable delivery model with onsite and offshore teams',
                'Executive stakeholder engagement and transformation leadership'
              ].map((point, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-7 h-7 rounded-full bg-blue-500 mt-1"></div>
                  <p className="text-lg text-slate-300 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 h-64 flex flex-col justify-between">
              <div className="text-slate-400">Successful Implementations</div>
              <div>
                <div className="text-6xl font-black text-blue-400">40+</div>
                <div className="text-slate-300 mt-2">Global SAP Projects Delivered</div>
              </div>
            </div>

            <div className="bg-blue-600 rounded-3xl p-8 h-64 flex flex-col justify-between">
              <div className="text-blue-100">Digital Transformation</div>
              <div>
                <div className="text-6xl font-black">98%</div>
                <div className="mt-2 text-blue-100">Customer Satisfaction Score</div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 h-64 flex flex-col justify-between col-span-2">
              <div className="text-slate-400">Global Presence</div>
              <div className="grid grid-cols-4 gap-4 mt-6">
                {['USA', 'Europe', 'India', 'Middle East'].map((loc, idx) => (
                  <div key={idx} className="bg-slate-900 rounded-2xl p-5 text-center font-bold text-blue-300 border border-slate-800">
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-blue-700 to-cyan-600 rounded-[40px] p-14 text-center shadow-2xl shadow-blue-700/30">
          <div className="text-sm uppercase tracking-[0.3em] font-semibold mb-4 text-blue-100">
            Start Your SAP Journey
          </div>

          <h3 className="text-5xl font-black mb-6 leading-tight">
            Ready to Transform Your Enterprise with SAP?
          </h3>

          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-10">
            Partner with Calian Consultancy Services to modernize business operations, accelerate innovation and drive measurable business value.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <button className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-2xl font-bold text-lg transition">
              Contact Us
            </button>

            <button className="border border-white/30 hover:bg-white/10 px-8 py-4 rounded-2xl font-bold text-lg transition">
              Download Brochure
            </button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <div className="text-blue-400 font-semibold uppercase tracking-[0.25em] mb-4">
              Contact Us
            </div>

            <h3 className="text-5xl font-black mb-6">Let’s Build Your SAP Future</h3>

            <p className="text-xl text-slate-400 leading-relaxed mb-10">
              Speak with our SAP experts to discuss transformation strategy, implementation roadmap and business outcomes.
            </p>

            <div className="space-y-6 text-lg">
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20"></div>
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-slate-400">contact@calianconsultancy.com</div>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20"></div>
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-slate-400">+91 98765 43210</div>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20"></div>
                <div>
                  <div className="font-semibold">Global Delivery Center</div>
                  <div className="text-slate-400">Mumbai, India</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-10">
            <div className="grid gap-6">
              <input
                className="bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                placeholder="Full Name"
              />

              <input
                className="bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                placeholder="Business Email"
              />

              <input
                className="bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                placeholder="Company Name"
              />

              <textarea
                rows="5"
                className="bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-blue-500"
                placeholder="Tell us about your SAP transformation requirement"
              ></textarea>

              <button className="bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-bold text-lg transition shadow-xl shadow-blue-600/30">
                Submit Inquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-10 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-2xl font-black">Calian Consultancy Services</div>
            <div className="text-slate-500 mt-2">Enterprise SAP Consulting & Digital Transformation Partner</div>
          </div>

          <div className="flex gap-8 text-slate-400 text-sm">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Careers</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
