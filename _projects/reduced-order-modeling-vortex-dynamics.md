---
layout: page
title: "Learning Two-Dimensional Vortex Dynamics with Neural ODEs"
description: "Neural ODE learning of point-vortex trajectories, network-width experiments and historical prediction results."
importance: 4
img: assets/img/projects/vortex-dynamics/collision-trajectory-width200.png
category: "Research Software & Scientific Machine Learning"
published: true
case_study_status: content_approved
research_period: "2022–2023"
project_status: historical_research_presented_2023
repository_release_status: released
repository_released: true
repository_url: https://github.com/NipunideSilva/Learning-the-Two-Dimensional-Vortex-Dynamics
---

## Research Motivation

Can a neural network learn the evolution of interacting vortices from trajectory observations? Conducted in **2022–2023** under **Marko Budišić’s guidance**, this collaborative research explored neural ordinary differential equations (NODEs) as coordinate-based models of two-dimensional point-vortex dynamics. Historical experiments examined trajectory reconstruction, temporal continuation and network width; dimensionality reduction remained a research direction.

## Mathematical Background

Marko generated the reference trajectory dataset. The project's Julia simulation foundation uses planar **Biot–Savart dynamics** with fixed vortex circulations and **Tsit5** integration. With $R(a,b)=(-b,a)$, the point-vortex law is

$$
\dot{\mathbf r}_i=\sum_{j\ne i}\frac{\Gamma_j}{2\pi}
\frac{R(\mathbf r_i-\mathbf r_j)}{\|\mathbf r_i-\mathbf r_j\|^2}.
$$

Here $\mathbf r_i$ is a vortex position and $\Gamma_j$ its circulation. This is a point-vortex model, rather than a full fluid simulation. The mathematical formulation, Julia simulator, numerical simulation and dataset generation are **not my individual contributions**.

## Neural ODE Methodology

My Python implementation learned an autonomous vector field,

$$
\begin{aligned}
\dot{\mathbf y}&=f_\theta(\mathbf y), \\
\mathbf y&=(x_1,\ldots,x_4,y_1,\ldots,y_4)\in\mathbb R^8.
\end{aligned}
$$

The learning models use fully connected ReLU networks, a Dopri5 ODE solver, mean absolute coordinate error and RMSprop optimization. Network-width experiments examined hidden-layer capacity; widths such as 50, 200, 400 and 800 are **neuron counts**, not reduced physical-state dimensions.

## My Contributions

I led:

- Neural ODE architecture development, Python implementation and model training.
- Hyperparameter and network-width experiments.
- Trajectory prediction and numerical evaluation.
- Scientific figures and animations.
- Poster preparation and presentation.

**Research design and methodology were shared with Marko Budišić.** He generated the vortex trajectory dataset. These lead computational responsibilities do not imply sole intellectual ownership of the research.

## Historical Computational Results

### Trajectory reconstruction

The original figures show agreement with reference trajectories alongside visible deviations. The animation below displays successive trajectory fits during optimization, **not vortices moving through physical time**. The static panel and animation are separate historical artifacts; their exact run pairing is unconfirmed.

{%
  include research_animation.liquid
  id="vortex-trajectory-learning"
  path="assets/video/projects/vortex-dynamics/trajectory-fitting-progress.gif"
  poster="assets/img/projects/vortex-dynamics/collision-trajectory-width200.png"
  link="/assets/video/projects/vortex-dynamics/trajectory-fitting-progress.gif"
  alt="Successive neural ODE trajectory fits during optimization, with blue reference curves and dotted orange predictions; the changing axes reflect early divergence and later closer agreement."
  poster_alt="Four-vortex trajectory comparison: blue reference paths and dotted orange learned paths in the original panel labelled hidden width 200 and iteration 5000."
  caption="Original reconstruction examples. Static panel: nominal width 200, iteration 5,000. Animation: successive optimization snapshots from a separately saved run; width unassigned. Neither establishes generalization to independent initial conditions."
  size="1.3 MB"
  width="600"
  height="600"
%}

