import { useNavigate } from 'react-router-dom';
import Seo from '@/app/components/Seo';
import { machinesData } from "@/app/data/machinesData";
import { ProcessSection } from "@/app/pages/ProcessSection";
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

export function TreatmentsPage() {
  const navigate = useNavigate();

  const onNavigate = (path) => navigate(`/${path}`);

  return (
    <>
      <Seo
        title="Advanced Physiotherapy & Chiropractic Treatments | Mermveda Healthcare"
        description="Explore our comprehensive physiotherapy and chiropractic treatments. From spinal decompression to laser therapy, dry needling, shockwave therapy, and manual adjustments for pain relief and rehabilitation."
        image="/images/og-image.jpg"
        type="website"
        keywords="physiotherapy treatments Pune, chiropractic treatment, spinal decompression, laser therapy, dry needling, shockwave therapy, pain relief, rehabilitation therapy, non-surgical treatment"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

        {/* PAGE HEADER */}
        <div className="mb-16 text-center">
          <h1 
            className="text-4xl md:text-5xl font-bold text-[#0A2351] mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Advanced Treatment Therapies
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent mx-auto mb-6" />
          <p className="text-xl text-[#0A2351]/70 max-w-3xl mx-auto leading-relaxed">
            Evidence-based physiotherapy and chiropractic treatments using advanced technologies for pain relief, spinal rehabilitation, and functional restoration.
          </p>
        </div>

        {/* TREATMENTS GRID */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-16">
          {machinesData.map((item) => (
            <Card
              key={item.slug}
              className="group overflow-hidden border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all duration-300 hover:shadow-2xl flex flex-col"
            >
              {/* IMAGE SECTION */}
              <div className="h-56 bg-[#F0F7FF] flex items-center justify-center p-4 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} - Advanced physiotherapy treatment at Mermveda Healthcare`}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* CONTENT SECTION */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-[#0A2351] mb-3">{item.title}</h3>

                <p className="text-sm text-[#0A2351]/75 mb-6 leading-relaxed flex-grow">
                  {item.shortDesc}
                </p>

                <p className="text-xs text-[#0A2351]/60 mb-6 font-semibold">
                  <span className="text-[#2BB5B1]">Session Duration:</span> {item.session}
                </p>

                {/* VIEW DETAILS BUTTON */}
                <Button
                  onClick={() => onNavigate(`treatments/${item.slug}`)}
                  className="mt-auto bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white font-semibold"
                >
                  View Details & Benefits
                  <span className="ml-2">→</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* TREATMENT PROCESS SECTION */}
        <ProcessSection />

        </div>
      </section>
    </>
  );
}
