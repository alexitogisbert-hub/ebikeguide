import Link from "next/link";
import type { ReactNode } from "react";
import { EBG_DATA } from "@/data/ebg-data";

/**
 * Textos largos en inglés (sobre nosotros y páginas legales). La versión en español está en la
 * vista de cada página: si cambias una, cambia la otra.
 */

const NOMBRE = EBG_DATA.meta.nombre;
const EMAIL = "alexgisbertsalminen@gmail.com";

function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold">{titulo}</h2>
      {children}
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-mut">{children}</p>;
}

function Enlace({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="underline hover:text-acc-d">
      {children}
    </Link>
  );
}

function Codigo({ children }: { children: ReactNode }) {
  return <code className="rounded bg-surf px-1.5 py-0.5">{children}</code>;
}

function Email() {
  return (
    <a href={`mailto:${EMAIL}`} className="font-medium text-ink underline hover:text-acc-d">
      {EMAIL}
    </a>
  );
}

const PILARES = [
  { emoji: "🔋", titulo: "Real range", texto: "So you know how many kilometres you can ride without getting stranded." },
  { emoji: "⚡", titulo: "Power and torque (Nm)", texto: "We assess the real strength for climbing steep hills." },
  { emoji: "🪶", titulo: "Weight", texto: "Crucial if you have to carry the bike upstairs or take it on public transport." },
  { emoji: "💶", titulo: "Value for money", texto: "We mark down unjustified high prices and reward real bargains." },
];

