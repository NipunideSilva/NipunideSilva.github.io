---
layout: page
title: "Learning Governing Mechanisms in Collective Dynamics"
description: "Learning interaction kernels and environmental forces in collective dynamical systems from trajectory data."
importance: 1
img: assets/img/projects/collective-dynamics/kuramoto-interaction-kernel-recovery.png
category: "Research Software & Scientific Machine Learning"
published: true
case_study_status: approved_for_initial_release
# Research completion is separate from manuscript publication and portfolio approval.
project_status: doctoral_research_completed
manuscript_status: preprint_under_review
research_software_status: publicly_available
github: https://github.com/NipunideSilva/Collective-Dynamics-Learning-Algorithms
---

## Overview

This research uses observed trajectories to infer how agents influence one another and respond to environmental or self-propulsion forces, producing interpretable models of group motion.

- **Doctoral research:** Completed.
- **Manuscript:** Preprint — under review.
- **Research software:** Publicly available.

## Mathematical and Computational Approach

Known agent-interaction structure enables learning low-dimensional force laws in first- and second-order ordinary differential equation systems. B-spline basis expansions and variational least squares estimate interaction kernels alongside parameterized or nonparametric environmental forces; the learned equations generate trajectory predictions.

Model selection compares candidate mechanisms using compatibility checks, validation trajectories, and model complexity; held-out test trajectories evaluate the selected model. [Methods and evaluation in the preprint](https://arxiv.org/html/2608.25181v1).

## Research Contributions

The paper's joint contributions include simultaneous interaction/environmental-force inference and a procedure for selecting active mechanisms from trajectory data.

## My Contributions

I am the first author and lead computational developer. James M. Greene and Ming Zhong made substantial collaborative contributions to research design and writing.

**Shared responsibilities:**

- Research conceptualization and design.
- Mathematical formulation of the joint force-inference problem.
- Manuscript development and writing with James M. Greene and Ming Zhong.

**Lead responsibilities:**

- Development of nonparametric and semi-parametric learning algorithms.
- Development of the mechanism-based model-selection framework.
- Numerical simulation and data-generation pipelines.
- B-spline approximation and numerical least-squares implementation.
- Error metrics and evaluation procedures.
- Sample-complexity and noise-robustness experiments.
- Python research package development and organization.
- Scientific figures and visualizations.
- Manuscript preparation.

## Computational Implementation

The `ips-learning` Python package separates simulation, features/bases, fitting, learned-model rollout, evaluation and visualization. NumPy/SciPy routines include rank and conditioning diagnostics; assembly supports Joblib parallelism. Jupyter notebooks organize system experiments, repeated trials, noise/sampling studies and publication outputs. The [reproduction guide](https://github.com/NipunideSilva/Collective-Dynamics-Learning-Algorithms/blob/main/docs/REPRODUCING_RESULTS.md) maps these workflows; manuscript reproduction remains notebook-driven.

## Results and Evaluation

The preprint reports mechanism recovery and prediction beyond training horizons on simulated Kuramoto, self-propelled-particle, and phototaxis benchmarks. Evaluation covers weighted force-recovery errors, residuals, trajectory errors, repeated trials, agent-number transfer, and noise sensitivity. Model-selection experiments also examine Cucker–Smale, alignment-augmented self-propelled particles, and opinion dynamics. These are reported research findings, not independently reproduced results for this portfolio.

The manuscript uses the original research implementation. These figures are subsequent computational experiments from code cleaning, restructuring and research software development. They are distinct experimental records, not exact manuscript-panel reproductions; each retains its numerical results and provenance.

{%
  include figure.liquid
  path="assets/img/projects/collective-dynamics/kuramoto-interaction-kernel-recovery.png"
  title="Recovering interaction laws from data"
  alt="True and estimated Kuramoto interaction kernels plotted against phase difference, with the empirical sampling density on a separate right-hand axis."
  caption="Figure 1 — Recovering interaction laws from data. Comparison of the true Kuramoto interaction kernel with estimates obtained from a single learning trial. The secondary axis represents the sampling density of phase differences."
  avoid_scaling=true
%}

{%
  include figure.liquid
  path="assets/img/projects/collective-dynamics/spp-trajectory-prediction.png"
  title="Predicting unseen collective dynamics"
  alt="Three panels compare reference, semi-parametric, and nonparametric spatial trajectories for an unseen 10-agent system. Color indicates time, and black segments in the prediction panels mark the training time window used on separate trajectories."
  caption="Figure 2 — Predicting unseen collective dynamics. Comparison of reference trajectories with semi-parametric and nonparametric predictions for an unseen 10-agent self-propelled particle system. Predictions extend to t = 2, following training on separate trajectories observed over t ∈ [0, 0.5]."
  avoid_scaling=true
%}

### Trajectory Predictions in Motion

Nonparametric predictions in two subsequent computational experiments. These animations use separate test configurations from Figure 2.

<div class="row">
  <div class="col-12 col-xl-6">
    {%
      include research_animation.liquid
      id="project-spp"
      path="assets/video/projects/collective-dynamics/spp-true-versus-learned-lossless.webp"
      poster="assets/img/projects/collective-dynamics/spp-grid-clump-nonparametric-static.png"
      link="assets/img/projects/collective-dynamics/spp-grid-clump-nonparametric-static.png"
      width="1980"
      height="1980"
      size="23.4 MB"
      alt="True (blue) and nonparametrically learned (orange) self-propelled-particle trajectories from grid-clump initial conditions, with coordinate axes, time label and legend."
      poster_alt="Static final frame at t = 5: true (blue) and nonparametrically learned (orange) self-propelled-particle trajectories from grid-clump initial conditions, with coordinate axes and legend."
      caption="Self-propelled particle dynamics: true versus learned trajectories."
    %}
    <p class="small"><a href="{{ '/assets/img/projects/collective-dynamics/spp-grid-clump-nonparametric-static.png' | relative_url }}">View full-size static figure</a></p>
  </div>
  <div class="col-12 col-xl-6">
    {%
      include research_animation.liquid
      id="project-levy"
      path="assets/video/projects/collective-dynamics/levy-true-versus-learned-lossless.webp"
      poster="assets/img/projects/collective-dynamics/levy-nonparametric-static.png"
      link="assets/img/projects/collective-dynamics/levy-nonparametric-static.png"
      width="1980"
      height="1980"
      size="8.6 MB"
      alt="True (blue) and nonparametrically learned (orange) Levy model trajectories, with coordinate axes, time label, direction markers and legend."
      poster_alt="Static final frame at t = 4.25: true (blue) and nonparametrically learned (orange) Levy model trajectories, with coordinate axes and legend."
      caption="Levy model: true versus learned trajectories."
      load_script=false
    %}
    <p class="small"><a href="{{ '/assets/img/projects/collective-dynamics/levy-nonparametric-static.png' | relative_url }}">View full-size static figure</a></p>
  </div>
</div>

{%
  include figure.liquid
  path="assets/img/projects/collective-dynamics/cucker-smale-model-selection.png"
  title="Identifying governing mechanisms in a subsequent experiment"
  alt="Validation trajectory scores for eight candidate governing models. The saved run selects second-order alignment-only dynamics. The failed first-order energy-plus-environment candidate has no finite bar."
  caption="Figure 3 — Identifying governing mechanisms in a subsequent experiment. Validation trajectory scores for eight candidate models in a subsequent Cucker–Smale experiment. The saved run selects second-order alignment-only dynamics, the same governing mechanism identified by the original research experiment, despite differences in numerical scores. The failed first-order energy-plus-environment candidate has no finite score; its absent bar does not represent zero error."
  avoid_scaling=true
%}

## Limitations

Recovery depends on sampled regions and basis conditioning; incorrect parametric assumptions can distort inference. Evidence is primarily from homogeneous-agent simulations. General identifiability and convergence questions remain open; real-world deployment is not established here.

## Technical Skills

Methods and tools represented in the research software: scientific Python, NumPy, SciPy, Jupyter, Matplotlib, numerical ODEs, least squares, inverse problems, nonparametric estimation, model selection, and computational validation.

## Related Resources

- [Preprint: Simultaneous inference of environmental and interaction forces in collective dynamics](https://arxiv.org/html/2608.25181v1) — Nipuni de Silva, Ming Zhong, and James M. Greene; arXiv:2608.25181v1, 2026.
- [Research software repository](https://github.com/NipunideSilva/Collective-Dynamics-Learning-Algorithms).
- [Notebook guide](https://github.com/NipunideSilva/Collective-Dynamics-Learning-Algorithms/blob/main/notebooks/README.md).

[//]: # "Three figures from subsequent computational experiments are integrated; separate manuscript and repository provenance records are maintained in PORTFOLIO_PLAN.md. Reviewed for the initial professional release."
