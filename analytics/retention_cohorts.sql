-- Weekly active retention (W0 through W4) by onboarding cohort
-- Dialect: PostgreSQL / Supabase

WITH cohorts AS (
  SELECT
    user_id,
    DATE_TRUNC('week', created_at)::date AS cohort_week
  FROM bridge_users
  WHERE campus = 'SJSU'
),
activity AS (
  SELECT DISTINCT
    e.user_id,
    DATE_TRUNC('week', e.created_at)::date AS active_week
  FROM product_events e
  WHERE e.event_name IN ('task_toggled', 'stage_viewed', 'bri_question_asked')
),
joined AS (
  SELECT
    c.cohort_week,
    c.user_id,
    ((a.active_week - c.cohort_week) / 7)::int AS week_offset
  FROM cohorts c
  LEFT JOIN activity a
    ON a.user_id = c.user_id
   AND a.active_week >= c.cohort_week
)
SELECT
  cohort_week,
  COUNT(DISTINCT user_id)                                                            AS cohort_size,
  ROUND(100.0 * COUNT(DISTINCT user_id) FILTER (WHERE week_offset = 1) / COUNT(DISTINCT user_id), 1) AS w1_retention_pct,
  ROUND(100.0 * COUNT(DISTINCT user_id) FILTER (WHERE week_offset = 2) / COUNT(DISTINCT user_id), 1) AS w2_retention_pct,
  ROUND(100.0 * COUNT(DISTINCT user_id) FILTER (WHERE week_offset = 3) / COUNT(DISTINCT user_id), 1) AS w3_retention_pct,
  ROUND(100.0 * COUNT(DISTINCT user_id) FILTER (WHERE week_offset = 4) / COUNT(DISTINCT user_id), 1) AS w4_retention_pct
FROM joined
GROUP BY 1
ORDER BY 1;
