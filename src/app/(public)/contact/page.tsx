import { ContactForm } from '@/components/contact/ContactForm';
import { MapPin, Phone, Mail } from 'lucide-react';
import { getSiteSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const s = await getSiteSettings();
  const address = s.address || 'Naa Gamni Fuel Station, Same Within Radio Fumbisi, P.O. Box 3, Builsa South, Upper East, Ghana';
  const phone = s.contact_phone || '020 666 1039 | 0244 382 695';
  const email = s.contact_email || 'info@birdsghana.org';

  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Contact Us</h1>
          <p className="text-lg text-gray-700">We&apos;d love to hear from you.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-birds-green-dark mb-6">Get in Touch</h2>
            <div className="space-y-4 mb-8">
              <div className="flex gap-4">
                <MapPin className="text-birds-green shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-gray-600">{address}</div>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-birds-green shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-gray-600">{phone}</div>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="text-birds-green shrink-0" size={24} />
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-gray-600">{email}</div>
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
