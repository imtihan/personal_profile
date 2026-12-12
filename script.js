const profileData = {
  "headline": "ML Research Engineer at Netflix",
  "summary": "My work at Netflix explores how to evaluate foundational ML models for retrieval. A central question is which offline metrics best predict improvements in recommendation quality. That question guides the evaluation strategy I lead across research and engineering teams.",
  "focusAreas": [
    {
      "company": "Netflix",
      "title": "Benchmarks",
      "description": "Established the offline retrieval metrics used to select models and assess production readiness."
    },
    {
      "company": "Pinterest",
      "title": "100×",
      "description": "validation capacity by combining automated LLM scoring with human review."
    },
    {
      "company": "Meta",
      "title": "+2.5%",
      "description": "engagement in an online A/B test after introducing new candidate sources and updating the ranking model."
    }
  ],
  "experience": [
    {
      "company": "Netflix",
      "role": "ML Research Engineer",
      "period": "Jun 2026 – Present",
      "tags": [
        "PyTorch",
        "Distributed GPU inference",
        "Approximate nearest neighbors"
      ],
      "highlights": [
        "I set the technical roadmap for retrieval evaluation and work with research and engineering teams to decide which model changes are ready for production.",
        "I built reusable PyTorch libraries for distributed checkpoint evaluation, ranking backtests and automated regression detection. Teams use these tools to benchmark production retrievers across millions of users.",
        "I developed a greedy search algorithm to combine retrieval models under a fixed candidate budget. We preserved downstream ranking quality while reducing the number of titles scored and the GPU capacity required.",
        "I run training data ablations and study how closely offline metrics track online outcomes. These results guide model selection and the next round of experiments."
      ],
      "focus": "Retrieval evaluation and model selection"
    },
    {
      "tags": [
        "Knowledge distillation",
        "QLoRA",
        "Ray"
      ],
      "role": "Senior Machine Learning Engineer",
      "company": "Pinterest",
      "period": "Aug 2024 – Jun 2026",
      "highlights": [
        "I owned the technical direction of product extraction, leading the transition from XGBoost classifiers to compact language models across languages.",
        "I designed teacher-supervised datasets and fine-tuned Qwen models for structured extraction. We doubled the share of products with complete metadata while reducing token use by 95%.",
        "I built distributed inference pipelines with Ray and introduced LLM-based validation for extracted product attributes. Automated scoring let us evaluate far more samples while keeping human reviewers in the loop, increasing validation capacity 100×.",
        "I wrote technical roadmaps, reviewed modeling proposals, mentored engineers and onboarded senior hires."
      ],
      "focus": "Multilingual extraction and model distillation"
    },
    {
      "tags": [
        "Supervised fine-tuning",
        "LoRA",
        "vLLM"
      ],
      "role": "Senior Machine Learning Engineer",
      "company": "Mozilla.ai",
      "period": "Aug 2023 – Aug 2024",
      "highlights": [
        "I compared model architectures, parameter counts and post-training methods for research assistants.",
        "I designed rubrics for evaluating retrieval-augmented generation and measured agreement between human and model ratings using Cohen’s and Fleiss’ kappa.",
        "I integrated evaluation and inference into the ML platform using Transformers, Ragas and vLLM."
      ],
      "focus": "LLM post-training and statistical evaluation"
    },
    {
      "tags": [
        "Multi-task learning",
        "Feature engineering",
        "A/B testing"
      ],
      "role": "Machine Learning Engineer",
      "company": "Meta",
      "period": "May 2022 – Jul 2023",
      "highlights": [
        "I trained multi-task neural networks to predict several engagement outcomes from billions of user interactions.",
        "I investigated label quality, normalized features and adjusted affinity signals to reduce popularity bias.",
        "I introduced new sources of creator candidates using direct connections between users and shared interests in topics. Combined with updates to the multi-task ranking model, these changes lifted engagement by 2.5% in an online A/B test."
      ],
      "focus": "Graph-based prediction and online experiments"
    },
    {
      "tags": [
        "Presto",
        "SQL"
      ],
      "role": "Software Engineer",
      "company": "Wish",
      "period": "Jan 2022 – May 2022",
      "highlights": [
        "I migrated analytics pipelines from Treasure Data to Presto, reducing query times and costs.",
        "I implemented merchant policy and compliance features for regional markets."
      ],
      "focus": "Data infrastructure"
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
      ],
      "focus": "Language modeling and human evaluation"
    },
    {
      "tags": [
        "Natural language processing",
        "Watson ML"
      ],
      "role": "Software Engineer",
      "company": "IBM",
      "period": "Mar 2019 – Jan 2020",
      "highlights": [
        "I built sentiment analysis pipelines for internal communications and instrumented a marketplace to measure engagement.",
        "I developed a street-level flood detection system to support emergency response teams."
      ],
      "focus": "Applied machine learning"
    },
    {
      "tags": [
        "Benchmarking",
        "Workload simulation"
      ],
      "role": "Software Engineer",
      "company": "Cisco Systems",
      "period": "May 2018 – Dec 2018",
      "highlights": [
        "I built dashboards to measure throughput and diagnose performance bottlenecks in production data systems.",
        "I developed a query generator so engineers could simulate workloads and test infrastructure changes."
      ],
      "focus": "Performance measurement and simulation"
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
      ],
      "focus": "Programming education"
    }
  ],
  "projects": [
    {
      "title": "Cross-Domain Web Information Extraction at Pinterest (2025)",
      "description": "ACM SIGKDD · I designed the labeling process and trained and evaluated models for extracting structured data from product pages.",
      "link": "https://dl.acm.org/doi/10.1145/3711896.3737207",
      "linkLabel": "Read publication"
    },
    {
      "title": "A Motivational Interviewing Chatbot With Generative Reflections for Increasing Readiness to Quit Smoking: Iterative Development Study (2023)",
      "description": "JMIR Mental Health · I designed and ran the participant study, deployed the dialogue system on AWS and analyzed participant responses.",
      "link": "https://doi.org/10.2196/49132",
      "linkLabel": "Read study"
    },
    {
      "title": "Working with Llama 3 (2024)",
      "description": "DataCamp · I authored this course on inference, fine-tuning and retrieval-augmented generation with Llama 3.",
      "link": "https://www.datacamp.com/courses/working-with-llama-3",
      "linkLabel": "View course"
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
      "Model evaluation",
      "Which offline metrics predict online gains?",
      "At Netflix, I compare offline retrieval metrics with online A/B test results. I run controlled ablations on training data, sampling and interaction filters, then examine results by audience segment to find regressions that averages can hide."
    ],
    [
      "LLM post-training",
      "How much can a smaller model learn from a larger one?",
      "At Pinterest, I used teacher-generated labels, instruction tuning and QLoRA to train Qwen models with fewer than a billion parameters. The resulting pipeline achieved over 90% extraction accuracy and reduced compute costs by 60%."
    ],
    [
      "Predictive modeling",
      "How do we separate user interest from popularity?",
      "At Meta, I compared direct user connections with connections through shared topics. I grouped affinity scores into buckets to reduce popularity bias and tested the resulting creator recommendations in an online experiment."
    ],
    [
      "Research agents",
      "Can a model evaluation guide the next experiment?",
      "I’m developing research agents that analyze evaluation results, identify gaps in training data and launch targeted experiments within a fixed compute budget."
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
    return `<path d="${paths[topic % paths.length]}" opacity="${0.35+t*0.65}"/>`;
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
            <span class="position"><strong>${item.company}</strong><span>${item.role}</span><span class="focus">${item.focus}</span></span>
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

