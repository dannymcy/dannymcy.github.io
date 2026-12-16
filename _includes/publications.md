<h2 id="publications">Selected Publications <span class="h2-note">(Full list on <a href="https://scholar.google.com/citations?user=d4tuNoUAAAAJ&hl=en">Google Scholar</a>)</span></h2>

{% comment %}
  HOW THIS LIST WORKS
  - Each paper is one <article class="publication">. The order they are written
    in here is the order shown under "All".
  - data-group puts a paper under one filter button: robot | multimodal | agentic | other
  - data-rank is the paper's position when that filter is selected (1 = first).
  - To add a paper: copy an <article> block, edit it, set data-group and data-rank.
    The counts on the buttons update by themselves.
  - Thumbnails are small copies (1000 px wide JPEGs) in
    assets/img/paper_teasers/small/, so the page loads fast. The full-size
    originals stay in assets/img/paper_teasers/. For a new paper, save a copy
    about 1000 px wide into small/ and set width/height to that copy's size.
{% endcomment %}

<div class="filters" id="filters" role="group" aria-label="Filter publications by research theme">
  <button type="button" data-filter="all" aria-pressed="true">All</button>
  <button type="button" data-filter="robot" aria-pressed="false">Robot Learning &amp; Robot Foundation Models</button>
  <button type="button" data-filter="multimodal" aria-pressed="false">Multimodal Foundation Models &amp; Spatial Intelligence</button>
  <button type="button" data-filter="agentic" aria-pressed="false">Agentic AI &amp; Human-Agent Interaction</button>
  <button type="button" data-filter="other" aria-pressed="false">Others</button>
</div>

<div class="pubs" id="pubs">

<article class="publication reveal" data-group="robot" data-rank="1">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/furniturevla.jpg" alt="FurnitureVLA teaser" width="1000" height="510" loading="lazy">
    <abbr class="badge">CoRL</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">FurnitureVLA: Learning Long-Horizon Bimanual Furniture Assembly with Vision-Language-Action Model</h3>
    <div class="author"><strong>Chenyang Ma</strong>, Yue Yang, Radu Corcodel, Siddarth Jain, Andrew Wu, Chiori Hori, Diego Romeres</div>
    <div class="periodical"><em><strong>The Action Gap Workshop at CoRL</strong>, 2026</em></div>
    <div class="links">
      <a href="https://dannymcy.github.io/furniturevla/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2607.01212" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="robot" data-rank="2">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/cyclevla.jpg" alt="CycleVLA teaser" width="1000" height="717" loading="lazy">
    <abbr class="badge">ArXiv</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">CycleVLA: Proactive Self-Correcting Vision-Language-Action Models via Subtask Backtracking and Minimum Bayes Risk Decoding</h3>
    <div class="author"><strong>Chenyang Ma</strong>, Kai Lu, Guangyu Yang, Jiuming Liu, Shitong Xu, Bill Byrne, Ioannis Havoutis, Niki Trigoni, Andrew Markham</div>
    <div class="periodical"><em><strong>ArXiv</strong>, 2026</em></div>
    <div class="links">
      <a href="https://dannymcy.github.io/cyclevla/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2601.02295" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/dannymcy/cyclevla_code" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="robot" data-rank="3">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/pgx.jpg" alt="PGX teaser" width="1000" height="705" loading="lazy">
    <abbr class="badge">ArXiv</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">PGX: Physically Grounded Execution for Long-Horizon Humanoid Loco-Manipulation</h3>
    <div class="author">Kai Lu, <strong>Chenyang Ma</strong>, Ioannis Havoutis</div>
    <div class="periodical"><em><strong>ArXiv</strong>, 2026</em></div>
    <div class="links">
      <a href="https://kl-research.github.io/pgx/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2611.26596" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="multimodal" data-rank="2">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/cairn.jpg" alt="CAIRN teaser" width="1000" height="695" loading="lazy">
    <abbr class="badge">NeurIPS</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">CAIRN: Cross-Room 3D Scene Understanding with Topology-Aware Large Multimodal Models</h3>
    <div class="author">He Liang, <strong>Chenyang Ma</strong>, Yiming Zhang, Sangyun Shin, Andrew Markham, Niki Trigoni, Yuhang He</div>
    <div class="periodical"><em><strong>Neural Information Processing Systems (NeurIPS)</strong>, 2026</em></div>
    <div class="links">
      <a href="https://oceansdepp.github.io/cairn_web/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2607.06534" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/OceansDepp/CAIRN" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="agentic" data-rank="3">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/embewebagent.jpg" alt="EmbeWebAgent teaser" width="1000" height="711" loading="lazy">
    <abbr class="badge">ArXiv</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">EmbeWebAgent: Embedding Web Agents into Custom Enterprise UIs</h3>
    <div class="author"><strong>Chenyang Ma</strong>, Clyde Fare, Matthew Wilson, Dave Braines</div>
    <div class="periodical"><em><strong>Technical Report</strong>, 2026</em></div>
    <div class="links">
      <a href="https://research.ibm.com/projects/safer-materials-advisor" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2602.14865" target="_blank" rel="noopener">Paper</a>
      <a href="https://youtu.be/Cy06Ljee1JQ" target="_blank" rel="noopener">Demo</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="agentic" data-rank="1">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/hri.jpg" alt="COOPERA teaser" width="1000" height="349" loading="lazy">
    <abbr class="badge">NeurIPS</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">COOPERA: Continual Open-Ended Human-Robot Assistance</h3>
    <div class="author"><strong>Chenyang Ma</strong>, Kai Lu, Ruta Desai*, Xavier Puig*, Andrew Markham*, Niki Trigoni (*=Equal Advising)</div>
    <div class="periodical"><em><strong>Neural Information Processing Systems (NeurIPS)</strong>, 2025</em>
      <span class="spotlight">Spotlight top 3%</span>
    </div>
    <div class="links">
      <a href="https://dannymcy.github.io/coopera/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2510.23495" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/dannymcy/coopera_code" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="agentic" data-rank="2">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/kitchenvla.jpg" alt="KitchenVLM teaser" width="1000" height="602" loading="lazy">
    <abbr class="badge">ICRA</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">KitchenVLM: Vision-Language Corrections for Robotic Execution of Human Tasks</h3>
    <div class="author">Kai Lu, <strong>Chenyang Ma</strong>, Ioannis Havoutis, Chiori Hori, Diego Romeres</div>
    <div class="periodical"><em><strong>Workshop on Safe-VLM (ICRA)</strong>, 2025</em>
      <span class="spotlight">Spotlight</span>
    </div>
    <div class="links">
      <a href="https://kl-research.github.io/kitchenvlm/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2611.39507" target="_blank" rel="noopener">Paper</a>
      <!-- <a href="https://github.com/dannymcy/zeroshot_task_hallucination_code" target="_blank" rel="noopener">Code</a> -->
    </div>
  </div>
