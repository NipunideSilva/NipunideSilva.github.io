// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-cv",
          title: "CV",
          description: "Academic curriculum vitae and applied mathematics résumé, covering research, teaching, and scientific computing.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-research-amp-publications",
          title: "Research &amp; Publications",
          description: "Research in collective dynamics, scientific machine learning, and computational modeling, with preprints, presentations, and collaborative workshop reports.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-people",
          title: "people",
          description: "Collaborators and advisors I work with",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Selected projects in scientific machine learning, applied mathematics, computational modeling, data science, and applied artificial intelligence.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-bookshelf",
          title: "bookshelf",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "University mathematics teaching, educational resources, and instructional development.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-professional-development",
          title: "Professional Development",
          description: "Certifications, research training, faculty development, and ongoing professional learning.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/professional-development/";
          },
        },{id: "books-atomic-habits",
          title: 'Atomic Habits',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/atomic-habits/";
            },},{id: "books-steve-jobs",
          title: 'Steve Jobs',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/steve-jobs/";
            },},{id: "books-ikigai-the-japanese-secret-to-a-long-and-happy-life",
          title: 'Ikigai: The Japanese Secret to a Long and Happy Life',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ikigai/";
            },},{id: "books-that-will-never-work-the-birth-of-netflix-and-the-amazing-life-of-an-idea",
          title: 'That Will Never Work: The Birth of Netflix and the Amazing Life of...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/that-will-never-work/";
            },},{id: "books-the-21-irrefutable-laws-of-leadership",
          title: 'The 21 Irrefutable Laws of Leadership',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-21-irrefutable-laws-of-leadership/";
            },},{id: "books-the-art-of-negotiation-how-to-improvise-agreement-in-a-chaotic-world",
          title: 'The Art of Negotiation: How to Improvise Agreement in a Chaotic World',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-art-of-negotiation/";
            },},{id: "books-the-psychology-of-money",
          title: 'The Psychology of Money',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the-psychology-of-money/";
            },},{id: "news-2023-i-presented-a-poster-on-neural-models-of-two-dimensional-vortex-dynamics-at-the-siam-conference-on-applications-of-dynamical-systems-ds23-in-portland-research-amp-amp-publications",
          title: '2023. I presented a poster on neural models of two-dimensional vortex dynamics at...',
          description: "",
          section: "News",},{id: "news-2024-2025-i-served-as-president-of-clarkson-university-s-sri-lankan-student-association-and-treasurer-of-its-graduate-student-association-people",
          title: '2024–2025. I served as President of Clarkson University’s Sri Lankan Student Association and...',
          description: "",
          section: "News",},{id: "news-2024-i-presented-a-poster-on-dynamics-and-learning-for-interacting-particle-systems-at-the-icerm-interacting-particle-systems-workshop-research-amp-amp-publications",
          title: '2024. I presented a poster on dynamics and learning for interacting particle systems...',
          description: "",
          section: "News",},{id: "news-june-2025-i-participated-in-the-siam-graduate-student-mathematical-modeling-camp-in-pomona-california-working-with-a-team-on-randomized-matrix-sketching-and-least-squares-methods-research-amp-amp-publications",
          title: 'June 2025. I participated in the SIAM Graduate Student Mathematical Modeling Camp in...',
          description: "",
          section: "News",},{id: "news-june-2025-i-participated-in-the-mpi-siam-workshop-in-claremont-california-collaborating-with-vironix-on-evaluating-synthetic-chronic-kidney-disease-data-research-amp-amp-publications",
          title: 'June 2025. I participated in the MPI–SIAM workshop in Claremont, California, collaborating with...',
          description: "",
          section: "News",},{id: "news-august-4-2026-i-completed-my-ph-d-in-mathematics-at-clarkson-university-about",
          title: 'August 4, 2026. I completed my Ph.D. in Mathematics at Clarkson University. About....',
          description: "",
          section: "News",},{id: "news-my-first-author-preprint-simultaneous-inference-of-environmental-and-interaction-forces-in-collective-dynamics-coauthored-with-ming-zhong-and-james-m-greene-is-available-on-arxiv-research-amp-amp-publications",
          title: 'My first-author preprint, Simultaneous inference of environmental and interaction forces in collective dynamics,...',
          description: "",
          section: "News",},{id: "news-september-15-2026-i-was-appointed-adjunct-instructor-of-mathematics-at-clarkson-university-teaching",
          title: 'September 15, 2026. I was appointed Adjunct Instructor of Mathematics at Clarkson University....',
          description: "",
          section: "News",},{id: "news-i-attended-the-keen-crescendo-faculty-development-workshop-at-clarkson-university-presented-by-dr-sidaard-gunasekaran-of-the-university-of-dayton-professional-development",
          title: 'I attended the KEEN Crescendo Faculty Development Workshop at Clarkson University, presented by...',
          description: "",
          section: "News",},{id: "news-attended-the-clarkson-ai-institute-s-anyone-s-workbench-ai-in-two-hours-workshop-exploring-ai-agents-workflow-automation-and-human-in-the-loop-system-design-professional-development",
          title: 'Attended the Clarkson AI Institute’s Anyone’s Workbench: AI in Two Hours workshop, exploring...',
          description: "",
          section: "News",},{id: "projects-autoencoder-based-reduced-order-modeling-toward-latent-space-neural-odes",
          title: 'Autoencoder-Based Reduced-Order Modeling: Toward Latent-Space Neural ODEs',
          description: "Exploratory encoder–decoder models for geometric and dynamical data, motivated by reduced-order Neural ODE modeling.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/autoencoder-representation-learning-reduced-order-modeling/";
            },},{id: "projects-geospatial-analysis-and-animated-visualization-of-educational-attainment",
          title: 'Geospatial Analysis and Animated Visualization of Educational Attainment',
          description: "R-based Census data acquisition, spatial sampling and animated dot-density maps of educational attainment in St. Lawrence County, New York.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/geospatial-educational-attainment-analysis/";
            },},{id: "projects-hierarchical-bayesian-modeling-of-covid-19-mortality",
          title: 'Hierarchical Bayesian Modeling of COVID-19 Mortality',
          description: "Collaborative graduate-coursework modeling of reported death counts with Poisson–Gamma models and MCMC diagnostics.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hierarchical-bayesian-mortality-modeling/";
            },},{id: "projects-learning-governing-mechanisms-in-collective-dynamics",
          title: 'Learning Governing Mechanisms in Collective Dynamics',
          description: "Learning interaction kernels and environmental forces in collective dynamical systems from trajectory data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/learning-interaction-laws-collective-dynamics/";
            },},{id: "projects-synthetic-healthcare-data-analysis-mpi-siam-2025",
          title: 'Synthetic Healthcare Data Analysis — MPI–SIAM 2025',
          description: "Domain-aware evaluation of synthetic data using proxy discriminators and the Nick–Nipuni weighting scheme.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/machine-learning-healthcare-decision-support/";
            },},{id: "projects-randomized-matrix-sketching-and-least-squares-methods-for-classification-problems",
          title: 'Randomized Matrix Sketching and Least Squares Methods for Classification Problems',
          description: "Johnson–Lindenstrauss embeddings, randomized matrix sketching and least-squares classification for high-dimensional data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/randomized-linear-algebra-scalable-learning/";
            },},{id: "projects-learning-two-dimensional-vortex-dynamics-with-neural-odes",
          title: 'Learning Two-Dimensional Vortex Dynamics with Neural ODEs',
          description: "Neural ODE learning of point-vortex trajectories, network-width experiments and historical prediction results.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/reduced-order-modeling-vortex-dynamics/";
            },},{id: "projects-sparse-identification-of-interaction-laws-in-collective-dynamics",
          title: 'Sparse Identification of Interaction Laws in Collective Dynamics',
          description: "An independent Python implementation of SINDy for exploratory equation discovery and interaction-kernel identification.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sparse-identification-nonlinear-dynamics/";
            },},{id: "projects-dynamic-mode-decomposition-of-strait-of-gibraltar-surface-currents",
          title: 'Dynamic Mode Decomposition of Strait of Gibraltar Surface Currents',
          description: "SVD, spectral analysis and autonomous temporal continuation of simulated surface currents.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/tidal-dynamics-forecasting/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/nipuni_de_silva_cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6E%69%70%75%6E%69%73%64%73%72@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Ji2NkgcAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0009-0442-2538", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/nipunisdsr", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/NipunideSilva", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/SeekerNS", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
