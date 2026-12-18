---
layout: page
title: "Dynamic Mode Decomposition of Strait of Gibraltar Surface Currents"
description: "SVD, spectral analysis and autonomous temporal continuation of simulated surface currents."
img: assets/img/projects/gibraltar-dmd/surface-currents.png
importance: 6
category: "Applied Mathematics & Data Science"
published: true
math: true
case_study_status: published_verified_historical_case
project_status: historical_collaborative_research
research_period: "Summer 2021"
repository_release_status: released
github: https://github.com/NipunideSilva/DMD-with-Gibraltar
media_clearance_status: cleared_by_nipuni
---

## Research Objective

Can a low-dimensional linear model capture the evolving structure of simulated ocean currents? In this **Summer 2021 collaborative investigation under Dr. Marko Budišić’s guidance**, I studied Dynamic Mode Decomposition (DMD) for surface currents near the Strait of Gibraltar. Sathsara Dias led the broader ocean-dynamics project and supplied the simulation dataset.

The historical documentation describes **144 hourly snapshots over six days**, with eastward and northward velocity components on a **190 × 96 geographic grid**. These are surface-current velocities, rather than sea-surface-height measurements; the underlying forcing and simulation calendar dates are not established by the available records.

{%
  include figure.liquid
  path="assets/img/projects/gibraltar-dmd/surface-currents.png"
  width=560
  height=420
  zoomable=true
  alt="Map of simulated surface-current speed near the Strait of Gibraltar, with arrows showing current direction across longitude and latitude coordinates."
  caption="Original surface-current visualization, first frame of the historical speed-and-direction animation. Colors show relative speed and arrows show direction; no new simulation was generated."
  class="img-fluid"
  avoid_scaling=true
%}

## My Contributions

I independently conducted the DMD computational experiments, incorporating suggestions and feedback from the research team. I led **snapshot construction, SVD/DMD implementation, eigenvalue and mode analysis, reconstruction and forecasting experiments, numerical evaluation, scientific visualization, and report/presentation preparation**.

Research design and mathematical formulation were shared. The broader project and original dataset were not mine; data acquisition and original preprocessing were not my responsibilities. Computational leadership does not establish authorship of every shared helper routine.

## Mathematical and Computational Approach

For each time step, I formed speed $S_k=\sqrt{U_k^2+V_k^2}$ and stacked speed and velocity components into a snapshot $x_k\in\mathbb R^{54\,720}$. Earlier versions used different component weights.

For adjacent snapshot matrices $X_-$ and $X_+$, the exact-DMD computation uses a truncated singular value decomposition (SVD):

$$
\begin{aligned}
X_- &\approx U_r\Sigma_rV_r^*, \\
\widetilde A &= U_r^*X_+V_r\Sigma_r^{-1}, \\
\widetilde AW &= W\Lambda, \\
\Phi &= X_+V_r\Sigma_r^{-1}W.
\end{aligned}
$$

The shared solver applies column normalization, fits modal amplitudes by numerical least squares, and computes continuous-time exponents $\omega_j=\log(\lambda_j)/\Delta t$. Modal evolution then takes the form

$$
\widehat x(t)=\sum_{j=1}^{r}b_j\phi_j e^{\omega_jt}.
$$

I examined spectra, modal contributions and sensitivity to truncation rank. Rank selection included a singular-value threshold and sweeps of reconstruction/continuation error.

{%
  include figure.liquid
  path="assets/img/projects/gibraltar-dmd/singular-value-threshold.png"
  width=560
  height=420
  zoomable=true
  alt="Log-scale singular values for the full snapshot matrix, with red circles identifying values above the historical hard threshold."
  caption="Original version-7 full-window singular values and hard-threshold selection. This diagnostic is separate from the later choice of a DMD rank using continuation errors."
  class="img-fluid"
  avoid_scaling=true
%}

## Historical Results and Evaluation

The original June–July 2021 updates show how truncation affects the fitted spectrum and reconstructed flow. One threshold experiment reported rank **58**; a separate reconstruction-error criterion reported **65**. These are different historical configurations, not one universal optimum or newly reproduced result.

{%
  include figure.liquid
  path="assets/img/projects/gibraltar-dmd/dmd-eigenvalue-spectrum.png"
  width=457
  height=383
  zoomable=true
  alt="Original discrete-time DMD eigenvalues plotted in the complex plane against a dashed unit circle."
  caption="June 29, 2021 research update, slide 37: fitted discrete-time eigenvalues relative to the unit circle. This earlier full-window spectrum is a separate record from the continuation experiments below."
  class="img-fluid"
  avoid_scaling=true
%}

Later experiments fitted the **first 130 snapshots** and advanced the model through the **remaining 14 without restarting from a later observed state**. This is **autonomous temporal continuation within one simulation record**. Because the displayed continuation window also influenced rank selection, it is not an independent out-of-sample forecast validation.

For the version-7 curves, each window error is normalized by the full snapshot-matrix norm:

$$
E_{\mathcal I}(r)=\frac{\|X_{\mathcal I}-\widehat X_{\mathcal I}(r)\|_F}{\|X\|_F}.
$$

{%
  include figure.liquid
  path="assets/img/projects/gibraltar-dmd/rank-and-continuation-errors.png"
  width=560
  height=420
  zoomable=true
  alt="Historical reconstruction and continuation error curves versus DMD rank for the first, last and full snapshot windows, above cumulative squared singular values."
  caption="Original version-7 rank sweep. First and last windows each contain 14 snapshots; errors use the full-matrix denominator. The red markers are selections within these historical curves, not independently validated forecast scores."
  class="img-fluid"
  avoid_scaling=true
%}

## Limitations

- Rank selection and displayed evaluation share a temporal window; no independent trajectory or long-horizon generalization is established.
- Versions differ in weighting, time indexing, rank criteria and signed versus absolute reconstruction. Some labels say “10 snapshots” although the code uses 10 percent, or 14 snapshots.
- Rank-indexed modes are not automatically matched physical spectral branches. Column normalization and amplitude conventions affect interpretation.
- Input provenance, shared-helper redistribution and a canonical execution environment remain unresolved. Original scripts retain legacy paths and missing experimental helpers.
- No new reproduction, physical-conservation guarantee, uncertainty calibration or computational speedup is claimed.

## Research Resources

[GitHub repository](https://github.com/NipunideSilva/DMD-with-Gibraltar): authorized historical MATLAB experiments, four cleared figures, attribution and reproducibility documentation. The original dataset is unavailable in the release because redistribution rights remain unconfirmed. The shared DMD solver and restricted materials are excluded, so the released scripts do not provide an independently executable reproduction. Dated research updates remain preserved locally. The historical method references [Gavish–Donoho singular-value thresholding](https://arxiv.org/abs/1305.5870); this is an established method, not an algorithm I invented.
