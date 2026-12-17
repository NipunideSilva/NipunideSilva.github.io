---
layout: about
title: About
permalink: /
subtitle: Applied Mathematician & Scientific Machine Learning Researcher

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false # crops the image to make it circular

professional_identity: |
  **Adjunct Instructor of Mathematics, Clarkson University**

  Ph.D. in Mathematics, Clarkson University, August, 2026

selected_papers: false # The featured research below links to the published case study.
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  limit: 5 # the five most recent announcements; the News heading links to the full archive

latest_posts:
  enabled: false # The existing personal-development post is outside the homepage's research focus.
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

### About Me

My research centers on data-driven modeling of dynamical systems. I develop mathematical and computational methods to discover governing mechanisms from observations, with a focus on interpretable models and numerical evaluation.

In 2022–2023, I investigated Neural ODEs and autoencoders under Marko Budišić’s guidance. Following his departure, I began a distinct doctoral project on collective dynamics under James M. Greene, with Ming Zhong as a research collaborator. Alongside research, I teach university-level mathematics.

### Research Interests

<div class="row research-interests-feature align-items-center mb-2">
  <div class="col-12 research-interests-list">
    <ul>
      <li>Scientific Machine Learning</li>
      <li>Data-Driven Dynamical Systems</li>
      <li>Inverse Problems and System Identification</li>
      <li>Interacting Particle Systems and Collective Dynamics</li>
      <li>Numerical Analysis and Scientific Computing</li>
      <li>Statistical Learning and Model Reduction</li>
    </ul>
  </div>
  <div class="col-12 research-visual text-center mt-3 mt-lg-0">
    {%
      include research_video.liquid
      id="featured-levy"
      path="assets/video/projects/collective-dynamics/levy-true-versus-learned.mp4"
      poster="assets/img/projects/collective-dynamics/levy-nonparametric-static.png"
      link="/projects/learning-interaction-laws-collective-dynamics/"
      width="1980"
      height="1980"
      alt="True (blue) and nonparametrically learned (orange) Levy model trajectories, with coordinate axes, time label, direction markers and legend."
      poster_alt="Static final frame at t = 4.25: true (blue) and nonparametrically learned (orange) Levy model trajectories, with coordinate axes and legend."
      caption="Levy model: true versus learned trajectories."
    %}
  </div>
</div>

### Selected Research

<span id="desilva2026learning"></span>

#### [Learning Governing Mechanisms in Collective Dynamics]({{ '/projects/learning-interaction-laws-collective-dynamics/' | relative_url }})

I am the first author and lead computational developer of this research, with shared research design and writing contributions from Ming Zhong and James M. Greene.

**Preprint — under review.** [Read on arXiv](https://arxiv.org/abs/2608.25181) · [Research software](https://github.com/NipunideSilva/Collective-Dynamics-Learning-Algorithms)

## Technical Expertise

- **Applied Mathematics and Numerical Methods:** Dynamical systems, inverse problems, system identification, variational methods, B-splines, numerical linear algebra, least squares, SVD, pseudoinverse methods, numerical simulation, and error analysis.
- **Machine Learning and Data Analysis:** Nonparametric and semi-parametric estimation, model selection, Sparse Identification of Nonlinear Dynamics (SINDy), Neural ODEs, Dynamic Mode Decomposition (DMD), model reduction, PCA, ICA, FDA, and classification.
- **Programming and Scientific Computing:** Python, MATLAB, R, Julia, NumPy, SciPy, PyTorch, Matplotlib, Jupyter, Git, LaTeX, and Python package development.

[Full academic CV and résumé downloads]({{ '/cv/' | relative_url }}).

### Contact

- **Primary (personal):** [nipunisdsr@gmail.com](mailto:nipunisdsr@gmail.com)
- **Secondary (university):** [nrammini@clarkson.edu](mailto:nrammini@clarkson.edu)
