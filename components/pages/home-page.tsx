import Link from "next/link";
import { ArrowDown, ArrowUpRight, Building2, Globe2, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { HeroMediaSlider } from "@/components/hero-media-slider";
import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cmsCityToSiteCity, cmsProjectToSiteProject } from "@/lib/cms-model";
import { getPublicCmsCities, getPublicCmsFeaturedProjects } from "@/lib/firebase/public-data";
import { cities, getCity, projects } from "@/lib/site-data";
import { getCopy, getLocalizedCity, getLocalizedProject, getWhatsAppUrl, localePath, type Locale } from "@/lib/i18n";

const featuredSlugs = ["golden-village", "park-sul", "bonanza", "aeroporto", "live", "vila-bela"];
const cityOrder = new Map(cities.map((city, index) => [city.slug, index]));

const heroSlides = [
  { name: "Golden Village", location: "Uberlândia", video: "/media/hero-golden-village.mp4", poster: "/media/golden-village.webp" },
  { name: "Park Sul", location: "Uberlândia", video: "/media/hero-park-sul.mp4", poster: "/media/park-sul.webp" },
  { name: "Residencial Bonanza", location: "Araguari", video: "/media/hero-bonanza.mp4", poster: "/media/bonanza.webp" },
];

const groupCompanies = [
  { name: "T.D.R. Urbanismo", logo: "/media/group/tdr-urbanismo.webp", tone: "dark" },
  { name: "Estância da Tilápia", logo: "/media/group/estancia-tilapia.webp", tone: "dark" },
  { name: "Victoria Gabi", logo: "/media/group/victoria-gabi.webp", tone: "dark" },
  { name: "Newton Fonseca", logo: "/media/group/newton-fonseca.webp", tone: "dark" },
  { name: "LiveShow Music", logo: "/media/group/liveshow-music.webp", tone: "dark" },
  { name: "Thomas", logo: "/media/group/thomas.webp", tone: "dark" },
  { name: "Dyllan", logo: "/media/group/dylan.webp", tone: "dark" },
  { name: "PlayShow Entretenimento", logo: "/media/group/play-show.webp", tone: "dark" },
  { name: "Pro-Tops Inc.", logo: "/media/group/protops-inc.webp", tone: "dark" },
  { name: "Forever Heaven Homes", logo: "/media/group/forever-heaven.webp", tone: "light" },
  { name: "Slab Supply", logo: "/media/group/slab-supply.webp", tone: "dark" },
  { name: "FMA Supply", logo: "/media/group/fma-supply.webp", tone: "light" },
  { name: "FMA Construction", logo: "/media/group/fma-construction.webp", tone: "dark" },
  { name: "Complete Kitchen & Bath", logo: "/media/group/complete-kitchen-bath.webp", tone: "dark" },
];

const groupSectionCopy: Record<Locale, { eyebrow: string; title: string; text: string }> = {
  pt: { eyebrow: "Empresas do grupo", title: "Um ecossistema que constrói, desenvolve e conecta oportunidades.", text: "Atuação integrada no Brasil e nos Estados Unidos." },
  en: { eyebrow: "Group companies", title: "An ecosystem that builds, develops and connects opportunities.", text: "Integrated operations in Brazil and the United States." },
  es: { eyebrow: "Empresas del grupo", title: "Un ecosistema que construye, desarrolla y conecta oportunidades.", text: "Operaciones integradas en Brasil y Estados Unidos." },
  fr: { eyebrow: "Entreprises du groupe", title: "Un écosystème qui construit, développe et relie les opportunités.", text: "Une présence intégrée au Brésil et aux États-Unis." },
  de: { eyebrow: "Unternehmen der Gruppe", title: "Ein Ökosystem, das Chancen baut, entwickelt und verbindet.", text: "Integrierte Aktivitäten in Brasilien und den USA." },
  zh: { eyebrow: "集团企业", title: "汇聚建设、开发与机遇的多元生态体系。", text: "业务覆盖巴西与美国。" },
};