</article>

<article class="publication reveal" data-group="multimodal" data-rank="1">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/spatialpin.jpg" alt="SpatialPIN teaser" width="1000" height="405" loading="lazy">
    <abbr class="badge">NeurIPS</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">SpatialPIN: Enhancing Spatial Reasoning Capabilities of Vision-Language Models through Prompting and Interacting 3D Priors</h3>
    <div class="author"><strong>Chenyang Ma</strong>, Kai Lu, Ta-Ying Cheng, Niki Trigoni, Andrew Markham</div>
    <div class="periodical"><em><strong>Neural Information Processing Systems (NeurIPS)</strong>, 2024</em></div>
    <div class="links">
      <a href="https://dannymcy.github.io/zeroshot_task_hallucination/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2403.13438" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/dannymcy/zeroshot_task_hallucination_code" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="other" data-rank="1">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/fedxgbllr.jpg" alt="Federated gradient boosting teaser" width="1000" height="549" loading="lazy">
    <abbr class="badge">EuroMLSys</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">Gradient-less Federated Gradient Boosting Tree with Learnable Learning Rates</h3>
    <div class="author"><strong>Chenyang Ma</strong>, Xinchi Qiu, Daniel Beutel, Nicholas Lane</div>
    <div class="periodical"><em><strong>Workshop on Machine Learning and Systems (EuroMLSys)</strong>, 2023</em></div>
    <div class="links">
      <a href="https://flower.ai/blog/2023-04-19-xgboost-with-flower/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2304.07537" target="_blank" rel="noopener">Paper</a>
      <a href="https://github.com/adap/flower/tree/main/baselines/hfedxgboost" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="multimodal" data-rank="3">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/touch_go.jpg" alt="Touch and Go teaser" width="1000" height="500" loading="lazy">
    <abbr class="badge">NeurIPS</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">Touch and Go: Learning from Human-Collected Vision and Touch</h3>
    <div class="author">Fengyu Yang*, <strong>Chenyang Ma*</strong>, Jiacheng Zhang, Jing Zhu, Wenzhen Yuan, Andrew Owens (*=Equal Contribution)
    </div>
    <div class="periodical"><em><strong>NeurIPS Datasets and Benchmarks Track</strong>, 2022</em></div>
    <div class="links">
      <a href="https://touch-and-go.github.io/" target="_blank" rel="noopener">Project Page</a>
      <a href="https://arxiv.org/abs/2211.12498" target="_blank" rel="noopener">Paper</a>
      <a href="https://drive.google.com/drive/u/1/folders/1NDasyshDCL9aaQzxjn_-Q5MBURRT360B" target="_blank" rel="noopener">Dataset</a>
      <a href="https://github.com/fredfyyang/Touch-and-Go" target="_blank" rel="noopener">Code</a>
    </div>
  </div>
</article>

<article class="publication reveal" data-group="other" data-rank="2">
  <div class="thumb">
    <img src="assets/img/paper_teasers/small/geospatial.jpg" alt="Geospatial semantic segmentation teaser" width="1000" height="573" loading="lazy">
    <abbr class="badge">CVPR</abbr>
  </div>
  <div class="pub-body">
    <h3 class="title">Sparse and Complete Latent Organization for Geospatial Semantic Segmentation</h3>
    <div class="author">Fengyu Yang*, <strong>Chenyang Ma*</strong> (*=Equal Contribution)
    </div>
    <div class="periodical"><em><strong>Computer Vision and Pattern Recognition (CVPR)</strong>, 2022</em></div>
    <div class="links">
      <a href="https://openaccess.thecvf.com/content/CVPR2022/papers/Yang_Sparse_and_Complete_Latent_Organization_for_Geospatial_Semantic_Segmentation_CVPR_2022_paper.pdf" target="_blank" rel="noopener">Paper</a>
    </div>
  </div>
</article>

</div>
