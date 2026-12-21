import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Container, Eyebrow, ButtonLink } from '@/components/ui';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] flex items-center pt-24 pb-16">
        <Container>
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-[1.1]">Page not found</h1>
          <p className="mt-5 text-lg text-text-muted leading-relaxed max-w-xl">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">Go Home</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Contact Us</ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
