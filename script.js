const profileData = {
  "headline": "ML Research Engineer at Netflix",
  "summary": "I train and evaluate foundation models for large-scale recommender systems. At Netflix, I lead evaluation research for transformer-based retrieval models. I use online A/B tests to identify which offline metrics best predict gains in recommendation quality.",
  "focusAreas": [
    {
      "title": "95%",
      "description": "fewer tokens for product extraction",
      "company": "Pinterest"
    },
    {
      "title": "100×",
      "description": "the validation capacity with automated scoring and human review",
      "company": "Pinterest"
    },
    {
      "title": "2.5%",
      "description": "higher engagement in an online A/B test",
      "company": "Meta"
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
        "I built distributed GPU evaluation tools that benchmark production retrieval models across millions of users. I compare training runs and flag regressions before release.",
        "I use greedy search and approximate nearest neighbors to combine retrieval models under a fixed compute budget. I check quality across audience segments to find gaps that aggregate scores can hide.",
        "I’m developing research agents that use evaluation results to choose the next experiment."
      ]
    },
    {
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
        "Our distributed inference pipeline exceeded 90% extraction accuracy and cut compute costs by 60%. I also developed datasets and evaluations for our KDD paper.",
        "I built automated scoring tools to support human reviewers, doubled complete metadata coverage with our multilingual pipeline, and mentored engineers across teams."
      ]
    },
    {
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
        "I designed scoring rubrics for generated answers and measured how closely model ratings agreed with human reviewers using Cohen’s and Fleiss’ kappa.",
        "I tested supervised fine-tuning and quantization across GPT, Llama and Mistral models and integrated Ragas, Transformers and vLLM into evaluation workflows."
      ]
    },
    {
      "tags": [
        "Multi-task learning",
        "Graph retrieval"
      ],
      "role": "Machine Learning Engineer",
      "company": "Meta",
      "period": "May 2022 – Jul 2023",
      "highlights": [
        "I built models that predict several types of engagement and adjusted training labels to reduce popularity bias.",
        "I used shared interests to connect people through topics and generate creator recommendations from billions of interactions.",
        "I improved offline performance by 40% through label and feature changes. Grouping affinity scores into buckets reduced popularity bias in creator recommendations."
      ]
    },
    {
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
        "I designed the study, recruited participants, deployed the assistant on AWS and analyzed responses.",
        "I taught graduate courses in programming, machine learning and project management."
      ]
    },
    {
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
    },
    {
      "company": "University of Alberta",
      "role": "Research Assistant",
      "period": "Sep – Dec 2017",
      "tags": [
        "Programming education"
      ],
      "highlights": [
        "I designed programming assignments for more than 100 students.",
        "Automated grading cut grading time in half."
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
      "title": "A Motivational Interviewing Chatbot With Generative Reflections for Increasing Readiness to Quit Smoking: Iterative Development Study (2023)",
      "description": "JMIR Mental Health · We studied how a chatbot could reflect a person’s own words back to them as they considered quitting.",
      "link": "https://doi.org/10.2196/49132",
      "linkLabel": "Read study"
    }
  ],
  "education": [
    {
      "title": "University of Toronto",
      "description": "Master of Science in Computer Engineering"
    },
    {
      "title": "University of Alberta",
      "description": "Bachelor of Science in Mathematics and Computer Science"
    }
  ],
  "topics": [
    [
      "Evaluation",
      "Which offline scores predict a better experience for viewers?",
      "I vary the training data, filtering rules and sampling strategy in controlled experiments. I compare offline results with online tests to decide which metrics should guide model releases."
    ],
    [
      "Post-training",
      "How small can a useful language model be?",
      "At Pinterest, I used larger models to teach compact Qwen models to extract product details across languages. At Mozilla.ai, I checked whether automated judges agreed with human reviewers."
    ],
    [
      "Research agents",
      "Can an evaluation guide the next experiment?",
      "I’m developing agents that identify where a model falls short, propose a change to its training data and launch a follow-up experiment within a fixed compute budget."
    ]
  ]
};

const el = {
  headline: document.getElementById('headline'),
  summary: document.getElementById('summary'),
  focusGrid: document.getElementById('focusGrid'),
  timeline: document.getElementById('timeline'),
  projects: document.getElementById('projects'),
  education: document.getElementById('education'),
  themeToggle: document.getElementById('themeToggle'),
};

function renderTopSection() {
  el.headline.textContent = profileData.headline;
  el.summary.textContent = profileData.summary;
}

const brands = {
  Netflix: 'netflix', Pinterest: 'pinterest', 'Mozilla.ai': 'mozilla', Meta: 'meta',
  Wish: 'wish', IBM: 'ibm', 'Cisco Systems': 'cisco',
  'University of Toronto': 'toronto', 'University of Alberta': 'alberta'
};

function mark(name, full = false) {
  const key = brands[name];
  if (!key) return '';
  const url = 'assets/logos/companies/' + key + '.svg';
  if (full) return `<img class="wordmark" src="${url}" alt="">`;
  return `<span aria-hidden="true" class="mark ${key}" style="--asset:url('${url}')"></span>`;
}

// Decorative line studies for the three research topics.
function study(topic) {
  const lines = Array.from({length: 24}, (_, i) => {
    const t = i / 23;
    const paths = [
      `M0 ${30+i*6} C110 ${260-i*10} 170 ${-120+i*13} 320 ${40+i*5}`,
      `M0 ${i*9} Q150 ${200-i*9} 320 ${25+i*7}`,
      `M0 ${180-i*6} C240 ${-40+i*4} 90 ${290-i*6} 320 ${i*8}`
    ];
    return `<path d="${paths[topic]}" opacity="${0.35+t*0.65}"/>`;
  });
  return `<svg class="study" viewBox="0 0 320 210" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">${lines.join('')}</svg>`;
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
            ${mark(item.company)}
            <span class="position"><strong>${item.company}</strong><span>${item.role}</span></span>
            <small>${item.period}</small>
          </summary>
          <div class="role-body"><p class="lead">${lead}</p>
          <ul>${details.map(line => `<li>${line}</li>`).join('')}</ul>
          <div class="role-tags">${tags}</div></div>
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
      return `<article class="card interactive-box">${item.company ? `<small>${mark(item.company)}${item.company}</small>` : mark(item.title, true)}<h3>${item.title}</h3><p>${item.description}</p>${link}</article>`;
    })
    .join('');
}

function renderResearch() {
  const group = document.getElementById('topics');
  const panel = document.getElementById('question');
  profileData.topics.forEach(([name, title, description], index) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => {
      for (const option of group.children) option.setAttribute('aria-pressed', String(option === button));
      panel.innerHTML = `<div><h3>${title}</h3><p>${description}</p></div>${study(index)}`;
    };
    group.append(button);
    if (!index) button.click();
  });
}

function updateThemeButtonText() {
  el.themeToggle.textContent = document.body.classList.contains('dark') ? 'Light' : 'Dark';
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
renderResearch();
renderCards(el.education, profileData.education);
initTheme();

