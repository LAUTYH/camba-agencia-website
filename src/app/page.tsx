import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { HeroInicio } from "@/components/sections/HeroInicio";
import { ContactModalProvider } from "@/components/ui/ContactDialog";

export default function Home() {
  return (
    <LanguageProvider>
      <ContactModalProvider>
        <main>
          <HeroInicio />
        </main>
      </ContactModalProvider>
    </LanguageProvider>
  );
}
