import { useState, useEffect, useRef } from 'react';
import Seo from '@/app/components/Seo';
import { Award, Target, Heart, MapPin, Users } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { certifications } from '@/app/data/certificationsData';
import { useNavigate } from 'react-router-dom';

export function AboutPage() {
  const navigate = useNavigate();
  const onNavigate = (path) => navigate(`/${path}`);
  const [selectedCert, setSelectedCert] = useState(null);
  const videoRef = useRef(null);
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      <Seo
        title={`Dr. Omkar Mulik - International Chiropractor & Physiotherapist | Mermveda Healthcare`}
        description={`Meet Dr. Omkar Mulik, internationally certified chiropractor with MSc from Sweden and advanced osteopathy training from Japan. 15+ years of expertise in sports medicine, spinal rehabilitation, and non-surgical pain relief for athletes and patients.`}
        image="/home/dromkarpic.jpeg"
        type="profile"
        keywords="Dr. Omkar Mulik, chiropractor Pune, FIFA certified, sports medicine specialist, physiotherapist, international training, osteopath, chiropractic care, spinal rehabilitation"
      />

      <div className="min-h-screen">

      {/* HERO SECTION */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#F0F7FF]">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">

            <div className="aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
              <img
                src="/home/dromkarpic.jpeg"
                alt="Dr. Omkar Mulik"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <span className="inline-block px-4 py-2 bg-[#2BB5B1]/10 text-[#2BB5B1] rounded-full text-sm">
                International Chiropractor
              </span>

              <h1 className="text-4xl md:text-5xl font-bold text-[#0A2351]">
                Dr. Omkar Mulik
              </h1>

              <p className="text-xl text-[#0A2351]/70">
                MSc (Sweden) • DOMP (Japan) • UK Certified
              </p>

              <p className="text-[#0A2351]/80">
               Dr. Omkar Mulik is an Advanced Physiotherapy Practitioner with a Master’s in Chiropractic from Ackermann College, Sweden, and a Post-Graduate Diploma in Osteopathy from the Japan Health Association. With over 10 years of experience in physiotherapy and chiropractic practice, Dr. Mulik is widely known in Pune for his accurate assessments and results-oriented treatments.
He has successfully treated patients from all walks of life, including national-level athletes such as football players, boxers, and shooters. With specialized training in Sports Medicine and FIFA-certified Football Medicine, Dr. Mulik brings unique expertise in sports rehabilitation, injury prevention, and recovery. Internationally trained chiropractor with over a decade of experience in non-surgical spinal rehabilitation and sports injury management.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => onNavigate('clinics')}
                  className="px-6 py-3 bg-[#0A2351] text-white rounded-lg"
                >
                  Book Consultation
                </button>
                <button
                  onClick={() => onNavigate('process')}
                  className="px-6 py-3 border-2 border-[#0A2351]/20 rounded-lg"
                >
                  View Treatment Process
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      <section className="py-16 bg-white">
  <div className="container mx-auto px-4 max-w-6xl">
    <h2 className="text-3xl font-bold text-[#0A2351] mb-10 text-center">
      Key Achievements
    </h2>

    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[
        { title: '15+ Years Experience', icon: '🏆' },
        { title: 'National-level Athletes Treated', icon: '⚽' },
        { title: 'FIFA Certified', icon: '🎓' },
        { title: '8+ Global Certifications', icon: '🌏' },
      ].map((item, idx) => (
        <Card key={idx} className="p-6 text-center border hover:shadow-lg transition">
          <div className="text-3xl mb-2">{item.icon}</div>
          <h3 className="font-bold text-[#0A2351]">{item.title}</h3>
        </Card>
      ))}
    </div>
  </div>
</section>

      {/* CERTIFICATIONS */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351]">
              International Certifications
            </h2>
            <p className="text-lg text-[#0A2351]/70">
              Globally trained across 8+ institutions
            </p>
          </div>

          {/* GRID AUTO HANDLES 12 ITEMS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {certifications.map((cert, index) => (
             <Card
  key={index}
  onClick={() => setSelectedCert(cert)}
  className="relative p-6 border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all cursor-pointer"
>

  {/* VERIFIED BADGE */}
  <span className="absolute top-2 right-2 text-[10px] px-2 py-0.5 bg-[#2BB5B1] text-white rounded">
    Verified
  </span>

  {/* CERTIFICATE IMAGE */}
  <div className="aspect-[3/4] rounded-lg mb-4 overflow-hidden flex items-center justify-center">
    {cert.image ? (
      <img
        src={cert.image}
        alt={`${cert.degree} Certificate`}
        className="w-full h-full object-contain"
      />
    ) : (
      <span className="text-xs text-gray-500 font-medium">
        CERTIFICATE
      </span>
    )}
  </div>

  <span className="inline-block px-2 py-1 bg-[#2BB5B1]/10 text-[#2BB5B1] text-xs rounded">
    {cert.year}
  </span>

  <h3 className="mt-2 font-bold text-[#0A2351]">
    {cert.country}
  </h3>

  <p className="text-sm text-[#0A2351]/70">
    {cert.degree}
  </p>

  <p className="text-xs text-[#0A2351]/50">
    {cert.institution}
  </p>
