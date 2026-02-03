import { MapPin, Clock, Award, Users, Target, CheckCircle, Play, Star, TrendingUp, Shield, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import React from 'react';
import { Card } from '@/app/components/ui/card';
import Seo from '@/app/components/Seo';

export default function HomePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState('mission');
  const [isVideoPlaying, setIsVideoPlaying] = React.useState(false);

  const onNavigate = (path) => navigate(`/${path}`);

  return (
    <>
      <Seo
        title="Best Physiotherapy & Chiropractic Care in Pune | Mermveda Healthcare"
        description="Advanced physiotherapy, chiropractic, and spinal care in Pune. Non-surgical pain relief for back pain, neck pain, sciatica & sports injuries. Dr. Omkar Mulik provides personalized treatment plans with international expertise."
        image="/home/hero-bg11.jpeg"
        type="website"
        keywords="physiotherapy clinic Pune, chiropractic care, back pain relief, spine treatment, neck pain, sciatica treatment, sports rehabilitation, non-surgical pain management, posture correction"
      />

      {/* Hero Section - Enhanced with parallax effect */}
      <section className="relative min-h-[95vh] flex items-center overflow-hidden">
        {/* Background Image with zoom animation */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src="/home/hero-bg11.jpeg"
            alt="Chiropractic treatment"
            className="absolute inset-0 w-full h-full object-cover animate-[zoom_20s_ease-in-out_infinite_alternate]"
          />
        </div>

        {/* Enhanced Gradient Overlay with animated border */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A2351]/95 via-[#0A2351]/75 to-transparent">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(43,181,177,0.1),transparent_50%)]"></div>
        </div>

        {/* Animated decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#2BB5B1]/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#2BB5B1]/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-4xl text-white">
            {/* Authority Badge with animation */}
            <div className="inline-flex items-center gap-2 bg-[#2BB5B1]/20 backdrop-blur-sm border border-[#2BB5B1]/30 rounded-full px-6 py-2 mb-6 animate-[fadeInUp_0.6s_ease-out]">
              <Award className="w-4 h-4 text-[#2BB5B1]" />
              <p className="text-sm md:text-base text-[#2BB5B1] font-semibold tracking-wide">
                Best Chiropractic Clinic in Hadapsar, Pune
              </p>
            </div>

            {/* Main Heading with staggered animation */}
            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 animate-[fadeInUp_0.8s_ease-out_0.2s_both]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Non-Surgical Pain Relief for Back, Neck & Spine —<br />
              <span className="text-[#2BB5B1] inline-block mt-2">
                Advanced Chiropractic & Physiotherapy Care
              </span>
            </h1>

            {/* Description */}
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl leading-relaxed animate-[fadeInUp_1s_ease-out_0.4s_both]">
              Expert spinal rehabilitation, sports medicine, and pain management using evidence-based techniques including Shockwave, Laser therapy, Dry Needling, and manual adjustments. Long-term relief without surgery or medications.
            </p>

            {/* CTA Buttons with hover effects */}
            <div className="flex flex-wrap gap-5 animate-[fadeInUp_1.2s_ease-out_0.6s_both]">
              <Button
                onClick={() => onNavigate('clinics')}
                className="bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white px-10 py-7 text-lg shadow-2xl hover:shadow-[#2BB5B1]/50 transition-all duration-300 hover:scale-105 font-semibold"
              >
                Book Appointment
                <span className="ml-2">→</span>
              </Button>

              <Button
                onClick={() => onNavigate('treatments')}
                className="border-2 border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#0A2351] px-10 py-7 text-lg transition-all duration-300 hover:scale-105 font-semibold"
              >
                View Treatments
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/20 animate-[fadeInUp_1.4s_ease-out_0.8s_both]">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#2BB5B1]" />
                <span className="text-white/80 text-sm">Non-Surgical Care</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#2BB5B1]" />
                <span className="text-white/80 text-sm">Drug-Free Treatment</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#2BB5B1]" />
                <span className="text-white/80 text-sm">International Expertise</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-[scrollIndicator_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </section>

      {/* Welcome Section - Enhanced layout */}
      <section className="w-full bg-gradient-to-b from-[#F0F7FF] to-white py-20 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          {/* Heading with underline animation */}
          <div className="text-center mb-16">
            <div className="inline-block">
              <h2 className="text-4xl md:text-6xl font-bold text-[#0A2351] mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                Comprehensive Pain Relief & Mobility Restoration
              </h2>
              <div className="h-1 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent animate-[expandWidth_1s_ease-out]"></div>
            </div>
            <p className="text-xl text-[#0A2351]/80 max-w-5xl mx-auto mt-6 leading-relaxed">
              Mermveda Healthcare combines advanced chiropractic, physiotherapy, osteopathy, and sports rehabilitation techniques for lasting pain relief and functional mobility restoration.
            </p>
          </div>

          {/* Content Grid - Enhanced spacing and shadows */}
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            {/* Left Column: Description */}
            <div className="space-y-8 text-[#0A2351]/80 text-lg leading-relaxed">
              <div className="relative pl-6 border-l-4 border-[#2BB5B1] hover:border-[#0A2351] transition-colors duration-300">
                <p>
                  Our clinic specializes in treating musculoskeletal pain, spinal disorders, and movement restrictions through evidence-based, non-surgical approaches. With over 15 years of experience and international qualifications, Dr. Omkar Mulik delivers personalized treatment plans that address the root cause of your pain, not just symptoms.
                </p>
              </div>
              <div className="relative pl-6 border-l-4 border-[#2BB5B1] hover:border-[#0A2351] transition-colors duration-300">
                <p>
                  From professional athletes to everyday patients, we've successfully treated thousands of individuals seeking pain relief, improved mobility, and enhanced quality of life. Our patient-centered approach, combined with advanced technologies like Shockwave therapy, Laser therapy, and Dry Needling, ensures faster recovery and sustainable results.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Tabs - Enhanced design */}
            <div className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-[#0A2351]/5">
              {/* Tabs with slider effect */}
              <div className="relative flex gap-2 mb-8 p-2 bg-[#F0F7FF] rounded-xl">
                {['mission', 'vision', 'philosophy'].map((tab, index) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative flex-1 px-6 py-3 rounded-lg font-semibold text-sm uppercase tracking-wide transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-[#2BB5B1] text-white shadow-lg scale-105'
                        : 'text-[#0A2351]/60 hover:text-[#0A2351]'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* Tab Content with fade transition */}
              <div className="text-[#0A2351]/80 leading-relaxed space-y-4 min-h-[200px]">
                {activeTab === 'mission' && (
                  <div className="animate-[fadeIn_0.5s_ease-out]">
                    <div className="flex items-start gap-3 mb-4">
                      <Target className="w-6 h-6 text-[#2BB5B1] flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-[#0A2351] text-lg mb-2">Our Mission</h3>
                        <p>
                          Deliver safe, evidence-based, and holistic chiropractic and physiotherapy care that relieves pain, restores mobility, and improves quality of life. We treat the root cause, not just symptoms, enabling patients to return to their daily activities and passions with confidence.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'vision' && (
                  <div className="animate-[fadeIn_0.5s_ease-out]">
                    <div className="flex items-start gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-[#2BB5B1] flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-[#0A2351] text-lg mb-2">Our Vision</h3>
                        <p>
                          Become India's leading center for advanced, non-surgical chiropractic and holistic healthcare. We aim to set new standards in patient care, utilizing innovative techniques and international expertise to empower every individual to live pain-free, active, and healthier lives naturally.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'philosophy' && (
                  <div className="animate-[fadeIn_0.5s_ease-out]">
                    <div className="flex items-start gap-3 mb-4">
                      <Heart className="w-6 h-6 text-[#2BB5B1] flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-bold text-[#0A2351] text-lg mb-2">Our Philosophy</h3>
                        <p>
                          We believe in holistic, non-surgical, and drug-free healing through personalized care plans combining chiropractic, physiotherapy, osteopathy, and yoga therapy. Every patient is unique, deserving individualized attention and evidence-based treatment designed for lasting relief and improved function.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Feature Highlights - Enhanced cards with icons */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group p-8 text-center border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-[#2BB5B1] to-[#0A2351] rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-[#0A2351] mb-3 text-xl">International Expertise</h3>
              <p className="text-[#0A2351]/70 leading-relaxed">
                Dr. Omkar Mulik holds MSc in Physiotherapy from Sweden and advanced certifications in chiropractic, osteopathy, and sports medicine from globally recognized institutions.
              </p>
            </Card>

            <Card className="group p-8 text-center border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-[#2BB5B1] to-[#0A2351] rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-[#0A2351] mb-3 text-xl">Advanced Treatment Technologies</h3>
              <p className="text-[#0A2351]/70 leading-relaxed">
                We utilize cutting-edge therapies including Shockwave, Laser therapy, Dry Needling, Cox spinal decompression, and modern rehabilitation techniques for precise, effective pain relief.
              </p>
            </Card>

            <Card className="group p-8 text-center border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white rounded-2xl">
              <div className="w-16 h-16 mx-auto mb-5 bg-gradient-to-br from-[#2BB5B1] to-[#0A2351] rounded-2xl flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-[#0A2351] mb-3 text-xl">Personalized Care Plans</h3>
              <p className="text-[#0A2351]/70 leading-relaxed">
                Every patient receives an individualized treatment plan focused on root-cause diagnosis, functional restoration, and long-term wellness rather than temporary symptom relief.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Doctor Section - Enhanced with better visual hierarchy */}
      <section className="w-full bg-gradient-to-b from-white to-[#F0F7FF] py-28">
        <div className="container mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2
              className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Our Chiropractor & Founder
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent mx-auto" />
          </div>

          {/* Content Card - Enhanced with shadow and hover effect */}
          <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-[0_20px_60px_rgba(43,181,177,0.3)] transition-all duration-500">
            <div className="flex flex-col lg:flex-row items-stretch">
              {/* Left: Doctor Image with overlay gradient */}
              <div className="lg:w-[380px] flex-shrink-0 relative overflow-hidden group">
                <img
                  src="/home/doctor.jpg"
                  alt="Dr. Omkar Mulik, Chiropractor and Physiotherapist at Mermveda Healthcare"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2351]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Right: Doctor Info with enhanced typography */}
              <div className="flex-1 p-10 lg:p-12">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2BB5B1] to-[#0A2351] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3
                      className="text-3xl font-bold text-[#0A2351] mb-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Dr. Omkar Mulik
                    </h3>
                    <p className="text-[#2BB5B1] font-semibold text-lg">
                      Internationally Certified Chiropractor & Sports Medicine Specialist
                    </p>
                  </div>
                </div>

                {/* Intro Paragraph */}
                <p className="text-[#0A2351]/85 text-lg leading-relaxed mb-6 border-l-4 border-[#2BB5B1] pl-6">
                  With over 15 years of clinical experience, Dr. Omkar Mulik holds an MSc in Physiotherapy from Ackermann College, Sweden, advanced certifications in chiropractic and osteopathic manual practice from Japan, and FIFA sports medicine credentials. He specializes in non-surgical spinal rehabilitation, sports injury recovery, and functional movement restoration.
                </p>

                {/* Credentials in a styled box */}
                <div className="bg-[#F0F7FF] rounded-2xl p-6 border-l-4 border-[#2BB5B1]">
                  <h4 className="font-bold text-[#0A2351] mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[#2BB5B1]" />
                    Certifications & Expertise
                  </h4>
                  <div className="max-h-[180px] overflow-y-auto pr-2 text-[#0A2351]/75 text-base leading-relaxed custom-scrollbar">
                    MSc Physiotherapy (Sweden), DOMP (Japan), UK-certified chiropractic practitioner, FIFA sports medicine certified, dry needling specialist, advanced osteopathic manual therapy, Pilates instructor, yoga therapy practitioner. Expertise includes spinal decompression, joint mobilization, trigger-point therapy, shockwave and laser rehabilitation, and evidence-based movement restoration techniques.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Enhanced grid with better hover effects */}
      <section className="w-full bg-white py-28">
        <div className="container mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Advanced Treatment Services
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent mx-auto mb-6" />
            <p className="text-[#0A2351]/80 max-w-3xl mx-auto text-xl leading-relaxed">
              Evidence-based, non-surgical therapies combining chiropractic, physiotherapy, and modern rehabilitation techniques for pain relief and mobility restoration.
            </p>
          </div>

          {/* Services Grid with stagger animation */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Chiropractic Adjustment',
                image: '/home/Chiropractic.jpg',
                description: 'Precision spinal adjustments to correct vertebral misalignment, relieve nerve pressure, and restore proper biomechanical function.',
              },
              {
                title: 'Trigger Point Dry Needling',
                image: '/home/dry_needling.jpg',
                description: 'Advanced dry needling therapy for releasing muscle trigger points, reducing tension, and improving functional mobility and pain relief.',
              },
              {
                title: 'Shockwave Therapy',
                image: '/home/Shockwave_Therapy.jpg',
                description: 'High-energy acoustic wave therapy that stimulates natural healing, reduces chronic pain, and accelerates recovery from sports injuries.',
              },
              {
                title: 'Therapeutic Laser Treatment',
                image: '/home/Laser_Therapy.jpg',
                description: 'Non-invasive photobiomodulation therapy that accelerates tissue repair, reduces inflammation, and promotes faster functional recovery.',
              },
              {
                title: 'Postural Correction & Core Stabilization',
                image: '/home/Posture_Correction_Therapy.jpg',
                description: 'Customized exercises and spinal alignments to improve posture, prevent strain injury, and promote long-term spinal health and stability.',
              },
              {
                title: 'Cox Spinal Decompression',
                image: '/home/American_Cox_Table.jpg',
                description: 'Specialized spinal decompression technique for disc herniations, stenosis, and chronic lower back and leg pain relief.',
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#2BB5B1]/20 border border-[#0A2351]/5"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-56 w-full overflow-hidden bg-[#F0F7FF]">
                  <img
                    src={service.image}
                    alt={`${service.title} at Mermveda Healthcare`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2351]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="p-7">
                  <h3 className="text-[#0A2351] font-bold mb-3 text-xl group-hover:text-[#2BB5B1] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#0A2351]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* View All Treatments CTA - Enhanced */}
          <div className="mt-20 text-center">
            <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#F0F7FF] to-white rounded-3xl p-10 shadow-lg border border-[#2BB5B1]/20">
              <p className="text-[#0A2351]/85 text-xl mb-8 leading-relaxed">
                We provide comprehensive chiropractic and physiotherapy treatments tailored to individual health needs and conditions. Explore our complete treatment offerings for back pain, neck pain, sciatica, sports injuries, and more.
              </p>

              <Button
                onClick={() => onNavigate('treatments')}
                className="bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white px-12 py-7 text-lg shadow-2xl hover:shadow-[#2BB5B1]/50 transition-all duration-300 hover:scale-105 font-semibold"
              >
                View All Treatments
                <span className="ml-2">→</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Specialists Section - Enhanced cards */}
      <section className="w-full bg-gradient-to-b from-[#F0F7FF] to-white py-28">
        <div className="container mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Expert Chiropractic & Rehabilitation Specialists
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent mx-auto mb-6" />
            <p className="text-xl text-[#0A2351]/75 max-w-3xl mx-auto leading-relaxed">
              Team of internationally certified professionals specializing in chiropractic care, sports medicine rehabilitation, and advanced pain management techniques.
            </p>
          </div>

          {/* Specialists Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Dr. Omkar Mulik',
                role: 'Chief Chiropractor & Physiotherapist',
                image: '/home/doctor.jpg',
                description: 'Specialist in spinal alignment, posture correction, sports injury rehabilitation, and non-surgical pain management.',
                hasImage: true,
              },
              {
                name: 'Senior Physiotherapist',
                role: 'Musculoskeletal Rehabilitation',
                description: 'Focused on movement restoration, chronic pain relief, and functional rehabilitation for daily and athletic needs.',
                hasImage: false,
              },
              {
                name: 'Sports Rehab Expert',
                role: 'Athletic Recovery & Injury Care',
                description: 'Advanced rehabilitation programs designed for sports injuries, performance recovery, and injury prevention.',
                hasImage: false,
              },
              {
                name: 'Rehabilitation Specialist',
                role: 'Pain Management & Mobility Care',
                description: 'Dedicated to long-term pain relief, joint mobility, and personalized rehabilitation programs.',
                hasImage: false,
              },
            ].map((specialist, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl border border-[#0A2351]/5"
              >
                {/* Image or placeholder */}
                <div className="relative h-80 bg-gradient-to-br from-[#F0F7FF] to-[#E0F0FF] overflow-hidden">
                  {specialist.hasImage ? (
                    <img
                      src={specialist.image}
                      alt={specialist.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Users className="w-24 h-24 text-[#2BB5B1]/30" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2351]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="p-7 text-center bg-white min-h-[220px] flex flex-col justify-center">
                  <h3 className="text-xl font-bold text-[#0A2351] mb-2">
                    {specialist.name}
                  </h3>
                  <p className="text-[#2BB5B1] text-sm font-semibold mb-4 uppercase tracking-wide">
                    {specialist.role}
                  </p>
                  <p className="text-[#0A2351]/75 text-sm leading-relaxed">
                    {specialist.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Enhanced with icons and gradients */}
      <section className="w-full bg-white py-28">
        <div className="container mx-auto px-6 md:px-12">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2
              className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Why Choose Mermveda for Non-Surgical Pain Relief
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent mx-auto mb-6" />
            <p className="text-xl text-[#0A2351]/75 max-w-4xl mx-auto leading-relaxed">
              We combine international expertise, advanced rehabilitation technologies, and personalized care to deliver proven results in pain relief and functional restoration.
            </p>
          </div>

          {/* Features Grid with icon badges */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Internationally Qualified Doctor',
                description: 'Advanced education in Chiropractic, Osteopathy, and Sports Medicine from globally recognized institutions.',
              },
              {
                icon: Target,
                title: 'Personalized Treatment Plans',
                description: 'Every patient receives an individualized plan focused on root-cause diagnosis and sustainable recovery.',
              },
              {
                icon: Star,
                title: 'Advanced Non-Surgical Care',
                description: 'Modern therapies including Shockwave, Laser, Dry Needling, Magneto Therapy, and Cox Table techniques.',
              },
              {
                icon: TrendingUp,
                title: 'Sports Rehabilitation Expertise',
                description: 'Trusted by athletes and active individuals for injury rehabilitation, recovery, and performance enhancement.',
              },
              {
                icon: Heart,
                title: 'Holistic & Drug-Free Approach',
                description: 'Combining chiropractic, physiotherapy, osteopathy, and yoga therapy for complete and natural healing.',
              },
              {
                icon: Shield,
                title: 'Comfortable & Ethical Care',
                description: 'Transparent consultation, calm clinical environment, and a patient-first treatment philosophy.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-[#F0F7FF] rounded-3xl p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl border border-[#0A2351]/10 hover:border-[#2BB5B1]"
              >
                {/* Icon badge */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#2BB5B1] to-[#0A2351] rounded-2xl flex items-center justify-center mb-5 group-hover:rotate-12 transition-transform duration-500 shadow-lg">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#0A2351] mb-4 group-hover:text-[#2BB5B1] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-[#0A2351]/75 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2BB5B1]/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* Video Section */}
<section className="w-full bg-gradient-to-b from-[#F0F7FF] to-white py-28">
  <div className="container mx-auto px-6 md:px-12">
    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Left Content */}
      <div className="lg:pr-8">
        <h2
          className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-6 leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Tour Our Advanced Clinical Facility
        </h2>

        <div className="space-y-6">
          <p className="text-xl text-[#0A2351]/85 leading-relaxed">
            Experience our modern, patient-centered clinic environment designed for comfortable, effective chiropractic and physiotherapy care. Our facilities feature state-of-the-art equipment and technology for optimal treatment outcomes.
          </p>

          <p className="text-lg text-[#0A2351]/75 leading-relaxed border-l-4 border-[#2BB5B1] pl-6">
            From specialized treatment rooms to advanced rehabilitation equipment like Cox Spinal Decompression Tables and Laser Therapy systems, every element is designed to provide safe, effective, and drug-free pain relief and functional recovery.
          </p>

          {/* Feature list */}
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            {[
              'Advanced Medical Equipment',
              'Specialized Treatment Rooms',
              'Clinical Hygiene Standards',
              'Expert Clinical Team',
              'Comfortable Patient Environment',
              'Modern Rehabilitation Facility'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#2BB5B1] flex-shrink-0" />
                <span className="text-[#0A2351]/80 font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video (Simple & Stable Version) */}
      <div className="flex justify-center">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black aspect-[9/16] max-w-sm w-full">

          <video
            src="/videos/clinic-intro.mp4"
            controls
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-contain"
          />

          {/* Optional overlay text */}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent p-4 pointer-events-none">
            <p className="text-white text-sm font-medium">
            </p>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>

      <style >{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes zoom {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.1);
          }
        }

        @keyframes expandWidth {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }

        @keyframes scrollIndicator {
          0%, 100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(8px);
            opacity: 0.5;
          }
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: #F0F7FF;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #2BB5B1;
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #0A2351;
        }
      `}</style>
    </>
  );
}