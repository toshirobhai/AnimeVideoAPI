import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Epic Anime Battle"
      thumbnail="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1920&h=1080&fit=crop"
      quality="4K"
      duration={180}
      onPlay={() => console.log('Play hero video')}
    />
  );
}
