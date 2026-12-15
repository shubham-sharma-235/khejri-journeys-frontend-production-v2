import Link from "next/link";
import { KhejriMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ivory pt-28 pb-20">
      <div className="container-site max-w-2xl text-center">
        <KhejriMark className="mx-auto h-14 w-14 text-olive" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="mt-4 font-display text-5xl text-forest sm:text-6xl">This path leads into the desert.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-stone">The page you&rsquo;re looking for may have moved. Let&rsquo;s find your way back.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/packages" variant="secondary">
            Browse journeys
          </ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.9375rem]">
          {[
            ["Destinations", "/destinations"],
            ["Experiences", "/experiences"],
            ["Plan Your Trip", "/plan-your-trip"],
            ["Contact", "/contact"],
          ].map(([l, h]) => (
            <li key={h}>
              <Link href={h} className="text-olive underline-offset-4 hover:underline">
                {l}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
