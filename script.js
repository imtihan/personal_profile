const profileData = {
  "headline": "ML Research Engineer at Netflix",
  "summary": "I lead evaluation for the models that choose which titles Netflix considers for each viewer. I study when better offline scores translate into better recommendations, and how much ranking work we can save without sacrificing quality.",
  "focusAreas": [
    {
      "title": "Under an hour",
      "description": "At Netflix, my evaluation tools benchmark all production retrieval models across millions of users."
    },
    {
      "title": "2× coverage",
      "description": "At Pinterest, we doubled the share of catalog items with complete metadata while using 95% fewer tokens."
    },
    {
      "title": "2.5% lift",
      "description": "At Meta, graph-based recommendations increased engagement in an online A/B test."
    }
  ],
  "experience": [
    {
      "company": "Netflix",
      "role": "ML Research Engineer",
      "period": "Jun 2026 – Present",
      "tags": [
        "PyTorch",
        "Transformers",
        "Approximate nearest neighbors"
      ],
      "highlights": [
        "I define benchmarks and release criteria for retrieval models across research and engineering teams.",
        "I built distributed tools to compare checkpoints, replay ranking experiments and flag regressions.",
        "I test how filtering and sampling training data affect recommendations and which combinations of retrieval models preserve ranking quality within a fixed budget.",
        "I’m developing research agents that use evaluation results to choose the next experiment."
      ]
    },
    {
      "logo": "assets/logos/companies/pinterest.svg",
      "tags": [
        "Qwen",
        "QLoRA",
        "Ray"
      ],
      "role": "Senior Machine Learning Engineer",
      "company": "Pinterest",
      "period": "Aug 2024 – Jun 2026",
      "highlights": [
        "I led the shift from XGBoost classifiers to compact language models that extract product attributes from multilingual web pages.",
        "I used instruction tuning and knowledge distillation to train models with fewer than a billion parameters.",
        "Our distributed inference pipeline exceeded 90% extraction accuracy and cut compute costs by 60%. I also developed datasets and evaluations for our KDD paper."
      ]
    },
    {
      "logo": "assets/logos/companies/mozilla.svg",
      "tags": [
        "LoRA",
        "QLoRA",
        "Retrieval-augmented generation"
      ],
      "role": "Senior Machine Learning Engineer",
      "company": "Mozilla.ai",
      "period": "Aug 2023 – Aug 2024",
      "highlights": [
        "I compared model sizes and fine-tuning methods for research assistants.",
        "I designed scoring rubrics for generated answers and measured how closely model ratings agreed with human reviewers using Cohen’s and Fleiss’ kappa."
      ]
    },
    {
      "logo": "assets/logos/companies/meta.svg",
      "tags": [
        "Multi-task learning",
        "Graph retrieval"
      ],
      "role": "Machine Learning Engineer",
      "company": "Meta",
      "period": "May 2022 – Jul 2023",
      "highlights": [
        "I built models that predict several types of engagement and adjusted training labels to reduce popularity bias.",
        "I used shared interests to connect people through topics and generate creator recommendations from billions of interactions."
      ]
    },
    {
      "logo": "assets/logos/companies/wish.svg",
      "tags": [
        "Presto query optimization",
        "Treasure Data to Presto migration",
        "Policy-rule backend services"
      ],
      "role": "Software Engineer",
      "company": "Wish",
      "period": "Jan 2022 – May 2022",
      "highlights": [
        "Migrated production data pipelines from Treasure Data to Presto, reducing query latency and improving reliability for downstream ML and product systems.",
        "Delivered merchant policy and violations system updates that improved rule-based enforcement in regulated markets."
      ]
    },
    {
      "logo": "assets/logos/companies/utoronto.svg",
      "tags": [
        "GPT-2",
        "T5",
        "BERT",
        "AWS"
      ],
      "role": "Graduate Machine Learning Researcher",
      "company": "University of Toronto",
      "period": "Jan 2020 – Dec 2021",
      "highlights": [
        "I built and evaluated a conversational assistant for people considering quitting smoking.",
        "I fine-tuned GPT-2 and T5 to generate responses and trained BERT to classify counseling techniques with 80% accuracy.",
        "I designed the study, recruited participants, deployed the assistant on AWS and analyzed responses."
      ]
    },
    {
      "logo": "assets/logos/companies/ibm.svg",
      "tags": [
        "Sentiment analysis NLP pipelines",
        "Watson ML model lifecycle",
        "Flood-risk prediction modeling"
      ],
      "role": "Software Engineer",
      "company": "IBM",
      "period": "Mar 2019 – Jan 2020",
      "highlights": [
        "Built NLP pipelines with Watson Analytics to extract sentiment trends from enterprise communication data and surface actionable insights.",
        "Developed an urban flood detection model with Watson ML to support faster, time-sensitive emergency response decisions."
      ]
    },
    {
      "logo": "assets/logos/companies/cisco.svg",
      "tags": [
        "Backend performance instrumentation",
        "Traffic workload simulation",
        "Reliability-focused service tooling"
      ],
      "role": "Software Engineer",
      "company": "Cisco Systems",
      "period": "May 2018 – Dec 2018",
      "highlights": [
        "Built backend instrumentation and throughput dashboards that made it easier to diagnose performance bottlenecks in production systems.",
        "Built workload simulation tooling that generated realistic query traffic patterns and sped up backend feature validation."
      ]
    }
  ],
  "projects": [
    {
      "title": "Cross-Domain Web Information Extraction at Pinterest (2025)",
      "description": "ACM SIGKDD · I trained extraction models and developed labeled datasets and evaluations for product pages across websites.",
      "link": "https://dl.acm.org/doi/10.1145/3711896.3737207",
      "linkLabel": "Read publication"
    },
    {
      "title": "Working with Llama 3 (2024)",
      "description": "DataCamp · I teach how to run Llama 3 locally, fine-tune it and connect it to retrieved documents.",
      "link": "https://www.datacamp.com/courses/working-with-llama-3",
      "linkLabel": "View course"
    },
    {
      "title": "Motivational interviewing for smoking cessation (2023)",
      "description": "JMIR Mental Health · We studied how a chatbot could reflect a person’s own words back to them as they considered quitting.",
      "link": "https://doi.org/10.2196/49132",
      "linkLabel": "Read study"
    }
  ],
  "techStack": [
    {
      "name": "Python",
      "icon": "assets/logos/tech/python.svg"
    },
    {
      "name": "Java",
      "icon": "assets/logos/tech/java.svg"
    },
    {
      "name": "C++",
      "icon": "assets/logos/tech/cplusplus.svg"
    },
    {
      "name": "SQL",
      "icon": "assets/logos/tech/sql.svg"
    },
    {
      "name": "PyTorch",
      "icon": "assets/logos/tech/pytorch.svg"
    },
    {
      "name": "TensorFlow",
      "icon": "assets/logos/tech/tensorflow.svg"
    },
    {
      "name": "JAX",
      "icon": "assets/logos/tech/jax.svg"
    },
    {
      "name": "scikit-learn",
      "icon": "assets/logos/tech/scikitlearn.svg"
    },
    {
      "name": "Transformers",
      "icon": "assets/logos/tech/transformers.svg"
    },
    {
      "name": "XGBoost",
      "icon": "assets/logos/tech/xgboost.png"
    },
    {
      "name": "Ray",
      "icon": "assets/logos/tech/ray.svg"
    },
    {
      "name": "Kubernetes",
      "icon": "assets/logos/tech/kubernetes.svg"
    },
    {
      "name": "Spark",
      "icon": "assets/logos/tech/spark.svg"
    },
    {
      "name": "Airflow",
      "icon": "assets/logos/tech/airflow.svg"
    },
    {
      "name": "LangChain",
      "icon": "assets/logos/tech/langchain.svg"
    },
    {
      "name": "Kafka",
      "icon": "assets/logos/tech/kafka.svg"
    }
  ],
  "education": [
    {
      "title": "University of Toronto",
      "description": "Master of Applied Sciences (M.A.Sc), Electrical & Computer Engineering"
    },
    {
      "title": "University of Alberta",
      "description": "Bachelor of Science (B.Sc), Specialization in Computer Science and Mathematics"
    }
  ]
};

