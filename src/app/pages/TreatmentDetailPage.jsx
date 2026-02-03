import { useNavigate, useParams } from 'react-router-dom';
import Seo from '@/app/components/Seo';
import { machinesData } from "@/app/data/machinesData";
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { CheckCircle, Play } from 'lucide-react';

export default function TreatmentDetailPage() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const treatment = machinesData.find((m) => m.slug === slug);
  
  const onNavigate = (path) => navigate(`/${path}`);

  if (!treatment) {
    return (
      <section className="py-24 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-[#0A2351] mb-4">Treatment Not Found</h1>
          <p className="text-lg text-[#0A2351]/70 mb-8">
            The treatment you're looking for doesn't exist or has been moved.
          </p>
          <Button
            onClick={() => navigate("/treatments")}
            className="bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white"
          >
            Back to All Treatments
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <Seo
        title={`${treatment.title} Treatment | Advanced Chiropractic Care | Mermveda Healthcare`}
        description={`${treatment.shortDesc} Learn how ${treatment.title} can help relieve pain and restore function. Evidence-based treatment approach at Mermveda Healthcare.`}
        image={treatment.image}
        type="article"
        keywords={`${treatment.title}, ${treatment.title} treatment, physiotherapy, chiropractic, pain relief, Pune`}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">

        {/* HERO SECTION */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          {/* TEXT CONTENT */}
          <div>
            <span className="inline-block mb-4 px-4 py-2 text-sm font-semibold rounded-full bg-[#F0F7FF] text-[#2BB5B1]">
              Advanced Therapy
            </span>

            <h1 
              className="text-4xl md:text-5xl font-bold text-[#0A2351] mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {treatment.title}
            </h1>

            <p className="text-lg text-[#0A2351]/80 leading-relaxed mb-8">
              {treatment.whatIs}
            </p>

            <div className="flex gap-4 flex-wrap">
              <Button
                onClick={() => onNavigate('clinics')}
                className="bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white px-8 py-6 text-lg font-semibold"
              >
                Book Your Session
                <span className="ml-2">→</span>
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate("/treatments")}
                className="px-8 py-6 text-lg font-semibold border-[#0A2351]/20"
              >
                Back to Treatments
              </Button>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative rounded-3xl bg-[#F0F7FF] shadow-xl overflow-hidden aspect-square">
            <img
              src={treatment.image}
              alt={`${treatment.title} therapy session at Mermveda Healthcare`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* HOW IT WORKS SECTION */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351] mb-8">
            How {treatment.title} Works
          </h2>

          <div className="space-y-4">
            {treatment.howItWorks.map((step, index) => (
              <Card
                key={index}
                className="p-6 border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all"
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#2BB5B1] text-white flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-[#0A2351]/85 leading-relaxed text-lg">{step}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CONDITIONS TREATED SECTION */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351] mb-8">
            Conditions {treatment.title} Treats
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {treatment.conditions.map((condition, index) => (
              <Card
                key={index}
                className="p-4 border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#2BB5B1] flex-shrink-0 mt-0.5" />
                  <span className="text-[#0A2351]/85 font-semibold">{condition}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* KEY BENEFITS SECTION */}
        <section className="mb-24 bg-gradient-to-r from-[#F0F7FF] to-white p-12 rounded-3xl border-2 border-[#0A2351]/10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351] mb-8">
            Key Benefits of {treatment.title}
          </h2>

          <ul className="grid sm:grid-cols-2 gap-6">
            {treatment.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="text-2xl text-[#2BB5B1] font-bold">✓</span>
                <span className="text-[#0A2351]/85 text-lg">{benefit}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* SESSION DETAILS SECTION */}
        <section className="mb-24">
          <Card className="p-8 border-2 border-[#2BB5B1] bg-gradient-to-r from-[#F0F7FF] to-white">
            <h3 className="text-2xl font-bold text-[#0A2351] mb-4">Session Details & Duration</h3>
            <p className="text-lg text-[#0A2351]/85 leading-relaxed">
              {treatment.session}
            </p>
          </Card>
        </section>

        {/* VIDEO SECTION */}
        {treatment.video && (
          <section className="mb-24">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351] mb-8 text-center">
              <Play className="inline-block w-8 h-8 mr-2 text-[#2BB5B1]" />
              Watch {treatment.title} in Action
            </h2>

            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden bg-black shadow-2xl aspect-video">
              <video
                controls
                preload="metadata"
                poster={treatment.image}
                controlsList="nodownload"
                title={`${treatment.title} therapy demonstration video`}
                className="w-full h-full object-contain"
              >
                <source src={treatment.video} type="video/mp4" />
                Your browser does not support video playback.
              </video>
            </div>
            <p className="text-center text-[#0A2351]/70 text-sm mt-4">
              Video demonstration of {treatment.title} treatment technique and benefits
            </p>
          </section>
        )}

        {/* CTA SECTION */}
        <section className="py-12 bg-gradient-to-r from-[#0A2351] to-[#1a3d5c] rounded-3xl text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start {treatment.title}?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule your first session with our specialists and experience the benefits of this advanced therapy.
          </p>
          <Button
            onClick={() => onNavigate('clinics')}
            className="bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white px-8 py-6 text-lg font-semibold"
          >
            Book Your Session Now
            <span className="ml-2">→</span>
          </Button>
        </section>

      </div>
      </section>
    </>
  );
}
