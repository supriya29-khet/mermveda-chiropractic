 'use client';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Seo from '@/app/components/Seo';
import { Star, CheckCircle, TrendingUp, Users, Award } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';


export function PatientSuccessPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [condition, setCondition] = useState('');
  const [rating, setRating] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: 'gautam rathwani',
      age: 23,
      condition: 'Back Pain',
      category: 'sports-injury',
      rating: 5,
      quote: 'I developed severe shoulder pain due to playing cricket and could not lift my arm properly for 6 months. After regular treatment, the pain is completely cleared and my shoulder movement is normal again.',
      duration: '5 sessions',
      verified: true,
      video: 'videos/gautom.mp4'
    },
    {
      id: 2,
      name: 'Hanna',
      age: 25,
      condition: 'Frozen Shoulder',
      category: 'back-pain',
      rating: 4,
      quote: 'Because of long working hours, I had continuous back and shoulder pain for 6 months. After treatment, all pain is cleared and I feel comfortable during work.',
      duration: '12 sessions',
      verified: true,
      video: 'videos/hanna.mp4'
    },
    {
      id: 3,
      name: 'Bhushan',
      age: 28,
      condition: 'Sciatica',
      category: 'back-pain',
      rating: 5,
      quote: 'Sitting for long hours with a laptop caused back pain for 6 months. After therapy, my back pain is completely gone and my posture has improved.',
      duration: '10 sessions',
      verified: true,
      video: 'videos/bhushan1.mp4'
    },
    {
      id: 4,
      name: 'jeyash patil',
      age: 28,
      condition: 'Neck Pain',
      category: 'back-pain',
      rating: 5,
      quote: 'I was suffering from leg pain for 6 months which made walking difficult. After treatment, the pain is fully cleared and I can walk comfortably.',
      duration: '6 sessions',
      verified: true,
      video: 'videos/jayesh-patil.mp4'
    },
    {
      id: 5,
      name: 'raosaheb joshi',
      age: 43,
      condition: 'Sports Injury',
      category: 'back-pain',
      rating: 5,
      quote: 'Working as a JCB operator caused severe back pain for nearly 2 years. With proper treatment, the pain is completely relieved and I can work without discomfort.',
      duration: '15 sessions',
      verified: true,
      video: 'videos/JCB-uncle.mp4'
    },
    {
      id: 6,
      name: 'Pranali',
      age: 24,
      condition: 'Knee Pain',
      category: '',
      rating: 5,
      quote: 'Due to my job, I had back and shoulder pain for almost 1.5 years. After treatment, the pain is totally cleared and my daily routine is much easier.',
      duration: '6 sessions',
      verified: true,
      video: 'videos/pranali.mp4'
    },{
    id: 7,
    name: 'Ritesh',
    age: 26,
    condition: 'Lower Back Pain',
    category: 'back-pain',
    rating: 5,
    quote:
      'Long hours of desk work caused back and shoulder pain for 6 months. After treatment, the pain is gone and I feel relaxed while sitting and working.',
    duration: '5 sessions',
    verified: true,
    video: '/videos/ritesh.mp4'
  },
  {
    id: 8,
    name: 'Shital Pawar',
    age: 36,
    condition: 'Posture Correction',
    category: 'post-surgery',
    rating: 4,
    quote:
      'I was suffering from full body pain for nearly 5 years. After treatment, my body feels light and pain-free, and my energy levels have improved.',
    duration: '7 sessions',
    verified: true,
    video: '/videos/shital-pawar.mp4'
  },
  {
    id: 9,
    name: 'Satish Holkar',
    age: 38,
    condition: 'Slip Disc',
    category: 'back-pain',
    rating: 4,
    quote:
      'I had back, shoulder, hand, and neck pain for almost 2 years. After proper treatment, all pain is cleared and my movement is smooth and painless.',
    duration: '12 sessions',
    verified: true,
    video: '/videos/satish-holkar.mp4'
  }
  ];

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log('Feedback submitted:', { name, condition, rating, message });
      // API call here
    } catch (error) {
      alert('Server error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Patient Success Stories & Testimonials | Treatment Results | Mermveda Healthcare"
        description="Read real patient success stories and testimonials from Mermveda Healthcare. See how our expert treatments helped patients achieve pain relief and recovery."
        image="/images/og-image.jpg"
        type="website"
        keywords="patient testimonials, success stories, patient reviews, treatment results, recovery stories, patient feedback, Pune chiropractic"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          {/* HERO SECTION */}
          <div className="text-center mb-16">
            <h1
              className="text-5xl md:text-6xl font-bold text-[#0A2351] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Patient Success Stories
            </h1>
            
            <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-[#2BB5B1] to-transparent mx-auto mb-6"></div>
            
            <p className="text-xl text-[#0A2351]/80 max-w-3xl mx-auto leading-relaxed">
              Real recovery stories from patients who achieved pain relief and restored their quality of life through our expert treatments.
            </p>

            <div className="flex items-center justify-center gap-2 mt-6 text-[#2BB5B1] font-semibold">
              <CheckCircle className="w-5 h-5" />
              <span>Verified Patient Reviews</span>
            </div>
          </div>

          {/* TESTIMONIALS GRID */}
          <section className="mb-24">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial) => (
                <Card
                  key={testimonial.id}
                  className="p-6 border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all flex flex-col"
                >
                  {/* VIDEO */}
                  <div className="mb-6 aspect-video bg-black rounded-lg overflow-hidden">
                    <video
                      controls
                      preload="metadata"
                      controlsList="nodownload"
                      title={`Patient testimonial from ${testimonial.name} - ${testimonial.condition}`}
                      className="w-full h-full object-contain"
                    >
                      <source src={testimonial.video} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                  </div>

                  {/* RATING */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < testimonial.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  {/* QUOTE */}
                  <p className="text-[#0A2351]/80 italic mb-4 flex-grow leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* PATIENT INFO */}
                  <div className="space-y-2 pt-4 border-t border-[#0A2351]/10">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0A2351]">{testimonial.name}</span>
                      <CheckCircle className="w-4 h-4 text-[#2BB5B1]" />
                    </div>
                    <p className="text-sm text-[#0A2351]/70">
                      Age: {testimonial.age} • {testimonial.condition}
                    </p>
                    <p className="text-sm font-semibold text-[#2BB5B1]">
                      {testimonial.duration}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* STATISTICS SECTION */}
          <section className="mb-24 bg-gradient-to-r from-[#F0F7FF] to-white p-12 rounded-3xl border-2 border-[#0A2351]/10">
            <h2 className="text-4xl font-bold text-[#0A2351] mb-12 text-center">
              Our Treatment Impact
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: TrendingUp, label: "Success Rate", value: "98%", desc: "Patient improvement" },
                { icon: Users, label: "Patients Treated", value: "500+", desc: "In 15+ years" },
                { icon: Star, label: "Avg Rating", value: "4.8★", desc: "From verified patients" },
                { icon: CheckCircle, label: "Successful Sessions", value: "10K+", desc: "Sessions completed" },
              ].map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <Card key={index} className="p-6 text-center border-2 border-[#0A2351]/10">
                    <IconComponent className="w-8 h-8 text-[#2BB5B1] mx-auto mb-4" />
                    <p className="text-3xl font-bold text-[#0A2351] mb-2">{stat.value}</p>
                    <p className="text-sm font-semibold text-[#0A2351]/70">{stat.label}</p>
                    <p className="text-xs text-[#0A2351]/60">{stat.desc}</p>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* FEEDBACK FORM SECTION */}
          <section className="mb-24">
            <h2 className="text-4xl font-bold text-[#0A2351] mb-8 text-center">
              Share Your Success Story
            </h2>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* LEFT: WHY SHARE SECTION */}
              <div>
                <Card className="p-8 border-2 border-[#0A2351]/10 bg-[#F0F7FF]">
                  <h3 className="text-2xl font-bold text-[#0A2351] mb-6">
                    Why Share Your Experience?
                  </h3>

                  <ul className="space-y-4 mb-8">
                    {[
                      "Help others discover pain relief solutions",
                      "Inspire patients considering treatment",
                      "Share your transformation journey",
                      "Build community of health-conscious individuals",
                      "Recognized as verified patient",
                      "Contribute to healthcare awareness",
                    ].map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#2BB5B1] flex-shrink-0 mt-0.5" />
                        <span className="text-[#0A2351]/85">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-4">
                    {[
                      { value: "4.8★", label: "Average Rating" },
                      { value: "500+", label: "Success Stories" },
                      { value: "15+", label: "Years Experience" },
                    ].map((stat, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-lg border border-[#0A2351]/10">
                        <span className="text-[#0A2351]/70">{stat.label}</span>
                        <span className="text-xl font-bold text-[#2BB5B1]">{stat.value}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[#0A2351]/70 italic text-center mt-8">
                    "Your story can be the inspiration someone needs to take their first step toward healing."
                  </p>
                </Card>
              </div>

              {/* RIGHT: FORM SECTION */}
              <div>
                <Card className="p-8 border-2 border-[#0A2351]/10">
                  <form className="space-y-6" onSubmit={handleFeedbackSubmit}>
                    <div>
                      <Label htmlFor="name" className="text-[#0A2351] font-semibold mb-2 block">
                        Your Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter your name (optional)"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border-2 border-[#0A2351]/20 focus:border-[#2BB5B1]"
                      />
                    </div>

                    <div>
                      <Label htmlFor="condition" className="text-[#0A2351] font-semibold mb-2 block">
                        Condition Treated <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="condition"
                        placeholder="e.g., Back Pain, Neck Pain, Sciatica"
                        value={condition}
                        onChange={(e) => setCondition(e.target.value)}
                        required
                        className="border-2 border-[#0A2351]/20 focus:border-[#2BB5B1]"
                      />
                    </div>

                    <div>
                      <Label htmlFor="rating" className="text-[#0A2351] font-semibold mb-2 block">
                        Your Rating <span className="text-red-500">*</span>
                      </Label>
                      <select
                        id="rating"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        required
                        className="w-full px-4 py-2 border-2 border-[#0A2351]/20 rounded-md focus:border-[#2BB5B1] focus:outline-none"
                      >
                        <option value="">Select a rating</option>
                        <option value="5">5 Stars - Excellent</option>
                        <option value="4">4 Stars - Very Good</option>
                        <option value="3">3 Stars - Good</option>
                        <option value="2">2 Stars - Fair</option>
                        <option value="1">1 Star - Poor</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-[#0A2351] font-semibold mb-2 block">
                        Your Story <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Share your recovery journey and how treatment helped you..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={6}
                        className="border-2 border-[#0A2351]/20 focus:border-[#2BB5B1] resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={loading || !condition || !rating || !message}
                      className="w-full bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white py-3 font-semibold disabled:opacity-50"
                    >
                      {loading ? "Submitting..." : "Submit Your Story"}
                      {!loading && <span className="ml-2">→</span>}
                    </Button>

                    <p className="text-xs text-[#0A2351]/60 text-center">
                      Your feedback will be reviewed before publishing to our website.
                    </p>
                  </form>
                </Card>
              </div>
            </div>
          </section>

        </div>
      </section>
    </>
  );
}
