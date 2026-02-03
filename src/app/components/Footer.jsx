import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Phone, Mail, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const navigate = useNavigate();

  const conditions = [
    { label: 'Back Pain', id: 'back-pain' },
    { label: 'Neck Pain', id: 'neck-pain' },
    { label: 'Sciatica', id: 'sciatica' },
    { label: 'Frozen Shoulder', id: 'frozen-shoulder' },
    { label: 'Knee Pain', id: 'knee-pain' },
    { label: 'Posture Issues', id: 'posture-issues' }
  ];

  const branches = [
    {
      name: 'Bhekrai Nagar',
      address: 'Shop No. 5, Bhekrai Nagar, Pune - 411014',
      hours: '11:00 AM - 9:00 PM',
      phone: '9595989374'
    },
    {
      name: 'Gadital',
      address: 'Lane No. 3, Gadital, Pune - 411028',
      hours: '9:30 AM - 8:00 PM',
      phone: '9595989374'
    },
    {
      name: 'Shewalewadi',
      address: 'Shewalewadi, Hadapsar, Pune - 411028',
      hours: 'By Appointment',
      phone: '9595989374'
    }
  ];

  return (
    <footer className="bg-[#0A2351] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center border border-white/20">
                <span className="text-xs text-white/70 font-medium">LOGO</span>
              </div>
              <div>
                <div className="font-bold text-lg leading-tight">Mermveda</div>
                <div className="text-[#2BB5B1] text-xs">Chiropractic & Wellness</div>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              International chiropractic care committed to drug-free, non-surgical healing. Align your spine. Redefine your life.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#2BB5B1] transition-colors flex items-center justify-center" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#2BB5B1] transition-colors flex items-center justify-center" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#2BB5B1] transition-colors flex items-center justify-center" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#2BB5B1] transition-colors flex items-center justify-center" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Pain Conditions */}
          <div>
            <h4 className="font-bold mb-4 text-[#2BB5B1]">Pain Conditions</h4>
            <ul className="space-y-2">
              {conditions.map((condition) => (
                <li key={condition.id}>
                  <button
                    onClick={() => navigate(`/conditions/${condition.id}`)}
                    className="text-white/80 hover:text-[#2BB5B1] transition-colors text-sm"
                  >
                    {condition.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinics */}
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-4 text-[#2BB5B1]">Our Clinics</h4>
            <div className="grid md:grid-cols-2 gap-6">
              {branches.map((branch, index) => (
                <div key={index} className="space-y-2">
                  <h5 className="font-semibold text-white">{branch.name}</h5>
                  <div className="space-y-1">
                    <div className="flex items-start gap-2 text-white/70 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#2BB5B1]" />
                      <span>{branch.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/70 text-sm">
                      <Clock className="w-4 h-4 flex-shrink-0 text-[#2BB5B1]" />
                      <span>{branch.hours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/70 text-sm">
                      <Phone className="w-4 h-4 flex-shrink-0 text-[#2BB5B1]" />
                      <a href={`tel:${branch.phone}`} className="hover:text-[#2BB5B1] transition-colors">
                        {branch.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">
              © 2026 Mermveda Healthcare · All Rights Reserved
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-[#2BB5B1] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-[#2BB5B1] transition-colors">
                Terms of Service
              </a>
              <a href="mailto:info@mermveda.com" className="text-white/60 hover:text-[#2BB5B1] transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}