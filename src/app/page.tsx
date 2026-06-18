"use client";

import { FormEvent, useState } from "react";
import styles from "./page.module.css";

type ActiveView = "excedentes" | "alertas" | "cadastro" | "doacao" | "historico";
type AuthMode = "login" | "register";

type SurplusItem = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: string;
  deadline: string;
  storage: string;
  status: string;
};

const alerts = [
  "3 reservas confirmadas nos ultimos 20 minutos",
  "1 ONG local disponivel para coleta hoje",
  "18 itens salvos do descarte nesta semana",
];

const nearbyDiscounts = [
  {
    product: "Kit lanche natural",
    place: "Mercadinho Boa Mesa",
    distance: "350 m",
    price: "R$ 8,90",
    originalPrice: "R$ 16,00",
    pickup: "Retirada ate 18:40",
  },
  {
    product: "Salgados sortidos",
    place: "Padaria Vila Verde",
    distance: "700 m",
    price: "R$ 12,00",
    originalPrice: "R$ 24,00",
    pickup: "Retirada ate 19:15",
  },
  {
    product: "Marmita vegetariana",
    place: "Restaurante Sabor Caseiro",
    distance: "1,2 km",
    price: "R$ 13,50",
    originalPrice: "R$ 27,00",
    pickup: "Retirada ate 20:00",
  },
];

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [activeView, setActiveView] = useState<ActiveView>("excedentes");
  const [surplusItems, setSurplusItems] = useState<SurplusItem[]>([]);
  const [historyItems, setHistoryItems] = useState<string[]>([]);
  const [reservationMessage, setReservationMessage] = useState("");

  async function loadPanelData() {
    const [surplusResponse, historyResponse] = await Promise.all([
      fetch("/api/excedentes"),
      fetch("/api/historico"),
    ]);

    setSurplusItems(await surplusResponse.json());
    setHistoryItems(await historyResponse.json());
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emailOrPhone: formData.get("emailOrPhone"),
        password: formData.get("password"),
      }),
    });

    if (response.ok) {
      await loadPanelData();
      setActiveView("excedentes");
      setIsLoggedIn(true);
    }
  }

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/auth/cadastro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        establishmentName: formData.get("establishmentName"),
        email: formData.get("email"),
        location: formData.get("location"),
        password: formData.get("password"),
      }),
    });

    if (response.ok) {
      await loadPanelData();
      setActiveView("excedentes");
      setIsLoggedIn(true);
    }
  }

  async function handleCreateSurplus(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/excedentes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        quantity: formData.get("quantity"),
        unit: formData.get("unit"),
        price: formData.get("price"),
        deadline: `Retirada ate ${formData.get("deadline") || "hoje"}`,
        storage: `${formData.get("storage") || "Conservacao nao informada"}. ${
          formData.get("validity") || "Validade nao informada"
        }`,
      }),
    });

    if (response.ok) {
      event.currentTarget.reset();
      await loadPanelData();
      setActiveView("excedentes");
    }
  }

  async function handleReserve(item: SurplusItem) {
    const response = await fetch("/api/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ surplusId: item.id, quantity: 1 }),
    });

    if (response.ok) {
      setReservationMessage(`Reserva concluida para ${item.name}. Aguardando retirada.`);
      await loadPanelData();
    }
  }

  async function handleUpdateItem(id: string, updates: Partial<SurplusItem>) {
    const response = await fetch(`/api/excedentes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });

    if (response.ok) {
      await loadPanelData();
    }
  }

  async function handleCreateDonation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const response = await fetch("/api/doacoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        food: formData.get("food"),
        ngo: formData.get("ngo"),
        quantity: formData.get("quantity"),
        pickupTime: formData.get("pickupTime"),
      }),
    });

    if (response.ok) {
      await loadPanelData();
    }

    return response.ok;
  }

  if (!isLoggedIn) {
    return (
      <main className={styles.loginPage}>
        <section className={styles.loginHero}>
          <div className={styles.brand}>
            <span className={styles.logoMark}>E</span>
            <span>EcoPrato</span>
          </div>

          <div className={styles.loginIntro}>
            <span className={styles.eyebrow}>Acesso do estabelecimento</span>
            <h1>Entre para vender ou doar excedentes do dia.</h1>
            <p>
              Uma aplicação simples para cadastrar alimentos, controlar
              quantidade e acionar ONGs para evitar o desperdício de alimentos.
            </p>
          </div>
        </section>

        <section className={styles.loginCard} aria-label="Formulario de acesso">
          <div className={styles.sectionHeader}>
            <span>{authMode === "login" ? "Login" : "Cadastro rapido"}</span>
            <h2>
              {authMode === "login" ? "Acesse sua conta" : "Criar conta"}
            </h2>
          </div>

          {authMode === "login" ? (
            <form className={styles.form} onSubmit={handleLogin}>
              <label>
                E-mail ou telefone
                <input name="emailOrPhone" type="text" placeholder="contato@padaria.com" />
              </label>
              <label>
                Senha
                <input name="password" type="password" placeholder="Digite sua senha" />
              </label>
              <button type="submit">
                Entrar no painel
              </button>
            </form>
          ) : (
            <form className={styles.form} onSubmit={handleRegister}>
              <label>
                Nome do estabelecimento
                <input name="establishmentName" type="text" placeholder="Padaria do Francisco" />
              </label>
              <label>
                E-mail
                <input name="email" type="email" placeholder="contato@padaria.com" />
              </label>
              <label>
                Local
                <input name="location" type="text" placeholder="Rua das Flores, 120 - Centro" />
              </label>
              <label>
                Cadastre uma senha
                <input name="password" type="password" placeholder="Crie uma senha segura" />
              </label>
              <button type="submit">
                Finalizar cadastro
              </button>
            </form>
          )}

          <button
            className={styles.textButton}
            type="button"
            onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}
          >
            {authMode === "login" ? "Criar cadastro rapido" : "Voltar para login"}
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.appPage}>
      <nav className={styles.nav} aria-label="Navegacao principal">
        <button
          className={`${styles.brand} ${styles.brandButton}`}
          type="button"
          onClick={() => setActiveView("excedentes")}
        >
          <span className={styles.logoMark}>E</span>
          <span>EcoPrato</span>
        </button>

        <div className={styles.navLinks}>
          <button
            className={activeView === "excedentes" ? styles.activeNav : ""}
            type="button"
            onClick={() => setActiveView("excedentes")}
          >
            Excedentes
          </button>
          <button
            className={activeView === "alertas" ? styles.activeNav : ""}
            type="button"
            onClick={() => setActiveView("alertas")}
          >
            Alertas
          </button>
          <button
            className={activeView === "cadastro" ? styles.activeNav : ""}
            type="button"
            onClick={() => setActiveView("cadastro")}
          >
            Cadastrar
          </button>
          <button
            className={activeView === "doacao" ? styles.activeNav : ""}
            type="button"
            onClick={() => setActiveView("doacao")}
          >
            Doacao
          </button>
          <button
            className={activeView === "historico" ? styles.activeNav : ""}
            type="button"
            onClick={() => setActiveView("historico")}
          >
            Historico
          </button>
        </div>
      </nav>

      <section className={styles.panelShell}>
        {activeView === "excedentes" && (
          <SurplusView
            items={surplusItems}
            reservationMessage={reservationMessage}
            onOpenAlerts={() => setActiveView("alertas")}
            onReserve={handleReserve}
            onUpdateItem={handleUpdateItem}
          />
        )}
        {activeView === "alertas" && <AlertsView />}
        {activeView === "cadastro" && <RegisterView onCreateSurplus={handleCreateSurplus} />}
        {activeView === "doacao" && <DonationView onCreateDonation={handleCreateDonation} />}
        {activeView === "historico" && <HistoryView historyItems={historyItems} />}
      </section>
    </main>
  );
}

function SurplusView({
  items,
  reservationMessage,
  onOpenAlerts,
  onReserve,
  onUpdateItem,
}: {
  items: SurplusItem[];
  reservationMessage: string;
  onOpenAlerts: () => void;
  onReserve: (item: SurplusItem) => void;
  onUpdateItem: (id: string, updates: Partial<SurplusItem>) => void;
}) {
  return (
    <section className={styles.card}>
      <div className={styles.panelTitle}>
        <div>
          <span className={styles.eyebrow}>Painel principal</span>
          <h1>Excedentes publicados</h1>
          <p>
            Veja somente os alimentos ativos, com quantidade, preco, prazo de
            retirada e conservacao.
          </p>
        </div>
        <div className={styles.summaryPill}>{items.length} itens ativos hoje</div>
      </div>

      {reservationMessage && (
        <div className={styles.inlineSuccess}>{reservationMessage}</div>
      )}

      <div className={styles.alertGrid} aria-label="Alertas do dia">
        {alerts.map((alert) => (
          <button
            className={styles.alertCard}
            key={alert}
            type="button"
            onClick={onOpenAlerts}
          >
            <span>Alerta</span>
            <p>{alert}</p>
          </button>
        ))}
      </div>

      <div className={styles.itemList}>
        {items.map((item) => (
          <article className={styles.itemCard} key={item.id}>
            <div className={styles.itemImage} aria-hidden="true" />
            <div className={styles.itemInfo}>
              <div>
                <h2>{item.name}</h2>
                <span className={styles.badge}>{item.status}</span>
              </div>
              <p>{item.storage}</p>
              <dl>
                <div>
                  <dt>Qtd.</dt>
                  <dd>
                    {item.quantity} {item.unit}
                  </dd>
                </div>
                <div>
                  <dt>Preco</dt>
                  <dd>{item.price}</dd>
                </div>
                <div>
                  <dt>Prazo</dt>
                  <dd>{item.deadline}</dd>
                </div>
              </dl>
              <div className={styles.itemActions}>
                <button type="button" onClick={() => onReserve(item)}>
                  Reservar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const quantity = window.prompt("Nova quantidade", String(item.quantity));
                    if (quantity) onUpdateItem(item.id, { quantity: Number(quantity) });
                  }}
                >
                  Editar qtd.
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const price = window.prompt("Novo preco", item.price);
                    if (price) onUpdateItem(item.id, { price });
                  }}
                >
                  Editar preco
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateItem(item.id, { quantity: 0, status: "Vendido" })}
                >
                  Marcar vendido
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AlertsView() {
  return (
    <section className={styles.card}>
      <div className={styles.panelTitle}>
        <div>
          <span className={styles.eyebrow}>Alertas proximos</span>
          <h1>Produtos com desconto perto de voce</h1>
          <p>
            Veja avisos importantes e oportunidades de retirada por localizacao,
            com preco, distancia e horario limite.
          </p>
        </div>
        <div className={styles.summaryPill}>3 ofertas proximas</div>
      </div>

      <div className={styles.alertGrid} aria-label="Resumo dos alertas">
        {alerts.map((alert) => (
          <article className={styles.alertCardStatic} key={alert}>
            <span>Alerta</span>
            <p>{alert}</p>
          </article>
        ))}
      </div>

      <div className={styles.nearbyList}>
        {nearbyDiscounts.map((item) => (
          <article className={styles.nearbyCard} key={item.product}>
            <div>
              <span className={styles.badge}>{item.distance}</span>
              <h2>{item.product}</h2>
              <p>{item.place}</p>
            </div>
            <dl>
              <div>
                <dt>Preco atual</dt>
                <dd>{item.price}</dd>
              </div>
              <div>
                <dt>Preco original</dt>
                <dd>{item.originalPrice}</dd>
              </div>
              <div>
                <dt>Prazo</dt>
                <dd>{item.pickup}</dd>
              </div>
            </dl>
            <button type="button">Ver detalhe</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function RegisterView({
  onCreateSurplus,
}: {
  onCreateSurplus: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className={styles.card}>
      <div className={styles.sectionHeader}>
        <span>Cadastro rapido</span>
        <h1>Novo excedente</h1>
      </div>

      <form className={styles.form} onSubmit={onCreateSurplus}>
        <label>
          Foto do produto
          <input type="file" accept="image/*" />
        </label>
        <label>
          Nome do alimento
          <input name="name" type="text" placeholder="Ex.: Combo paes e salgados" />
        </label>
        <div className={styles.formRow}>
          <label>
            Quantidade
            <input name="quantity" type="number" min="0" placeholder="12" />
          </label>
          <label>
            Unidade
            <input name="unit" type="text" placeholder="unidades" />
          </label>
        </div>
        <div className={styles.formRow}>
          <label>
            Preco com desconto
            <input name="price" type="text" placeholder="R$ 14,90" />
          </label>
          <label>
            Horario limite
            <input name="deadline" type="time" />
          </label>
        </div>
        <div className={styles.formRow}>
          <label>
            Validade de consumo
            <input name="validity" type="text" placeholder="Consumir hoje" />
          </label>
        </div>
        <label>
          Conservacao
          <textarea name="storage" placeholder="Ex.: manter refrigerado ate a retirada" />
        </label>
        <button type="submit">Publicar agora</button>
      </form>
    </section>
  );
}

function DonationView({
  onCreateDonation,
}: {
  onCreateDonation: (event: FormEvent<HTMLFormElement>) => Promise<boolean>;
}) {
  const [donationConfirmed, setDonationConfirmed] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const created = await onCreateDonation(event);
    if (created) setDonationConfirmed(true);
  }

  if (donationConfirmed) {
    return (
      <section className={styles.confirmationCard}>
        <span className={styles.confirmationIcon}>✓</span>
        <span className={styles.eyebrow}>Doacao confirmada</span>
        <h1>Obrigado por ajudar a evitar o desperdicio.</h1>
        <p>
          A doacao foi registrada com sucesso. A ONG selecionada ja pode seguir
          com a coleta no horario informado.
        </p>
        <button type="button" onClick={() => setDonationConfirmed(false)}>
          Registrar nova doacao
        </button>
      </section>
    );
  }

  return (
    <section className={styles.donationCard}>
      <div>
        <span className={styles.eyebrow}>Fluxo de doacao</span>
        <h1>Registrar doacao para ONG local</h1>
        <p>
          Use esta tela quando ainda houver alimento adequado para consumo, mas
          nao houver tempo para vender antes do fechamento.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Alimento para doacao
          <input name="food" type="text" placeholder="Ex.: paes franceses" />
        </label>
        <label>
          ONG selecionada
          <input name="ngo" type="text" placeholder="ONG Mesa Amiga" />
        </label>
        <div className={styles.formRow}>
          <label>
            Quantidade
            <input name="quantity" type="text" placeholder="15 unidades" />
          </label>
          <label>
            Horario de coleta
            <input name="pickupTime" type="time" />
          </label>
        </div>
        <button type="submit">
          Confirmar doacao
        </button>
      </form>
    </section>
  );
}

function HistoryView({ historyItems }: { historyItems: string[] }) {
  return (
    <section className={styles.card}>
      <div className={styles.sectionHeader}>
        <span>Registro organizado</span>
        <h1>Historico de vendas e doacoes</h1>
      </div>

      <div className={styles.historyList}>
        {historyItems.map((item) => (
          <article key={item}>{item}</article>
        ))}
      </div>
    </section>
  );
}
