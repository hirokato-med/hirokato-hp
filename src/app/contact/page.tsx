import type { Metadata } from 'next';
import { Footer, Header } from '@/components/Chrome';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = { title: 'お問い合わせ' };

export default function ContactPage() {
  return (
    <>
      <Header alt="/en/contact/" />
      <main className="wrap page contact-page">
        <span className="chap-en">CONTACT</span>
        <h1 className="cp-h">お問い合わせ</h1>
        <p className="cp-lead">新規事業・講演・取材・執筆・顧問など、お仕事のご相談をお受けしています。下のフォームからお送りください。</p>
        <ContactForm />
        <p className="cp-note">いただいた内容は、ご連絡のためだけに使います。内容によっては、お返事までにお時間をいただくことや、お受けできないことがあります。</p>
      </main>
      <Footer />
    </>
  );
}
