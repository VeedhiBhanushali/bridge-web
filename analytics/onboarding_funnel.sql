-- Onboarding funnel comparison: V1 (social-first intake) vs V2 (stage-sequenced roadmap)
-- Dialect: PostgreSQL / Supabase

WITH first_sessions AS (
  SELECT
    u.user_id,
    u.onboarding_variant,
    u.campus,
    u.degree_track,
    DATE_TRUNC('week', u.created_at)::date AS cohort_week,
    MIN(CASE WHEN e.event_name = 'onboarding_started' THEN e.created_at END)     AS started_at,
    MIN(CASE WHEN e.event_name = 'stage_selected' THEN e.created_at END)         AS stage_selected_at,
    MIN(CASE WHEN e.event_name = 'first_deadline_viewed' THEN e.created_at END)  AS deadline_viewed_at,
    MIN(CASE WHEN e.event_name = 'onboarding_completed' THEN e.created_at END)   AS completed_at
  FROM bridge_users u
  LEFT JOIN product_events e
    ON e.user_id = u.user_id
   AND e.created_at <= u.created_at + INTERVAL '24 hours'
  WHERE u.campus = 'SJSU'
  GROUP BY 1, 2, 3, 4, 5
)
SELECT
  onboarding_variant,
  COUNT(*)                                                                  AS started_users,
  COUNT(stage_selected_at)                                                  AS reached_stage,
  COUNT(deadline_viewed_at)                                                 AS viewed_first_deadline,
  COUNT(completed_at)                                                       AS completed_onboarding,
  ROUND(100.0 * COUNT(completed_at) / NULLIF(COUNT(*), 0), 1)               AS completion_pct,
  ROUND(
    PERCENTILE_CONT(0.5) WITHIN GROUP (
      ORDER BY EXTRACT(EPOCH FROM (completed_at - started_at))
    ) FILTER (WHERE completed_at IS NOT NULL)::numeric,
    1
  )                                                                         AS median_seconds_to_complete
FROM first_sessions
GROUP BY 1
ORDER BY 1;
