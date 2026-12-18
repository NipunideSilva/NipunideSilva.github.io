---
layout: page
title: "Hierarchical Bayesian Modeling of COVID-19 Mortality"
description: "Collaborative graduate-coursework modeling of reported death counts with Poisson–Gamma models and MCMC diagnostics."
img: assets/img/projects/bayesian-mortality/usa-posterior-distribution.png
importance: 7
category: "Applied Mathematics & Data Science"
published: true
math: true
case_study_status: published_verified_historical_case
project_status: historical_graduate_coursework
research_period: "Fall 2020"
repository_release_status: released
github: https://github.com/NipunideSilva/COVID19-mortality_rates
media_clearance_status: cleared_by_nipuni
---

## Research Objective and Data

How can a hierarchical model estimate mortality-rate parameters when locations differ greatly in population and reported death counts? This **graduate Bayesian Statistics final project, completed in Fall 2020 collaboratively with Thevasha Sathyakumar and Dinuka de Silva, with course instructor Dr. Joe Skufca**, explored population-adjusted reported COVID-19 deaths. It was coursework, rather than independent doctoral research.

The main workbook used by the code contains **234 country/area/territory records**, including aggregate reported deaths and population. The report cites the World Health Organization’s historical dashboard; the extraction date, population vintage and stated nine-month observation window require further provenance. This analysis concerns reported death counts and a population-exposure rate—not excess mortality, case-fatality risk or causal effects.

## Collaborative Contributions

We shared **research design, hierarchical model formulation, prior and likelihood selection, R/Stan implementation, posterior inference and MCMC analysis, statistical diagnostics, scientific visualization, and report preparation**.

**Project credit:** Nipuni de Silva, Dinuka de Silva and Thevasha Sathyakumar. The historical report spells Thevasha’s surname “Sathiyakumar”; this page follows the confirmed current acknowledgment. The report title is _A Bayesian approach to Model death rates due to COVID-19 around the world_; its title date is November 13, 2020, while the cached final sampling output is dated November 14.

## Hierarchical Poisson–Gamma Formulation

For reported deaths $y_j$, population $n_j$ and rate parameter $\theta_j$, the historical likelihood is

$$
y_j\mid\theta_j\sim\operatorname{Poisson}(9n_j\theta_j).
$$

The factor nine represents the assumed exposure in months. The Stan model uses a **Gamma prior density with shape $\alpha$ and rate $\beta$**, positive-constrained Normal hyperpriors $\alpha\sim\mathcal N(0,1)$ and $\beta\sim\mathcal N(3000,1000)$, and the implemented bound $0\leq\theta_j\leq1$. These are the historical model’s density terms and support restrictions, not independently validated epidemiological assumptions.

An earlier moment-matching calculation produced $\alpha\approx0.05775$ and $\beta\approx3123.421$. That data-derived prior construction is distinct from the hierarchical fit; errors in the early density plots are documented below.

## Posterior Inference and Diagnostics

Cached RStan output records **four NUTS chains**, each with 2,000 iterations including 1,000 warmup iterations: **4,000 retained draws in total**. We examined parameter intervals, effective sample sizes, split $\widehat R$ and trace/histogram plots.

{%
  include figure.liquid
  path="assets/img/projects/bayesian-mortality/mcmc-rhat-diagnostic.png"
  width=1344
  height=960
  zoomable=true
  alt="Historical histogram of split Rhat statistics clustered near one for the Poisson–Gamma model."
  caption="Original final-report figure 5: historical split-Rhat diagnostic. Values near one are useful evidence, but do not replace divergence, energy, sensitivity or predictive checks."
  class="img-fluid"
  avoid_scaling=true
%}

{%
  include figure.liquid
  path="assets/img/projects/bayesian-mortality/usa-mcmc-trace.png"
  width=1344
  height=960
  zoomable=true
  alt="Four historical sampling chains for the United States rate parameter overlap across retained iterations."
  caption="Original final-report figure 7: trace of theta[223], corresponding to the United States in the main workbook. The parameter is a model-based rate per person-month under the nine-month exposure assumption."
  class="img-fluid"
  avoid_scaling=true
%}

## Supported Historical Findings

The saved figures show nonzero posterior variation that is hidden when very small rate parameters are printed as **0.00**. The historical United States histogram illustrates that model-specific uncertainty; it is not a current mortality forecast or individual clinical risk estimate.

{%
  include figure.liquid
  path="assets/img/projects/bayesian-mortality/usa-posterior-distribution.png"
  width=1344
  height=960
  zoomable=true
  alt="Original posterior histogram for the United States rate parameter, centered near 8.1 times ten to the minus five per person-month."
  caption="Original final-report figure 8: historical United States posterior histogram. No model refitting or new statistical result was generated for this case study."
  class="img-fluid"
  avoid_scaling=true
%}

Raw posterior draws were not found: the saved RDS files contain compiled Stan models, not fitted chains. Complete convergence, sensitivity and predictive validation therefore remain unverified.

## Model and Implementation Limitations

- Early code uses `y/9*n` instead of `y/(9*n)`, and some Gamma density calls invert the intended rate argument. The report also contains an unexplained posterior-rate constant change. Those early plots are not presented as valid findings; original outputs remain unchanged.
- The negative-binomial alternative fails the current Stan parser and does not connect its likelihood to the rate parameter. It is an **unsuccessful exploratory variant**, not a fitted model comparison. The separate rat-tumor example is instructional material.
- The report’s “235 countries” statement conflicts with the 234-row main workbook. Data provenance and exposure/population definitions limit interpretation.
- No implemented posterior-predictive forecast or independent predictive test was verified. Exchangeability, aggregated reporting and absent age/time covariates restrict conclusions.
- This work supports shared graduate-coursework experience in Bayesian modeling and R/Stan diagnostics, not clinical or causal conclusions.

## Research Resources

[GitHub repository](https://github.com/NipunideSilva/COVID19-mortality_rates): authorized shared R/Stan sources, three original figures, attribution and documented statistical limitations, including unsuccessful experiments. Datasets, original HTML/RDS and uncleared instructional materials are excluded. Missing data provenance and posterior draws prevent an independent full reproduction. [R’s Gamma distribution documentation](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/GammaDist.html) distinguishes shape/rate arguments; [Stan’s distribution reference](https://mc-stan.org/docs/functions-reference/unbounded_discrete_distributions.html) documents the likelihood conventions.
