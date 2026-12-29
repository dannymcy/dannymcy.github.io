---
layout: homepage
---

{% comment %}
------------------------------------------------------------------
PREVIEW THIS SITE LOCALLY (no push to GitHub required)

Run inside WSL, from the repo root:

    JEKYLL_NO_BUNDLER_REQUIRE=true jekyll serve --livereload --force_polling

Then open http://localhost:4000 in your browser.
It watches the repo, so saving index.md / _includes/*.md /
assets/css/site.css rebuilds and refreshes the page automatically.
Ctrl-C to stop. (Changes to _config.yml need a restart.)

Why --force_polling: the repo lives on the Windows drive (/mnt/c), and
WSL does not deliver file-change events from there, so without polling
Jekyll never notices your saves and the page does not live-update.

One-time setup already done on this machine (WSL Ubuntu):

    sudo apt-get install -y ruby-full build-essential zlib1g-dev
    sudo gem install jekyll --no-document

Why JEKYLL_NO_BUNDLER_REQUIRE: the Gemfile pins the `github-pages`
gem bundle, which is NOT installed here (it pulls ~90 gems and is very
slow to resolve). Plain Jekyll 4.x renders this site fine, and the env
var tells Jekyll to skip the Gemfile instead of erroring. This also
means `bundle exec jekyll serve` will NOT work.
------------------------------------------------------------------
HOUSE RULE FOR LINKS
Links are shown in the highlight colour, except people's names, which keep
the normal text colour (still clickable). To mark a link as a person, put
{:.person} straight after it, with no space:

    [Andrew Markham](https://www.cs.ox.ac.uk/people/andrew.markham/){:.person}

Universities, companies, papers and everything else: write the link as usual.
Links inside News are never highlighted, so nothing needs marking there.
------------------------------------------------------------------
{% endcomment %}

## About Me

I am a final-year Ph.D. student in Computer Science at the [University of Oxford](https://www.ox.ac.uk), co-supervised by Prof. [Andrew Markham](https://www.cs.ox.ac.uk/people/andrew.markham/){:.person} and Prof. [Niki Trigoni](https://en.wikipedia.org/wiki/Niki_Trigoni){:.person}. My study is generously funded by the EPSRC DTP International Doctoral Scholarship. I had the privilege of collaborating closely with [Xavier Puig](https://www.xavierpuigf.com/){:.person} and [Ruta Desai](https://rutadesai.github.io/){:.person} at [Meta FAIR](https://ai.meta.com/research/publications/habitat-3-0-a-co-habitat-for-humans-avatars-and-robots/) (Habitat Team), and with [Diego Romeres](https://scholar.google.com/citations?user=KoO7Z04AAAAJ&hl=en){:.person} and [Chiori Hori](https://www.merl.com/people/chori){:.person} at [Mitsubishi Robotics](https://www.merl.com/research/robotics) (MERL). I also spent wonderful times interning at [IBM](https://research.ibm.com/) (2025), [Roku](https://www.roku.com/en-gb/) (2024), and [Flower Labs](https://flower.ai/) (2023).

Prior to my Ph.D., I worked as a research assistant in [Cambridge Machine Learning Systems Lab](https://mlsys.cst.cam.ac.uk/), supervised by Prof. [Nicholas Lane](https://niclane.org/){:.person}. I obtained my B.S.E. degree from [University of Michigan](https://umich.edu/), completing multiple projects under the guidance of Prof. [Andrew Owens](https://andrewowens.com/){:.person}, Prof. [Wenzhen Yuan](https://siebelschool.illinois.edu/about/people/all-faculty/yuanwz){:.person}, and Prof. [Paul Green](https://www.umtri.umich.edu/people/green-paul-a/){:.person}.

<p class="callout">🎓 I expect to graduate by July 2027 and will be <span class="hot">on the job market</span> from early 2027. I am open to internships and full-time roles worldwide. I'd appreciate it if you reached out about opportunities!</p>

<p class="callout">📬 I enjoy collaborating on research and projects. Feel free to reach out if you are interested in a potential collaboration!</p>
<!-- D9E9CF -->

<!-- <p style="color:red;">I am actively looking for a research internship for Summer 2025. Feel free to contact me for any research opportunities!</p> -->


<p style="margin-top: 40px;"></p>

## Research Interests

My research focuses on Embodied AI, robotics, and foundation models. My Ph.D. work builds on three closely-related questions:

1. How can we enhance agents' reasoning and planning capabilities in dynamic environments, bridging the gap between visual perception, task descriptions, and low-level actions? I explore both improving the capabilities of VLMs/VLAs themselves and designing hierarchical agentic systems.
2. How can agents self-correct or refactor their plans and actions, with or without human feedback?
3. How can we enable agents that can collaborate with humans, accommodating individual preferences, safety needs, and spontaneous intentions?

On the side, I also enjoy working with vision applications that utilize various modalities (Vision, Tactile, 3D) and AI methods that are less centralized and more collaborative (Federated Learning).

<!-- So far, my Ph.D. work falls in the intersection of 3D Understanding, Robot Learning, and Computer Vision. -->
<!-- 1. Most agents today use VLMs/VLAs as their core reasoning component. How can we enhance their reasoning and planning capabilities in dynamic 3D environments, and bridge the gap from visual perception and task descriptions to low-level actions?
2. How can we represent humans within robot simulation platforms, considering factors such as motion feasibility, human-object interactions, and extending to human preferences, traits, and habits?
3. How can we design systems and frameworks that allow us to study open-ended human-robot collaboration, accommodating human preferences, needs, and spontaneous intentions? -->


<p style="margin-top: 40px;"></p>

## News
<!-- - **[Feb. 2024]** Our paper Continuous 3D Words got accepted into CVPR 2024! Check out our work [here](http://ttchengab.github.io/continuous_3d_words/)!
- **[Sep. 2023]** Our paper on Multi-Body SE(3) Equivariance is accepted to NeurIPS 2023!
- **[Aug. 2023]** Three papers are accepted to IEEE Transactions on Intelligent Transportation Systems, WACV 2024, and BMVC 2024.
- **[Jul. 2023]** Our paper 3DMiner got accepted into ICCV 2023!
- **[May. 2023]** Started my second internship at Adobe Research! (Mentors: [Matheus Gadelha](http://mgadelha.me), [Thibault Groueix](https://imagine.enpc.fr/~groueixt/), [Matthew Fisher](https://techmatt.github.io), and [Radomir Mech](https://research.adobe.com/person/radomir-mech/))
- **[Dec. 2022]** Defended my [Transfer of Status](https://www.ox.ac.uk/students/academic/guidance/graduate/research/status/DPhil) viva (Examiners: [Prof. Yarin Gal](https://www.cs.ox.ac.uk/people/yarin.gal/website/), [Prof. Ronald Clark](https://www.ron-clark.com)). -->
- **[Oct. 2026]** Our paper FurnitureVLA was accepted to CoRL Action Gap Workshop!
- **[Nov. 2025]** Started my internship at Mitsubishi Electric Research Laboratories! (Mentors: [Diego Romeres](https://scholar.google.com/citations?user=KoO7Z04AAAAJ&hl=en){:.person}, [Chiori Hori](https://www.merl.com/people/chori){:.person})
- **[Sep. 2025]** Our paper COOPERA was accepted to NeurIPS 2025 and selected as Spotlight!
- **[Jun. 2025]** Started my internship at IBM Research! (Mentor: [Dave Braines](https://research.ibm.com/people/david-braines){:.person})
- **[Apr. 2025]** Started my research consultant role at Mitsubishi Electric Research Laboratories! (Mentors: [Diego Romeres](https://scholar.google.com/citations?user=KoO7Z04AAAAJ&hl=en){:.person}, [Chiori Hori](https://www.merl.com/people/chori){:.person})
- **[Jan. 2025]** Defended my [Transfer of Status](https://www.ox.ac.uk/students/academic/guidance/graduate/research/status/DPhil) viva (Examiners: Prof. [Alessandro Abate](https://www.cs.ox.ac.uk/people/alessandro.abate/){:.person}, Prof. [Ioannis Havoutis](https://ihavoutis.github.io/){:.person}).
- **[Sep. 2024]** Our paper SpatialPIN got accepted into NeurIPS 2024!
- **[Jul. 2024]** Started my internship at Roku Advanced Development! (Mentor: [Michael Sanders](https://www.linkedin.com/in/michael-sanders-8b52b1164){:.person})
- **[Jun. 2024]** Started my research collaboration with Meta FAIR! (Mentors: [Xavier Puig](https://www.xavierpuigf.com/){:.person}, [Ruta Desai](https://rutadesai.github.io/){:.person})
- **[Oct. 2023]** Started my Ph.D. journey at the University of Oxford.


<p style="margin-top: 40px;"></p>
{% include_relative _includes/publications.md %}

<p style="margin-top: 40px;"></p>
{% include_relative _includes/industry.md %}

<p style="margin-top: 40px;"></p>
{% include_relative _includes/services.md %}