const el = {
  headline: document.getElementById('headline'),
  summary: document.getElementById('summary'),
  focusGrid: document.getElementById('focusGrid'),
  timeline: document.getElementById('timeline'),
  projects: document.getElementById('projects'),
  techIcons: document.getElementById('techIcons'),
  education: document.getElementById('education'),
  themeToggle: document.getElementById('themeToggle'),
};

function renderTopSection() {
  el.headline.textContent = profileData.headline;
  el.summary.textContent = profileData.summary;
}

function renderTimeline() {
  el.timeline.className = 'timeline';

  el.timeline.innerHTML = profileData.experience
    .map((item) => {
      const tags = (item.tags || [])
        .map((tag) => `<span class="role-tag role-tag-primary">${tag}</span>`)
        .join('');
      const [lead, ...details] = item.highlights;
      return `
        <details class="timeline-item interactive-box" ${item.company === 'Netflix' ? 'open' : ''}>
          <summary>
            ${item.logo ? `<img class="company-logo" src="${item.logo}" alt="" loading="lazy">` : ''}
            <strong>${item.company}</strong> · ${item.role}
            <small>${item.period}</small>
            <span class="lead">${lead}</span>
          </summary>
          <ul>${details.map(line => `<li>${line}</li>`).join('')}</ul>
          <div class="role-tags">${tags}</div>
        </details>
      `;
    })
    .join('');
}

function renderCards(container, items) {
  container.innerHTML = items
    .map((item) => {
      const link = item.link
        ? `<a class="card-link" href="${item.link}" target="_blank" rel="noreferrer">${item.linkLabel || 'Open'}</a>`
        : '';
      return `<article class="card interactive-box"><h4>${item.title}</h4><p>${item.description}</p>${link}</article>`;
    })
    .join('');
}

function renderTechIcons() {
  el.techIcons.innerHTML = profileData.techStack
    .map(
      (tech) => `
      <article class="tech-item interactive-box">
        <img src="${tech.icon}" alt="${tech.name} logo" loading="lazy" />
        <span>${tech.name}</span>
      </article>
    `
    )
    .join('');
}


function updateThemeButtonText() {
  el.themeToggle.textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
}

function initTheme() {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark') {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
  updateThemeButtonText();

  el.themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', currentTheme);
    updateThemeButtonText();
  });
}

renderTopSection();
renderCards(el.focusGrid, profileData.focusAreas);
renderTimeline();
renderCards(el.projects, profileData.projects);
renderTechIcons();
renderCards(el.education, profileData.education);
initTheme();

