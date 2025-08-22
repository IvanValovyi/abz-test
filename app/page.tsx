import WelcomeBlock from "./components/Welcome";
import ContactUs from "./components/ContactUs";
import RandomPhotos from "./components/RandomPhotos";
import GoodbyeBlock from "./components/Goodbye";

export default function HomePage() {
  return (
    <main className="container mx-auto flex flex-col gap-8 md:gap-16">
      <WelcomeBlock />
      <RandomPhotos />
      <ContactUs />
      <GoodbyeBlock />
    </main>
  );
}
