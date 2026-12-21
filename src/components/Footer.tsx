import type { Profile } from "@/models";
import { CopyEmail } from "./CopyEmail";
export function Footer({ profile, fr }: { profile: Profile; fr: boolean }) {
  const links = profile.socials;
  const phone = links.find((s) => s.url.startsWith("tel:"))?.url.slice(4);
  const email = links
    .find((s) => s.url.startsWith("mailto:"))
    ?.url.slice(7)
    .split("?")[0];
  return (
    <footer id="contact" className="bg-[#441520] text-[#fffaf2]">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <p className="font-mono text-xs tracking-widest uppercase">Contact</p>
        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {fr ? "Parlons de votre projet." : "Let’s talk about your project."}
        </h2>
        <p className="mt-3 text-sm text-[#f0dcd9]">
          {fr
            ? "Disponible pour un poste en développement logiciel."
            : "Open to software engineering roles."}
        </p>
        {email && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a className="text-lg font-bold" href={"mailto:" + email}>
              {email}
            </a>
            <CopyEmail email={email} fr={fr} />
          </div>
        )}
        <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
          {phone && (
            <>
              <a href={"tel:" + phone}>{phone}</a>
              <a
                href={"https://wa.me/" + phone.replace(/\D/g, "")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ↗
              </a>
            </>
          )}
          {links
            .filter((l) => l.url.startsWith("https:"))
            .map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ))}
        </div>
        <div className="mt-10 flex justify-between border-t border-white/25 pt-5 text-xs">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top">{fr ? "Haut de page" : "Back to top"} ↑</a>
        </div>
      </div>
    </footer>
  );
}
