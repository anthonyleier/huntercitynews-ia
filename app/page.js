import { Suspense } from "react";
import Link from "next/link";
import Confetti from "./confetti";
import styles from "./page.module.css";

export const revalidate = 60;

async function getPublishedContentCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(10000) },
    );

    if (!response.ok) return null;

    const count = response.headers.get("x-pagination-total-rows");
    return count && /^\d+$/.test(count) ? Number(count) : null;
  } catch {
    return null;
  }
}

function ContentCount({ count = null, loading = false }) {
  return (
    <div className={styles.stats} aria-busy={loading}>
      <span className={styles.statValue}>
        {count === null ? "—" : count.toLocaleString("pt-BR")}
      </span>
      <span className={styles.statLabel}>
        {count === null && !loading
          ? "Não foi possível consultar o total de conteúdos agora."
          : "conteúdos publicados no TabNews"}
      </span>
    </div>
  );
}

async function PublishedContentCount() {
  const contentCount = await getPublishedContentCount();

  return <ContentCount count={contentCount} />;
}

export default function Home() {
  return (
    <div className={styles.page}>
      <Confetti />
      <header className={styles.header}>
        <nav className={styles.navigation} aria-label="Navegação principal">
          <Link
            className={styles.brand}
            href="/"
            aria-label="TabNews — página inicial"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M19 4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14Zm1 5.625h-7c-.552 0-1.156-.42-1.348-.938L10.654 6H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.625Z"
              />
            </svg>
            <span className={styles.brandName}>TabNews</span>
          </Link>
          <a
            className={`${styles.navLink} ${styles.activeLink}`}
            href="https://www.tabnews.com.br/"
          >
            Relevantes
          </a>
          <a
            className={styles.navLink}
            href="https://www.tabnews.com.br/recentes"
          >
            Recentes
          </a>
        </nav>
      </header>
      <main className={styles.content}>
        <section className={styles.notice} aria-labelledby="title">
          <h1 id="title">Em Construção</h1>
          <p className={styles.description}>
            Estamos neste exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto
          </p>
          <div aria-live="polite" aria-atomic="true">
            <Suspense fallback={<ContentCount loading />}>
              <PublishedContentCount />
            </Suspense>
          </div>
          <a
            className={styles.link}
            href="https://www.tabnews.com.br/"
            target="_blank"
            rel="noreferrer"
          >
            Visite o TabNews <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>TabNews · Em Construção</span>
        <a href="https://www.tabnews.com.br/">Site oficial</a>
      </footer>
    </div>
  );
}
