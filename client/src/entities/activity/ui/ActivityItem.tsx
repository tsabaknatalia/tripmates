import { Badge } from "@/shared/ui";

import { ACTIVITY_CATEGORY_LABELS } from "../model/labels";

import styles from "./ActivityItem.module.css";

import type { Activity } from "@tripmates/shared";
import type { ReactNode } from "react";

interface ActivityItemProps {
  activity: Activity;
  actions?: ReactNode;
}

export function ActivityItem({ activity, actions }: ActivityItemProps) {
  return (
    <article className={styles.item}>
      <span className={styles.time}>{activity.time ?? "-"}</span>
      <div className={styles.body}>
        <div className={styles.top}>
          <h3 className={styles.title}>{activity.title}</h3>
          <Badge tone="info">{ACTIVITY_CATEGORY_LABELS[activity.category]}</Badge>
        </div>
        {activity.location ? <p className={styles.detail}>Місце: {activity.location}</p> : null}
        {activity.notes ? <p className={styles.detail}>{activity.notes}</p> : null}
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>
    </article>
  );
}
