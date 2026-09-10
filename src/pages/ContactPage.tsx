import { Helmet } from "react-helmet-async";
import { Mail, Shield } from "lucide-react";

export function ContactPage() {
  const contacts = [
    { title: "General Inquiries", email: "info@q-law.us", desc: "Central Reception & Communications" },
    { title: "OM", email: "om@q-law.us", desc: "Operations Management" },
    { title: "Judge", email: "judge@q-law.us", desc: "Judicial Affairs & Adjudication" },
    { title: "Zdenko Eterovic", email: "zdenko.eterovic@q-law.us", desc: "Executive Office" },
    { title: "DB", email: "db@q-law.us", desc: "Administration" }
  ];

  return (
    <div className="flex flex-col">
      <Helmet>
        <title>Institutional Inquiry | Q-LAW.US</title>
      </Helmet>
      
      <section className="px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full py-16 sm:py-24">
        <div className="mb-12 border-b border-institutional-navy pb-4">
          <h2 className="font-secondary text-xs tracking-[0.2em] text-institutional-teal mb-2 uppercase">Directory</h2>
          <h3 className="font-serif text-3xl text-white">Institutional Inquiry</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contacts.map((contact, i) => (
            <div key={i} className="glass-panel p-8 rounded-lg relative overflow-hidden group hover:border-institutional-teal/50 transition-colors bg-[#03070C]">
              <div className="absolute top-0 right-0 p-4 font-secondary text-[8px] tracking-[0.3em] text-institutional-teal/30 group-hover:text-institutional-teal/60 transition-colors">SECURE_COMM</div>
              <Mail className="h-6 w-6 text-institutional-teal mb-6" />
              <h4 className="font-serif text-xl text-white mb-2">{contact.title}</h4>
              <div className="font-secondary text-[10px] tracking-widest text-institutional-metallic/60 uppercase mb-8 h-8">
                {contact.desc}
              </div>
              <div className="border-t border-institutional-navy pt-6">
                <a 
                  href={`mailto:${contact.email}`} 
                  className="font-secondary text-[11px] tracking-wider text-institutional-teal hover:text-white transition-colors flex items-center gap-3"
                >
                  {contact.email}
                  <span className="transform transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 glass-panel p-8 sm:p-12 border border-institutional-navy rounded-lg bg-[#03070C]">
          <div className="flex items-start sm:items-center flex-col sm:flex-row gap-8">
            <div className="w-16 h-16 border border-institutional-teal flex items-center justify-center shrink-0">
              <Shield className="h-8 w-8 text-institutional-teal" />
            </div>
            <div>
              <h4 className="font-serif text-2xl text-white mb-3">Q-Law Inc.</h4>
              <p className="font-sans text-sm text-institutional-metallic/70 leading-relaxed max-w-3xl">
                All communications are subject to our institutional security protocols. For secure document transmission or cryptographic verification, please request a secure portal link from your designated contact at Q-Law.us.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
