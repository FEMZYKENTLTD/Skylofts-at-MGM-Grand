import { Hero } from '../components/home/Hero';
import { Introduction } from '../components/home/Introduction';
import { LoftPreview } from '../components/home/LoftPreview';
import { ServiceBand } from '../components/home/ServiceBand';
import { LocationSplit } from '../components/home/LocationSplit';
import { Recognition } from '../components/home/Recognition';
import { ClosingCta } from '../components/home/ClosingCta';

export default function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <LoftPreview />
      <ServiceBand />
      <LocationSplit />
      <Recognition />
      <ClosingCta />
    </>
  );
}
