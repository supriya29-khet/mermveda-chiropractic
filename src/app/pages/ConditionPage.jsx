import { useNavigate, useParams } from "react-router-dom";
import Seo from '@/app/components/Seo';
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion";
import { AlertCircle } from "lucide-react";

export function ConditionPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const conditionData = {
    'back-pain': {
      name: 'Back Pain',
      subtitle: 'Comprehensive Lower Back Pain Treatment',
      description: 'Lower back pain is one of the most common conditions we treat. Whether caused by disc herniation, muscle strain, or postural issues, our specialized approach targets the root cause for lasting relief.',
      symptoms: ['Chronic lower back ache', 'Sharp pain when bending or lifting', 'Radiating pain to legs', 'Morning stiffness', 'Limited mobility'],
      treatments: [{
        name: 'Spinal Decompression Table',
        description: 'Non-surgical treatment that creates negative pressure in discs, allowing herniated material to retract and promoting healing.'
      }, {
        name: 'Manual Adjustments',
        description: 'Precision chiropractic techniques to realign vertebrae and restore proper spinal mechanics.'
      }, {
        name: 'Stabilization Therapy',
        description: 'Core strengthening and rehabilitation exercises to prevent recurrence.'
      }],
      homeExercises: ['Pelvic tilts (2 sets of 10 reps)', 'Cat-cow stretches (3 sets of 8 reps)', 'Bird dog exercise (2 sets of 10 each side)']
    },
    'neck-pain': {
      name: 'Neck Pain',
      subtitle: 'Cervical Pain & Nerve Compression Relief',
      description: 'Neck pain and cervical issues can significantly impact daily life. Our comprehensive approach addresses nerve compression, muscle tension, and alignment issues.',
      symptoms: ['Persistent neck stiffness', 'Headaches and migraines', 'Shoulder blade pain', 'Tingling in arms or fingers', 'Reduced range of motion'],
      treatments: [{
        name: 'Cervical Decompression',
        description: 'Gentle traction to relieve pressure on cervical nerves and discs.'
      }, {
        name: 'Soft Tissue Therapy',
        description: 'Targeted muscle release techniques to reduce tension and improve mobility.'
      }, {
        name: 'Postural Correction',
        description: 'Ergonomic guidance and exercises to maintain proper cervical alignment.'
      }],
      homeExercises: ['Chin tucks (3 sets of 10 reps)', 'Neck rotations (2 sets of 8 each direction)', 'Shoulder blade squeezes (2 sets of 12 reps)']
    },
    'sciatica': {
      name: 'Sciatica',
      subtitle: 'Non-Surgical Sciatic Nerve Treatment',
      description: 'Sciatica involves pain radiating along the sciatic nerve from the lower back through the legs. Our targeted treatments provide relief without surgery.',
      symptoms: ['Shooting pain down one leg', 'Numbness or tingling in leg or foot', 'Weakness in affected leg', 'Pain worsens when sitting', 'Burning sensation in lower back'],
      treatments: [{
        name: 'Spinal Decompression',
        description: 'Reduces pressure on the sciatic nerve by creating space between vertebrae.'
      }, {
        name: 'Nerve Flossing Techniques',
        description: 'Specialized movements to improve nerve mobility and reduce irritation.'
      }, {
        name: 'Piriformis Release',
        description: 'Targeting the piriformis muscle that can compress the sciatic nerve.'
      }],
      homeExercises: ['Knee to chest stretch (hold 30 seconds each side)', 'Piriformis stretch (hold 30 seconds each side)', 'Sciatic nerve glide (10 reps each side)']
    },
    'frozen-shoulder': {
      name: 'Frozen Shoulder',
      subtitle: 'Shoulder Mobility Restoration',
      description: 'Frozen shoulder (adhesive capsulitis) causes pain and stiffness that restricts movement. Our treatment restores range of motion and reduces inflammation.',
      symptoms: ['Severe shoulder stiffness', 'Progressive loss of motion', 'Pain that worsens at night', 'Difficulty reaching overhead', 'Limited ability to rotate arm'],
      treatments: [{
        name: 'Joint Mobilization',
        description: 'Gentle manipulation to restore normal joint mechanics and break up adhesions.'
      }, {
        name: 'Dry Needling',
        description: 'UK-certified technique to release trigger points and improve circulation.'
      }, {
        name: 'Progressive Stretching',
        description: 'Customized stretching protocol to gradually restore full range of motion.'
      }],
      homeExercises: ['Pendulum swings (2 minutes, 3 times daily)', 'Wall walks (3 sets of 10 reps)', 'Cross-body shoulder stretch (hold 30 seconds)']
    },
    'knee-pain': {
      name: 'Knee Pain',
      subtitle: 'Arthritis & Sports Injury Treatment',
      description: 'Knee pain from arthritis, sports injuries, or wear-and-tear can limit mobility. Our comprehensive approach addresses both acute injuries and chronic conditions.',
      symptoms: ['Pain when climbing stairs', 'Swelling and inflammation', 'Clicking or grinding sounds', 'Instability or buckling', 'Reduced flexibility'],
      treatments: [{
        name: 'Joint Mobilization',
        description: 'Restoring proper knee alignment and mechanics to reduce stress on cartilage.'
      }, {
        name: 'Muscle Strengthening',
        description: 'Targeted exercises to strengthen supporting muscles and improve stability.'
      }, {
        name: 'Gait Analysis',
        description: 'Assessing walking patterns to identify and correct biomechanical issues.'
      }],
      homeExercises: ['Quad sets (3 sets of 15 reps)', 'Straight leg raises (3 sets of 10 reps)', 'Hamstring curls (2 sets of 12 reps)']
    },
    'posture': {
      name: 'Posture Issues',
      subtitle: 'Postural Correction & Alignment',
      description: 'Poor posture leads to chronic pain and dysfunction. Our approach corrects imbalances and retrains your body for optimal alignment.',
      symptoms: ['Rounded shoulders', 'Forward head position', 'Chronic fatigue', 'Uneven hips or shoulders', 'Difficulty standing straight'],
      treatments: [{
        name: 'Digital Posture Analysis',
        description: 'Advanced scanning to identify specific postural deviations and imbalances.'
      }, {
        name: 'Corrective Adjustments',
        description: 'Targeted spinal and extremity adjustments to restore proper alignment.'
      }, {
        name: 'Muscle Re-education',
        description: 'Teaching proper movement patterns and strengthening weak postural muscles.'
      }],
      homeExercises: ['Wall angels (3 sets of 10 reps)', 'Planks (hold 30-60 seconds)', 'Hip flexor stretches (hold 30 seconds each side)']
    }
  };
  const condition = conditionData[id] || conditionData['back-pain'];

  const faqs = [
    {
      question: 'Will the treatment hurt?',
      answer: 'Our treatments are generally very comfortable. Most patients report feeling relief during and after sessions. Any adjustment discomfort is minimal and brief, followed by immediate improvement in mobility and pain reduction.'
    }, {
      question: 'How many sessions will I need?',
      answer: 'Treatment duration varies based on condition severity and individual response. Most patients see significant improvement within 6-12 sessions. We provide a detailed treatment plan after your initial assessment.'
    }, {
      question: 'What is the cost of treatment?',
      answer: 'Treatment costs vary based on the specific protocol required. We offer transparent pricing and payment plans. Insurance coverage may be available. Contact us for a personalized cost estimate.'
    }, {
      question: 'Can I combine this with other treatments?',
      answer: 'Our approach complements most other treatments. We work collaboratively with other healthcare providers when needed. Always inform us of any other treatments you\'re receiving.'
    }
  ];

  return (
    <>
      <Seo
        title={`${condition.name} Treatment | Expert Care | Mermveda Healthcare`}
        description={`Expert treatment for ${condition.name}. Learn symptoms, home exercises, and clinical treatment approaches. Mermveda Healthcare specializes in pain relief and functional restoration.`}
        image="/images/og-image.jpg"
        type="article"
        keywords={`${condition.name} treatment, ${condition.name} relief, chiropractic care, physiotherapy, Pune`}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* HERO SECTION */}
          <div className="text-center mb-16">
            <span className="inline-block mb-4 px-4 py-2 text-sm font-semibold rounded-full bg-[#F0F7FF] text-[#2BB5B1]">
              Condition Treatment Guide
            </span>

            <h1
              className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {condition.name}
            </h1>

            <p className="text-xl text-[#0A2351]/80 max-w-3xl mx-auto leading-relaxed">
              Comprehensive guide to understanding and treating {condition.name} with evidence-based approaches
            </p>
          </div>

          {/* UNDERSTANDING SECTION */}
          <section className="mb-24">
            <h2 className="text-4xl font-bold text-[#0A2351] mb-8">
              Understanding {condition.name}
            </h2>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-xl font-bold text-[#0A2351] mb-6">Common Symptoms</h3>
                <ul className="space-y-3">
                  {condition.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-[#0A2351]/85 text-lg">{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Card className="p-8 border-2 border-[#0A2351]/10 bg-[#F0F7FF]">
                <h3 className="text-xl font-bold text-[#0A2351] mb-4">Why It Happens</h3>
                <p className="text-[#0A2351]/85 leading-relaxed text-lg">
                  {condition.description}
                </p>
              </Card>
            </div>
          </section>

          {/* TREATMENT APPROACHES SECTION */}
          <section className="mb-24">
            <h2 className="text-4xl font-bold text-[#0A2351] mb-8">
              How We Treat {condition.name}
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {condition.treatments.map((treatment, index) => (
                <Card
                  key={index}
                  className="p-6 border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#2BB5B1] text-white flex items-center justify-center font-bold text-lg">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-bold text-[#0A2351]">{treatment.name}</h3>
                  </div>
                  <p className="text-[#0A2351]/80">{treatment.description}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* HOME EXERCISES SECTION */}
          <section className="mb-24 bg-gradient-to-r from-[#F0F7FF] to-white p-12 rounded-3xl border-2 border-[#0A2351]/10">
            <h2 className="text-4xl font-bold text-[#0A2351] mb-8">
              Home Exercises for {condition.name}
            </h2>

            <div className="space-y-6">
              {condition.homeExercises.map((exercise, index) => (
                <Card key={index} className="p-6 border-2 border-[#0A2351]/10 bg-white">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#2BB5B1] text-white flex items-center justify-center font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[#0A2351] text-lg">{exercise}</h3>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-8 p-6 bg-white rounded-xl border-l-4 border-[#2BB5B1]">
              <p className="text-[#0A2351]/85 text-lg">
                <span className="font-bold">Pro Tip:</span> Consistency is key to recovery. Perform these exercises daily as prescribed for best results. If any exercise causes increased pain, stop and consult your healthcare provider.
              </p>
            </div>
          </section>

          {/* FAQ SECTION */}
          <section className="mb-24">
            <h2 className="text-4xl font-bold text-[#0A2351] mb-8">
              Frequently Asked Questions
            </h2>

            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-2 border-[#0A2351]/10 rounded-lg px-4">
                  <AccordionTrigger className="text-lg font-semibold text-[#0A2351] hover:text-[#2BB5B1]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#0A2351]/85 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* CTA SECTION */}
          <section className="py-12 bg-gradient-to-r from-[#0A2351] to-[#1a3d5c] rounded-3xl text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Find Relief?</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our specialists to discuss your {condition.name} treatment options.
            </p>
            <Button
              onClick={() => navigate("/clinics")}
              className="bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white px-8 py-6 text-lg font-semibold"
            >
              Book Your Consultation
              <span className="ml-2">→</span>
            </Button>
          </section>

        </div>
      </section>
    </>
  );
}