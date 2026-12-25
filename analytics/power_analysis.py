"""
Statistical audit and sample-size power analysis for Bridge onboarding cohorts.

Computes:
  1. Exact two-sided Fisher's exact test for the SJSU beta usability iteration
     (V1 social-first: 7/12 = 58.3% vs V2 stage-sequenced: 10/12 = 83.3%).
  2. Required per-arm sample sizes (two-sided alpha=0.05, 80% and 90% power)
     across realistic minimum detectable effects (MDE: +10 to +25 pp).

Uses Python standard library only so anyone can run it with zero installs.
"""

from __future__ import annotations

import math


def _comb(n: int, k: int) -> int:
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)


def hypergeom_pmf(k: int, n1: int, n2: int, total_success: int) -> float:
    return (
        _comb(n1, k) * _comb(n2, total_success - k)
    ) / _comb(n1 + n2, total_success)


def fishers_exact_two_sided(a: int, b: int, c: int, d: int) -> float:
    """Two-sided Fisher's exact p-value for a 2x2 table [[a, b], [c, d]]."""
    n1 = a + b
    n2 = c + d
    total_success = a + c
    obs_p = hypergeom_pmf(a, n1, n2, total_success)
    lo = max(0, total_success - n2)
    hi = min(n1, total_success)
    p_val = 0.0
    for k in range(lo, hi + 1):
        pk = hypergeom_pmf(k, n1, n2, total_success)
        if pk <= obs_p + 1e-12:
            p_val += pk
    return min(1.0, p_val)


def norm_cdf(z: float) -> float:
    return 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))


def sample_size_two_proportions(
    p1: float, p2: float, alpha: float = 0.05, power: float = 0.80
) -> int:
    z_alpha = 1.959963984540054 if abs(alpha - 0.05) < 1e-9 else 1.96
    z_beta = 0.8416212335729143 if abs(power - 0.80) < 1e-9 else 1.2815515655446004
    p_bar = 0.5 * (p1 + p2)
    delta = abs(p2 - p1)
    num = z_alpha * math.sqrt(2 * p_bar * (1 - p_bar)) + z_beta * math.sqrt(
        p1 * (1 - p1) + p2 * (1 - p2)
    )
    return math.ceil((num / delta) ** 2)


def achieved_power(p1: float, p2: float, n_per_arm: int, alpha: float = 0.05) -> float:
    z_alpha = 1.959963984540054 if abs(alpha - 0.05) < 1e-9 else 1.96
    p_bar = 0.5 * (p1 + p2)
    delta = abs(p2 - p1)
    se_null = math.sqrt(2 * p_bar * (1 - p_bar) / n_per_arm)
    se_alt = math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / n_per_arm)
    return 1.0 - norm_cdf((z_alpha * se_null - delta) / se_alt)


def main() -> None:
    # SJSU small-n usability cohort
    v1_done, v1_n = 7, 12
    v2_done, v2_n = 10, 12
    p1 = v1_done / v1_n
    p2 = v2_done / v2_n
    p_val = fishers_exact_two_sided(v1_done, v1_n - v1_done, v2_done, v2_n - v2_done)
    pwr_12 = achieved_power(p1, p2, n_per_arm=12)

    print("=== Bridge SJSU Beta Usability Cohort Audit ===")
    print(f"V1 (social-first intake):    {v1_done}/{v1_n} ({p1 * 100:.1f}%)")
    print(f"V2 (stage-sequenced plan):   {v2_done}/{v2_n} ({p2 * 100:.1f}%)")
    print(f"Observed directional lift:   +{(p2 - p1) * 100:.1f} pp")
    print(f"Fisher's exact p (2-sided):  {p_val:.4f}  (NOT significant at alpha=0.05)")
    print(f"Achieved power at n=12/arm:  {pwr_12 * 100:.1f}%")
    print()
    print("=== Sample Size Plan for Powered SJSU Onboarding Experiment (alpha=0.05) ===")
    print(f"{'Baseline':>10} {'Target':>10} {'MDE':>8} {'n/arm (80%)':>12} {'Total (80%)':>12} {'Total (90%)':>12}")
    for mde in (0.10, 0.15, 0.20, 0.25):
        n80 = sample_size_two_proportions(p1, p1 + mde, power=0.80)
        n90 = sample_size_two_proportions(p1, p1 + mde, power=0.90)
        print(
            f"{p1 * 100:9.1f}% {(p1 + mde) * 100:9.1f}% {mde * 100:+7.0f}pp {n80:12d} {2 * n80:12d} {2 * n90:12d}"
        )


if __name__ == "__main__":
    main()
