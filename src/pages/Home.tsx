import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data/BusinessData'
export default function Home() {
  const fadeRefs = useRef<HTMLElement[]>([])
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), {threshold:0.15})
    fadeRefs.current.forEach(el => { if(el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])
  const r = (el: HTMLElement | null) => { if(el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el) }
  return (
    <main className="pb-20">
      <section className="relative h-[85vh] min-h-[480px] flex items-center justify-center text-white"
        style={{backgroundImage:`linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)),url(${business.heroImage})`,backgroundSize:'cover',backgroundPosition:'center',backgroundAttachment:'fixed'}}>
        <div className="text-center px-4">
          <p className="text-sm uppercase tracking-widest mb-3 text-teal-200">{business.neighbourhood}</p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4">{business.name}</h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-xl mx-auto">{business.tagline}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={business.tel} className="text-white font-semibold px-8 py-3 rounded-full text-lg hover:opacity-90 transition" style={{backgroundColor:'#0d9488'}}>📞 {business.phone}</a>
            <a href="#services" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full text-lg hover:bg-white hover:text-gray-900 transition">Our Services</a>
          </div>
        </div>
      </section>
      <section className="bg-white py-8">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          {[{val:business.rating+'★',label:'Google Rating'},{val:business.reviews,label:'Satisfied Clients'},{val:'Bonded',label:'Fully Insured'}].map(s=>(
            <div key={s.label}><p className="text-2xl md:text-3xl font-bold" style={{color:'#0d9488'}}>{s.val}</p><p className="text-sm text-gray-500 mt-1">{s.label}</p></div>
          ))}
        </div>
      </section>
      <section id="services" className="py-16 max-w-6xl mx-auto px-4">
        <h2 ref={r} className="fade-in font-serif text-3xl md:text-4xl font-bold text-center mb-2">Our Services</h2>
        <p ref={r} className="fade-in text-center text-gray-500 mb-10">Residential, commercial, and everything in between.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {business.services.map(svc=>(
            <Link to={`/services/${svc.slug}`} key={svc.slug} className="service-card bg-white rounded-2xl overflow-hidden shadow-sm block">
              <img src={svc.image} alt={svc.title} className="w-full h-48 object-cover"/>
              <div className="p-5">
                <h3 className="font-semibold text-lg mb-1">{svc.title}</h3>
                <p className="text-sm text-gray-500">{svc.description}</p>
                <span className="mt-3 inline-block text-sm font-medium" style={{color:'#0d9488'}}>Learn more →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section id="about" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80" alt="Cleaning" className="rounded-2xl shadow-md w-full h-72 object-cover"/>
          <div ref={r} className="fade-in">
            <p className="text-sm uppercase tracking-widest mb-2" style={{color:'#0d9488'}}>About Us</p>
            <h2 className="font-serif text-3xl font-bold mb-4">London's Trusted Cleaning Service</h2>
            <p className="text-gray-600 mb-4">Lela's Cleaning Services has built a reputation for reliability, thoroughness, and genuine care. Whether it's your home or office, we treat every space like our own.</p>
            <p className="text-gray-600 mb-6">Fully insured, always on time, and 5-star rated by London families who trust us to keep their homes spotless.</p>
            <div className="text-sm text-gray-500 space-y-1">
              <p>📍 {business.address}</p>
              <p>🕐 {business.hours}</p>
              <p>📞 <a href={business.tel} style={{color:'#0d9488'}}>{business.phone}</a></p>
            </div>
          </div>
        </div>
      </section>
      <section id="reviews" className="py-16 max-w-6xl mx-auto px-4">
        <h2 ref={r} className="fade-in font-serif text-3xl font-bold text-center mb-10">What Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {business.reviews_list.map(rv=>(
            <div ref={r} key={rv.name} className="fade-in bg-white rounded-2xl p-6 shadow-sm">
              <p className="text-yellow-400 text-lg mb-2">{'★'.repeat(rv.stars)}</p>
              <p className="text-gray-600 text-sm mb-4 italic">"{rv.text}"</p>
              <p className="font-semibold text-sm">— {rv.name}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-16 text-center px-4" style={{backgroundColor:'#0d9488'}}>
        <h2 className="font-serif text-3xl font-bold text-white mb-4">Ready for a Spotless Home?</h2>
        <p className="text-teal-100 mb-8">Call us today — we'll schedule your first cleaning at a time that works for you.</p>
        <a href={business.tel} className="bg-white font-bold px-10 py-4 rounded-full text-lg hover:bg-teal-50 transition" style={{color:'#0d9488'}}>📞 {business.phone}</a>
      </section>
    </main>
  )
}
