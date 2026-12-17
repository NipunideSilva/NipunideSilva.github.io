---
layout: page
title: "Synthetic Healthcare Data Analysis — MPI–SIAM 2025"
description: "Domain-aware evaluation of synthetic data using proxy discriminators and the Nick–Nipuni weighting scheme."
importance: 8
img: assets/img/projects/synthetic-healthcare-data/nick-nipuni-latent-space.png
category: "Applied Mathematics & Data Science"
published: true
case_study_status: content_approved
project_status: completed_workshop_research
report_status: publicly_available_workshop_report
---

## Research Problem

How does an evaluator's experience influence whether synthetic data appears realistic? At the June 9–13, 2025 Mathematical Problems in Industry workshop, our team worked with Vironix on evaluating synthetic chronic kidney disease (CKD) data. Limited clinician observations motivated proxy experiments that separate familiarity with a population from the ability to distinguish real and generated samples.

## My Contributions

My focus was **Proxy B: the Boot Approach** and **co-development of the Nick–Nipuni weighting scheme with Nicholas Harbour**. The report credits **Sucharitha Dodamgodage, Nicholas Harbour and Nipuni de Silva** with primary responsibility for §9.2 and §9.3, the comparison between virtual clinicians.

These were collaborative contributions. The report describes flexible, shared responsibilities; it does not assign individual notebooks, figures or experimental runs. The results below are team findings.

## Mathematical and Computational Approach

### Proxy B: learning a domain of expertise

Fashion-MNIST footwear served as a nonmedical proxy: separate discriminator networks were trained on boots, sandals, or both, then evaluated on unseen real and generated images. An autoencoder representation and principal component analysis (PCA) visualization illustrated differences between the specialists' training domains.

{%
  include figure.liquid
  path="assets/img/projects/synthetic-healthcare-data/proxy-b-discriminator-confidence.png"
  alt="Three bar charts compare real-image confidence for sandals and ankle boots from a jointly trained discriminator, a boot specialist and a sandal specialist. Each specialist has higher confidence for its own footwear category."
  caption="Report Figure 8 (§9.2, p. 17): real-image discriminator confidence across training domains. These plotted scores are confidence values, not independently established classification accuracies."
  class="img-fluid"
  avoid_scaling=true
%}

### Nick–Nipuni weighting

The scheme embeds a test image, measures its Euclidean distance from each expert's training-domain centroid, and uses similarity to reweight the experts' scores. The following notation summarizes its embedding and Euclidean-distance steps, rather than reproducing a report equation:

$$
\begin{aligned}
z &= E(x), \\
d_j(x) &= \|z-\mu_j\|_2.
\end{aligned}
$$

where $E$ is the encoder and $\mu_j$ the domain centroid. The intended weighting favors familiar samples. Section 9.2.1 describes the steps but does **not specify an explicit distance-to-weight formula**.

{%
  include figure.liquid
  path="assets/img/projects/synthetic-healthcare-data/nick-nipuni-latent-space.png"
  alt="PCA projection of encoded sandal and boot images, with two marked centroids and arrows from a red test point to each centroid. The class distributions overlap."
  caption="Report Figure 9 (§9.2.1, p. 19): PCA projection of the autoencoder latent space, showing class centroids and Euclidean distances to a test point. The projection illustrates the weighting idea; it does not establish calibrated uncertainty."
  class="img-fluid"
  avoid_scaling=true
%}

## Results and Evaluation

**The initial Euclidean weighting did not succeed.** Section 9.2.1 reports that combining the two specialists with this simple rule was unsuccessful. The result motivates evaluating richer similarity measures and recognizing samples outside every expert's domain, rather than claiming improved accuracy.

{%
  include figure.liquid
  path="assets/img/projects/synthetic-healthcare-data/nick-nipuni-weighted-consensus.png"
  alt="Bar chart of weighted real-image contributions from sandal and ankle-boot discriminators, both below one half."
  caption="Report Figure 10 (§9.2.1, p. 20): weighted contributions from the two specialists. The report identifies this Euclidean reweighting experiment as unsuccessful; the bars are not accuracy or improvement estimates."
  class="img-fluid"
  avoid_scaling=true
%}

Section 9.3 compares Gaussian mixture model (GMM) and adversarial discriminator proxies using Iimori CKD data. Evaluations used **100 real and 100 synthetic patient profiles**. As generative adversarial network (GAN) training progressed, maximum mean discrepancy (MMD) decreased and the GMM accepted more synthetic profiles as real; the co-trained discriminator retained a different response.

{%
  include figure.liquid
  path="assets/img/projects/synthetic-healthcare-data/virtual-clinician-comparison.png"
  alt="Curves over 200 GAN training epochs show decreasing MMD in blue, increasing GMM synthetic-as-real acceptance in red and fluctuating discriminator acceptance in green."
  caption="Report Figure 12 (§9.3, p. 22): distribution discrepancy and synthetic-as-real rates during GAN training. Blue is MMD, a discrepancy measure; red and green are fooling rates for the GMM and GAN discriminator. They share an axis but represent different quantities."
  class="img-fluid"
  avoid_scaling=true
%}

These are original report results, not new experiments or an independent reproduction.

## Implementation and Limitations

- The collaborative repository contains Fashion-MNIST and Iimori analysis artifacts. Exact notebook-to-figure/run mapping and individual code ownership remain unassigned.
- Footwear discriminators are proxies for expertise, not validated clinician models. Limited real-clinician data prevents establishing which bias mechanism dominates.
- A centroid and Euclidean distance can poorly represent overlapping or non-convex domains. Out-of-domain rejection and alternative similarity measures remain proposed improvements.
- The report's Figure 8 plots confidence while nearby prose uses accuracy language. No accuracy percentage is inferred here; score definitions, splits, seeds and repeated-run uncertainty require source-level verification.
- No clinical deployment, diagnostic benefit, successful weighting improvement or calibrated uncertainty is claimed.

## Related Resources

**Analysis of Clinician Evaluation of Synthetic Chronic Kidney Disease Data** — collaborative MPI–SIAM workshop report, 2025.

**Authors:** Manuchehr Aminian, Nipuni de Silva, Sucharitha Dodamgodage, David A. Edwards, Darsh Gandhi, Nicholas Harbour, Hai Van Le, Luan Lopes, Adam Petrucci and Thabo Samakhoana.

- [Local report PDF]({{ '/assets/pdf/2025vironix_final.pdf' | relative_url }}): [Proxy B, §§9.2–9.2.1]({{ '/assets/pdf/2025vironix_final.pdf' | relative_url }}#page=16) · [Virtual-clinician comparison, §9.3]({{ '/assets/pdf/2025vironix_final.pdf' | relative_url }}#page=21) · [Author contributions]({{ '/assets/pdf/2025vironix_final.pdf' | relative_url }}#page=31).
- [Official SIAM report](https://www.siam.org/media/coxjdvkn/2025vironix_final.pdf).
- [Collaborative GitHub repository](https://github.com/Harbour-N/Vironix_MPI_2025).
- [Google Scholar publication](https://scholar.google.com/citations?view_op=view_citation&hl=en&user=Ji2NkgcAAAAJ&citation_for_view=Ji2NkgcAAAAJ:u5HHmVD_uO8C).

<!-- Figure assets are faithful crops of the existing report, not newly generated experimental plots. Preserve the unchanged PDF and distinguish named co-development from individual implementation/run ownership. -->