export async function HomePage({ locale }: { locale: Locale }) {
  const copy = getCopy(locale);
  const groupCopy = groupSectionCopy[locale];
  const whatsappUrl = getWhatsAppUrl(locale);
  const [remoteCities, remoteFeatured] = await Promise.all([getPublicCmsCities(), getPublicCmsFeaturedProjects()]);
  const localizedCities = (remoteCities === undefined
    ? cities.map((city) => getLocalizedCity(city, locale))
    : remoteCities.map((city) => cmsCityToSiteCity(city, locale)))
    .sort((a, b) =>
      (cityOrder.get(a.slug) ?? Number.MAX_SAFE_INTEGER) -
      (cityOrder.get(b.slug) ?? Number.MAX_SAFE_INTEGER)
    );
  const featuredBySlug = new Map(
    projects.map((project) => [project.slug, getLocalizedProject(project, getCity(project.city)?.name ?? "", locale)] as const)
  );
  remoteFeatured?.forEach((project) => {
    const fallback = featuredBySlug.get(project.slug);
    const localizedProject = cmsProjectToSiteProject(project, localizedCities.find((city) => city.slug === project.citySlug)?.name ?? project.citySlug, locale);
    featuredBySlug.set(project.slug, {
      ...localizedProject,
      name: fallback?.name ?? localizedProject.name,
      label: fallback?.label ?? localizedProject.label,
      image: fallback?.image ?? localizedProject.image,
      gallery: fallback?.gallery ?? localizedProject.gallery,
    });
  });
  const featured = featuredSlugs
    .map((slug) => featuredBySlug.get(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <main>
      <section className="hero">
        <SiteHeader overlay locale={locale} currentPath="/" />
        <HeroMediaSlider slides={heroSlides} />
        <div className="hero-shade" />
        <div className="site-shell hero-content">
          <p className="eyebrow eyebrow-light">{copy.home.eyebrow}</p>
          <h1>{copy.home.title} <em>{copy.home.accent}</em></h1>
          <p className="hero-copy">{copy.home.heroCopy}</p>
          <div className="hero-actions">
            <Button asChild size="lg" className="button-red"><a href="#cidades">{copy.home.primary}</a></Button>
            <Button asChild size="lg" variant="outline" className="button-ghost-light"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> {copy.home.secondary}</a></Button>
          </div>
        </div>
        <a href="#cidades" className="scroll-cue" aria-label={copy.home.scroll}><ArrowDown aria-hidden="true" /></a>
        <div className="hero-stats">
          {copy.home.stats.slice(0, 3).map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section id="cidades" className="section section-cities">
        <div className="site-shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">{copy.home.citiesEyebrow}</p><h2>{copy.home.citiesTitle}</h2></div>
            <p>{copy.home.citiesText}</p>
          </div>
          <div className="city-grid">
            {localizedCities.map((city, index) => (
              <Link href={localePath(locale, `/${city.slug}`)} className="city-card" key={city.slug}>
                <img src={city.image} alt={`${copy.common.cityImage} ${city.name}`} loading={index === 0 ? "eager" : "lazy"} />
                <div className="city-shade" />
                <div className="city-content"><span>0{index + 1}</span><div><p>{locale === "pt" ? city.state : copy.common.state}</p><h3>{city.name}</h3></div><ArrowUpRight aria-hidden="true" /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-featured">
        <div className="site-shell">
          <div className="section-heading inline-heading">
            <div><p className="eyebrow">{copy.home.featuredEyebrow}</p><h2>{copy.home.featuredTitle}</h2></div>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">{copy.home.featuredCta} <ArrowUpRight aria-hidden="true" /></a>
          </div>
          <div className="projects-grid">{featured.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}</div>
        </div>
      </section>

      <section className="section group-section" aria-labelledby="group-companies-title">
        <div className="site-shell">
          <div className="group-heading">
            <div><p className="eyebrow">{groupCopy.eyebrow}</p><h2 id="group-companies-title">{groupCopy.title}</h2></div>
            <p>{groupCopy.text}</p>
          </div>
        </div>
        <div className="group-logos-marquee">
          <div className="group-logos-track">
            {[0, 1].map((copyIndex) => (
              <div className="group-logos-set" key={copyIndex} aria-hidden={copyIndex === 1 ? "true" : undefined}>
                {groupCompanies.map((company) => (
                  <div className="group-logo-card" data-tone={company.tone} key={`${copyIndex}-${company.name}`}>
                    <img src={company.logo} alt={copyIndex === 0 ? company.name : ""} loading="lazy" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="empresa" className="section story-section">
        <div className="site-shell story-grid">
          <div className="story-visual">
            <img src="/media/golden-village.webp" alt={`${copy.common.projectImage} Golden Village`} loading="lazy" />
            <div className="story-seal"><Building2 aria-hidden="true" /><span>{copy.home.seal.split("\n").map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</span></div>
          </div>
          <div className="story-copy">
            <p className="eyebrow">{copy.home.storyEyebrow}</p>
            <h2>{copy.home.storyTitle}</h2>
            <p>{copy.home.storyP1}</p>
            <p>{copy.home.storyP2}</p>
            <div className="story-links"><Link href={localePath(locale, "/uberlandia")}><MapPin aria-hidden="true" /> {copy.home.regional}</Link><Link href={localePath(locale, "/capital-partners")}><Globe2 aria-hidden="true" /> {copy.home.international}</Link></div>
          </div>
        </div>
      </section>

      <section className="capital-teaser">
        <div className="site-shell capital-teaser-grid">
          <div><img src="/media/logo-capital.png" alt="Pro-Tops Capital Partners" className="capital-logo" /><h2>{copy.home.capitalTitle}</h2></div>
          <div><p>{copy.home.capitalText}</p><Button asChild variant="outline" className="button-ghost-light"><Link href={localePath(locale, "/capital-partners")}>{copy.home.capitalCta} <ArrowUpRight aria-hidden="true" /></Link></Button></div>
        </div>
      </section>

      <section className="contact-band">
        <div className="site-shell contact-band-inner"><div><p className="eyebrow eyebrow-light">{copy.home.nextEyebrow}</p><h2>{copy.home.nextTitle}</h2></div><Button asChild size="lg" className="button-light"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> {copy.home.nextCta}</a></Button></div>
      </section>
      <FloatingWhatsApp locale={locale} href={whatsappUrl} />
      <SiteFooter locale={locale} />
    </main>
  );
}

