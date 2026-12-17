---
layout: page
title: "Autoencoder-Based Reduced-Order Modeling: Toward Latent-Space Neural ODEs"
description: "Exploratory encoder–decoder models for geometric and dynamical data, motivated by reduced-order Neural ODE modeling."
importance: 5
img: assets/img/projects/autoencoder-representation-learning/trefoil-reconstruction.png
category: "Research Software & Scientific Machine Learning"
published: true
case_study_status: content_approved
research_period: "2022–2023"
project_status: exploratory_research_with_university_presented_results
latent_workflow_status: not_established_by_reviewed_artifacts
repository_links_publicly_verified: false
---

## Research Motivation

In **2022–2023**, under **Marko Budišić’s guidance**, I investigated autoencoders alongside the vortex dynamics research, progressing from geometric compression and reconstruction to dynamical data. The goal was a reduced-order Neural ODE framework.

**University-presented exploratory research:** compression and reconstruction results were presented at Clarkson in October 2022. SIAM 2023 featured only direct Neural ODE results; the integrated reduced-order workflow was not demonstrated by that deadline.

## My Contributions

I independently developed and implemented the Python/TensorFlow–Keras autoencoder architectures across both repositories. Under Marko’s guidance, I investigated latent dimensions, compression, reconstruction losses and visual representations. The non-dynamical and dynamical experiments were sequential components of the same research investigation.

## Encoder–Decoder Methodology

An encoder maps an observation to a lower-dimensional representation; a decoder reconstructs the observation:

$$
\begin{aligned}
z&=E_\theta(x)\in\mathbb R^k, \\
\hat x&=D_\phi(z)\in\mathbb R^d,\quad k<d.
\end{aligned}
$$

The networks minimize mean squared reconstruction error,

$$
\mathcal L(\theta,\phi)=\frac{1}{Nd}\sum_{i=1}^N
\|D_\phi(E_\theta(x_i))-x_i\|_2^2.
$$

Dense networks used tanh, ReLU, sigmoid or linear layers, mostly Adam optimization, and several early-stopping configurations. A separate linear autoencoder example used stochastic gradient descent. These experiments learn snapshot reconstruction; reference-system integration is distinct from learning time evolution in the latent space.

## Intended Encoder–Neural ODE–Decoder Architecture

The intended continuous-time framework was

$$
\begin{aligned}
z(0)&=E_\theta(x(0)), \\
\frac{dz(t)}{dt}&=f_\psi(z(t)), \\
\hat x(t)&=D_\phi(z(t)).
\end{aligned}
$$

Here $x(t)\in\mathbb R^d$, $z(t)\in\mathbb R^k$ with $k<d$, and $\theta,\psi,\phi$ denote encoder, latent-dynamics and decoder parameters. **The latent evolution equation describes the intended extension; the reviewed presentations and notebooks do not establish an integrated forecasting implementation.** The notebook results evaluate direct reconstruction $D_\phi(E_\theta(x))$.

{%
  include figure.liquid
  path="assets/img/projects/autoencoder-representation-learning/intended-latent-node-architecture.svg"
  alt="Conceptual encoder to latent Neural ODE to decoder workflow. Solid encoder and decoder boxes identify investigated compression and reconstruction; the dashed latent dynamics box and arrows identify the unverified integrated extension."
  caption="Intended architecture, not an experimental result. Encoder–decoder components have notebook and university-presentation evidence; the integrated latent forecasting workflow is not established by the reviewed materials."
  class="img-fluid"
  width="380"
  avoid_scaling=true
%}

## Non-Dynamical Experiments

Circle families, individual circle points, a sphere and a trefoil knot provided geometric test data. Experiments ranged from compressing flattened circle samples from 252 to 126 coordinates to learning one-dimensional circle codes and two-dimensional sphere/trefoil representations.

{%
  include figure.liquid
  path="assets/img/projects/autoencoder-representation-learning/circle-latent-coordinate.png"
  alt="Learned one-dimensional circle code plotted against the true angle, showing a largely increasing branch and a discontinuity near the angular boundary."
  caption="Circle experiment: learned coordinate versus angle. The discontinuity illustrates the limitations of representing a closed curve with a single continuous real coordinate."
  class="img-fluid"
  width="424"
  avoid_scaling=true
%}

<div class="row">
  <div class="col-sm-6">
    {% include figure.liquid path="assets/img/projects/autoencoder-representation-learning/trefoil-test-data.png" alt="Original three-dimensional trefoil test samples, colored by their vertical coordinate." caption="Original trefoil test samples." class="img-fluid" width="293" avoid_scaling=true %}
  </div>
  <div class="col-sm-6">
    {% include figure.liquid path="assets/img/projects/autoencoder-representation-learning/trefoil-reconstruction.png" alt="Decoded three-dimensional trefoil samples with visible distortion and gaps around the central crossing regions." caption="Reconstruction through a two-coordinate bottleneck. Visible distortions remain; this is not a topology-preservation guarantee." class="img-fluid" width="293" avoid_scaling=true %}
  </div>
</div>

## Dynamical-Data Experiments

The investigation extended to **Van der Pol oscillator features**, **Hénon-map samples** and a **linear system with rotating and contracting directions**. Another notebook used an explicitly parameterized four-dimensional curve. Networks compressed snapshots into one or two latent coordinates; they did not learn a latent evolution equation.

## University-Presented Findings

