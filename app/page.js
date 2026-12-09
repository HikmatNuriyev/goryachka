import Hero from "@/components/Hero";
import Venue from "@/components/Venue";
import Footer from "@/components/Footer";
import Booking from "@/components/Booking";
import Passport from "@/components/Passport";
import { venues } from "@/data/venues";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        {venues.map((v, i) => (
          <Venue key={v.id} venue={v} flip={i % 2 === 1} />
        ))}
        <Booking />
        <Passport />
      </main>
      <Footer />
    </>
  );
}
