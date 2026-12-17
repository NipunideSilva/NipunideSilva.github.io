---
layout: page
title: "Randomized Matrix Sketching and Least Squares Methods for Classification Problems"
description: "Johnson–Lindenstrauss embeddings, randomized matrix sketching and least-squares classification for high-dimensional data."
importance: 5
img: assets/img/projects/randomized-matrix-sketching/subspace-projection.png
category: "Applied Mathematics & Data Science"
published: true
case_study_status: content_approved
project_status: completed_workshop_research
report_status: publicly_available_workshop_report
---

## Research Problem

Can random projections make classification less demanding in storage and computation? This GSMMC 2025 collaboration explored Gaussian, sparse Johnson–Lindenstrauss (SJLT) and subsampled randomized Hadamard (SRHT) sketches for least-squares and subspace classifiers on biomedical benchmark data.

## JL Theory and Mathematical Methodology

The Johnson–Lindenstrauss (JL) theorem motivates dimensionality reduction that approximately preserves distances among a finite set of vectors. A normalized Gaussian map is $f(z)=Gz/\sqrt{s}$, where $G\in\mathbb{R}^{s\times D}$ has independent standard-normal entries. For a suitable projection size $s=O(\varepsilon^{-2}\log N)$, the target guarantee for $N$ points is

$$
\begin{aligned}
(1-\varepsilon)\|u-v\|_2^2
&\leq \|f(u)-f(v)\|_2^2 \\
&\leq (1+\varepsilon)\|u-v\|_2^2.
\end{aligned}
$$

[JL background: Dasgupta and Gupta](https://web.stanford.edu/class/cs114/readings/JL-Dasgupta.pdf). The project applies this established theorem.

For a design matrix $A\in\mathbb{R}^{m\times d}$, row sketching compresses the observations while retaining $d$ predictor coefficients:

$$
\begin{aligned}
S &\in\mathbb{R}^{s\times m}, \\
(A,b) &\xrightarrow{\ S\ }(SA,Sb), \\
\widehat{x}_S &=\arg\min_x\|SAx-Sb\|_2.
\end{aligned}
$$

- **Least-squares classification:** solve the sketched system using SVD-based methods; classify a new observation by the sign of its fitted linear score.
- **SJLT:** construct sparse signed combinations of rows and matching target values, using uniform or interval-based sampling.
- **Broader team methods:** randomized SVD uses a range sketch, QR orthogonalization and SVD of a smaller projected matrix. SRHT-based class subspaces provide a separate distance-to-subspace classifier.

{%
  include figure.liquid
  path="assets/img/projects/randomized-matrix-sketching/subspace-projection.png"
  alt="A vector y and its orthogonal projection onto the plane spanned by u1 and u2; a dashed perpendicular segment shows the projection residual."
  caption="Class-subspace geometry from Figure 1 of the team report. This illustrates orthogonal projection, not an empirical JL distance-preservation experiment."
  class="img-fluid"
  avoid_scaling=true
%}

## My Contributions

My individual research focus was the **JL theorem and randomized dimensionality reduction**. My subgroup worked on the **SJLT and least-squares components**; I also applied SVD within this collaboration. A different subgroup worked on SRHT.

The numerical findings below are collaborative team results.

## Computational Artifacts

The report contains MATLAB listings for Gaussian JL distance checks and sketched least squares (Appendix 7.1), SJLT (7.2), SRHT (7.3) and randomized-SVD subspace projection (7.4). The JL example checks distances between **columns of the training matrix**, not patient-to-patient distances. Full reproduction requires the original data files and referenced routines.

## Reported Results

### WDBC: binary classification

The report uses 300 training and 260 validation observations, with 30 features. Accuracies below are transcribed from §4.1, not independently rerun.

<div class="table-responsive" markdown="1">

| Method                      | Training accuracy (%) | Validation accuracy (%) |
| :-------------------------- | --------------------: | ----------------------: |
| Deterministic least squares |               95.3333 |                 96.9231 |
| SJLT least squares          |               94.6667 |                 95.7692 |
| SRHT least squares          |               95.3333 |                 96.9231 |

</div>

### LC25000: limits of generalization

Table 1 reports an 80/20 split. The binary task uses colon images; the subspace method addresses all five classes. These are **different classification tasks**.

<div class="table-responsive" markdown="1">

| Task and method                      | Training accuracy (%) | Validation accuracy (%) |
| :----------------------------------- | --------------------: | ----------------------: |
| Binary: deterministic least squares  |               88.9875 |                 54.9000 |
| Binary: SJLT, 10 reported trials     |       57.3000–59.3250 |         52.3500–56.3500 |
| Binary: SRHT least squares           |          Not reported |                 64.0000 |
| Five-class: SRHT subspace projection |               98.9100 |                 35.4200 |

</div>

SJLT ranges summarize the ten listed trials; they are not means or confidence intervals. The large training–validation gap in the five-class experiment highlights limited generalization.

## Limitations

- Pairwise JL distance preservation alone does not establish a least-squares residual-subspace guarantee, recover numerical rank or guarantee classification accuracy. See [Woodruff's subspace-embedding background](https://arxiv.org/abs/1411.4357).
- Reported accuracy does not establish measured runtime or memory speedups. Seeds, split provenance and executable source dependencies require a reproducibility review.
- These are benchmark experiments, not validated clinical models.

## Workshop Report and Code

**Randomized Matrix Sketching and Least Squares Methods for Classification Problems** — GSMMC 2025 workshop report, not a journal publication.

**Authors:** Lander Besabe, Harshit Bhatt, Kendra Calman, Jessie Chen, Nipuni de Silva, Sucharitha Dodamgodage, Mahrokh Najaf, Rebecca Rodrigues and Thabo Samakhoana.

**Mentor:** Henry Boateng. The report specifies equal contributions and alphabetical author order.

- [Workshop report (SIAM PDF)](https://www.siam.org/media/42tb0vd0/gsmmc2025_matrixskectching.pdf).
- [MATLAB listings, including the JL example: Appendices 7.1–7.4]({{ '/assets/pdf/gsmmc2025_matrixskectching.pdf' | relative_url }}#page=11).
- [Google Scholar publication](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Ji2NkgcAAAAJ&citation_for_view=Ji2NkgcAAAAJ:u-x6o8ySG0sC).
- [Research & Publications record]({{ '/publications/' | relative_url }}#besabe2025randomized).

<!-- Specific authorship of theoretical exposition, code/functions, figures and experimental runs remains to be confirmed. No standalone repository URL or reproduction result is invented. -->
