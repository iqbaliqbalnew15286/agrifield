import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function ContactSection() {
    return (
        <section id="contact" className="py-24 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 text-emerald-600 font-bold text-sm mb-4 uppercase tracking-[0.2em]">
                        <Mail size={18} /> Kontak Kami
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-gray-900">Mari Terhubung</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: <Phone className="text-emerald-600" />, title: "Hubungi Kami", desc: "+62 812-3456-7890", color: "bg-emerald-50" },
                        { icon: <Mail className="text-blue-600" />, title: "Email Support", desc: "halo@agrifield.id", color: "bg-blue-50" },
                        { icon: <MapPin className="text-purple-600" />, title: "Kantor Pusat", desc: "Bogor, Jawa Barat, Indonesia", color: "bg-purple-50" }
                    ].map((item, i) => (
                        <div key={i} className="glass-card p-10 rounded-[2.5rem] border-white text-center hover:-translate-y-2 transition-all duration-300 group">
                            <div className={`w-20 h-20 ${item.color} rounded-[2rem] flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-inner`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-3">{item.title}</h3>
                            <p className="text-gray-500 font-medium">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-500 font-medium mb-6">Punya pertanyaan teknis atau butuh bantuan integrasi?</p>
                    <a href="mailto:support@agrifield.id" className="inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-xl shadow-gray-900/10">
                        Kirim Pesan Sekarang <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
}