export function SobreNosotrosEn() {
  return (
    <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink">
      <section>
        <p>
          Welcome to eBikeGuide. We know that buying an electric bike is a big investment. Today there are hundreds of
          models, specifications that are hard to understand and prices that change all the time.
        </p>
        <p className="mt-4">
          That is why we created eBikeGuide: to be your co-pilot in this decision. Our mission is simple:{" "}
          <strong className="font-semibold text-ink">
            to help you find the right e-bike for your needs, at the best possible price and without the headaches.
          </strong>
        </p>
      </section>

      <Seccion titulo="Who we are and why you can trust us">
        <P>
          Behind eBikeGuide are people who love sustainable city travel, technology and cycling. We are not a physical
          shop trying to sell you leftover stock. We are a 100% independent project. Our goal is not to sell you the most
          expensive bike, but the one that suits you best. If you want something cheap to get to work, we will recommend
          the best budget option; if you want power for the mountains, we will show you the strongest bikes on the market.
        </P>
      </Seccion>

      <Seccion titulo="How do we review and score the bikes?">
        <P>
          Many comparisons online give scores by guesswork. We do not. We have developed{" "}
          <strong className="font-semibold text-ink">our own scoring algorithm</strong>, which judges each bike fairly and
          strictly according to its category.
        </P>
        <p className="mt-3 text-mut">
          We do not ask the same of a folding bike (where we reward lightness and portability) as of an electric mountain
          bike (where motor power is vital). In every review we assess four key points:
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {PILARES.map((pilar) => (
            <li key={pilar.titulo} className="flex items-start gap-3 rounded-2xl border border-line p-4">
              <span className="text-xl" aria-hidden="true">
                {pilar.emoji}
              </span>
              <div>
                <p className="font-semibold text-ink">{pilar.titulo}</p>
                <p className="mt-0.5 text-sm text-mut">{pilar.texto}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-mut">
          See the full weights for each category on our{" "}
          <Link href="/en/metodologia/" className="font-semibold text-acc-d hover:text-ink">
            methodology page
          </Link>
          .
        </p>
      </Seccion>

      <Seccion titulo="Full transparency (how we are funded)">
        <P>
          We believe honesty is the basis of any recommendation. To keep eBikeGuide running, up to date and free of
          annoying banner ads, we take part in the Amazon affiliate programme.
        </P>
        <p className="mt-3 text-mut">
          What does that mean? If you decide to buy a bike through our buy buttons, the shop pays us a small commission.{" "}
          <strong className="font-semibold text-ink">This has absolutely no extra cost for you.</strong> You pay exactly
          the same price (or even less, if we find a deal), and you help us pay for the servers and keep working on the
          site.
        </p>
        <p className="mt-3 text-sm text-mut">
          More details in our{" "}
          <Link href="/en/aviso-legal/" className="font-semibold text-acc-d hover:text-ink">
            legal notice
          </Link>
          .
        </p>
      </Seccion>

      <Seccion titulo="Any questions? Let's talk">
        <P>
          If you have read our comparisons and still are not sure which electric bike to buy, do not worry. We are here to
          help. Tell us your budget and how you will use the bike, and we will give you our honest recommendation.
        </P>
        <p className="mt-3 text-mut">
          Write to us at{" "}
          <a href={`mailto:${EMAIL}`} className="font-bold text-acc-d hover:underline">
            {EMAIL}
          </a>{" "}
          and we will reply as soon as we can.
        </p>
      </Seccion>
    </div>
  );
}

export function AvisoLegalEn() {
  return (
    <>
      <div className="mb-8 rounded-2xl border border-line bg-surf p-5 text-sm text-mut">
        The bikes on {NOMBRE} are real models on sale. Their specifications come from information published by
        manufacturers and shops, not from our own tests, and prices are indicative: the valid price is always the one shown
        by the shop.
      </div>
      <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink">
        <Seccion titulo="Ownership">
          <P>
            {NOMBRE} ({EBG_DATA.meta.dominio}) is an independent electric bike comparison site. Contact: <Email />.
          </P>
        </Seccion>
        <Seccion titulo="Purpose of the site">
          <P>
            We compare the specifications, prices and scores of electric bikes from different brands and shops to help you
            choose. We do not sell bikes directly: each page links to the shops where you can buy them.
          </P>
        </Seccion>
        <Seccion titulo="Relationship with brands and shops">
          <P>
            We earn commission from shops when you buy through our links, never from brands. No brand or shop can pay for a
            higher score: the calculation always uses the same table of weights, which is public in{" "}
            <Enlace href="/en/metodologia/">our methodology</Enlace>.
          </P>
        </Seccion>
        <Seccion titulo="Affiliate links">
          <P>
            Some links to shops are affiliate links: if you buy through them, we may receive a commission at no extra cost
            to you. These links are technically marked with <Codigo>rel=&quot;sponsored nofollow&quot;</Codigo>, as Google
            and the affiliate programmes themselves recommend, and this is applied automatically to every link of this type
            on the site.
          </P>
        </Seccion>
        <Seccion titulo="Intellectual property">
          <P>
            The design, editorial texts and code of this site belong to {NOMBRE}. The names, logos and images of the brands
            and bikes mentioned belong to their respective owners and are used only for information and comparison.
          </P>
        </Seccion>
        <Seccion titulo="Limitation of liability">
          <P>
            Shops and manufacturers may change prices, availability and specifications without notice. Always check the
            final price and conditions on the shop&apos;s website before buying.
          </P>
        </Seccion>
      </div>
    </>
  );
}

export function PrivacidadEn() {
  return (
    <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink">
      <Seccion titulo="In short">
        <P>
          You do not need an account to use {NOMBRE}. Your favourites are saved only in your own browser, not on a server of
          ours. We use Google Analytics to measure visits only if you accept it in the cookie notice; if you reject it, it
          is not loaded. We do not use advertising cookies.
        </P>
      </Seccion>
      <Seccion titulo="What we store">
        <ul className="mt-2 flex flex-col gap-2 text-mut">
          <li>
            <span className="font-medium text-ink">Favourites</span> — the bikes you mark with the heart are saved in your
            browser&apos;s local storage (<Codigo>localStorage</Codigo>). They never reach our servers and are never shared
            with third parties.
          </li>
          <li>
            <span className="font-medium text-ink">Cookie and language preferences</span> — if you close the cookie notice
            or change the language, we also save that choice in your browser so we do not have to ask again.
          </li>
          <li>
            <span className="font-medium text-ink">Analytics</span> — only if you press “Accept”, Google Analytics sets its
            cookies and collects usage data, such as the pages you visit or whether you press a buy button. Google processes
            that data. You can find the details in the <Enlace href="/en/cookies/">cookie policy</Enlace>.
          </li>
        </ul>
      </Seccion>
      <Seccion titulo="Links to third parties">
        <P>
          When you follow a link to a shop or manufacturer (including{" "}
          <Enlace href="/en/aviso-legal/">affiliate links</Enlace>), you leave {NOMBRE} and the privacy and cookie policy of
          that site applies. We do not control it.
        </P>
      </Seccion>
      <Seccion titulo="Your rights">
        <P>
          As we do not collect identifiable personal data on our own servers, there is no profile of yours to request,
          correct or delete: clearing the site data in your browser settings is enough to remove your saved favourites and
          preferences. If you accepted analytics and want to withdraw your permission, clearing that data also removes the
          Google Analytics cookies, and the notice will ask you again. If we add user accounts in the future, we will update
          this page before turning them on.
        </P>
      </Seccion>
      <Seccion titulo="Contact">
        <P>
          For any question about privacy, write to us at <Email />.
        </P>
      </Seccion>
    </div>
  );
}

const STORAGE_ROWS = [
  {
    nombre: "ebg:favoritos",
    tipo: "localStorage (not a cookie)",
    finalidad: "Remember which bikes you have marked as favourites in this browser.",
    duracion: "Until you clear the site data or remove the favourites yourself.",
  },
  {
    nombre: "ebg:cookies-consent",
    tipo: "localStorage (not a cookie)",
    finalidad: "Remember your choice in this notice (accept or reject) so we do not show it on every visit.",
    duracion: "Until you clear the site data.",
  },
  {
    nombre: "ebg:idioma",
    tipo: "localStorage (not a cookie)",
    finalidad: "Remember the language you chose (English or Spanish).",
    duracion: "Until you clear the site data.",
  },
  {
    nombre: "_ga, _ga_*",
    tipo: "Analytics cookie (Google Analytics)",
    finalidad:
      "Measure visits and which pages are read most, in aggregate. They are only set if you press “Accept” in the cookie notice.",
    duracion: "Up to 2 years (managed by Google).",
  },
];

export function CookiesEn() {
  return (
    <div className="flex flex-col gap-8 text-[15px] leading-relaxed text-ink">
      <Seccion titulo="The main points">
        <P>
          {NOMBRE} uses Google Analytics to see how many people visit the site and which pages work best, but only if you
          accept the cookie notice; if you reject it, it is not installed. Apart from that, all we keep in your browser is
          local storage (<Codigo>localStorage</Codigo>), which is technically not a cookie, but we explain it here anyway
          for transparency. We do not use advertising cookies.
        </P>
      </Seccion>
      <Seccion titulo="What we store">
        <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[520px] border-collapse text-left text-sm">
            <thead className="bg-surf text-xs font-semibold uppercase tracking-wide text-mut">
              <tr>
                <th className="px-4 py-3">Key</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">What for</th>
                <th className="px-4 py-3">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {STORAGE_ROWS.map((row) => (
                <tr key={row.nombre}>
                  <td className="px-4 py-3 font-mono text-xs text-ink">{row.nombre}</td>
                  <td className="px-4 py-3 text-mut">{row.tipo}</td>
                  <td className="px-4 py-3 text-mut">{row.finalidad}</td>
                  <td className="px-4 py-3 text-mut">{row.duracion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Seccion>
      <Seccion titulo="Third-party cookies">
        <P>
          When you follow an <Enlace href="/en/aviso-legal/">affiliate link</Enlace> to a shop, that shop may set its own
          cookies under its own policy, outside our control.
        </P>
      </Seccion>
      <Seccion titulo="How to delete it">
        <P>
          You can delete your saved favourites and preferences at any time by clearing the site data in your browser
          settings (usually under “Settings → Privacy → Site data”).
        </P>
      </Seccion>
    </div>
  );
}
