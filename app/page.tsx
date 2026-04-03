import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SupportForm from '@/components/SupportForm';
import Footer from '@/components/Footer';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <Hero />
        <SupportForm />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
