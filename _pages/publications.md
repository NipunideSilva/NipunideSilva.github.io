---
layout: page
permalink: /publications/
title: Research & Publications
description: Research in collective dynamics, scientific machine learning, and computational modeling, with preprints, presentations, and collaborative workshop reports.
nav: true
nav_order: 3
---

## Research Overview

My overarching research theme is **data-driven modeling of dynamical systems**. My completed doctoral research studies the joint recovery of interaction laws and environmental forces, emphasizing interpretable models and numerical evaluation.

## Research Areas

- <span id="learning-collective-dynamics"></span>**Learning Collective Dynamics:** Joint inference of interaction kernels and environmental forces in interacting particle systems using structured dynamical models, B-splines and variational least squares.
- <span id="scientific-machine-learning-and-system-identification"></span>**Scientific Machine Learning and System Identification:** Data-driven equation discovery guided by mathematical structure, with broader technical experience in neural ODEs and SINDy.
- <span id="computational-mathematics-and-model-reduction"></span>**Computational Mathematics and Model Reduction:** Direct Neural ODE models of vortex dynamics, exploratory autoencoder compression and reconstruction, and collaborative randomized numerical linear algebra.
- <span id="applied-mathematical-and-statistical-modeling"></span>**Applied Mathematical and Statistical Modeling:** Collaborative evaluation of synthetic healthcare data and variability in clinician assessments.

## Publications & Preprints

The research manuscript is publicly available as a **Preprint — under review**.

{% include bib_search.liquid %}

<div class="publications">
{% bibliography --group_by none --query @*[key=desilva2026learning]* %}
</div>

[Preprint on arXiv](https://arxiv.org/abs/2608.25181) · [Full text](https://arxiv.org/html/2608.25181v1) · [Project methods and computational examples]({{ '/projects/learning-interaction-laws-collective-dynamics/' | relative_url }})

## Research Collaborations

- **[James M. Greene](https://jamesgreenelab.org/)** — Doctoral Advisor, Clarkson University.
- **[Ming Zhong](https://mingjzhong.github.io/)** — Research Collaborator, University of Houston.
- **Marko Budišić** — Guidance for the vortex dynamics and autoencoder investigations, 2022–2023.

I am the first author and lead computational developer of the collective-dynamics research; conceptualization, mathematical formulation and writing were shared with James M. Greene and Ming Zhong. See [People]({{ '/people/' | relative_url }}) for their profiles and research-program connections.

The 2022–2023 investigations preceded a distinct doctoral collective-dynamics project under James M. Greene, begun after Marko Budišić’s departure, with Ming Zhong as collaborator. They share a data-driven dynamical-systems theme; the doctoral project is not presented as a methodological extension of the autoencoder experiments.

## Talks & Posters

### Conference Talk

<div class="publications">
{% bibliography --group_by none --query @misc[key=desilva2025MAA]* %}
</div>

### Research Posters

<div class="publications">
{% bibliography --group_by none --query @misc[key=desilva2025IMSI]* %}
{% bibliography --group_by none --query @misc[key=desilva2024ICERM]* %}
{% bibliography --group_by none --query @misc[key=desilva2023NNP]* %}
{% bibliography --group_by none --query @misc[key=desilva2023SIAM]* %}
</div>

### University Presentations

<div class="publications">
{% bibliography --group_by none --query @misc[key=desilva2024CURAPS]* %}
{% bibliography --group_by none --query @misc[key=desilva2023clarkson]* %}
{% bibliography --group_by none --query @misc[key=desilva2022clarkson]* %}
</div>

{% assign vortex_case = site.projects | where: 'path', '_projects/reduced-order-modeling-vortex-dynamics.md' | first %}
{% assign autoencoder_case = site.projects | where: 'path', '_projects/autoencoder-representation-learning-reduced-order-modeling.md' | first %}
{% if vortex_case or autoencoder_case %}
**Related case studies:**
{% if vortex_case %}[Vortex dynamics]({{ vortex_case.url | relative_url }}) — SIAM DS23 poster and March 2023 Neural ODE seminar.{% endif %}
{% if autoencoder_case %}[Autoencoder representation learning]({{ autoencoder_case.url | relative_url }}) — October 2022 MA 725 results.{% endif %}
{% endif %}

## Research Programs & Industry Collaborations

### Mathematical Problems in Industry — Vironix Collaboration

At MPI 2025 in Claremont, California, I collaborated with a multidisciplinary team on evaluating synthetic chronic kidney disease data for Vironix. The output is a workshop report.

<div class="publications">
{% bibliography --group_by none --query @*[key=aminian2025ckd]* %}
</div>

### SIAM Graduate Student Mathematical Modeling Camp

The GSMMC 2025 team studied randomized matrix sketching and least-squares classification in Pomona, California, with Henry Boateng as mentor.

<div class="publications">
{% bibliography --group_by none --query @*[key=besabe2025randomized]* %}
</div>

[Research-program and workshop profiles]({{ '/people/' | relative_url }})
