import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Toolbar } from "@/components/Toolbar";
import { Categories } from "@/components/Categories";
import { QuizAndAutonomy } from "@/components/QuizAndAutonomy";
import { FeaturedDeals } from "@/components/FeaturedDeals";
import { GuidesAndTrust } from "@/components/GuidesAndTrust";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { FAQ_GENERAL } from "@/lib/seoContent";
import { FAQ_GENERAL_EN } from "@/lib/seoContent.en";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t, data } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Mejores bicicletas eléctricas calidad-precio (2026)", "Best-Value Electric Bikes of 2026, Compared"),
    description:
      t(`Comparamos autonomía, motor, peso y batería de ${data.bikes.length} bicicletas eléctricas para encontrar las de mejor relación calidad-precio en España. Puntuaciones con datos reales, no marketing.`, `We compare the range, motor, weight and battery of ${data.bikes.length} electric bikes to find the best value for money in Spain. Scores based on real data, not marketing.`),
    path: "/",
  });
}

export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Toolbar />
        <Categories />
        <QuizAndAutonomy />
        <FeaturedDeals />
        <GuidesAndTrust />
        <FaqSection items={lang === "en" ? FAQ_GENERAL_EN : FAQ_GENERAL} />
      </main>
      <Footer />
    </>
  );
}