</Card>

            ))}
          </div>

        </div>
      </section>


       <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0A2351] mb-8 text-center"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Mission & Vision
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <Target className="w-8 h-8 mx-auto mb-4 text-[#2BB5B1]" />
              <h3 className="text-xl font-bold text-[#0A2351] mb-3">
                Mission
              </h3>
              <p className="text-[#0A2351]/70">
                Drug-free, root-cause focused chiropractic care.
              </p>
            </Card>

            <Card className="p-8 text-center">
              <Award className="w-8 h-8 mx-auto mb-4 text-[#2BB5B1]" />
              <h3 className="text-xl font-bold text-[#0A2351] mb-3">
                Vision
              </h3>
              <p className="text-[#0A2351]/70">
                India’s leading non-surgical spinal care center.
              </p>
            </Card>

            <Card className="p-8 text-center">
              <Heart className="w-8 h-8 mx-auto mb-4 text-[#2BB5B1]" />
              <h3 className="text-xl font-bold text-[#0A2351] mb-3">
                Philosophy
              </h3>
              <p className="text-[#0A2351]/70">
                Holistic, patient-centered healing.
              </p>
            </Card>
          </div>
        </div>
      </section>



      



<section className="py-16 bg-white">
  <div className="container mx-auto px-4 max-w-6xl">
    <h2 className="text-3xl font-bold text-[#0A2351] mb-12 text-center">
      Clinical Approach
    </h2>

    <div className="grid md:grid-cols-2 gap-12">
      
      {/* LEFT COLUMN */}
      <div className="space-y-6">
        {[
          'Detailed assessment & posture analysis',
          'Root-cause diagnosis (not symptom masking)',
          'Personalized non-surgical treatment plan',
          'Rehabilitation & long-term prevention',
        ].map((step, i) => (
          <div key={i} className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-[#2BB5B1]/20 flex items-center justify-center text-[#2BB5B1] font-bold">
              {i + 1}
            </div>
            <p className="text-[#0A2351]/80 leading-relaxed">
              {step}
            </p>
          </div>
        ))}
      </div>

      {/* RIGHT COLUMN */}
      <div className="space-y-6">
        {[
          'Advanced spinal & neurological examination',
          'Evidence-based chiropractic techniques',
          'Progress tracking & functional outcome review',
          'Patient education & lifestyle correction',
        ].map((step, i) => (
          <div key={i} className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-[#2BB5B1]/20 flex items-center justify-center text-[#2BB5B1] font-bold">
              {i + 5}
            </div>
            <p className="text-[#0A2351]/80 leading-relaxed">
              {step}
            </p>
          </div>
        ))}
      </div>

    </div>
  </div>
</section>


 {/* VIDEO SECTION */}
      <section className="py-16 md:py-24 bg-[#F0F7FF]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351] mb-6">
            Inside Marmaveda: A Day of Healing with Dr. Mulik
          </h2>

          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
            <video
              ref={videoRef}
              src="/videos/day.mp4"
              poster="/images/video-placeholder.jpg"
              controls
              className="absolute inset-0 w-full h-full object-contain"
            />
          </div>
        </div>
      </section>




{selectedCert && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
    <div className="bg-white rounded-xl max-w-3xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
      <button
        onClick={() => setSelectedCert(null)}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-900"
      >
        ✕
      </button>

      <img
        src={selectedCert.image}
        alt={selectedCert.degree}
        className="w-full h-auto rounded mb-4"
      />

      <h3 className="text-xl font-bold text-[#0A2351]">{selectedCert.degree}</h3>
      <p className="text-sm text-[#0A2351]/70">{selectedCert.institution}</p>
      <p className="text-xs text-[#0A2351]/50">{selectedCert.country} • {selectedCert.year}</p>

      {/* Description */}
      <p className="mt-4 text-[#0A2351]/80">{selectedCert.description}</p>
    </div>
  </div>
)}

      </div>
    </>
  );
}