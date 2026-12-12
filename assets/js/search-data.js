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
  },{id: "nav-publications",
          title: "publications",
          description: "Papers and preprints, newest first. Filter by year or venue, or search below.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, research, publications and experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching assistant experience.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-poker",
          title: "poker",
          description: "Interactive preflop RFI and defense ranges by position",
          section: "Navigation",
          handler: () => {
            window.location.href = "/poker-rfi/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-glad-to-join-school-of-information-science-and-start-my-journey-of-m-s-information-management-at-university-of-illinois-at-urbana-champaign",
          title: 'Glad to join School of Information Science and start my journey of M.S....',
          description: "",
          section: "News",},{id: "news-joined-multi-agent-research-group-under-supervision-of-prof-haohan-wang",
          title: 'Joined multi-agent research group under supervision of Prof. Haohan Wang.',
          description: "",
          section: "News",},{id: "news-joined-rehg-lab-under-supervision-of-prof-james-m-rehg",
          title: 'Joined Rehg Lab under supervision of Prof. James M. Rehg.',
          description: "",
          section: "News",},{id: "news-joined-prof-danny-z-chen-s-lab-at-the-university-of-notre-dame-and-started-my-ph-d-journey",
          title: 'Joined Prof. Danny Z. Chen’s lab at the University of Notre Dame and...',
          description: "",
          section: "News",},{id: "news-our-paper-steve-stabilizing-textual-gradient-based-prompt-optimization-via-error-driven-refinement-and-regularized-verification-was-accepted-to-findings-of-ijcnlp-aacl-2026",
          title: 'Our paper STEVE: Stabilizing Textual Gradient-Based Prompt Optimization via Error-Driven Refinement and Regularized...',
          description: "",
          section: "News",},{id: "news-our-paper-toward-cognitive-supersensing-in-multimodal-large-language-models-was-accepted-to-neurips-2026",
          title: 'Our paper Toward Cognitive Supersensing in Multimodal Large Language Models was accepted to...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%78%75%32%35@%6E%64.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/xxyyffyeah", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=JBxtlcoAAAAJ", "_blank");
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
