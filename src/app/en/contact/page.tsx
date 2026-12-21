import type { Metadata } from 'next';
import { Footer, Header } from '@/components/Chrome';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = { title: { absolute: 'Contact | Hiroaki Kato, MD, MBA' } };

export default function EnContactPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />
      <Header lang="en" alt="/contact/" />
      <main className="wrap page contact-page en">
        <span className="chap-en">CONTACT</span>
        <h1 className="cp-h">Contact</h1>
        <p className="cp-lead">We welcome inquiries about new business development, speaking, media interviews, writing and advisory roles. Please use the form below.</p>
        <ContactForm lang="en" />
        <p className="cp-note">Your information will be used only to respond to your inquiry. Depending on the request, it may take some time to reply, or we may not be able to accept it.</p>
      </main>
      <Footer lang="en" />
    </>
  );
}
