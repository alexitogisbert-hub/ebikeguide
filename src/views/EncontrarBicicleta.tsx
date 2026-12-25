import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { EncontrarBicicletaQuiz } from "@/components/EncontrarBicicletaQuiz";
import { pageMetadata } from "@/lib/seo";
import { i18n, type Lang } from "@/lib/i18n";

export function metadata(lang: Lang) {
  const { t } = i18n(lang);
  return pageMetadata({
    lang,
    title: t("Encuentra tu bicicleta eléctrica ideal", "Find your ideal e-bike"),
    description: t("Responde 7 preguntas rápidas sobre tu uso, terreno y presupuesto y te recomendamos las e-bikes de nuestro catálogo que mejor encajan.", "Answer 7 quick questions about your use, terrain and budget, and we will recommend the e-bikes in our catalogue that suit you best."),
    path: "/encontrar-bicicleta/",
  });
}

export function EncontrarBicicleta({ lang }: { lang: Lang }) {
  const { t } = i18n(lang);
  return (
    <>
      <Header />
      <main>
        <PageHeader
          eyebrow={t("Quiz · 7 preguntas", "Quiz · 7 questions")}
          title={t("Encuentra tu bicicleta eléctrica ideal", "Find your ideal e-bike")}
          intro={t("Sin registro ni datos personales: solo 7 preguntas sobre cómo vas a usarla.", "No sign-up and no personal data: just 7 questions about how you will use it.")}
        />
        <div className="mx-auto max-w-[1280px] px-5 pb-10 sm:px-8 sm:pb-16">
          <EncontrarBicicletaQuiz />
        </div>
      </main>
      <Footer />
    </>
  );
}
