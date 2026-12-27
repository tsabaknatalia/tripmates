import { selectIsAuthenticated, useSessionStore } from "@/entities/session";
import { ROUTES } from "@/shared/config";
import { cx, useDocumentTitle } from "@/shared/lib";
import { ButtonLink, Card } from "@/shared/ui";

import styles from "./HomePage.module.css";
import { PlanExample } from "./PlanExample";

const FEATURES = [
  { title: "Спільний план", text: "Маршрут поїздки по днях: що, де й коли, видно всім учасникам." },
  { title: "Облік витрат", text: "Хто за що заплатив і як поділити: порівну або точними сумами." },
  { title: "Чесні розрахунки", text: "Баланс кожного й мінімальний список переказів, щоб закрити всі борги." },
] as const;

export function HomePage() {
  useDocumentTitle("Головна");
  const isAuthenticated = useSessionStore(selectIsAuthenticated);
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <h1 id="home-title" className={styles.title}>
          Плануйте подорожі разом і діліть витрати без суперечок
        </h1>
        <p className={styles.lead}>
          TripMates збирає в одному місці маршрут, учасників і спільні витрати поїздки та підказує, хто кому скільки винен.
        </p>
        <div className={styles.actions}>
          <ButtonLink to={ROUTES.trips}>Перейти до поїздок</ButtonLink>
          {isAuthenticated ? null : (
            <ButtonLink to={ROUTES.register} variant="secondary">
              Створити акаунт
            </ButtonLink>
          )}
        </div>
      </section>
      <ul className={cx(styles.features, "motion-stagger")} aria-label="Можливості">
        {FEATURES.map((feature) => (
          <li key={feature.title}>
            <Card as="article">
              <h2 className={styles.featureTitle}>{feature.title}</h2>
              <p className={styles.featureText}>{feature.text}</p>
            </Card>
          </li>
        ))}
      </ul>
      <PlanExample />
    </>
  );
}
