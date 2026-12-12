const profileData = {
  "headline": "ML Research Engineer at Netflix",
  "summary": "My work at Netflix explores how to evaluate foundational ML models for retrieval and ranking. I lead cross-team evaluation strategy, defining the benchmarks, metrics and release criteria that guide model selection.",
  "focusAreas": [
    {
      "company": "Netflix",
      "title": "Benchmarks",
      "description": "Established offline retrieval metrics to guide model selection and production readiness."
    },
    {
      "company": "Pinterest",
      "title": "100×",
      "description": "validation capacity by adding LLM-based scoring to human review."
    },
    {
      "company": "Meta",
      "title": "+2.5%",
      "description": "app engagement in online A/B testing after introducing new candidate sources and updating recommendation models."
    }
  ],
  "experience": [
    {
      "company": "Netflix",
      "role": "ML Research Engineer",
      "period": "Jun 2026 – Present",
      "tags": [
        "Model evaluation",
        "Training data ablations",
        "Approximate nearest neighbors"
      ],
      "highlights": [
        "Lead retrieval evaluation across research and engineering teams, setting the technical roadmap and defining benchmark datasets, model selection criteria and production readiness standards.",
        "Run controlled ablations on training data composition, interaction filtering and sampling. Study how offline metrics correlate with online results to identify reliable signals for model development.",
        "Combined greedy search, approximate nearest neighbor retrieval and slice-level analysis to optimize model combinations under a fixed budget. The resulting retrieval layer preserved ranking quality while reducing the candidate set and GPU requirements.",
        "Developing research agents that use evaluation results to diagnose training gaps and launch experiments within a fixed budget."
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
        "Led the transition from XGBoost classifiers to compact language models for multilingual product information extraction.",
        "Built teacher-supervised datasets and instruction-tuned Qwen models with fewer than a billion parameters using QLoRA and knowledge distillation. The multilingual pipeline reduced token use by 95% and doubled catalog coverage for complete metadata.",
        "Introduced LLM-based automated review alongside human reviewers, increasing validation capacity 100×.",
        "Designed distributed inference pipelines with Ray that achieved over 90% extraction accuracy and reduced compute costs by 60%.",
        "Set technical roadmaps, reviewed modeling approaches, mentored engineers and onboarded senior engineers."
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
        "Compared language model architectures, model sizes, training strategies and quantization methods for research assistants.",
        "Fine-tuned models across the GPT, Llama and Mistral families using supervised fine-tuning, LoRA and QLoRA.",
        "Designed scoring rubrics for retrieval-augmented generation and measured agreement between LLM judges and human evaluators using Cohen’s and Fleiss’ kappa.",
        "Integrated automated evaluation and inference into ML platforms using Transformers, Ragas, vLLM and LangChain."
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
        "Developed multi-task neural networks that jointly predicted multiple engagement outcomes for creator recommendations.",
        "Built new candidate sources from billions of interactions, comparing user–user graphs with user–topic–user graphs to capture shared interests.",
        "Investigated training label quality, feature normalization and popularity bias. Grouped affinity scores into buckets to reduce the influence of creator popularity.",
        "New candidate sources and recommendation model updates contributed to a 2.5% increase in app engagement in online A/B testing."
      ],
      "focus": "Large-scale recommendations and online experiments"
    },
    {
      "tags": [
        "Presto",
        "Data pipelines"
      ],
      "role": "Software Engineer",
      "company": "Wish",
      "period": "Jan 2022 – May 2022",
      "highlights": [
        "Migrated analytics pipelines from Treasure Data to Presto, reducing query times and costs.",
        "Implemented merchant policy and compliance features for regional markets."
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
        "Built and evaluated a conversational assistant for people considering quitting smoking.",
        "Fine-tuned GPT-2 and T5 to generate responses and trained BERT to classify counseling techniques with 80% accuracy.",
        "Designed the study, recruited participants, deployed the assistant on AWS and analyzed responses.",
        "Taught graduate courses in programming, machine learning and project management."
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
        "Built sentiment analysis pipelines for internal communications and instrumented a marketplace to measure engagement.",
        "Developed a street-level flood detection system to support emergency response teams."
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
        "Built dashboards to measure throughput and diagnose performance bottlenecks in production data systems.",
        "Developed a query generator so engineers could simulate workloads and test infrastructure changes."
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
        "Designed programming assignments for more than 100 students.",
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
      "Retrieval evaluation",
      "Setting the benchmarks for model selection",
      "I lead retrieval evaluation across research and engineering teams. I established the offline metrics and benchmark datasets used to assess production readiness. I also run controlled experiments on training data, filtering and sampling to study which offline metrics best predict online gains.",
      "Netflix"
    ],
    [
      "LLM post-training",
      "Distilling product extraction into compact models",
      "I led the move from XGBoost to compact models for multilingual product extraction. I built training datasets using labels from larger models and fine-tuned Qwen models with fewer than a billion parameters using QLoRA. Our pipeline cut token use by 95% and doubled the share of products with complete metadata.",
      "Pinterest"
    ],
    [
      "Model evaluation",
      "Validating LLM judges against human reviewers",
      "I designed scoring rubrics for answers generated by a retrieval-augmented research assistant. To measure how closely automated scores matched human judgments, I analyzed agreement using Cohen’s and Fleiss’ kappa.",
      "Mozilla.ai"
    ],
    [
      "Large-scale recommendations",
      "Choosing what to rank",
      "I combined retrieval models under a fixed candidate budget using greedy search and approximate nearest neighbors. The smaller candidate set preserved ranking quality while reducing GPU requirements.",
      "Netflix",
      "I built new creator candidate sources from billions of interactions using user–user and user–topic–user graphs. These sources and model updates contributed to a 2.5% engagement lift in online A/B tests.",
      "Meta"
    ],
    [
      "Research agents",
      "Using evaluation results to guide training experiments",
      "I’m developing agents that analyze model evaluations to identify gaps in training data. The goal is for each agent to select and launch a follow-up experiment within a fixed compute budget.",
      "Netflix · In progress"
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

// Decorative line studies for the research topics.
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
  profileData.topics.forEach(([name, title, description, organization, secondDescription, secondOrganization], index) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => {
      for (const option of group.children) option.setAttribute('aria-pressed', String(option === button));
      if (secondDescription) {
        panel.innerHTML = `<div class="comparison"><h3>${title}</h3>
          <div><small>${organization}</small><p>${description}</p></div>
          <div><small>${secondOrganization}</small><p>${secondDescription}</p></div>
        </div>`;
      } else {
        panel.innerHTML = `<div><small>${organization}</small><h3>${title}</h3><p>${description}</p></div>${study(index)}`;
      }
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

