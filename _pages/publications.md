---
layout: page
permalink: /publications/
title: Research & Publications
description: Research in collective dynamics, scientific machine learning, and computational modeling, with preprints, presentations, and collaborative workshop reports.
nav: true
nav_order: 3
---

## Research Overview

My primary research develops mathematical and computational methods for learning dynamical systems from observational data. My completed doctoral research studied the simultaneous recovery of interaction laws and environmental forces in interacting particle systems, with an emphasis on interpretable models and numerical evaluation.

I am the first author and lead computational developer of the collective-dynamics research below. I led the research software and computational implementation; research design and writing involved substantial collaborative contributions from Ming Zhong and James M. Greene. My broader experience includes neural models of dynamics, model reduction, randomized numerical linear algebra, and collaborative statistical modeling.

## Research Areas

### Learning Collective Dynamics

My principal research focus is inferring how interacting agents influence one another and respond to environmental or self-propulsion forces. The work combines structured first- and second-order dynamical models with nonparametric and semi-parametric learning, B-spline approximation, variational least squares, and mechanism-based model selection.

### Scientific Machine Learning and System Identification

I study how mathematical structure can guide the discovery of governing equations from trajectory data. Beyond the collective-dynamics framework, my broader technical experience includes neural ODEs and sparse identification of nonlinear dynamics (SINDy). I am interested in models whose learned mechanisms can be interpreted and evaluated through simulation and prediction.

### Computational Mathematics and Model Reduction

Earlier work explored neural ODE models for two-dimensional vortex dynamics and neural-network approaches to reduced-order modeling. My broader computational experience also includes randomized matrix sketching and least-squares methods through a collaborative mathematical modeling program.

### Applied Mathematical and Statistical Modeling

Collaborative workshop work examined statistical approaches to evaluating synthetic healthcare data and variability in clinician assessments. These applied experiences complement my primary dynamical-systems research and inform my interest in reliable quantitative models for science and industry.

## Publications & Preprints

The research manuscript is publicly available as a preprint. Its status is **Preprint — under review**, as listed on [Ming Zhong's publication page](https://mingjzhong.github.io/publications.html) (checked December 6, 2026).

{% include bib_search.liquid %}

<div class="publications">
{% bibliography --group_by none --query @*[key=desilva2026learning]* %}
</div>

[Preprint on arXiv](https://arxiv.org/abs/2608.25181) · [Full text](https://arxiv.org/html/2608.25181v1) · [Research software](https://github.com/NipunideSilva/Collective-Dynamics-Learning-Algorithms)

The accompanying Python package implements simulation, force inference, trajectory prediction, model comparison, and numerical evaluation. The manuscript's original experiments and the repository's subsequent computational experiments retain separate provenance.

## Research Collaborations

- **[James M. Greene](https://jamesgreenelab.org/)** — Doctoral Advisor, Clarkson University. Shared research conceptualization, mathematical formulation, and manuscript development for the collective-dynamics research.
- **[Ming Zhong](https://mingjzhong.github.io/)** — Research Collaborator, University of Houston. Shared research conceptualization, mathematical formulation, and manuscript development for the collective-dynamics research.

See the [People page]({{ '/people/' | relative_url }}) for existing collaborator profiles, research-program participants, and community connections.

## Talks & Posters

Conference talks, research posters, and university presentations are listed separately. Presentations remain distinct from publications and project case studies.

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

## Research Programs & Industry Collaborations

### Mathematical Problems in Industry — Vironix Collaboration

I participated in the 2025 Mathematical Problems in Industry workshop in Claremont, California, collaborating with a multidisciplinary team on evaluating synthetic chronic kidney disease data for Vironix. The output below is a collaborative workshop report.

<div class="publications">
{% bibliography --group_by none --query @*[key=aminian2025ckd]* %}
</div>

[Workshop report](https://www.siam.org/media/coxjdvkn/2025vironix_final.pdf) · [Collaborative code](https://github.com/Harbour-N/Vironix_MPI_2025)

### SIAM Graduate Student Mathematical Modeling Camp

I participated in GSMMC 2025 in Pomona, California, working with a team on randomized matrix sketching and least-squares methods for classification. The collaborative report documents the group's computational study and lists Henry Boateng as mentor.

<div class="publications">
{% bibliography --group_by none --query @*[key=besabe2025randomized]* %}
</div>

[Camp report](https://www.siam.org/media/42tb0vd0/gsmmc2025_matrixskectching.pdf) · [Research-program and workshop profiles]({{ '/people/' | relative_url }})