Four saved reconstruction-loss records have terminal normalized-coordinate errors of approximately **0.00937, 0.00729, 0.01212 and 0.02821**, nominally labelled widths 800, 400, 200 and 50. These are historical single-trajectory records, **not aggregate benchmark errors or a validated ranking**. No new experiment was run for this case study.

### Conditioned temporal continuation

Temporal experiments learned from the first 80 samples and continued over the final 20, restarting from the **observed state at sample 80**. This tests conditioned continuation rather than an uninterrupted forecast from the last learned training state.

{%
  include research_animation.liquid
  id="vortex-temporal-continuation"
  path="assets/video/projects/vortex-dynamics/conditioned-continuation-progress.gif"
  poster="assets/img/projects/vortex-dynamics/conditioned-temporal-continuation.png"
  link="/assets/video/projects/vortex-dynamics/conditioned-continuation-progress.gif"
  alt="Successive fits compare blue reference vortex paths, orange predictions over the observed segment and light-blue continuation from an observed boundary state."
  poster_alt="Reference vortex trajectories in dark blue, first-80-sample reconstruction in orange and final-20-sample conditioned continuation in light blue."
  caption="Original temporal-continuation examples. The static panel is saved at iteration 4,500; the animation shows optimization progress. Hidden width is unassigned because multiple variants share output paths."
  size="1.2 MB"
  width="600"
  height="600"
  load_script=false
%}

## Scientific Limitations

- The dataset contains **59 records but only 15 distinct trajectories**. Every held-out row in the recorded seeded split has an exact training duplicate, so these experiments do not establish independent-trajectory generalization.
- Scaling was fitted to the complete dataset. Temporal training and continuation also use slightly different normalized time spacings; the physical-time mapping needs recovery.
- Both supplied model archives contain width-200 tensor shapes, including one labelled width 800. Generic output paths prevent assigning every result to a verified configuration.
- The historical smoothed-loss comparison divides a 40-sample moving sum by 200 and is excluded here.
- No completed reduced-order dynamical model, validated speedup, conservation guarantee or newly reproduced result is claimed. Future evaluation improvements must remain separate from the historical experiments.

## Related Research

{% assign related_autoencoder = site.projects | where: 'path', '_projects/autoencoder-representation-learning-reduced-order-modeling.md' | first %}
{% if related_autoencoder %}
[Autoencoder-Based Reduced-Order Modeling: Toward Latent-Space Neural ODEs]({{ related_autoencoder.url | relative_url }})
{% else %}
**Autoencoder-Based Reduced-Order Modeling: Toward Latent-Space Neural ODEs**
{% endif %}

The companion investigation contains independently implemented autoencoder compression and reconstruction presented at Clarkson in October 2022. **Only direct Neural ODE results were presented at SIAM 2023.** The historical connection does not establish an integrated autoencoder–vortex modeling pipeline.

## Research Resources

{% if page.repository_released %}
[Research software and historical artifacts]({{ page.repository_url }})
{% endif %}

**Joint poster:** Nipuni de Silva and Marko Budišić, SIAM Conference on Applications of Dynamical Systems (DS23), Portland, May 2023.

- [Original research poster]({{ '/assets/pdf/poster_SIAM2023.pdf' | relative_url }}).
- [SIAM poster record]({{ '/publications/' | relative_url }}#desilva2023SIAM) · [March 2023 Neural ODE seminar]({{ '/publications/' | relative_url }}#desilva2023clarkson) · [October 2022 autoencoder presentation]({{ '/publications/' | relative_url }}#desilva2022clarkson).
- **Reference simulation foundation:** VortexDynamics.jl, supplied by Marko Budišić.

{% comment %}
Approved for website publication. Repository released at 1506b091 with the cleared dataset and Nipuni-led artifacts; collaborator simulator code and restricted third-party originals remain local. The 35-file remote tree was verified in a fresh clone. Separate autoencoder repositories are not evidence of a vortex latent-ROM pipeline. Preserve the approved presentation title and all eight presentation entries.
{% endcomment %}
