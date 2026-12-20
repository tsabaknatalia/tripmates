import { useDocumentTitle } from "@/shared/lib";
import { Card, PageHeader } from "@/shared/ui";

import styles from "./AboutPage.module.css";

const STACK = [
  "Клієнт: React 19, TypeScript, Vite, React Router, TanStack Query, Zustand, React Hook Form і Zod, CSS-модулі.",
  "Сервер: Node.js, Express 5, Prisma 7, PostgreSQL, JWT і bcrypt.",
  "Спільні правила валідації: один пакет схем Zod для клієнта й сервера.",
] as const;

export function AboutPage() {
  useDocumentTitle("Про застосунок");
  return (
    <>
      <PageHeader title="Про застосунок" subtitle="Планування спільних подорожей та облік спільних витрат учасників" />
      <div className={styles.grid}>
        <Card as="section" aria-labelledby="about-how">
          <h2 id="about-how">Як це працює</h2>
          <ol className={styles.list}>
            <li>Створіть поїздку та запросіть друзів за електронною поштою.</li>
            <li>Складіть план по днях і додавайте витрати під час подорожі.</li>
            <li>Відкрийте баланси: застосунок покаже, хто кому скільки має переказати.</li>
          </ol>
        </Card>
        <Card as="section" aria-labelledby="about-stack">
          <h2 id="about-stack">Технології</h2>
          <ul className={styles.list}>
            {STACK.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
