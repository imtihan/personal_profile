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
        "Foundation model evaluation",
        "Offline–online correlation",
        "Constrained optimization",
        "Automated experimentation"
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
        "LLM post-training",
        "Knowledge distillation",
        "Distributed inference",
        "LLM-as-a-judge"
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
        "Parameter-efficient fine-tuning",
        "RAG evaluation",
        "Inter-rater reliability"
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
        "Graph-based candidate generation",
        "Bias mitigation",
        "Online experimentation"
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
        "Designed programming assignments for more than 100 students."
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
      "My work at Netflix spans retrieval benchmarks, model selection and release criteria. I lead evaluation across research and engineering teams, testing how changes to training data, filtering and sampling affect retrieval quality and whether offline gains carry over to online results.",
      "Netflix"
    ],
    [
      "LLM post-training",
      "Distilling product extraction into compact models",
      "At Pinterest, I led the move from XGBoost to compact language models for multilingual product extraction. I built training datasets with labels from larger models and fine-tuned Qwen models using QLoRA. The pipeline cut token use by 95% and doubled the share of products with complete metadata.",
      "Pinterest"
    ],
    [
      "Model evaluation",
      "Validating LLM judges against human reviewers",
      "My work on research assistants included designing rubrics to score answers from a retrieval-augmented language model. I compared human and model ratings using Cohen’s and Fleiss’ kappa to account for agreement by chance.",
      "Mozilla.ai"
    ],
    [
      "Large-scale recommendations",
      "Choosing what to rank",
      "My work at Netflix combined greedy search and approximate nearest neighbor retrieval to select candidates under a fixed budget. The smaller candidate set preserved downstream ranking quality and reduced GPU requirements.",
      "Netflix",
      "At Meta, I built new sources of creator recommendations from billions of interactions, connecting users directly and through shared interests. These sources and model updates contributed to a 2.5% engagement lift in online A/B tests.",
      "Meta"
    ],
    [
      "Research agents",
      "Using evaluation results to guide training experiments",
      "My current research explores how agents can turn evaluation results into targeted training experiments. The goal is to identify gaps in training data, choose a follow-up experiment and launch it within a fixed compute budget.",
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

/* Lucide icons v1.91.0 (https://lucide.dev)
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const artwork = {
  "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" />\n  <path d=\"M3 5v14a9 3 0 0 0 18 0V5\" />\n  <path d=\"M3 12a9 3 0 0 0 18 0\" />",
  "sliders-horizontal": "<path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />",
  "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" />\n  <path d=\"M18 17V9\" />\n  <path d=\"M13 17V5\" />\n  <path d=\"M8 17v-3\" />",
  "brain-circuit": "<path d=\"M12 13h4\" />\n  <path d=\"M12 18h6a2 2 0 0 1 2 2v1\" />\n  <path d=\"M12 8h8\" />\n  <path d=\"M12 9a4.17 4.17 0 0 1-3 4\" />\n  <path d=\"M16 8V5a2 2 0 0 1 2-2\" />\n  <path d=\"M6 18a4 4 0 0 1-2-7.465\" />\n  <path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\" />\n  <path d=\"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518\" />\n  <circle cx=\"16\" cy=\"13\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"18\" cy=\"3\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"20\" cy=\"21\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"20\" cy=\"8\" r=\".5\" fill=\"currentColor\" />",
  "scan-text": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" />\n  <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" />\n  <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" />\n  <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />\n  <path d=\"M7 8h8\" />\n  <path d=\"M7 12h10\" />\n  <path d=\"M7 16h6\" />",
  "list-checks": "<path d=\"M13 5h8\" />\n  <path d=\"M13 12h8\" />\n  <path d=\"M13 19h8\" />\n  <path d=\"m3 17 2 2 4-4\" />\n  <path d=\"m3 7 2 2 4-4\" />",
  "bot": "<path d=\"M12 8V4H8\" />\n  <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" />\n  <path d=\"M2 14h2\" />\n  <path d=\"M20 14h2\" />\n  <path d=\"M15 13v2\" />\n  <path d=\"M9 13v2\" />",
  "users-round": "<path d=\"M18 21a8 8 0 0 0-16 0\" />\n  <circle cx=\"10\" cy=\"8\" r=\"5\" />\n  <path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\" />",
  "scale": "<path d=\"M12 3v18\" />\n  <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" />\n  <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" />\n  <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" />\n  <path d=\"M7 21h10\" />",
  "flask-conical": "<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\" />\n  <path d=\"M6.453 15h11.094\" />\n  <path d=\"M8.5 2h7\" />",
  "network": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" />\n  <rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" />\n  <path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" />\n  <path d=\"M12 12V8\" />",
  "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />"
};

const researchVisuals = {
  'Retrieval evaluation': [['database','Benchmark datasets'],['sliders-horizontal','Controlled ablations'],['chart-column','Offline vs. online results']],
  'LLM post-training': [['brain-circuit','Teacher labels'],['layers','Qwen fine-tuning'],['scan-text','Product attributes']],
  'Model evaluation': [['list-checks','Scoring rubric'],['users-round','Human and LLM ratings'],['scale','Inter-rater agreement']],
  'Research agents': [['chart-column','Evaluation results'],['bot','Training gap analysis'],['flask-conical','Next experiment']]
};

function researchGraphic(name) {
  return `<ol class="research-graphic" aria-label="Research workflow">${researchVisuals[name].map(([icon, label]) =>
    `<li><svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${artwork[icon]}</svg>${label}</li>`
  ).join('')}</ol>`;
}

function renderTimeline() {
  el.timeline.className = 'timeline';

  el.timeline.innerHTML = profileData.experience
    .map((item) => {
      const tags = (item.tags || [])
        .map((tag) => `<span class="role-tag role-tag-primary">${tag}</span>`)
        .join('');
      return `
        <details class="timeline-item interactive-box" ${item.company === 'Netflix' ? 'open' : ''}>
          <summary>
            ${mark(item.company)}
            <span class="position"><strong>${item.company}</strong><span>${item.role}</span><span class="focus">${item.focus}</span></span>
            <small>${item.period}</small>
          </summary>
          <div class="role-body">
          <ul>${item.highlights.map(line => `<li>${line}</li>`).join('')}</ul>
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
          <div><small>${mark(organization.split(' · ')[0])}${organization}</small><p>${description}</p></div>
          <div><small>${mark(secondOrganization)}${secondOrganization}</small><p>${secondDescription}</p></div>
        </div>`;
      } else {
        panel.innerHTML = `<div><small>${mark(organization.split(' · ')[0])}${organization}</small><h3>${title}</h3><p>${description}</p></div>${researchGraphic(name)}`;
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

