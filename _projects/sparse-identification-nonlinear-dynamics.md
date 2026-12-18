---
layout: page
title: "Sparse Identification of Interaction Laws in Collective Dynamics"
description: "An independent Python implementation of SINDy for exploratory equation discovery and interaction-kernel identification."
img: assets/img/projects/sindy/polynomial-kernel-recovery.png
importance: 2
category: "Research Software & Scientific Machine Learning"
published: true
math: true
project_status: historical_exploratory_research
github: https://github.com/NipunideSilva/SINDy-for-collective-dynamics
---

## Objective and Scope

Can a small set of candidate functions recover an interaction law from observed agent dynamics? I independently implemented **Sparse Identification of Nonlinear Dynamics (SINDy)** in Python to explore equation discovery and interaction-kernel identification. This is a custom implementation of an established method using NumPy and SciPy.

The investigation is **separate exploratory research**, outside my doctoral dissertation. No comparative experiments with my doctoral nonparametric algorithms are claimed. The results below are historical cached outputs, not newly reproduced experiments or a general forecasting benchmark.

## Established SINDy Method

SINDy was introduced by **Steven L. Brunton, Joshua L. Proctor and J. Nathan Kutz** in [their 2016 PNAS paper](https://doi.org/10.1073/pnas.1517384113). For state samples $X$, derivative targets $D$ and a candidate-function library $\Theta(X)$, the method seeks a parsimonious coefficient matrix:

$$
D\approx\Theta(X)\Xi.
$$

My implementation starts with least squares, removes coefficients below a chosen magnitude threshold, and refits the active columns for ten passes. This is **sequential thresholded least squares**; the cutoff is not an $\ell_1$ or ridge penalty. A zero cutoff yields dense least squares. Most saved examples use analytic derivatives from the known reference system; they do not establish identification from noisy measurements.

## Interaction-Structured Library

For one-dimensional interacting agents, I used the model

$$
\begin{aligned}
\dot x_i(t)&=\frac{1}{N}\sum_{j=1}^{N}
\phi(r_{ij}(t))\bigl(x_j(t)-x_i(t)\bigr),\\
r_{ij}(t)&=|x_j(t)-x_i(t)|,\\
\phi(r)&\approx\sum_k c_k g_k(r).
\end{aligned}
$$

The candidate library aggregates basis functions over pairwise displacements. Combining agents, time samples and realizations produces a regression $Ac\approx d$, where each column is the interaction induced by one candidate $g_k$ and $d$ contains the derivative targets. Polynomial and Fourier candidates are implemented. Recursive B-spline construction exists in the code, but the reviewed saved notebooks do not establish a successful B-spline experiment.

## My Implementation

I implemented candidate enumeration, pairwise-displacement construction, interaction aggregation, coefficient thresholding and active-set refitting, learned ODE assembly, and scientific visualization. NumPy supplies the numerical least-squares solves; SciPy supplies ODE integration. I also wrote a forward-difference helper, although the audited saved pipelines predominantly use analytic derivative targets.

This was an independent implementation from study of the original SINDy work, rather than use of a SINDy library. It does not imply invention of SINDy or of the underlying numerical solvers.

## Controlled Historical Results

The public case uses the **committed notebook record** at `a465c9f`, retained unchanged in the research repository. Later uncommitted notebook variants are separate records.

For the known polynomial interaction $\phi(r)=3.5r^2-7.1$, the saved ten-agent experiment recovers the constant and quadratic coefficients to displayed floating-point precision, with the remaining terms zero. This uses a degree-ten candidate library, threshold $0.025$, and clean analytic derivative targets.

{%
  include figure.liquid
  path="assets/img/projects/sindy/polynomial-kernel-recovery.png"
  width=644
  height=455
  zoomable=true
  alt="Original cached plot of the known polynomial interaction kernel and fitted curve, with a histogram showing sampled pairwise distances."
  caption="Committed Collective dynamics 3, cell 30/output 0: true and fitted polynomial kernel with the saved distance histogram. The histogram describes sampled distances, not an independent test distribution. No experiment was rerun."
  class="img-fluid"
  avoid_scaling=true
%}

A separate two-realization polynomial experiment retains a reference/learned trajectory overlay. Its learned rollout uses a training initial condition, so it demonstrates **same-initial-condition reconstruction**, not held-out forecasting.

{%
  include figure.liquid
  path="assets/img/projects/sindy/polynomial-trajectory-reconstruction.png"
  width=554
  height=472
  zoomable=true
  alt="Original cached comparison of reference and learned trajectories for ten agents in the two-realization polynomial interaction experiment."
  caption="Committed Collective dynamics 4, cell 25/output 0: historical trajectory reconstruction from a training initial condition. This is a separate configuration from the kernel figure above."
  class="img-fluid"
  avoid_scaling=true
%}

Other stored examples recover expected oscillator/Lorenz coefficient support, select a sine interaction term, or approximate a piecewise opinion kernel. The sine coefficient does not validate the historical Fourier rollout, and finite polynomial approximation of a discontinuous or sinusoidal kernel does not establish global accuracy.

## Limitations and Reproducibility

- Cached outputs and current library calls differ in several notebooks. Some omit an explicit polynomial flag; the Fourier example's cached column count differs from the current helper. A later local notebook variant stops with an empty-library error.
- Historical Fourier coefficient decoding and later local harmonic/array-shape issues prevent general trajectory-recovery claims. A notebook's B-spline heading does not describe its active polynomial fit.
- Analytic derivative targets, unnormalized high-degree monomials, limited distance support and unarchived seeds constrain interpretation. The saved random-offset example adds one scalar to derivatives; it is not an independent measurement-noise study.
- Same-initial-condition reconstruction and qualitative trajectory overlays are not independent predictive validation. No retained test-error distribution, repeated-seed study, uncertainty analysis, timing or memory benchmark supports a robustness or speedup claim.
- Synthetic initial-condition files and a tested historical environment are absent from the public commit. The repository documents these gaps and preserves the original numerical files; a clean clone is not an independently reproduced result.
- No Lennard–Jones SINDy result, doctoral-method comparison or completed mechanism-family selection is inferred from related presentations.

## Resources and Presentation Context

[GitHub repository](https://github.com/NipunideSilva/SINDy-for-collective-dynamics) contains the original implementation and notebooks, the two unchanged cached figures, exact provenance, dependency inventory and detailed historical limitations. The numerical sources and figures preserve their historical experimental records.

The existing [RAPS 2024 presentation]({{ '/publications/#desilva2024CURAPS' | relative_url }}), _Dynamics and Learning of Interacting Particle Systems_, credits Nipuni de Silva and Uresha Dias, with advisor James M. Greene. The deck qualitatively contrasts sparse representation and nonparametric learning: slides 5 and 8–10 discuss library sparsity, kernel flexibility and computational/data requirements. These are methodological observations rather than a matched timing, sample-efficiency or accuracy benchmark. The panels do not establish a byte-exact notebook/run mapping, and the slide’s sparse-optimization notation differs from the implemented threshold/refit procedure. The [ICERM 2024 poster]({{ '/publications/#desilva2024ICERM' | relative_url }}) lists a SINDy comparison as future work. Both original presentation records and their full credit remain unchanged.
