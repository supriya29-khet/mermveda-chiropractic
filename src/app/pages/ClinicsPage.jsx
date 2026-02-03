import { useState } from 'react';
import Seo from '@/app/components/Seo';
import { MapPin, Clock, Phone, Calendar, CheckCircle } from 'lucide-react';
import { Card } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';

export function ClinicsPage() {
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [problem, setProblem] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const branches = [
    {
      id: 'bhekrai-nagar',
      name: 'Bhekrai Nagar Clinic',
      address: 'Shop No. 5, Bhekrai Nagar, Pune - 411014',
      area: 'Bhekrai Nagar',
      coordinates: 'near Paud Road',
      hours: '11:00 AM - 9:00 PM',
      phone: '9595989374',
      daysOpen: 'Monday - Sunday',
    },
    {
      id: 'gadital',
      name: 'Gadital Clinic',
      address: 'Lane No. 3, Gadital, Pune - 411028',
      area: 'Gadital',
      coordinates: 'Viman Nagar area',
      hours: '9:30 AM - 8:00 PM',
      phone: '9595989374',
      daysOpen: 'Monday - Sunday',
    },
    {
      id: 'shewalewadi',
      name: 'Shewalewadi Clinic',
      address: 'Shewalewadi, Hadapsar, Pune - 411028',
      area: 'Hadapsar',
      coordinates: 'South Pune',
      hours: 'By Appointment',
      phone: '9595989374',
      daysOpen: 'Tuesday, Thursday, Saturday',
    },
  ];

  const problems = [
    'Back Pain',
    'Neck Pain',
    'Sciatica',
    'Frozen Shoulder',
    'Knee Pain',
    'Posture Issues',
    'Sports Injury',
    'Other',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('fullName', fullName);
    formData.append('address', address);
    formData.append('phone', phone);
    formData.append('selectedBranch', selectedBranch);
    formData.append('problem', problem);
    formData.append('date', date);
    formData.append('time', time);

    try {
      const response = await fetch('http://localhost/clinic-backend/submit-appointment.php', {
        method: 'POST',
        body: formData,
      });

      const result = await response.text();
      alert(result);

      setFullName('');
      setAddress('');
      setPhone('');
      setSelectedBranch('');
      setProblem('');
      setDate('');
      setTime('');
    } catch (error) {
      console.error('Error submitting appointment:', error);
      alert('Something went wrong. Please try again later.');
    }
  };

  return (
    <>
      <Seo
        title="Visit Our Clinics in Pune | Book Appointment | Mermveda Healthcare"
        description="Visit Mermveda Healthcare clinics across Pune - Bhekrai Nagar, Gadital, and Shewalewadi. Convenient locations for physiotherapy and chiropractic care. Book your appointment online today."
        image="/images/og-image.jpg"
        type="website"
        keywords="chiropractic clinic Pune, physiotherapy center Pune, Bhekrai Nagar clinic, Gadital clinic, Shewalewadi clinic, appointment booking, spinal care clinic, pain relief treatment"
      />

      <div className="min-h-screen bg-[#F0F7FF]">
      
      {/* HEADER SECTION */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#E6F0FA] to-[#D7E4F5] overflow-hidden mb-16">
        <div className="absolute -top-10 -left-10 w-72 h-72 bg-[#2BB5B1]/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-10 w-96 h-96 bg-[#0A2351]/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>

        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <h1
            className="text-4xl md:text-5xl font-bold text-[#0A2351] mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Visit Our Clinics in Pune
          </h1>
          <p className="text-xl text-[#0A2351]/70 leading-relaxed">
            Choose from our 3 conveniently located clinics across Pune for physiotherapy, chiropractic care, and non-surgical pain relief treatment. Select your preferred location and book your appointment.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 pb-24">

        {/* LEFT: CLINIC LOCATIONS */}
        <div>
          <h2 className="text-3xl font-bold text-[#0A2351] mb-8">Our Clinic Locations</h2>
          <div className="space-y-6 max-h-[80vh] overflow-y-auto pr-4">
            {branches.map((branch) => (
              <Card
                key={branch.id}
                className={`p-6 border-2 cursor-pointer transition-all ${selectedBranch === branch.id
                  ? 'border-[#2BB5B1] bg-white shadow-lg'
                  : 'border-gray-200 hover:border-[#2BB5B1]/50'
                  }`}
                onClick={() => setSelectedBranch(branch.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedBranch(branch.id);
                  }
                }}
              >
                <h3 className="text-2xl font-bold text-[#0A2351] mb-4">{branch.name}</h3>

                <div className="space-y-3 mb-4">
                  <div className="flex gap-3 items-start">
                    <MapPin className="w-5 h-5 text-[#2BB5B1] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#0A2351]">{branch.address}</p>
                      <p className="text-sm text-[#0A2351]/70">{branch.area} • {branch.coordinates}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-center">
                    <Clock className="w-5 h-5 text-[#2BB5B1] flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-[#0A2351]">{branch.hours}</p>
                      <p className="text-sm text-[#0A2351]/70">{branch.daysOpen}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-center">
                    <Phone className="w-5 h-5 text-[#2BB5B1] flex-shrink-0" />
                    <a href={`tel:${branch.phone}`} className="font-semibold text-[#2BB5B1] hover:underline">
                      {branch.phone}
                    </a>
                  </div>
                </div>

                <div className="mt-4 aspect-video rounded overflow-hidden border border-gray-200">
                  <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      branch.address
                    )}&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    title={`Map of ${branch.name}`}
                  />
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* RIGHT: BOOKING FORM */}
        <div className="sticky top-20 h-fit">
          <div className="space-y-6">
            {/* FORM CARD */}
            <Card className="p-8 bg-white">
              <h2 className="text-2xl font-bold text-[#0A2351] mb-6">Book Your Appointment</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div>
                  <Label htmlFor="fullName" className="font-semibold">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2"
                    required
                  />
                </div>

                {/* Address */}
                <div>
                  <Label htmlFor="address" className="font-semibold">Address</Label>
                  <Input
                    id="address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter your address"
                    className="mt-2"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="font-semibold">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your 10-digit phone number"
                    className="mt-2"
                    required
                  />
                </div>

                {/* Clinic Selection */}
                <div>
                  <Label htmlFor="clinic" className="font-semibold">Select Clinic</Label>
                  <Select value={selectedBranch} onValueChange={setSelectedBranch}>
                    <SelectTrigger id="clinic" className="mt-2">
                      <SelectValue placeholder="Choose clinic location" />
                    </SelectTrigger>
                    <SelectContent>
                      {branches.map((b) => (
                        <SelectItem key={b.id} value={b.id}>
                          {b.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Problem */}
                <div>
                  <Label htmlFor="problem" className="font-semibold">What brings you here?</Label>
                  <Select value={problem} onValueChange={setProblem}>
                    <SelectTrigger id="problem" className="mt-2">
                      <SelectValue placeholder="Select your condition" />
                    </SelectTrigger>
                    <SelectContent>
                      {problems.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date" className="font-semibold">Preferred Date</Label>
                    <Input 
                      id="date"
                      type="date" 
                      value={date} 
                      onChange={(e) => setDate(e.target.value)} 
                      className="mt-2"
                      required 
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className="font-semibold">Preferred Time</Label>
                    <Input 
                      id="time"
                      type="time" 
                      value={time} 
                      onChange={(e) => setTime(e.target.value)} 
                      className="mt-2"
                      required 
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full mt-6 bg-[#2BB5B1] hover:bg-[#2BB5B1]/90 text-white py-6 text-lg font-semibold"
                >
                  Confirm Appointment
                </Button>
              </form>
            </Card>

            {/* CONTACT CARD */}
            <Card className="p-6 bg-[#F0F7FF] border-2 border-[#2BB5B1]">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#2BB5B1] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-lg text-[#0A2351] mb-3">Need Help?</h3>
                  <p className="text-sm text-[#0A2351]/80 mb-3">
                    Contact our clinic assistant for appointment inquiries or questions:
                  </p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-[#0A2351]/70 mb-1">Phone</p>
                      <a href="tel:9595989374" className="text-[#2BB5B1] font-semibold hover:underline text-lg">
                        9595989374
                      </a>
                    </div>
                    <div>
                      <p className="text-xs text-[#0A2351]/70 mb-1">Email</p>
                      <a href="mailto:appointments@mermveda.com" className="text-[#2BB5B1] font-semibold hover:underline">
                        appointments@mermveda.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-16 bg-white border-t-2 border-[#2BB5B1]/20">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A2351] text-center mb-12">
            Why Choose Mermveda Healthcare
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Multiple Convenient Locations',
                description: 'Clinics across Bhekrai Nagar, Gadital, and Shewalewadi for easy access'
              },
              {
                title: 'Extended Operating Hours',
                description: 'Open 7 days a week with flexible morning and evening appointments'
              },
              {
                title: 'Expert Specialists',
                description: 'Internationally trained doctors providing personalized treatment'
              },
              {
                title: 'Modern Facilities',
                description: 'State-of-the-art equipment for advanced chiropractic and physiotherapy care'
              },
              {
                title: 'Online Appointment Booking',
                description: 'Quick and easy online scheduling with instant confirmation'
              },
              {
                title: 'Comprehensive Care',
                description: 'Complete treatment plans from assessment through rehabilitation'
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-2 border-[#0A2351]/10 hover:border-[#2BB5B1] transition-all">
                <div className="w-10 h-10 rounded-full bg-[#2BB5B1]/20 flex items-center justify-center text-[#2BB5B1] font-bold mb-4">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-[#0A2351] text-lg mb-2">{item.title}</h3>
                <p className="text-[#0A2351]/75">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      </div>
    </>
  );
}
