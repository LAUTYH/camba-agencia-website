import { HeroInicio } from "@/components/sections/HeroInicio";
import { ContactModalProvider } from "@/components/ui/ContactDialog";

export default function Home() {
  return (
    <ContactModalProvider>
      <main>
        <HeroInicio />
      </main>
    </ContactModalProvider>
  );
}
