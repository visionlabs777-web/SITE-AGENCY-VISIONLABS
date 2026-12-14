import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Instagram, Menu, MessageCircle, X } from "lucide-react";
import { Link } from "wouter";
import { portfolioProjects, type PortfolioProject } from "@/lib/portfolio";
import { useI18n } from "@/contexts/I18nContext";

const WHATSAPP = "https://wa.me/5511968502169";

// Seção de prova social: manter false até o Altamiro fornecer depoimentos, logos e números reais
const SHOW_SOCIAL_PROOF = false;
const REAL_TESTIMONIALS: Array<{ quote: string; author: string; company: string }> = [
  // { quote: "[PREENCHER: depoimento real]", author: "[PREENCHER: nome]", company: "[PREENCHER: empresa]" },
];

function whatsappUrl(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const { language, setLanguage, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState("undecided");
  const [portfolioFilter, setPortfolioFilter] = useState("ALL");
  const [formSent, setFormSent] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const services = useMemo(() => Array.from({ length: 6 }, (_, index) => ({ id: String(index + 1).padStart(2, "0"), title: t(`services.items.${index}.title`), text: t(`services.items.${index}.text`) })), [t]);
  const process = useMemo(() => Array.from({ length: 4 }, (_, index) => ({ id: String(index + 1).padStart(2, "0"), title: t(`about.steps.${index}.title`), text: t(`about.steps.${index}.text`) })), [t]);
  const faqs = useMemo(() => Array.from({ length: 6 }, (_, index) => ({ question: t(`contact.faqs.${index}.question`), answer: t(`contact.faqs.${index}.answer`) })), [t]);
  const filters = useMemo(() => ["ALL", ...Array.from(new Set(portfolioProjects.map((project) => project.category)))], []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    const enforcePlaybackRate = () => { if (video.playbackRate !== 0.8) video.playbackRate = 0.8; };
    video.defaultPlaybackRate = 0.8;
    enforcePlaybackRate();
    video.addEventListener("loadedmetadata", enforcePlaybackRate);
    video.addEventListener("play", enforcePlaybackRate);
    video.addEventListener("ratechange", enforcePlaybackRate);
    video.addEventListener("timeupdate", enforcePlaybackRate);
    return () => {
      video.removeEventListener("loadedmetadata", enforcePlaybackRate);
      video.removeEventListener("play", enforcePlaybackRate);
      video.removeEventListener("ratechange", enforcePlaybackRate);
      video.removeEventListener("timeupdate", enforcePlaybackRate);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible"));
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [language]);

  const visibleProjects = useMemo(() => {
    return portfolioFilter === "ALL"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === portfolioFilter);
  }, [portfolioFilter]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      } else if (event.key === "ArrowRight") {
        const idx = visibleProjects.findIndex((p) => p.src === selectedProject.src);
        if (idx !== -1 && visibleProjects.length > 1) {
          setSelectedProject(visibleProjects[(idx + 1) % visibleProjects.length]);
        }
      } else if (event.key === "ArrowLeft") {
        const idx = visibleProjects.findIndex((p) => p.src === selectedProject.src);
        if (idx !== -1 && visibleProjects.length > 1) {
          setSelectedProject(visibleProjects[(idx - 1 + visibleProjects.length) % visibleProjects.length]);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject, visibleProjects]);
  const categoryLabel = (category: string) => t(`portfolio.category.${category}`);
  const defaultMessage = t("whatsapp.default");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = t("whatsapp.form", {
      name: String(data.get("name") || ""),
      company: String(data.get("company") || t("whatsapp.notInformed")),
      service: String(data.get("service") || t("contact.undecided")),
      description: String(data.get("description") || ""),
      deadline: String(data.get("deadline") || t("whatsapp.notInformed")),
      budget: String(data.get("budget") || t("whatsapp.notInformed")),
    });
    setFormSent(true);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const packages = useMemo(
    () =>
      Array.from({ length: 3 }, (_, index) => ({
        name: t(`packages.items.${index}.name`),
        price: t(`packages.items.${index}.price`),
        deadline: t(`packages.items.${index}.deadline`),
        description: t(`packages.items.${index}.description`),
        features: Array.from({ length: 4 }, (__, fIndex) =>
          t(`packages.items.${index}.features.${fIndex}`),
        ),
        featured: index === 1,
      })),
    [t],
  );
  const navItems = [["nav.home", "inicio"], ["nav.services", "servicos"], ["nav.packages", "pacotes"], ["nav.portfolio", "portfolio"], ["nav.about", "sobre"], ["nav.contact", "contato"]] as const;

  return (
    <main className="site-shell">
      <header className={`site-header ${menuOpen ? "menu-is-open" : ""}`}>
        <a className="brand-lockup" href="#inicio" aria-label="Agency VisionLabs — início"><img src="/assets/logo.svg" alt="Agency VisionLabs" /></a>
        <nav className="desktop-nav" aria-label="Navegação principal">{navItems.map(([key, id]) => <a key={id} href={`#${id}`}>{t(key)}</a>)}</nav>
        <div className="header-actions">
          <div className={`language-switch language-${language}`} role="group" aria-label={t("nav.selectLanguage")}>
            <span className="language-switch-track" aria-hidden="true" />
            <button type="button" className={language === "pt" ? "active" : ""} aria-label={t("nav.brazilianPortuguese")} aria-pressed={language === "pt"} onClick={() => setLanguage("pt")}><img src="/assets/flags/brazil.svg" alt="" /></button>
            <button type="button" className={language === "en" ? "active" : ""} aria-label={t("nav.americanEnglish")} aria-pressed={language === "en"} onClick={() => setLanguage("en")}><img src="/assets/flags/united-states.svg" alt="" /></button>
          </div>
          <a className="header-cta" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">{t("nav.talk")} <ArrowUpRight size={15} /></a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>
      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>{navItems.map(([key, id]) => <a onClick={() => setMenuOpen(false)} key={id} href={`#${id}`}>{t(key)}</a>)}<a className="button button-primary" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>{t("nav.talk")} <ArrowUpRight size={16} /></a></div>

      <section id="inicio" className="hero-section">
        <div className="hero-video" aria-hidden="true"><video ref={heroVideoRef} className="hero-video-media" autoPlay loop muted playsInline preload="auto" poster="/assets/video/dna-poster.webp"><source src="/assets/video/dna-loop.webm" type="video/webm" /><source src="/assets/video/dna-loop.mp4" type="video/mp4" /></video></div>
        <div className="hero-grid-line" aria-hidden="true" />
        <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> {t("hero.eyebrow")} <span>—</span> Agency VisionLabs</p><div className="hero-title-wrap"><h1>{t("hero.title")} <em>{t("hero.titleAccent")}</em></h1></div><p className="hero-description">{t("hero.description")}</p><div className="hero-actions"><a className="button button-primary" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">{t("hero.start")} <ArrowUpRight size={17} /></a><a className="text-link" href="#portfolio">{t("hero.explore")} <ArrowDown size={16} /></a></div></div>
        <div className="hero-art"><div className="dna-panel dna-panel-top" aria-hidden="true"><span>01 / FORMULA</span><b>{t("hero.panelTop")}</b><i /></div><div className="dna-panel dna-panel-bottom" aria-hidden="true"><span>LAB NOTE 004</span><b>{t("hero.panelBottom")}</b><i /></div><div className="hero-art-caption"><span>{t("hero.research")}</span><span>{t("hero.lab")}</span></div><div className="dna-label dna-label-top">{t("hero.dna")}</div><div className="dna-label dna-label-bottom">{t("hero.process")}</div></div>
        <div className="hero-bottom"><span>{t("hero.scroll")}</span><div className="scroll-line"><span /></div><span>01 / 08</span></div>
      </section>

      <div className="marquee" aria-label={t("marquee.aria")}><div className="marquee-track"><span>{t("marquee.design")}</span><i>✦</i><strong>{t("marquee.branding")}</strong><i>✦</i><span>{t("marquee.creativity")}</span><i>✦</i><strong>{t("marquee.identity")}</strong><i>✦</i><span>{t("marquee.vision")}</span><i>✦</i><span>{t("marquee.design")}</span><i>✦</i><strong>{t("marquee.branding")}</strong><i>✦</i><span>{t("marquee.creativity")}</span><i>✦</i><strong>{t("marquee.identity")}</strong><i>✦</i></div></div>

      <section id="servicos" className="services-section section-pad"><div className="section-heading split-heading"><div><p className="section-index">{t("services.index")}</p><h2>{t("services.title")}<br /><span>{t("services.titleAccent")}</span></h2></div><p className="heading-note">{t("services.note")}</p></div><div className="services-list">{services.map((service) => <a className="service-row" href={whatsappUrl(t("services.whatsapp", { service: service.title }))} target="_blank" rel="noreferrer" key={service.id}><span className="service-id">{service.id}</span><h3>{service.title}</h3><p>{service.text}</p><span className="service-cta-hint">{t("services.cardCta")} <ArrowUpRight className="service-arrow" size={16} /></span></a>)}</div><div className="service-internal-links" style={{ marginTop: "28px" }}><Link href="/identidade-visual" className="text-link">Identidade Visual <ArrowUpRight size={15} /></Link><Link href="/social-media" className="text-link">Social Media <ArrowUpRight size={15} /></Link><Link href="/web-design" className="text-link">Web Design <ArrowUpRight size={15} /></Link><Link href="/camisas-sublimacao" className="text-link">Camisas e Sublimação <ArrowUpRight size={15} /></Link></div></section>

      <section id="pacotes" className="packages-section section-pad">
        <div className="section-heading split-heading">
          <div>
            <p className="section-index">{t("packages.index")}</p>
            <h2>{t("packages.title")}<br /><span>{t("packages.titleAccent")}</span></h2>
          </div>
          <p className="heading-note">{t("packages.note")}</p>
        </div>
        <div className="packages-grid">
          {packages.map((pkg) => (
            <article className={`package-card ${pkg.featured ? "package-card-featured" : ""}`} key={pkg.name}>
              <div className="package-head">
                <h3>{pkg.name}</h3>
                <p className="package-price"><span>{t("packages.from")}</span> <strong>{pkg.price}</strong></p>
              </div>
              <p className="package-desc">{pkg.description}</p>
              <p className="package-deadline">{pkg.deadline}</p>
              <ul className="package-features">
                {pkg.features.map((feat) => (
                  <li key={feat}><Check size={15} aria-hidden="true" /> <span>{feat}</span></li>
                ))}
              </ul>
              <a
                className={`button ${pkg.featured ? "button-primary" : "text-link"} package-cta`}
                href={whatsappUrl(t("packages.whatsapp", { package: pkg.name, price: pkg.price }))}
                target="_blank"
                rel="noreferrer"
              >
                {t("packages.cta")} <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
        <p className="packages-rules-note">{t("packages.rulesNote")}</p>
      </section>

      <section className="manifesto-section"><div className="manifesto-orbit" aria-hidden="true" /><p>{t("manifesto.first")}</p><p className="outline-text">{t("manifesto.second")}</p><div className="manifesto-footer"><span>{t("manifesto.footer")}</span><span>03</span></div></section>

      <section id="portfolio" className="archive-section section-pad"><div className="section-heading split-heading"><div><p className="section-index">{t("portfolio.index")}</p><h2>{t("portfolio.title")}<br /><span>{t("portfolio.titleAccent")}</span></h2></div><p className="heading-note">{t("portfolio.note")}</p></div><div className="filter-row" role="tablist" aria-label={t("portfolio.filter")}>{filters.map((filter) => { const count = filter === "ALL" ? portfolioProjects.length : portfolioProjects.filter((project) => project.category === filter).length; const label = filter === "ALL" ? t("portfolio.all") : categoryLabel(filter); return <button className={portfolioFilter === filter ? "active" : ""} key={filter} onClick={() => setPortfolioFilter(filter)} role="tab" aria-selected={portfolioFilter === filter}>{label} <small>{count}</small></button>; })}</div><div className="archive-grid">{visibleProjects.map((project) => { const category = categoryLabel(project.category); const altText = language === "pt" ? project.altPt : project.altEn; const contextText = language === "pt" ? project.contextPt : project.contextEn; return <div className="archive-tile" key={`archive-${project.src}`}><button type="button" onClick={() => setSelectedProject(project)} aria-label={t("portfolio.zoom", { category, number: project.number })}><img src={project.src} alt={altText} loading="lazy" /></button><span><strong>{project.number} / {category}</strong>{contextText ? <small className="archive-tile-context">{contextText}</small> : null}</span></div>; })}</div></section>
      {selectedProject ? (() => {
        const currentIdx = visibleProjects.findIndex((p) => p.src === selectedProject.src);
        const goPrev = () => {
          if (visibleProjects.length > 1 && currentIdx !== -1) {
            setSelectedProject(visibleProjects[(currentIdx - 1 + visibleProjects.length) % visibleProjects.length]);
          }
        };
        const goNext = () => {
          if (visibleProjects.length > 1 && currentIdx !== -1) {
            setSelectedProject(visibleProjects[(currentIdx + 1) % visibleProjects.length]);
          }
        };
        const selectedContext = language === "pt" ? selectedProject.contextPt : selectedProject.contextEn;
        return (
          <div className="archive-lightbox" role="dialog" aria-modal="true" aria-label={t("portfolio.lightbox", { category: categoryLabel(selectedProject.category), number: selectedProject.number })} onClick={() => setSelectedProject(null)}>
            <div className="archive-lightbox-panel" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="archive-lightbox-close" onClick={() => setSelectedProject(null)} aria-label={t("portfolio.close")}><X size={20} /></button>
              {visibleProjects.length > 1 ? (
                <>
                  <button type="button" className="archive-lightbox-nav archive-lightbox-prev" onClick={goPrev} aria-label={t("portfolio.prev")}><ChevronLeft size={22} /></button>
                  <button type="button" className="archive-lightbox-nav archive-lightbox-next" onClick={goNext} aria-label={t("portfolio.next")}><ChevronRight size={22} /></button>
                </>
              ) : null}
              <img src={selectedProject.src} alt={language === "pt" ? selectedProject.altPt : selectedProject.altEn} />
              <p>{selectedProject.number} / {categoryLabel(selectedProject.category)} ({currentIdx + 1}/{visibleProjects.length})</p>
              {selectedContext ? <p className="archive-lightbox-context">{selectedContext}</p> : null}
            </div>
          </div>
        );
      })() : null}

      {SHOW_SOCIAL_PROOF && REAL_TESTIMONIALS.length > 0 ? (
        <section id="depoimentos" className="social-proof-section section-pad">
          <div className="social-proof-grid">
            {REAL_TESTIMONIALS.map((item) => (
              <blockquote className="social-proof-card" key={`${item.author}-${item.company}`}>
                <p>“{item.quote}”</p>
                <footer><strong>{item.author}</strong> — <span>{item.company}</span></footer>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}

      <section id="sobre" className="about-section section-pad"><div className="about-layout"><div><p className="section-index">{t("about.index")}</p><h2>{t("about.title")}<br /><span>{t("about.titleAccent")}</span></h2><div className="about-founder"><div className="about-founder-photo" aria-label={t("about.founderPhotoPlaceholder")}><span>{t("about.founderPhotoPlaceholder")}</span></div><div className="about-founder-info"><span className="about-founder-role">{t("about.founderLabel")}</span><strong>{t("about.founderName")}</strong><p>{t("about.founderMeta")}</p></div></div></div><div className="about-copy"><p className="large-copy">{t("about.lead")}</p><p>{t("about.body")}</p><a className="text-link" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">{t("about.link")} <ArrowUpRight size={15} /></a></div></div><div className="process-wrap"><div className="process-intro"><p className="section-index">{t("about.processIndex")}</p><h3>{t("about.processTitle")}<br />{t("about.processTitleAccent")}</h3></div><div className="process-list">{process.map((step) => <div className="process-step" key={step.id}><span>{step.id}</span><div><h4>{step.title}</h4><p>{step.text}</p></div></div>)}</div></div></section>

      <section className="values-section section-pad"><p className="section-index">{t("values.index")}</p><div className="values-layout"><h2>{t("values.title")}<br /><span>{t("values.titleAccent")}</span></h2><div className="values-list">{Array.from({ length: 5 }, (_, index) => <p key={index}><span>{String(index + 1).padStart(2, "0")}</span> {t(`values.items.${index}`)}</p>)}</div></div></section>

      <section id="contato" className="contact-section section-pad"><div className="contact-layout"><div><p className="section-index">{t("contact.index")}</p><h2>{t("contact.title")}<br /><span>{t("contact.titleAccent")}</span></h2><p className="contact-intro">{t("contact.intro")}</p><div className="contact-direct"><a href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">{t("contact.whatsapp")} <ArrowUpRight size={15} /></a><a href="https://www.instagram.com/agency_visionlabs/" target="_blank" rel="noreferrer">{t("contact.instagram")} <Instagram size={15} /></a></div></div><form className="quote-form" onSubmit={handleSubmit}><label>{t("contact.name")}<input required name="name" placeholder={t("contact.namePlaceholder")} /></label><label>{t("contact.company")} <span>({t("contact.optional")})</span><input name="company" placeholder={t("contact.companyPlaceholder")} /></label><label>{t("contact.service")}<select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)}><option value="undecided">{t("contact.undecided")}</option>{services.map((service) => <option value={service.title} key={service.id}>{service.title}</option>)}</select></label><label>{t("contact.description")}<textarea required name="description" rows={3} placeholder={t("contact.descriptionPlaceholder")} /></label><div className="form-row"><label>{t("contact.deadline")} <span>({t("contact.optional")})</span><input name="deadline" placeholder={t("contact.deadlinePlaceholder")} /></label><label>{t("contact.budget")} <span>({t("contact.optional")})</span><input name="budget" placeholder={t("contact.budgetPlaceholder")} /></label></div><button className="button button-primary form-submit" type="submit">{formSent ? t("contact.opened") : t("contact.submit")} <ArrowUpRight size={17} /></button><p className="form-note">{t("contact.note")}</p></form></div><div className="faq-block"><div><p className="section-index">{t("contact.faqIndex")}</p><h3>{t("contact.faqTitle")}</h3></div><div>{faqs.map((faq, index) => <div className={`faq-item ${activeFaq === index ? "faq-open" : ""}`} key={faq.question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}>{faq.question}<ChevronDown size={18} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div></div></section>

      <footer className="site-footer"><div className="footer-cta"><p>{t("footer.title")}<br /><span>{t("footer.titleAccent")}</span></p><a className="button button-primary" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer">{t("footer.cta")} <ArrowUpRight size={18} /></a></div><div className="footer-bottom"><img src="/assets/logo.svg" alt="Agency VisionLabs" /><span>© {new Date().getFullYear()} Agency VisionLabs</span><div className="footer-links"><Link href="/privacidade">{t("footer.privacy")}</Link><Link href="/termos">{t("footer.terms")}</Link><a href="https://www.instagram.com/agency_visionlabs/" target="_blank" rel="noreferrer">@agency_visionlabs</a></div></div></footer>
      <a className="floating-whatsapp" href={whatsappUrl(defaultMessage)} target="_blank" rel="noreferrer" aria-label={t("whatsapp.floatingLabel")}><MessageCircle size={20} aria-hidden="true" /><span>WhatsApp</span></a>
    </main>
  );
}
