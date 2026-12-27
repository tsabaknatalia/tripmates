import { Card } from "@/shared/ui";

import styles from "./HomePage.module.css";

const DAYS = [
  { day: "День 1", places: ["Приїзд і заселення", "Площа Ринок", "Вечеря в старому місті"] },
  { day: "День 2", places: ["Високий замок", "Кавова прогулянка", "Оперний театр"] },
  { day: "День 3", places: ["Шевченківський гай", "Сувеніри", "Потяг додому"] },
] as const;

export function PlanExample() {
  return (
    <section className={styles.section} aria-labelledby="home-plan">
      <h2 id="home-plan" className={styles.sectionTitle}>
        Наприклад, три дні у Львові
      </h2>
      <ol className={styles.features}>
        {DAYS.map(({ day, places }) => (
          <li key={day}>
            <Card as="article">
              <h3 className={styles.featureTitle}>{day}</h3>
              <ul className={styles.route}>
                {places.map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
