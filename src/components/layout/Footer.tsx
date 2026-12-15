import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { KhejriMark } from "@/components/brand/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { CookieSettingsButton } from "@/components/analytics/ConsentBanner";
import { TrackedContactLink } from "@/components/ui/TrackedContactLink";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { DevNote } from "@/components/ui/DevNote";
import { contactConfig, telHref } from "@/config/contact";
import { footerNav, siteConfig } from "@/config/site";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "text-ivory/80 transition-colors hover:text-white";

export function Footer() {
  const { social } = contactConfig;
  const popularDestinations = destinations.slice(0, 6);
  const popularPackages = packages.filter((p) => p.featured).slice(0, 5);

  return (
    <footer className="on-dark bg-forest text-ivory print:hidden">
      <div className="container-site pt-20 pb-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Khejri Journeys — home">
              <KhejriMark className="h-11 w-11 text-sage" />
              <span className="font-display text-3xl font-semibold">Khejri Journeys</span>
            </Link>
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-sage italic">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-sm text-[0.9375rem] text-ivory/80">
              A Jaipur-based travel agency creating private, personalised journeys through Rajasthan and India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <WhatsAppButton variant="light" size="sm" label="WhatsApp us" fallback="hide" />
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:bg-ivory hover:text-forest">
                  <InstagramIcon className="h-[18px] w-[18px]" />
                  <span className="sr-only">Instagram (opens in a new tab)</span>
                </a>
              )}
              {social.facebook && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:bg-ivory hover:text-forest">
                  <FacebookIcon className="h-[18px] w-[18px]" />
                  <span className="sr-only">Facebook (opens in a new tab)</span>
                </a>
              )}
            </div>
            {!social.instagram && !social.facebook && <DevNote className="mt-4">Social links hidden — set NEXT_PUBLIC_INSTAGRAM_URL / NEXT_PUBLIC_FACEBOOK_URL.</DevNote>}
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h2 className="font-sans text-[0.8125rem] font-semibold tracking-[0.04em] text-sage">Explore</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {[...footerNav.explore, ...footerNav.company].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-[0.8125rem] font-semibold tracking-[0.04em] text-sage">Destinations</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {popularDestinations.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`} className={linkClass}>
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-[0.8125rem] font-semibold tracking-[0.04em] text-sage">Journeys</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {popularPackages.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/packages/${p.slug}`} className={linkClass}>
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[0.8125rem] font-semibold tracking-[0.04em] text-sage">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.9375rem]">
              <li className="flex gap-3 text-ivory/85">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <address className="not-italic">
                  {contactConfig.streetAddress && (
                    <>
                      {contactConfig.streetAddress}
                      <br />
                    </>
                  )}
                  Jaipur, Rajasthan, India
                </address>
              </li>
              {contactConfig.phone && (
                <li className="flex gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <TrackedContactLink kind="phone" href={telHref(contactConfig.phone)} className={linkClass}>
                    {contactConfig.phone}
                  </TrackedContactLink>
                </li>
              )}
              {contactConfig.email && (
                <li className="flex gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <TrackedContactLink kind="email" href={`mailto:${contactConfig.email}`} className={`${linkClass} break-all`}>
                    {contactConfig.email}
                  </TrackedContactLink>
                </li>
              )}
            </ul>
            {(!contactConfig.phone || !contactConfig.email) && <DevNote className="mt-4">Phone/email hidden until configured.</DevNote>}
            <Link href="/plan-your-trip" className="mt-8 inline-flex border-b border-sage/60 pb-1 font-display text-xl text-ivory transition-colors hover:border-ivory">
              Start planning your journey →
            </Link>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ivory/15 pt-8 text-[0.8125rem] text-ivory/70 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className="transition-colors hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
