import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { About } from "./components/About";
import { Collection } from "./components/Collection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Process } from "./components/Process";
import { BulkOrderForm } from "./components/BulkOrderForm";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { MobileFloatingBar } from "./components/MobileFloatingBar";

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Jost', sans-serif",
        background: "#FAF6EF",
        minHeight: "100vh",
        /* Extra padding at bottom for mobile floating bar */
        paddingBottom: 0,
      }}
    >
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Collection />
      <WhyChooseUs />
      <Process />
      <BulkOrderForm />
      <Testimonials />
      <Contact />
      <Footer />
      <MobileFloatingBar />

      {/* Extra space on mobile for floating bar */}
      <div className="md:hidden" style={{ height: 52 }} />
    </div>
  );
}