In **Data Driven Reduced-Order Modeling Using Neural Networks**, a **MA 725 course presentation at Clarkson University on October 25, 2022**, I presented circle, trefoil and Hénon compression/reconstruction examples, plus a Lorenz-labelled **4→3→4** experiment. [Presentation record]({{ '/publications/' | relative_url }}#desilva2022clarkson) · [Slides, PDF pp. 12–18]({{ '/assets/pdf/presentation_MA725.pdf' | relative_url }}#page=12).

The Lorenz-labelled example starts from the Lorenz equations and reports the four-coordinate representation

$$
u=(x,\ y,\ \alpha z\cos(\alpha z),\ \alpha z\sin(\alpha z)).
$$

The slides show a **4–4–3–4–4 autoencoder with 71 trainable parameters**, reconstruction plots and loss curves. This is a presentation-supported representation result; its matching source and canonical run have not been recovered. It differs from the supplied notebook’s 4→2 parameterized-curve experiment.

<div class="row">
  <div class="col-sm-6">
    {% include figure.liquid path="assets/img/projects/autoencoder-representation-learning/ma725-lorenz-labelled-input.png" alt="Four-coordinate Lorenz-labelled presentation data shown using three spatial axes and a color bar for the fourth coordinate." caption="University presentation: input data, displayed in three axes plus color." class="img-fluid bg-white" width="345" avoid_scaling=true %}
  </div>
  <div class="col-sm-6">
    {% include figure.liquid path="assets/img/projects/autoencoder-representation-learning/ma725-lorenz-labelled-reconstruction.png" alt="Decoded four-coordinate samples from the university presentation, shown with the same spatial axes and fourth-coordinate color scale." caption="University presentation: reconstruction through three latent coordinates. Original slide 26 / PDF p. 18; no forecasting or speedup is established." class="img-fluid bg-white" width="345" avoid_scaling=true %}
  </div>
</div>

The **March 7, 2023 departmental seminar, Neural Ordinary Differential Equations**, presents direct-state spiral, circle and Van der Pol simulations. These are distinct from learned latent dynamics. [Presentation record]({{ '/publications/' | relative_url }}#desilva2023clarkson) · [Simulation slides, PDF pp. 12–13]({{ '/assets/pdf/presentation_school1.pdf' | relative_url }}#page=12).

## Archived Notebook Findings

The notebooks retain training/validation losses and reconstruction plots. Representative **last-logged validation MSEs** are:

<div class="table-responsive" markdown="1">

| Experiment                       | Validation MSE |
| :------------------------------- | -------------: |
| Circle points, notebook 6        |         0.0021 |
| Trefoil, notebook 8              |         0.0020 |
| Van der Pol features, notebook 1 |     0.00046927 |
| Hénon map, notebook 4            |         0.0026 |

</div>

These are archived notebook records, not numerical scores transcribed from the university slides. The cached values use different data representations and scaling. They are **not comparable model rankings, image-specific errors, independent test results or forecast metrics**. No experiment was rerun for this case study.

## Limitations and Future Research Directions

- Random snapshot splits and global or separately fitted split scalers limit the interpretation of validation losses. They do not establish generalization across trajectories or time.
- Historical notebooks contain source/runtime errors, incomplete state dependencies and obsolete library APIs. Some declared layers are disconnected from the active output graph; environment and canonical-model recovery remain necessary.
- PCA, SVD and DMD are mentioned as background alternatives in the course notes, not demonstrated comparisons. Neither a verified speedup nor an integrated latent forecast is established by the reviewed materials.
- The university’s 4→3→4 Lorenz-labelled demonstration and current 4→2 notebook curve are distinct experimental records. Source, parameters and exact run correspondence remain unresolved; slide “accuracy” is not treated as reconstruction or forecasting accuracy.
- Coupling to latent dynamics, decoded-rollout evaluation, stability/conservation and cost comparisons remain research directions in the available evidence. The reviewed presentations predate SIAM 2023; they do not establish whether an integrated workflow was completed subsequently.

## Related Research

{% assign related_vortex = site.projects | where: 'path', '_projects/reduced-order-modeling-vortex-dynamics.md' | first %}
{% if related_vortex %}
[Learning Two-Dimensional Vortex Dynamics with Neural ODEs]({{ related_vortex.url | relative_url }})
{% else %}
**Learning Two-Dimensional Vortex Dynamics with Neural ODEs**
{% endif %}

The companion study contains the direct trajectory models presented at SIAM. The historical connection between the investigations is confirmed; the existing repository artifacts do **not** establish an integrated autoencoder–vortex Neural ODE pipeline.

## Research Resources

{% if page.repository_links_publicly_verified %}

- [Non-dynamical autoencoder notebooks](https://github.com/NipunideSilva/Autoencoder_non_dynamical).
- [Dynamical-data autoencoder notebooks](https://github.com/NipunideSilva/Autoencoder_Dynamical).
  {% else %}
  Original notebook collections: **Autoencoder_non_dynamical** and **Autoencoder_Dynamical**.
  {% endif %}

{% comment %}
Approved for website publication; keep unavailable repository links withheld. Three experiment images are unchanged notebook PNGs and two are unchanged PowerPoint media; the separately labelled SVG is conceptual, not a numerical result. Repository links remain gated because anonymous access returns 404; no license/release clearance inferred. source commits, zero-based cell/output indices and hashes are in the private planning/provenance record. Autoencoder results were university-presented in October 2022; no autoencoder result is attributed to SIAM 2023. No general claim is made that latent results were never obtained later. User-confirmed independent implementation does not establish completion of latent dynamics or a computational link to vortex artifacts. Preserve the original notebooks and separate research records.
{% endcomment %}
