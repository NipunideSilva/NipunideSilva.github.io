// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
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
          title: "projects",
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
        },{id: "books-steve-jobs",
          title: 'Steve Jobs',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/steve-jobs/";
            },},{id: "books-ikigai-the-japanese-secret-to-a-long-and-happy-life",
          title: 'Ikigai: The Japanese Secret to a Long and Happy Life',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/ikigai/";
            },},{id: "news-2023-year-only-month-day-shown-are-for-sorting-i-presented-a-poster-on-neural-models-of-two-dimensional-vortex-dynamics-at-the-siam-conference-on-applications-of-dynamical-systems-ds23-in-portland-research-amp-amp-publications",
          title: '2023 — year only; month/day shown are for sorting. I presented a poster...',
          description: "",
          section: "News",},{id: "news-2024-2025-role-period-month-day-shown-are-for-sorting-i-served-as-president-of-clarkson-university-s-sri-lankan-student-association-and-treasurer-of-its-graduate-student-association-people",
          title: '2024–2025 — role period; month/day shown are for sorting. I served as President...',
          description: "",
          section: "News",},{id: "news-2024-year-only-month-day-shown-are-for-sorting-i-presented-a-poster-on-dynamics-and-learning-for-interacting-particle-systems-at-the-icerm-interacting-particle-systems-workshop-research-amp-amp-publications",
          title: '2024 — year only; month/day shown are for sorting. I presented a poster...',
          description: "",
          section: "News",},{id: "news-june-2025-month-only-day-shown-is-for-sorting-i-participated-in-the-siam-graduate-student-mathematical-modeling-camp-in-pomona-california-working-with-a-team-on-randomized-matrix-sketching-and-least-squares-methods-research-amp-amp-publications",
          title: 'June 2025 — month only; day shown is for sorting. I participated in...',
          description: "",
          section: "News",},{id: "news-june-2025-month-only-day-shown-is-for-sorting-i-participated-in-the-mpi-siam-workshop-in-claremont-california-collaborating-with-vironix-on-evaluating-synthetic-chronic-kidney-disease-data-research-amp-amp-publications",
          title: 'June 2025 — month only; day shown is for sorting. I participated in...',
          description: "",
          section: "News",},{id: "news-august-2026-month-only-day-shown-is-for-sorting-i-completed-my-ph-d-in-mathematics-at-clarkson-university-about",
          title: 'August 2026 — month only; day shown is for sorting. I completed my...',
          description: "",
          section: "News",},{id: "news-my-first-author-preprint-simultaneous-inference-of-environmental-and-interaction-forces-in-collective-dynamics-coauthored-with-ming-zhong-and-james-m-greene-is-available-on-arxiv-research-amp-amp-publications",
          title: 'My first-author preprint, Simultaneous inference of environmental and interaction forces in collective dynamics,...',
          description: "",
          section: "News",},{id: "news-september-2026-month-only-day-shown-is-for-sorting-i-began-my-appointment-as-adjunct-instructor-of-mathematics-at-clarkson-university-teaching",
          title: 'September 2026 — month only; day shown is for sorting. I began my...',
          description: "",
          section: "News",},{id: "news-i-attended-the-keen-crescendo-faculty-development-workshop-at-clarkson-university-presented-by-dr-sidaard-gunasekaran-of-the-university-of-dayton-professional-development",
          title: 'I attended the KEEN Crescendo Faculty Development Workshop at Clarkson University, presented by...',
          description: "",
          section: "News",},{id: "news-december-2026-month-only-day-shown-is-for-sorting-i-plan-to-participate-in-anyone-s-workbench-ai-in-two-hours-organized-by-the-clarkson-ai-institute-and-offered-december-7-and-8-attendance-has-not-yet-been-confirmed-professional-development",
          title: 'December 2026 — month only; day shown is for sorting. I plan to...',
          description: "",
          section: "News",},{id: "projects-learning-governing-mechanisms-in-collective-dynamics",
          title: 'Learning Governing Mechanisms in Collective Dynamics',
          description: "Learning interaction kernels and environmental forces in collective dynamical systems from trajectory data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/learning-interaction-laws-collective-dynamics/";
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
