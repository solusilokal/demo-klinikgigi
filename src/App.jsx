import React, { useState, useEffect, useRef } from 'react';
import { 
  Stethoscope, Calendar, Clock, Phone, MapPin, Star, ChevronDown, 
  Menu, X, MessageCircle, ArrowRight, Shield, Smile, Activity, Baby,
  CheckCircle2, Plus, ArrowUpRight, Heart, Award, Map, Info
} from 'lucide-react';

// --- ANIMATION WRAPPER ---
const Reveal = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(ref.current);
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  const getTransform = () => {
    if (isVisible) return 'translate-y-0 translate-x-0';
    switch (direction) {
      case 'up': return 'translate-y-12';
      case 'down': return '-translate-y-12';
      case 'left': return 'translate-x-12';
      case 'right': return '-translate-x-12';
      default: return 'translate-y-12';
    }
  };

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'} ${getTransform()} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- DATA & CONFIG ---
const CLINIC_INFO = {
  phone: "0895-2960-5601",
  whatsapp: "6289529605601",
  address: "Jl. Raya Darmo Permai Utara No.11 Surabaya, Indonesia",
  email: "halo@dentalchannel.id"
};

const STATS = [
  { label: "Pasien Ditangani", value: "2.500+", icon: <Smile className="w-6 h-6 text-teal-600" /> },
  { label: "Rating Google", value: "4.9/5", icon: <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" /> },
  { label: "Tahun Pengalaman", value: "10+", icon: <Award className="w-6 h-6 text-teal-600" /> },
  { label: "Kepuasan Pasien", value: "95%", icon: <Heart className="w-6 h-6 text-teal-600" /> }
];

const PROBLEMS = [
  { title: "Sakit Gigi", desc: "Nyeri berdenyut hebat yang membutuhkan penanganan segera." },
  { title: "Gigi Berlubang (Cavities)", desc: "Kerusakan gigi yang menyebabkan lubang, nyeri, atau ngilu." },
  { title: "Karang Gigi", desc: "Plak mengeras yang perlu dibersihkan secara profesional." },
  { title: "Bau Mulut", desc: "Aroma tidak sedap yang sering berkaitan dengan masalah gusi." },
  { title: "Gigi Berantakan", desc: "Gigi tidak rata yang memengaruhi gigitan dan kepercayaan diri." },
  { title: "Gigi Sensitif", desc: "Rasa ngilu saat mengonsumsi makanan panas atau dingin." },
  { title: "Gigi Ompong", desc: "Celah gigi yang mengganggu proses mengunyah dan penampilan." },
  { title: "Masalah Gigi Anak", desc: "Karies dini atau gangguan pertumbuhan gigi pada anak." }
];

const SERVICES = [
  { icon: <Activity />, title: "Scaling & Polishing", desc: "Pembersihan karang gigi profesional untuk menghilangkan plak dan menjaga kesehatan gusi." },
  { icon: <Plus />, title: "Dental Filling", desc: "Restorasi gigi berlubang atau rusak menggunakan material komposit yang terlihat natural." },
  { icon: <Heart />, title: "Tooth Extraction", desc: "Pencabutan gigi yang rusak parah atau pencabutan gigi bungsu (Odontektomi) tanpa rasa sakit." },
  { icon: <Smile />, title: "Orthodontics", desc: "Perawatan meratakan gigi menggunakan kawat gigi (braces) atau clear aligners." },
  { icon: <Star />, title: "Dental Veneers", desc: "Pelapis tipis khusus untuk menyempurnakan bentuk, warna, dan estetika senyum Anda." },
  { icon: <Smile />, title: "Teeth Whitening", desc: "Prosedur pemutihan gigi (bleaching) klinis yang aman untuk senyum yang lebih cerah." },
  { icon: <Baby />, title: "Pediatric Dentistry", desc: "Perawatan gigi khusus anak-anak dengan pendekatan psikologis yang ramah dan menyenangkan." },
  { icon: <Stethoscope />, title: "Konsultasi Dental", desc: "Pemeriksaan menyeluruh menggunakan kamera intraoral dan perencanaan perawatan personal." }
];

const DOCTORS = [
  { name: "Drg. Amanda Rahma", degree: "Sp.Ort", specialty: "Spesialis Ortodonti", exp: "12 Tahun Pengalaman", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80", bio: "Ahli dalam menangani perataan gigi kompleks menggunakan berbagai metode modern." },
  { name: "Drg. Budi Santoso", degree: "Sp.KG", specialty: "Spesialis Konservasi Gigi", exp: "15 Tahun Pengalaman", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80", bio: "Fokus pada perawatan saluran akar dan restorasi estetik untuk mempertahankan gigi asli." },
  { name: "Drg. Citra Dewi", degree: "Sp.KGA", specialty: "Dokter Gigi Anak", exp: "8 Tahun Pengalaman", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80", bio: "Memiliki pendekatan khusus agar anak-anak tidak takut dan nyaman selama perawatan gigi." },
  { name: "Drg. Reza Pratama", degree: "Sp.BMM", specialty: "Bedah Mulut", exp: "10 Tahun Pengalaman", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80", bio: "Berpengalaman dalam operasi pencabutan gigi bungsu impaksi dan implan gigi." }
];

const TESTIMONIALS = [
  { name: "Sarah L.", type: "Veneers", review: "Hasilnya luar biasa! Saya akhirnya bisa tersenyum lebar dengan percaya diri. Dokter sangat profesional dan klinik terasa seperti lounge premium." },
  { name: "Michael T.", type: "Cabut Gigi Bungsu", review: "Awalnya saya sangat takut, tapi Drg. Budi membuatnya sama sekali tidak sakit. Pemulihannya cepat dan admin rutin mengecek kondisi saya via WhatsApp." },
  { name: "Diana F.", type: "Perawatan Gigi Anak", review: "Anak saya yang berumur 5 tahun biasanya menangis, tapi Drg. Citra sangat sabar. Sekarang anak saya malah menantikan jadwal ke dokter gigi!" },
  { name: "Reza A.", type: "Orthodontics", review: "Penjelasan biaya dan durasi perawatan sangat transparan dari awal. 18 bulan kemudian, gigi saya rapi sempurna. Sangat direkomendasikan." },
  { name: "Linda W.", type: "Teeth Whitening", review: "Melakukan pemutihan gigi sebelum pernikahan. Gigi saya naik 4 tingkat lebih cerah dalam satu sesi tanpa rasa ngilu. Pelayanan fantastis." },
  { name: "Kevin J.", type: "Scaling Rutin", review: "Klinik terbersih dan termodern yang pernah saya kunjungi di Surabaya. Scalingnya bersih tapi tetap lembut. Akhirnya menemukan dokter gigi langganan." }
];

const PRICING = [
  { service: "Konsultasi Umum", price: "Mulai dari Rp 150.000" },
  { service: "Scaling & Polishing", price: "Rp 300.000 - Rp 700.000" },
  { service: "Tambal Gigi (Dental Filling)", price: "Rp 400.000 - Rp 900.000" },
  { service: "Cabut Gigi (Extractions)", price: "Rp 350.000 - Rp 1.500.000" },
  { service: "Operasi Gigi Bungsu", price: "Rp 2.000.000 - Rp 4.500.000" },
  { service: "Pemutihan Gigi (Teeth Whitening)", price: "Rp 2.500.000 - Rp 4.500.000" },
  { service: "Kawat Gigi (Orthodontics)", price: "Rp 6.000.000 - Rp 15.000.000" },
  { service: "Veneer Gigi (Per Gigi)", price: "Rp 1.000.000 - Rp 4.500.000" }
];


// --- REUSABLE COMPONENTS ---

const PageHeader = ({ title, subtitle }) => (
  <div className="pt-36 pb-16 bg-blue-950 text-white text-center rounded-b-[3rem] shadow-xl relative z-10">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
      <Reveal>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{title}</h1>
        <p className="text-blue-200 text-lg md:text-xl font-light">{subtitle}</p>
      </Reveal>
    </div>
  </div>
);

const CTABanner = ({ onBook }) => (
  <section className="py-20 bg-teal-600 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Siap Merawat Senyum Anda Lebih Baik?</h2>
      <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">
        Jadwalkan konsultasi Anda hari ini dan dapatkan layanan dental premium yang disesuaikan dengan kebutuhan Anda.
      </p>
      <button 
        onClick={() => onBook(null, "Halo Dental Channel, saya ingin membuat jadwal kunjungan.")}
        className="bg-white text-blue-950 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 hover:scale-105 transition-all shadow-xl flex items-center justify-center gap-3 mx-auto"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" className="text-teal-600 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg> 
        Konsultasi via WhatsApp
      </button>
    </div>
  </section>
);


// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', phone: '', service: '', date: '' });

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [currentPage]);

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppBooking = (e, customText = null) => {
    if (e) e.preventDefault();
    let text = customText;
    if (!text) {
      text = `Halo Dental Channel, saya ingin membuat jadwal janji temu.\n\n*Nama:* ${bookingForm.name || '-'}\n*No HP:* ${bookingForm.phone || '-'}\n*Layanan:* ${bookingForm.service || '-'}\n*Tanggal:* ${bookingForm.date || '-'}\n\nMohon info jadwal yang tersedia.`;
    }
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  // --- VIEWS ---

  const renderHomeView = () => (
    <>
      {/* HERO SECTION */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-28 bg-gradient-to-br from-slate-50 via-white to-teal-50/30 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-teal-100/40 rounded-bl-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 space-y-8 z-10">
            <Reveal>
              <div className="inline-flex items-center px-5 py-2 rounded-full bg-teal-50 text-teal-700 font-semibold text-sm border border-teal-100 shadow-sm">
                Klinik Gigi Premium di Surabaya
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-blue-950 leading-tight tracking-tight">
                Senyum Sehat <br className="hidden md:block"/> Dimulai dari Sini.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
                Perawatan gigi profesional untuk anak dan dewasa dengan fasilitas modern, transparansi harga, dan dokter gigi spesialis berpengalaman.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleWhatsAppBooking(null, "Halo Dental Channel, saya ingin konsultasi dan membuat jadwal janji temu.")}
                  className="bg-teal-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-teal-700 transition-all shadow-[0_8px_25px_-8px_rgba(13,148,136,0.6)] hover:shadow-[0_12px_30px_-8px_rgba(13,148,136,0.8)] hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  Buat Janji Temu <ArrowRight size={20} />
                </button>
                <button 
                  onClick={() => navigateTo('services')}
                  className="bg-white text-blue-950 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center"
                >
                  Lihat Layanan
                </button>
              </div>
            </Reveal>
            
            <Reveal delay={400}>
              <div className="flex flex-wrap gap-6 pt-6 border-t border-slate-100">
                {['Dokter Spesialis', 'Peralatan Modern', 'Ramah Keluarga'].map((badge, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="text-teal-500 w-5 h-5" /> {badge}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:w-1/2 relative w-full z-10">
            <Reveal direction="left" delay={200}>
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-square border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80" 
                  alt="Klinik Gigi Modern" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-blue-950/10"></div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -bottom-6 -left-6 md:bottom-8 md:-left-12 bg-white/95 backdrop-blur-md p-4 md:p-5 rounded-2xl shadow-xl border border-white flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center shadow-inner">
                  <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-blue-950">4.9/5</div>
                  <div className="text-sm font-semibold text-slate-500">Rating Google</div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 md:top-8 md:-right-8 bg-white/95 backdrop-blur-md p-4 md:p-5 rounded-2xl shadow-xl border border-white flex items-center gap-4 hover:scale-105 transition-transform cursor-default">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center shadow-inner">
                  <Smile className="text-teal-600 w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-extrabold text-blue-950">2.500+</div>
                  <div className="text-sm font-semibold text-slate-500">Pasien Puas</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* QUICK BOOKING BAR */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 lg:-mt-16">
        <div className="bg-white rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 p-6 md:p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-teal-500"></div>
          <h3 className="text-lg font-extrabold text-blue-950 mb-4 hidden md:block px-2">Jadwalkan Kunjungan Cepat</h3>
          <form onSubmit={handleWhatsAppBooking} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="flex flex-col gap-1.5 px-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Nama Pasien</label>
              <input 
                type="text" required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-700 font-medium" 
                placeholder="Budi Santoso"
                value={bookingForm.name} onChange={e => setBookingForm({...bookingForm, name: e.target.value})}
              />
            </div>
            <div className="flex flex-col gap-1.5 px-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">No. WhatsApp</label>
              <input 
                type="tel" required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-700 font-medium" 
                placeholder="0812..."
                value={bookingForm.phone} onChange={e => setBookingForm({...bookingForm, phone: e.target.value})}
              />
            </div>
            <div className="flex flex-col gap-1.5 px-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Layanan</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-700 font-medium appearance-none"
                value={bookingForm.service} onChange={e => setBookingForm({...bookingForm, service: e.target.value})}
              >
                <option value="">Pilih Layanan</option>
                <option value="Konsultasi">Konsultasi Umum</option>
                <option value="Scaling">Pembersihan Karang (Scaling)</option>
                <option value="Cabut/Tambal">Cabut / Tambal Gigi</option>
                <option value="Estetika">Veneer / Kawat Gigi</option>
                <option value="Darurat">Sakit Gigi / Darurat</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5 px-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tanggal</label>
              <input 
                type="date" required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all text-slate-700 font-medium"
                value={bookingForm.date} onChange={e => setBookingForm({...bookingForm, date: e.target.value})}
              />
            </div>
            <div className="px-2">
              <button 
                type="submit"
                className="w-full bg-blue-950 text-white rounded-xl px-4 py-3 font-bold hover:bg-blue-900 hover:shadow-lg transition-all flex items-center justify-center gap-2 h-[48px] md:h-[50px]"
              >
                 <svg viewBox="0 0 24 24" width="18" height="18" className="fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                 Booking via WA
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* STATS STRIP */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x-0 md:divide-x divide-slate-100">
            {STATS.map((stat, idx) => (
              <Reveal key={idx} delay={idx * 100} className="flex flex-col items-center text-center px-4">
                <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center mb-4">
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-extrabold text-blue-950 mb-1">{stat.value}</h4>
                <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-blue-950 text-white rounded-[3rem] mx-2 md:mx-6 lg:mx-8 shadow-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Mengapa Memilih Dental Channel?</h2>
              <p className="text-blue-200 text-lg">Kami memadukan keahlian klinis dengan pengalaman pelayanan bintang lima untuk memastikan kenyamanan Anda.</p>
            </Reveal>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Teknologi Modern", desc: "Dilengkapi pencitraan 3D dan alat minim rasa sakit." },
              { title: "Dokter Spesialis", desc: "Ditangani langsung oleh dokter tersertifikasi dan berpengalaman." },
              { title: "Harga Transparan", desc: "Estimasi biaya diinfokan dengan jelas sebelum tindakan." },
              { title: "Ruangan Steril", desc: "Protokol kebersihan ketat melebihi standar regulasi kesehatan." }
            ].map((feat, idx) => (
              <Reveal key={idx} delay={idx * 50}>
                <div className="text-center flex flex-col items-center p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors h-full">
                  <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center mb-6 text-teal-400 shadow-inner">
                    <Shield size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                  <p className="text-blue-200/80 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY GRID SECTION */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Fasilitas Premium Kami</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">Kenyamanan Anda adalah prioritas kami. Nikmati suasana klinik yang modern, bersih, dan menenangkan.</p>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[150px] md:auto-rows-[250px]">
            {/* Image 1 - Large Span */}
            <Reveal className="col-span-2 row-span-2 rounded-[2rem] overflow-hidden group relative shadow-md" delay={0}>
              <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold text-lg">Ruang Perawatan VIP</span>
              </div>
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=80" alt="Ruang Perawatan" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"/>
            </Reveal>

            {/* Image 2 */}
            <Reveal className="rounded-[2rem] overflow-hidden group relative shadow-md" delay={100}>
               <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold text-sm">Resepsionis</span>
              </div>
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80" alt="Resepsionis" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"/>
            </Reveal>

            {/* Image 3 */}
            <Reveal className="rounded-[2rem] overflow-hidden group relative shadow-md" delay={200}>
               <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold text-sm">Peralatan Steril</span>
              </div>
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80" alt="Peralatan Steril" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"/>
            </Reveal>
            
            {/* Image 4 - Horizontal Span */}
            <Reveal className="col-span-2 md:col-span-3 rounded-[2rem] overflow-hidden group relative shadow-md h-[200px] md:h-full" delay={300}>
              <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-bold text-lg">Layanan Ramah & Profesional</span>
              </div>
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80" alt="Pelayanan Dokter" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"/>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LOCATION & CONTACT */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-8 md:p-14">
              <Reveal>
                <h2 className="text-3xl font-extrabold text-blue-950 mb-8">Kunjungi Klinik Kami</h2>
                
                <div className="space-y-6 mb-10">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-teal-50 border border-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0 text-teal-600">
                      <MapPin />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950 mb-1">Alamat</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{CLINIC_INFO.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-teal-50 border border-teal-100 rounded-2xl flex items-center justify-center flex-shrink-0 text-teal-600">
                      <Clock />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-950 mb-1">Jam Operasional</h4>
                      <div className="text-slate-600 text-sm grid grid-cols-2 gap-x-4 gap-y-1">
                        <span>Senin - Jumat:</span> <span className="font-medium text-slate-800">09:00 - 20:00</span>
                        <span>Sabtu:</span> <span className="font-medium text-slate-800">09:00 - 17:00</span>
                        <span>Minggu:</span> <span className="font-medium text-red-500">Tutup</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(CLINIC_INFO.address)}`, '_blank')}
                  className="w-full flex items-center justify-center gap-2 bg-blue-950 text-white font-bold py-4 rounded-xl hover:bg-blue-900 shadow-md hover:shadow-lg transition-all"
                >
                  <Map size={18} /> Buka di Google Maps
                </button>
              </Reveal>
            </div>

            <div className="lg:w-1/2 bg-slate-200 min-h-[300px] relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40 grayscale"></div>
              <div className="relative z-10 bg-white/95 backdrop-blur-md p-6 rounded-3xl shadow-xl text-center max-w-xs mx-auto border border-white">
                <MapPin className="mx-auto text-teal-600 w-10 h-10 mb-2" />
                <h4 className="font-bold text-blue-950 text-lg">Dental Channel</h4>
                <p className="text-sm text-slate-500 mt-1 font-medium">Darmo Permai, Surabaya</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner onBook={handleWhatsAppBooking} />
    </>
  );

  const renderServicesView = () => (
    <div className="bg-slate-50 min-h-screen">
      <PageHeader 
        title="Layanan Dental Premium" 
        subtitle="Perawatan komprehensif menggunakan teknologi modern untuk hasil optimal dan kenyamanan maksimal." 
      />
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv, idx) => (
            <Reveal key={idx} delay={idx * 50}>
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col h-full group">
                <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  {React.cloneElement(srv.icon, { size: 28 })}
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-3">{srv.title}</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">{srv.desc}</p>
                <button 
                  onClick={() => handleWhatsAppBooking(null, `Halo, saya ingin bertanya lebih lanjut mengenai layanan ${srv.title}.`)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-slate-50 text-blue-950 rounded-xl font-bold group-hover:bg-blue-950 group-hover:text-white transition-colors"
                >
                  Tanya via WA <ArrowRight size={16} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <CTABanner onBook={handleWhatsAppBooking} />
    </div>
  );

  const renderDoctorsView = () => (
    <div className="bg-slate-50 min-h-screen">
      <PageHeader 
        title="Tim Dokter Ahli Kami" 
        subtitle="Kesehatan gigi Anda ditangani langsung oleh para spesialis berdedikasi tinggi." 
      />
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doc, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] transition-all group flex flex-col h-full">
                <div className="h-72 overflow-hidden bg-slate-100">
                  <img src={doc.img} alt={doc.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="inline-block bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-3 w-fit">{doc.specialty}</div>
                  <h3 className="text-lg font-extrabold text-blue-950 mb-1">{doc.name}</h3>
                  <div className="text-slate-500 text-xs font-semibold mb-3 border-b border-slate-100 pb-3">{doc.degree}</div>
                  <p className="text-slate-600 text-sm mb-4 flex-grow leading-relaxed">{doc.bio}</p>
                  <p className="text-blue-950 text-sm font-bold flex items-center gap-2 mb-6 bg-blue-50 py-2.5 px-3 rounded-xl">
                    <Award size={18} className="text-teal-600" /> {doc.exp}
                  </p>
                  <button 
                    onClick={() => handleWhatsAppBooking(null, `Halo, saya ingin membuat jadwal dengan ${doc.name}.`)}
                    className="w-full py-3 rounded-xl border-2 border-teal-600 text-teal-600 font-bold hover:bg-teal-600 hover:text-white transition-colors mt-auto"
                  >
                    Jadwalkan
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPricingView = () => (
    <div className="bg-slate-50 min-h-screen">
      <PageHeader 
        title="Estimasi Harga Transparan" 
        subtitle="Kami memberikan estimasi biaya yang jelas tanpa biaya tersembunyi. Kualitas terbaik untuk semua kalangan." 
      />
      <div className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] overflow-hidden">
            <div className="divide-y divide-slate-50">
              {PRICING.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-5 md:p-6 hover:bg-slate-50 transition-colors">
                  <span className="font-semibold text-blue-950 text-sm md:text-base">{item.service}</span>
                  <span className="font-bold text-teal-600 text-sm md:text-base">{item.price}</span>
                </div>
              ))}
            </div>
            <div className="bg-blue-50/50 p-6 md:p-8 border-t border-slate-100">
              <div className="flex gap-4 items-start mb-6">
                <Info className="text-blue-500 w-6 h-6 flex-shrink-0 mt-1" />
                <p className="text-sm text-blue-900 leading-relaxed">
                  <strong>Catatan Penting:</strong> Harga di atas adalah estimasi awal. Biaya akhir sangat bergantung pada tingkat keparahan kasus dan akan dipastikan kembali oleh dokter <strong>setelah pemeriksaan klinis</strong>. Kami menjamin Anda akan mengetahui rincian biaya sebelum tindakan dimulai.
                </p>
              </div>
              <button 
                onClick={() => handleWhatsAppBooking(null, "Halo, saya ingin menanyakan estimasi detail harga untuk layanan...")}
                className="w-full bg-blue-950 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-900 shadow-md transition-colors flex items-center justify-center gap-2"
              >
                Tanya Estimasi via WhatsApp <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );

  const renderReviewsView = () => (
    <div className="bg-slate-50 min-h-screen">
      <PageHeader 
        title="Apa Kata Pasien Kami" 
        subtitle="Kepuasan dan kenyamanan pasien adalah prioritas utama kami." 
      />
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testi, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="bg-white border border-slate-100 shadow-sm hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] p-8 rounded-[2rem] h-full flex flex-col transition-shadow">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-current" />)}
                </div>
                <p className="text-slate-600 leading-relaxed mb-6 flex-grow italic">"{testi.review}"</p>
                <div className="mt-auto border-t border-slate-50 pt-4 flex items-center justify-between">
                  <h4 className="font-extrabold text-blue-950">{testi.name}</h4>
                  <span className="bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full">{testi.type}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPrivacyView = () => (
    <div className="bg-white min-h-screen">
      <PageHeader title="Kebijakan Privasi" subtitle="Komitmen kami melindungi data pribadi pasien." />
      <div className="py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate prose-teal prose-headings:text-blue-950">
        <h3>1. Pengumpulan Informasi</h3>
        <p>
          Dental Channel mengumpulkan informasi pribadi yang Anda berikan secara sukarela saat melakukan reservasi jadwal, mengisi rekam medis, atau menghubungi kami via WhatsApp. Informasi ini meliputi nama, nomor telepon, keluhan kesehatan, dan riwayat medis terkait gigi dan mulut.
        </p>
        <h3>2. Penggunaan Informasi</h3>
        <p>
          Data medis Anda dijaga kerahasiaannya dengan standar etika kedokteran yang ketat. Informasi kontak hanya digunakan untuk konfirmasi jadwal kunjungan, pengingat perawatan (reminder), dan komunikasi terkait tindak lanjut layanan kami.
        </p>
        <h3>3. Keamanan Data</h3>
        <p>
          Kami menerapkan langkah-langkah keamanan fisik dan elektronik untuk melindungi rekam medis pasien dari akses yang tidak sah. Kami tidak pernah memperjualbelikan data pasien kepada pihak ketiga manapun.
        </p>
      </div>
    </div>
  );

  const renderTermsView = () => (
    <div className="bg-white min-h-screen">
      <PageHeader title="Syarat dan Ketentuan" subtitle="Aturan layanan di Dental Channel." />
      <div className="py-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate prose-teal prose-headings:text-blue-950">
        <h3>1. Reservasi dan Pembatalan</h3>
        <p>
          Pasien diwajibkan melakukan reservasi jadwal sebelum kedatangan. Jika Anda berhalangan hadir, mohon informasikan kepada admin kami maksimal 12 jam sebelum jadwal agar slot dapat diberikan kepada pasien lain yang membutuhkan.
        </p>
        <h3>2. Estimasi Biaya Perawatan</h3>
        <p>
          Harga yang tercantum pada website atau yang diinformasikan via WhatsApp adalah estimasi. Biaya pasti hanya dapat ditentukan setelah dokter melakukan observasi klinis langsung di ruang praktik. Dokter akan meminta persetujuan Anda sebelum tindakan dimulai.
        </p>
        <h3>3. Asuransi dan Pembayaran</h3>
        <p>
          Kami menerima pembayaran tunai, debit, kartu kredit, dan dompet digital (QRIS). Untuk pengguna asuransi swasta, pasien dapat menggunakan sistem *reimbursement*, dan kami akan menyediakan dokumen/kuitansi lengkap yang dibutuhkan.
        </p>
      </div>
    </div>
  );

  return (
    <div className="font-sans text-slate-600 bg-white selection:bg-teal-100 selection:text-teal-900">
      
      {/* PREMIUM GLASSMORPHISM NAVBAR */}
      <nav className={`fixed w-full z-50 transition-all duration-500 border-b ${isScrolled || currentPage !== 'home' ? 'bg-white/80 backdrop-blur-xl border-white/50 shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-3' : 'bg-white/50 backdrop-blur-sm border-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => navigateTo('home')}
          >
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-md group-hover:bg-blue-950 transition-colors">
              <Smile size={24} />
            </div>
            <span className="text-xl font-extrabold text-blue-950 tracking-tight">Dental Channel</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-2 font-medium text-sm">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Layanan' },
              { id: 'doctors', label: 'Dokter' },
              { id: 'pricing', label: 'Harga' },
              { id: 'reviews', label: 'Ulasan' }
            ].map(link => (
              <button 
                key={link.id}
                onClick={() => navigateTo(link.id)}
                className={`transition-all duration-300 px-5 py-2.5 rounded-full ${currentPage === link.id ? 'bg-blue-950 text-white shadow-md font-bold' : 'text-slate-600 hover:text-blue-950 hover:bg-slate-100'}`}
              >
                {link.label}
              </button>
            ))}
            <div className="w-px h-6 bg-slate-200 mx-2"></div>
            <button 
              onClick={() => handleWhatsAppBooking(null, "Halo Dental Channel, saya ingin menjadwalkan konsultasi.")}
              className="bg-teal-600 text-white px-6 py-2.5 rounded-full hover:bg-teal-700 transition-colors font-bold shadow-lg shadow-teal-600/20"
            >
              Buat Janji Temu
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-slate-600 bg-white shadow-sm border border-slate-100 p-2 rounded-xl" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl border-t border-slate-100 py-6 px-4 flex flex-col gap-2 rounded-b-[2rem]">
            {[
              { id: 'home', label: 'Home' },
              { id: 'services', label: 'Layanan' },
              { id: 'doctors', label: 'Tim Dokter' },
              { id: 'pricing', label: 'Estimasi Harga' },
              { id: 'reviews', label: 'Ulasan Pasien' }
            ].map((item) => (
              <button 
                key={item.id} 
                onClick={() => navigateTo(item.id)}
                className={`text-lg font-bold py-3 px-4 rounded-2xl text-left transition-colors ${currentPage === item.id ? 'bg-blue-950 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => handleWhatsAppBooking(null)}
              className="w-full bg-teal-600 text-white px-6 py-4 rounded-2xl font-bold mt-4 flex justify-center items-center gap-2 shadow-lg shadow-teal-600/20"
            >
               <svg viewBox="0 0 24 24" width="20" height="20" className="fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
              Booking via WA
            </button>
          </div>
        )}
      </nav>

      {/* DYNAMIC PAGE RENDERING */}
      <main className="min-h-screen">
        {currentPage === 'home' && renderHomeView()}
        {currentPage === 'services' && renderServicesView()}
        {currentPage === 'doctors' && renderDoctorsView()}
        {currentPage === 'pricing' && renderPricingView()}
        {currentPage === 'reviews' && renderReviewsView()}
        {currentPage === 'privacy' && renderPrivacyView()}
        {currentPage === 'terms' && renderTermsView()}
      </main>

      {/* FOOTER */}
      <footer className="bg-blue-950 text-slate-300 py-16 pb-24 md:pb-16 border-t border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-12">
            
            <div className="space-y-4 lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white">
                  <Smile size={24} />
                </div>
                <span className="text-2xl font-extrabold text-white tracking-tight">Dental Channel</span>
              </div>
              <p className="text-sm leading-relaxed text-blue-200/80 max-w-sm">
                Klinik gigi premium yang memadukan keahlian klinis dengan kenyamanan pasien. Senyum sehat Anda adalah prioritas utama kami.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Navigasi Utama</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => navigateTo('home')} className="hover:text-teal-400 transition-colors">Home</button></li>
                <li><button onClick={() => navigateTo('services')} className="hover:text-teal-400 transition-colors">Layanan Kami</button></li>
                <li><button onClick={() => navigateTo('doctors')} className="hover:text-teal-400 transition-colors">Tim Dokter</button></li>
                <li><button onClick={() => navigateTo('pricing')} className="hover:text-teal-400 transition-colors">Estimasi Biaya</button></li>
                <li><button onClick={() => navigateTo('reviews')} className="hover:text-teal-400 transition-colors">Ulasan Pasien</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Layanan Favorit</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => navigateTo('services')} className="hover:text-teal-400 transition-colors">Scaling & Polishing</button></li>
                <li><button onClick={() => navigateTo('services')} className="hover:text-teal-400 transition-colors">Teeth Whitening</button></li>
                <li><button onClick={() => navigateTo('services')} className="hover:text-teal-400 transition-colors">Kawat Gigi</button></li>
                <li><button onClick={() => navigateTo('services')} className="hover:text-teal-400 transition-colors">Veneers</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Kontak & Lokasi</h4>
              <ul className="space-y-4 text-sm text-blue-200/80 mb-6">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-500 shrink-0" />
                  <span>{CLINIC_INFO.phone}</span>
                </li>
              </ul>
              
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Ikuti Kami</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-teal-400 hover:bg-teal-600 hover:text-white transition-all">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-teal-400 hover:bg-teal-600 hover:text-white transition-all">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 border-t border-blue-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-300/60">
            <p>&copy; {new Date().getFullYear()} Dental Channel. All rights reserved.</p>
            <div className="flex gap-4 mb-2 md:mb-0">
              <button onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors">Kebijakan Privasi</button>
              <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors">Syarat Ketentuan</button>
            </div>
            <p className="font-medium text-slate-400">
              Website development by <button onClick={() => window.open('https://solusilokal.id', '_blank')} className="text-teal-500 hover:text-white transition-colors font-bold">solusilokal.id</button>
            </p>
          </div>
        </div>
      </footer>

      {/* ORIGINAL WHATSAPP FLOATING BUTTON */}
      <button 
        onClick={(e) => handleWhatsAppBooking(e, "Halo Dental Channel, saya ingin berkonsultasi mengenai perawatan gigi.")}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-all z-50 animate-bounce"
        style={{ animationDuration: '3s' }}
        title="Hubungi kami via WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="30" height="30" className="fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
        </svg>
      </button>

      {/* STICKY MOBILE CTA (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 p-3 z-40 shadow-[0_-4px_10px_-1px_rgba(0,0,0,0.1)]">
        <button 
          onClick={(e) => handleWhatsAppBooking(e)}
          className="w-full bg-teal-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 active:bg-teal-700"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" className="fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
          Booking via WA Sekarang
        </button>
      </div>

    </div>
  );
}