import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Flame,
  Instagram,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { Link } from "wouter";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  catalogCategories,
  catalogGroups,
  type CatalogItem,
} from "@/lib/catalog";

const WHATSAPP = "https://wa.me/5511968502169";

function whatsappUrl(message: string) {
  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function formatBRL(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

type CartEntry = {
  item: CatalogItem;
  categoryTitle: string;
  quantity: number;
};

export default function CatalogPage() {
  const [activeFilter, setActiveFilter] = useState("popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState<{
    item: CatalogItem;
    categoryTitle: string;
  } | null>(null);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Catálogo Digital de Serviços | Agency VisionLabs";
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const totalServicesCount = useMemo(
    () =>
      catalogGroups
        .filter((g) => g.id !== "popular")
        .reduce((acc, g) => acc + g.items.length, 0),
    [],
  );

  const visibleGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    if (q) {
      return catalogGroups
        .filter((g) => g.id !== "popular")
        .map((group) => ({
          ...group,
          items: group.items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              group.title.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q),
          ),
        }))
        .filter((group) => group.items.length > 0);
    }

    if (activeFilter === "todos") {
      return catalogGroups.filter((g) => g.id !== "popular");
    }

    return catalogGroups.filter((g) => g.id === activeFilter);
  }, [activeFilter, searchQuery]);

  const cartCount = useMemo(
    () => cart.reduce((acc, entry) => acc + entry.quantity, 0),
    [cart],
  );

  const cartTotalCents = useMemo(
    () =>
      cart.reduce(
        (acc, entry) => acc + entry.item.priceCents * entry.quantity,
        0,
      ),
    [cart],
  );

  function addToCart(item: CatalogItem, categoryTitle: string) {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e,
        );
      }
      return [...prev, { item, categoryTitle, quantity: 1 }];
    });
    setToast(`"${item.name}" adicionado ao orçamento`);
    setSelectedService(null);
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((e) => e.item.id !== id));
  }

  function buildCartWhatsAppMessage() {
    const lines = cart.map(
      (entry, index) =>
        `${index + 1}. ${entry.item.name} (${entry.quantity}x) — ${entry.item.pricePrefix ? `${entry.item.pricePrefix} ` : ""}${entry.item.price}`,
    );
    return `Olá, Agency VisionLabs! Montei minha lista de serviços no Catálogo Digital:\n\n${lines.join("\n")}\n\nEstimativa inicial: ${formatBRL(cartTotalCents)}\nGostaria de confirmar o orçamento e o prazo.`;
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="brand-lockup" href="/" aria-label="Agency VisionLabs — início">
          <img src="/assets/logo.svg" alt="Agency VisionLabs" />
        </Link>
        <nav className="desktop-nav" aria-label="Navegação do catálogo">
          <Link href="/">Início</Link>
          <Link href="/identidade-visual">Identidade Visual</Link>
          <Link href="/social-media">Social Media</Link>
          <Link href="/web-design">Web Design</Link>
          <Link href="/camisas-sublimacao">Sublimação</Link>
          <Link href="/catalogo" style={{ color: "var(--lilac)" }}>
            Catálogo
          </Link>
        </nav>
        <div className="header-actions">
          <a
            className="header-cta"
            href={whatsappUrl(
              "Olá! Estou vendo o Catálogo Digital da Agency VisionLabs e gostaria de solicitar um orçamento.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <section className="catalog-hero section-pad">
        <Link href="/" className="text-link catalog-back-link">
          <ArrowLeft size={16} /> Voltar ao site principal
        </Link>
        <p className="eyebrow">
          <span className="eyebrow-dot" /> Agency VisionLabs — Catálogo Digital
        </p>
        <h1 className="catalog-title">
          Catálogo <em>Digital</em>
        </h1>
        <p className="catalog-subtitle">
          Design, identidade visual, social media, sublimação e soluções digitais
          para fortalecer sua marca.
        </p>
        <div className="catalog-hero-actions">
          <a
            className="button button-primary"
            href={whatsappUrl(
              "Olá! Conheci o Catálogo Digital da Agency VisionLabs e gostaria de solicitar um orçamento.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={18} /> Chamar no WhatsApp
          </a>
          <a
            className="text-link"
            href="https://www.instagram.com/agency_visionlabs/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={16} /> Ver Instagram
          </a>
          <Link className="text-link" href="/">
            Acessar site <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="catalog-section section-pad">
        <div className="catalog-head">
          <div>
            <p className="section-index">01 / Serviços por categoria</p>
            <h2>
              Explore os <span>{totalServicesCount} serviços</span> disponíveis.
            </h2>
          </div>
          <p className="heading-note">
            Pesquise pelo nome do serviço ou filtre por categoria. Clique em
            qualquer item para adicionar ao orçamento ou pedir direto no WhatsApp.
          </p>
        </div>

        <div className="catalog-search-wrap">
          <Search size={18} className="catalog-search-icon" aria-hidden="true" />
          <input
            id="catalog-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Pesquisar serviço... (ex.: logotipo, camisa, feed, site)"
            aria-label="Pesquisar serviço no catálogo"
          />
          {searchQuery ? (
            <button
              type="button"
              className="catalog-search-clear"
              onClick={() => setSearchQuery("")}
              aria-label="Limpar pesquisa"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>

        <div className="catalog-filters" role="tablist" aria-label="Categorias de serviços">
          {catalogCategories.map((cat) => {
            const isActive = !searchQuery && activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`catalog-filter-btn ${isActive ? "active" : ""}`}
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter(cat.id);
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {visibleGroups.length === 0 ? (
          <div className="catalog-empty">
            <p>
              Nenhum serviço encontrado para <strong>“{searchQuery}”</strong>.
            </p>
            <button
              type="button"
              className="text-link"
              onClick={() => setSearchQuery("")}
            >
              Limpar filtro
            </button>
          </div>
        ) : (
          <div className="catalog-groups">
            {visibleGroups.map((group) => (
              <div className="catalog-group" key={group.id}>
                <div className="catalog-group-head">
                  <h3>{group.title}</h3>
                  <span>{group.items.length} serviços</span>
                </div>
                <div className="catalog-grid">
                  {group.items.map((item) => {
                    const inCart = cart.some((c) => c.item.id === item.id);
                    return (
                      <button
                        type="button"
                        key={`${group.id}-${item.id}`}
                        className={`catalog-card ${inCart ? "in-cart" : ""}`}
                        onClick={() =>
                          setSelectedService({ item, categoryTitle: group.title })
                        }
                      >
                        <div className="catalog-card-top">
                          <span className="catalog-card-name">
                            {item.name}
                            {group.id === "popular" ? (
                              <Flame
                                size={14}
                                className="catalog-flame"
                                aria-label="Mais pedido"
                              />
                            ) : null}
                          </span>
                          {inCart ? (
                            <span className="catalog-in-cart-badge">
                              <Check size={12} /> Adicionado
                            </span>
                          ) : null}
                        </div>
                        <div className="catalog-card-bottom">
                          <span className="catalog-card-price">
                            {item.pricePrefix ? <small>{item.pricePrefix}</small> : null}{" "}
                            <strong>{item.price}</strong>
                          </span>
                          <span className="catalog-card-action">
                            Ver opções <Plus size={14} />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="catalog-observations">
          <strong>Observações importantes:</strong>
          <p>
            Os valores apresentados são preços iniciais e podem variar de acordo
            com a complexidade, quantidade de peças, número de páginas, prazo e
            necessidades específicas de cada projeto. Serviços de impressão,
            produção física, hospedagem, domínio, mídia paga e demais custos de
            terceiros são contratados separadamente.
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-cta">
          <p>
            Quer um projeto sob medida?
            <br />
            <span>Fale com a VisionLabs.</span>
          </p>
          <a
            className="button button-primary"
            href={whatsappUrl(
              "Olá! Vim pelo Catálogo Digital da Agency VisionLabs e gostaria de solicitar um orçamento.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Solicitar orçamento <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="footer-bottom">
          <img src="/assets/logo.svg" alt="Agency VisionLabs" />
          <span>© {new Date().getFullYear()} Agency VisionLabs</span>
          <div className="footer-links">
            <Link href="/privacidade">Política de Privacidade</Link>
            <Link href="/termos">Termos de Uso</Link>
            <a
              href="https://www.instagram.com/agency_visionlabs/"
              target="_blank"
              rel="noreferrer"
            >
              @agency_visionlabs
            </a>
          </div>
        </div>
      </footer>

      {selectedService ? (
        <div
          className="archive-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.item.name}
          onClick={() => setSelectedService(null)}
        >
          <div
            className="catalog-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="archive-lightbox-close"
              onClick={() => setSelectedService(null)}
              aria-label="Fechar"
            >
              <X size={18} />
            </button>
            <p className="section-index">{selectedService.categoryTitle}</p>
            <h3>{selectedService.item.name}</h3>
            {selectedService.item.description ? (
              <p className="catalog-modal-desc">
                {selectedService.item.description}
              </p>
            ) : (
              <p className="catalog-modal-desc">
                Serviço desenvolvido pela Agency VisionLabs com acabamento
                profissional e arquivos finais adequados ao uso do projeto.
              </p>
            )}
            <div className="catalog-modal-price">
              <span>{selectedService.item.pricePrefix || "Valor inicial"}</span>
              <strong>{selectedService.item.price}</strong>
            </div>
            <div className="catalog-modal-actions">
              <button
                type="button"
                className="button button-primary"
                onClick={() =>
                  addToCart(selectedService.item, selectedService.categoryTitle)
                }
              >
                <ShoppingBag size={17} /> Adicionar ao orçamento
              </button>
              <a
                className="text-link"
                href={whatsappUrl(
                  `Olá! Vi no Catálogo Digital da Agency VisionLabs o serviço "${selectedService.item.name}" (${selectedService.item.pricePrefix ? `${selectedService.item.pricePrefix} ` : ""}${selectedService.item.price}) e gostaria de solicitar um orçamento.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={16} /> Pedir direto no WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div
          className="archive-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Resumo do orçamento"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="catalog-modal catalog-cart-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="archive-lightbox-close"
              onClick={() => setCartOpen(false)}
              aria-label="Fechar carrinho"
            >
              <X size={18} />
            </button>
            <p className="section-index">Lista de serviços</p>
            <h3>Seu orçamento ({cartCount})</h3>
            {cart.length === 0 ? (
              <p className="catalog-modal-desc">
                Nenhum serviço selecionado ainda. Clique em qualquer serviço do
                catálogo para adicionar à sua lista.
              </p>
            ) : (
              <>
                <ul className="catalog-cart-list">
                  {cart.map((entry) => (
                    <li key={entry.item.id}>
                      <div>
                        <strong>
                          {entry.item.name}{" "}
                          {entry.quantity > 1 ? `(${entry.quantity}x)` : ""}
                        </strong>
                        <span>
                          {entry.item.pricePrefix ? `${entry.item.pricePrefix} ` : ""}
                          {entry.item.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remover ${entry.item.name}`}
                        onClick={() => removeFromCart(entry.item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="catalog-modal-price">
                  <span>Estimativa inicial</span>
                  <strong>{formatBRL(cartTotalCents)}</strong>
                </div>
                <div className="catalog-modal-actions">
                  <a
                    className="button button-primary"
                    href={whatsappUrl(buildCartWhatsAppMessage())}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon size={18} /> Enviar orçamento no WhatsApp
                  </a>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setCart([])}
                  >
                    Limpar lista
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className="floating-cart-btn"
        onClick={() => setCartOpen(true)}
        aria-label={`Abrir orçamento com ${cartCount} serviços`}
      >
        <ShoppingBag size={18} aria-hidden="true" />
        <span>Orçamento</span>
        <strong>{cartCount}</strong>
      </button>

      {toast ? (
        <div className="catalog-toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </main>
  );
}
