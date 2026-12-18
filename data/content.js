window.SITE_CONTENT = {
  siteMeta: {
    lastUpdated: "December 17, 2026"
  },

  profile: {
    name: "Qizhen Lan",
    title: "Postdoctoral Research Fellow",
    affiliation: "UThealth-Houston",
    affiliationUrl: "https://www.uth.edu/",
    email: "Qizhen.Lan@uth.tmc.edu",
    avatar: "assets/img/profile-photo.png",
    wechat: {
      label: "WeChat",
      qr: "assets/img/wechat-qr-qizhen-lan.jpg",
      displayName: "阿兰",
      note: "Scan to connect on WeChat"
    },
    links: [
      {
        label: "Scholar",
        url: "https://scholar.google.com/citations?user=hz8cb2AAAAAJ&hl=en&oi=ao"
      },
      { label: "GitHub", url: "https://github.com/lanqz7766" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/qizhen-lan/" },
      { label: "CV", url: "assets/files/curriculum_vitae.pdf" }
    ]
  },

  linkMap: {
    "ICSD": "#trust-is-not-enough",
    "McWilliams School of Biomedical Informatics": "https://sbmi.uth.edu/",
    "University of Texas Health Science Center at Houston": "https://www.uth.edu/",
    "UTHealth Houston": "https://www.uth.edu/",
    "UThealth-Houston": "https://www.uth.edu/",
    "University of Alabama at Birmingham": "https://www.uab.edu/home/",
    "Dr. Xiaoqian Jiang": "https://sbmi.uth.edu/faculty-and-staff/xiaoqian-jiang.htm",
    "Xiaoqian Jiang": "https://sbmi.uth.edu/faculty-and-staff/xiaoqian-jiang.htm",
    "Dr. Qing Tian": "https://qtianreal.github.io/",
    "Qing Tian": "https://qtianreal.github.io/",
    "npj Health Systems": "https://www.nature.com/npjhealthsyst/",
    "npj Digital Medicine": "https://www.nature.com/npjdigitalmed/",
    "NeurIPS 2026": "https://nips.cc/",
    "NeurIPS 2026 Evaluations & Datasets Track": "https://neurips.cc/Conferences/2026/CallForEvaluationsDatasets",
    "ACM Multimedia 2026": "https://2026.acmmm.org/",
    "MICCAI 2026": "https://conferences.miccai.org/2026/en/",
    "WWW 2026": "https://www2026.thewebconf.org/",
    "ACL 2026 Main Conference": "https://2026.aclweb.org/program/accepted_main_conference/",
    "ICLR 2027": "https://iclr.cc/Conferences/2027",
    "Bayesian-Harness": "#bayesian-harness",
    "Decoupled On-Policy Distillation": "#decoupled-opd",
    "OmniFigure": "#omnifigure",
    "Beyond Endpoints": "#beyond-endpoints",
    "ICLR 2026": "https://iclr.cc/Conferences/2026",
    "ECCV 2026": "https://eccv.ecva.net/",
    "EMNLP 2026": "https://2026.emnlp.org/",
    "AAAI 2027": "https://aaai.org/conference/aaai/aaai-27/",
    "WACV 2027": "https://wacv.thecvf.com/",
    "1st Latent Visual Reasoning (LVR) Workshop": "https://chenliu-1996.github.io/LVR-WACV2027/",
    "ICCV 2025": "https://iccv.thecvf.com/",
    "WACV 2025": "https://wacv2025.thecvf.com/",
    "WACV 2024": "https://wacv2024.thecvf.com/",
    "CVPR 2026": "https://cvpr2026.thecvf.com/",
    "ACL Rolling Review (ARR)": "https://aclrollingreview.org/",
    "WACV 2026": "https://wacv.thecvf.com/Conferences/2026"
  },

  about: [
    "My research focuses on agentic AI and LLM post-training. I study how multimodal agents decide when to act and when to gather more evidence. I developed ICSD, which uses the agent’s reinforcement learning objective to weight teacher feedback token by token.",
    "I also build efficient vision models for medical imaging and design benchmarks to test whether models can track changes across brain MRI scans.",
    "I am currently a Postdoctoral Research Fellow in the McWilliams School of Biomedical Informatics at UTHealth Houston, working with Dr. Xiaoqian Jiang. I received my Ph.D. in Computer Science from the University of Alabama at Birmingham, where I worked with Dr. Qing Tian."
  ],

  collaboration:
    "I am currently on the job market and welcome opportunities in both academia and industry. I am open to collaborations in medical AI and across broader areas of AI.",

  researchInterests: [
    {
      title: "Agentic AI & LLM Post-Training",
      text: "I study how agents learn from feedback and recover from failed actions.",
      papers: [
        { label: "Bayesian-Harness", url: "#bayesian-harness" },
        { label: "Decoupled OPD", url: "#decoupled-opd" },
        { label: "ICSD", url: "#trust-is-not-enough" },
        { label: "ComfySearch", url: "#comfysearch" },
        { label: "DAAO", url: "#daao" }
      ]
    },
    {
      title: "Medical AI",
      text: "I build benchmarks for tracking changes in brain MRI and compact models for 3D segmentation.",
      papers: [
        { label: "BrainTRACE", url: "#braintrace" },
        { label: "OpenBrain", url: "#openbrain" },
        { label: "DCD", url: "#dcd" },
        { label: "DPRD", url: "#dprd" },
        { label: "Time Matters", url: "#time-matters" },
        { label: "Clinical Workflows", url: "#clinical-workflows" }
      ]
    },
    {
      title: "Multimodal Learning",
      text: "I study how models represent charts and find evidence in long videos.",
      papers: [
        { label: "OmniFigure", url: "#omnifigure" },
        { label: "KnowMeBenchV2", url: "#knowmebench-v2" },
        { label: "VIGIL", url: "#vigil" },
        { label: "KnowMe-Bench", url: "#knowme-bench" }
      ]
    },
    {
      title: "Efficient AI",
      text: "I compress vision models for object detection and use speculative decoding to speed up LLMs.",
      papers: [
        { label: "Beyond Endpoints", url: "#beyond-endpoints" },
        { label: "ValuSpec", url: "#valuspec" },
        { label: "CLoCKDistill", url: "#clockdistill" },
        { label: "ACAM-KD", url: "#acam-kd" },
        { label: "GKD", url: "#gkd" },
        { label: "Adaptive KD", url: "#adaptive-kd" }
      ]
    }
  ],

  news: [
    {
      year: "2026",
      items: [
        {
          date: "Dec",
          text: "Four papers were accepted to ICLR 2027: Bayesian-Harness, Decoupled On-Policy Distillation, OmniFigure, and Beyond Endpoints."
        },
        {
          date: "Dec",
          text: "Two papers were accepted to AAAI 2027: Trust Is Not Enough and Crash-Aphasia."
        },
        {
          date: "Nov",
          text: "Awarded the 2027 CPRIT BIG-TCR Postdoctoral Research Fellowship at UTHealth Houston ($84,013/year + travel support).",
          highlights: ["CPRIT BIG-TCR Postdoctoral Research Fellowship"]
        },
        {
          date: "Oct",
          text: "Three papers were accepted to WACV 2027."
        },
        {
          date: "Oct",
          text: "Recognized as an Outstanding Reviewer at CVPR 2026.",
          highlights: ["Outstanding Reviewer"]
        },
        {
          date: "Sep",
          text: "Three papers were accepted to NeurIPS 2026: BrainTRACE and OpenBrain in the Evaluations & Datasets Track, and ValuSpec as a Poster."
        },
        {
          date: "Sep",
          text: "Time Matters was nominated and shortlisted for the MICCAI 2026 Best Paper and Young Scientist Award.",
          highlights: ["nominated and shortlisted", "Best Paper and Young Scientist Award"]
        },
        {
          date: "Aug",
          text: "We are organizing the 1st Latent Visual Reasoning (LVR) Workshop at WACV 2027. See you in Orlando!",
          highlights: ["1st Latent Visual Reasoning (LVR) Workshop"]
        },
        {
          date: "Aug",
          text: "Two papers were accepted to EMNLP 2026: KnowMeBenchV2 to the Main Conference (Oral) and ComfySearch to Findings.",
          highlights: ["(Oral)"]
        },
        { date: "Jun", text: "One paper was accepted to Neural Networks." },
        { date: "Jun", text: "VIGIL was accepted to ECCV 2026." },
        {
          date: "May",
          text: "Three papers were accepted to MICCAI 2026, including two early accepts (top 9% among 4,601 submissions), with one Spotlight and one Oral presentation. I am the last and corresponding author on the DCD and DPRD distillation papers.",
          highlights: ["Spotlight", "Oral presentation"]
        },
        { date: "May", text: "One paper was accepted to Nature - npj Health Systems." },
        {
          date: "Apr",
          text: "KnowMe-Bench was accepted to ACL 2026 Main Conference as an Oral Presentation.",
          highlights: ["Oral Presentation"]
        },
        { date: "Jan", text: "Uni-NTFM was accepted to ICLR 2026 as a Poster." },
        { date: "Jan", text: "One paper has been accepted to ICASSP 2026." },
        { date: "Jan", text: "One co-first-author paper was accepted to WWW 2026." }
      ]
    },
    {
      year: "2025",
      items: [
        { date: "Nov", text: "Two papers have been accepted to WACV 2026." },
        { date: "May", text: "One paper on knowledge distillation has been accepted to ICCV 2025." },
        { date: "May", text: "Started postdoctoral research at UTHealth Houston." },
        { date: "May", text: "Received Ph.D. in Computer Science from the University of Alabama at Birmingham." }
      ]
    },
    {
      year: "2024",
      items: [
        {
          date: "Oct",
          text: "One paper on detector robustness was accepted to WACV 2025 as an Oral Presentation.",
          highlights: ["Oral Presentation"]
        },
        { date: "Sep", text: "One paper on medical image segmentation was accepted to ICTAI 2024." }
      ]
    }
  ],

  selectedPublications: [
    {
      "id": "trust-is-not-enough",
      "title": "Trust Is Not Enough: Influence Calibration for On-Policy Self-Distillation in Agentic RL",
      "authors": "Qizhen Lan*, Xi Xiao*, Xiangchen Guan*, Mengchen Fan, Moule Lin, Jung Im Choi, Lijing Zhu†",
      "contribution": "* Co-first authors · † Corresponding author",
      "venue": "AAAI 2027",
      "image": "assets/img/ICSD-teaser.png",
      "figures": [
        { "src": "assets/img/ICSD-teaser.png", "label": "Teaser" },
        { "src": "assets/img/ICSD-method.png", "label": "Method overview" }
      ],
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2608.14945"
        },
        {
          "label": "Code",
          "url": "https://github.com/lanqz7766/Influence-Calibration-for-On-Policy-Self-Distillation-in-Agentic-RL"
        },
        {
          "label": "Project",
          "url": "https://lanqz7766.github.io/Influence-Calibration-for-On-Policy-Self-Distillation-in-Agentic-RL/"
        }
      ]
    },
    {
      id: "decoupled-opd",
      title: "Decoupled On-Policy Distillation for LLM Reasoning",
      authors: "Moule Lin, Qizhen Lan, David Gregg, Goetz Botterweck",
      venue: "ICLR 2027",
      image: "assets/img/Decoupled-OPD-fig1.webp",
      links: [{ label: "Paper", url: "https://openreview.net/forum?id=eoGzZttUQr" }]
    },
    {
      id: "medstp",
      title: "MedSTP: Preserving Subspace and Transition Evidence for Medical VQA Token Pruning",
      authors: "Mengchen Fan*, Qizhen Lan*, Xi Xiao, Lin Zhao, Liang He, Tianyang Wang, Xiaoqian Jiang, Pulin Che†, Baocheng Geng†",
      venue: "WACV 2027",
      contribution: "* Co-first authors · † Corresponding authors",
      image: "assets/img/MedSTP-method.webp",
      links: [{ label: "Paper", url: "https://arxiv.org/abs/2610.22751" }]
    },
    {
      id: "braintrace",
      title: "BrainTRACE: Tracing Longitudinal, Multimodal, and Volumetric Evidence in Brain MRI Clinical Reasoning",
      authors: "Qizhen Lan*, Mengchen Fan*, Hang Zhang*, Jingwei Duan, Moule Lin, Jialin Chen, Baocheng Geng, Xiaoqian Jiang†",
      venue: "NeurIPS 2026 Evaluations & Datasets Track",
      contribution: "* Co-first authors · † Corresponding author",
      image: "assets/img/BrainTRACE-main.png",
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2610.06571" },
        { label: "Code", url: "https://github.com/lanqz7766/BrainTRACE" },
        { label: "Dataset", url: "https://huggingface.co/datasets/lanqz7766/BrainTRACE" }
      ]
    },
    {
      id: "openbrain",
      title: "OpenBrain: An Auditable Generated-Label Release for Whole-Brain MRI Parcellation",
      authors: "Qizhen Lan, Yu-Chun Hsu, Yuxiang Wei, Lijing Zhu, Zenan Sun, Liang He, Lishan Yu, Xiaoqian Jiang",
      venue: "NeurIPS 2026 Evaluations & Datasets Track",
      contribution: "First author",
      image: "assets/img/OpenBrain-main.png",
      links: [
        { label: "Paper", url: "https://openreview.net/forum?id=dR9OMtUEEC" },
        { label: "Dataset", url: "https://huggingface.co/datasets/lanqz7766/OpenBrain" },
        { label: "Conference", url: "https://neurips.cc/virtual/2026/loc/atlanta/poster/139232" }
      ]
    },
    {
      id: "dcd",
      title: "Detail Consistent Stage-Wise Distillation for Efficient 3D MRI Segmentation",
      authors: "Mengchen Fan, Baocheng Geng, Xi Xiao, Tianyang Wang, Siyuan Mei, Pulin Che, Xiaoqian Jiang†, Qizhen Lan†",
      venue: "MICCAI 2026",
      contribution: "† Corresponding authors",
      note: "Early Accept \u00b7 Spotlight Presentation",
      image: "assets/img/DCD-main.png?v=20260618-crop",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2605.26382" },
        { label: "Code", url: "https://github.com/ClinicaAlpha/DCD-3D-MedSeg" }
      ]
    },
    {
      id: "dprd",
      title: "Displacement Preserving Relational Distillation for Robust Medical Segmentation",
      authors: "Zhicheng Ding*, Xinyu Chu*, Jung Im Choi, Qing Tian†, Tianyu Shi, Xiaoqian Jiang, Lijing Zhu, Qizhen Lan†",
      venue: "MICCAI 2026",
      contribution: "* Co-first authors · † Corresponding authors",
      image: "assets/img/DPRD-main.webp",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2607.04599" },
        { label: "Code", url: "https://github.com/ClinicaAlpha/DPRD-3D-MedSeg" }
      ]
    },
    {
      id: "comfysearch",
      title: "ComfySearch: Autonomous Exploration and Reasoning for ComfyUI Workflows",
      authors: "Jinwei Su*, Qizhen Lan*, Zeyu Wang, Yinghui Xia, Hairu Wen, Yiqun Duan, Xi Xiao, Yang Jingsong, Lewei He, Tianyu Shi",
      venue: "EMNLP 2026 Findings (Accepted)",
      contribution: "* Co-first authors",
      image: "assets/img/ComfySearch-method.webp",
      links: [{ label: "Paper", url: "https://arxiv.org/pdf/2601.04060" }]
    },
    {
      id: "daao",
      title: "Difficulty-Aware Agentic Orchestration for Query-Specific Multi-Agent Workflows",
      authors: "Jinwei Su*, Qizhen Lan*, Yinghui Xia, Lifan Sun, Weiyou Tian, Tianyu Shi, Xinyuan Song, Lewei He",
      venue: "WWW 2026 Research Track, 20.1% acceptance rate",
      contribution: "* Co-first authors",
      image: "assets/img/DAAO-main.webp",
      links: [
        { label: "Paper", url: "https://arxiv.org/abs/2509.11079" },
        { label: "Code", url: "https://github.com/AutoAgents-ai/DAAO" }
      ]
    },
    {
      id: "knowme-bench",
      title: "KnowMe-Bench: Benchmarking Person Understanding for Lifelong Digital Companions",
      authors: "Tingyu Wu, Zhisheng Chen, Ziyan Weng, Shuhe Wang, Shuo Zhang, Sen Hu, Silin Wu, Qizhen Lan†, Huacan Wang, Ronghao Chen",
      venue: "ACL 2026 Main Conference",
      contribution: "† Corresponding author",
      note: "Oral Presentation",
      image: "assets/img/KnowMeBench-main.png",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2601.04745" },
        { label: "Code", url: "https://github.com/QuantaAlpha/KnowMeBench" }
      ]
    },
    {
      id: "time-matters",
      title: "Time Matters: Rethinking Diffusion and Flow Models in One-Step Medical Image Translation",
      authors: "Siyuan Mei, Yanteng Zhang, Yan Xia, Qizhen Lan, Yipeng Sun, Siming Bayer, Zirong Li, Chengze Ye, Daiqi Liu, Xiaoqian Jiang, Fuxin Fan, Yixing Huang, Andreas Maier",
      venue: "MICCAI 2026",
      contribution: "Co-author",
      note: "Nominated & Shortlisted: Best Paper and Young Scientist Award · Early Accept · Oral Presentation",
      image: "assets/img/Time-Matters-main.png",
      links: [
        { label: "Paper", url: "https://papers.miccai.org/miccai-2026/paper/0293_paper.pdf" },
        { label: "Code", url: "https://github.com/siyuan-mei/JiR" }
      ]
    }
  ],

  otherPublications: [
    {
      "year": "2027",
      "items": [
        {
          "id": "bayesian-harness",
          "title": "Bayesian-Harness: Probabilistic Knowledge Control for LLM Agents",
          "authors": "Moule Lin, Qizhen Lan, David Gregg, Goetz Botterweck",
          "venue": "ICLR 2027"
        },
        {
          "id": "omnifigure",
          "title": "OmniFigure: Unifying Representation for Data Visualization",
          "authors": "Zhihao Xu, Qizhen Lan, Yifan Zhou, Jingkuan Yang, Qiuran Ren, Rongfeng Zheng, Mingyang Yan, Huacan Wang, Jingping Liu, Yongxin Ni, Youhua Li, Ronghao Chen, Zaoqu Liu",
          "venue": "ICLR 2027"
        },
        {
          "id": "beyond-endpoints",
          "title": "Beyond Endpoints: Bézier Paths for Visual Prompt Tuning",
          "authors": "Chenzhi Zheng, Xi Xiao, Chih-Ting Liao, Qizhen Lan, Jingwen Lin, Tianyang Wang, Hao Xu, Xin Cao",
          "venue": "ICLR 2027"
        },
        {
          "id": "crash-aphasia",
          "title": "Crash-Aphasia: A Runtime-Error Rank–Decision Gap in Code LLMs",
          "authors": "Moule Lin, Qizhen Lan, David Gregg, Goetz Botterweck",
          "venue": "AAAI 2027"
        }
      ]
    },
    {
      year: "2026",
      items: [
        {
          id: "medical-world-models",
          title: "Medical World Models: From Static Prediction to Clinically Valid Action-Aware Simulation",
          venue: "Submitted to Transactions on Machine Learning Research (TMLR), 2026; survey manuscript"
        },
        {
          id: "dramaagent",
          title: "DramaAgent: Agentic Storytelling Video Generation",
          authors: "Ting Huang, Biao Wu, Ronghao Chen, Zeyu Zhang, Tengfei Cheng, Qizhen Lan, Huacan Wang, Hao Tang",
          venue: "AACL-IJCNLP 2026 Main Conference",
          links: [
            { label: "Paper", url: "https://arxiv.org/abs/2610.00097" },
            { label: "Code", url: "https://github.com/AIGeeksGroup/DramaAgent" },
            { label: "Project", url: "https://aigeeksgroup.github.io/DramaAgent/" }
          ]
        },
        {
          id: "evidence-faithfulness",
          title: "Interventional Analysis of Evidence Faithfulness in Generative Cloud Removal",
          authors: "Yuxi Lu, Kunqi Li, Zhidong Li, Chenya Huang, Biao Wu, Qizhen Lan, Ronghao Chen, Bin Liang",
          venue: "NeurIPS 2026 XAI4Science Workshop (Non-archival)"
        },
        {
          id: "vigil",
          title: "Staying VIGILant: Mitigating Visual Laziness via Counterfactual Visual Alignment in MLLMs",
          authors: "Xi Xiao*, Chen Liu*, Chih-Ting Liao, Yunbei Zhang, Qizhen Lan, Yuxiang Wei, Lin Zhao, Janet Wang, Jianyang Gu, Muchao Ye, Tianyang Wang, Hao Xu",
          venue: "ECCV 2026",
          contribution: "Co-author",
          image: "assets/img/VIGIL-main.webp?v=20260619",
          links: [
            { label: "Paper", url: "https://arxiv.org/pdf/2606.26387" },
            { label: "Project", url: "https://xixiaouab.github.io/VIGIL/" },
            { label: "GitHub", url: "https://github.com/xixiaouab/VIGIL" }
          ]
        },
        {
          id: "valuspec",
          title: "ValuSpec: Plug-and-Play Candidate Valuation before Target Verification for Tree-Based Speculative Decoding",
          authors: "Liang He, SiYuan Ma, Qishi Zhan, Yongqi Fan, Mingyu Cao, Qizhen Lan, Zhaolu Kang, Xilu Wang",
          venue: "NeurIPS 2026 (Poster)",
          links: [{ label: "Conference", url: "https://neurips.cc/virtual/2026/loc/sydney/poster/154357" }]
        }
      ]
    },
    {
      year: "2027",
      items: [
        {
          id: "knowmebench-v2",
          title: "KnowMeBenchV2: Evidence-Grounded Person-Centric Long-Video Understanding",
          authors: "Tingyu Wu, Guangyu Cao, Qizhen Lan, Zhisheng Chen, Ziyan Weng, Bingkun Zhu, Miao Su, Chenglong Li, Zhengwei Xie, Huacan Wang, Sen Hu, Haocun Ye, Nan An, Zaoqu Liu, Ronghao Chen",
          venue: "EMNLP 2026 Main Conference (Oral)"
        }
      ]
    },
    {
      year: "2026",
      items: [
        {
          title: "Uni-NTFM: A Unified Foundation Model for EEG Signal Representation Learning",
          authors: "Zhisheng Chen, Yingwei Zhang, Qizhen Lan, Tianyu Liu, Huacan Wang, Yi Ding, Ziyu Jia, Ronghao Chen, Kun Wang, Xinliang Zhou",
          venue: "ICLR 2026 Poster",
          image: "assets/img/Uni-NTFM-main.png?v=20260528-13",
          links: [{ label: "Paper", url: "https://arxiv.org/pdf/2509.24222" }]
        },
        {
          title: "Boosting Deep Detector Efficiency and Robustness through Detection Discriminant Reorganization and Compression",
          authors: "Jung Im Choi*, Qizhen Lan*, Qing Tian",
          venue: "Neural Networks, 2026"
        },
        {
          id: "clinical-workflows",
          title: "From Performance to Practice: Knowledge-Distilled Segmentator for On-Premises Clinical Workflows",
          authors: "Qizhen Lan, Aaron Choi, Jun Ma, Bo Wang, Zhongming Zhao, Xiaoqian Jiang, Yu-Chun Hsu",
          venue: "npj Health Systems, 2026",
          links: [{ label: "Paper", url: "https://arxiv.org/pdf/2601.09191" }]
        },
        {
          id: "clockdistill",
          title: "CLoCKDistill: Consistent Location-and-Context-aware Knowledge Distillation for DETRs",
          authors: "Qizhen Lan, Qing Tian",
          venue: "WACV 2026",
          links: [{ label: "Paper", url: "https://arxiv.org/pdf/2502.10683" }]
        }
      ]
    },
    {
      year: "2025",
      items: [
        {
          id: "acam-kd",
          title: "ACAM-KD: Adaptive and Cooperative Attention Masking for Knowledge Distillation",
          authors: "Qizhen Lan, Qing Tian",
          venue: "ICCV 2025",
          contribution: "First author",
          image: "assets/img/ACAM-KD.png",
          links: [{ label: "Paper", url: "https://arxiv.org/pdf/2503.06307" }]
        },
        {
          id: "ddmr",
          title: "Improving Deep Detector Robustness via Detection-Related Discriminant Maximization and Reorganization",
          authors: "Jung Im Choi*, Qizhen Lan*, Qing Tian",
          venue: "WACV 2025",
          contribution: "Co-first author",
          note: "Oral Presentation",
          image: "assets/img/DDMR.png",
          links: [
            {
              label: "Paper",
              url: "https://openaccess.thecvf.com/content/WACV2025/papers/Choi_Improving_Deep_Detector_Robustness_via_Detection-Related_Discriminant_Maximization_and_Reorganization_WACV_2025_paper.pdf"
            }
          ]
        }
      ]
    },
    {
      year: "2024",
      items: [
        {
          id: "gkd",
          title: "Gradient-Guided Knowledge Distillation for Object Detectors",
          authors: "Qizhen Lan, Qing Tian",
          venue: "WACV 2024",
          contribution: "First author",
          image: "assets/img/GKD.png?v=20260618-crop",
          links: [
            {
              label: "Paper",
              url: "https://openaccess.thecvf.com/content/WACV2024/papers/Lan_Gradient-Guided_Knowledge_Distillation_for_Object_Detectors_WACV_2024_paper.pdf"
            },
            { label: "Code", url: "https://github.com/lanqz7766/GKD" }
          ]
        }
      ]
    },
    {
      year: "2022",
      items: [
        {
          id: "adaptive-kd",
          title: "Instance, Scale, and Teacher Adaptive Knowledge Distillation for Visual Detection in Autonomous Driving",
          authors: "Qizhen Lan, Qing Tian",
          venue: "IEEE Transactions on Intelligent Vehicles",
          links: [{ label: "Paper", url: "https://par.nsf.gov/servlets/purl/10405166" }]
        }
      ]
    }
  ],

  education: [
    {
      title: "Ph.D. in Computer Science",
      organization: "University of Alabama at Birmingham",
      period: "Completed May 2025",
      location: "Birmingham, Alabama, USA",
      detail: "Advisor: Dr. Qing Tian",
      logo: "assets/img/uab-monogram.svg",
      logoAlt: "University of Alabama at Birmingham mark"
    }
  ],

  teachingMentoring: [
    "My teaching interests include machine learning, computer vision, and medical AI. I aim to connect foundational concepts with hands-on projects, helping students apply computational methods to meaningful problems in medicine and beyond.",
    "I mentor students in efficient deep learning and medical AI, with corresponding-author publications at MICCAI and WACV. I guide students through problem formulation, experimental design, and scientific writing, helping them develop independent research judgment."
  ],

  experience: [
    {
      title: "Postdoctoral Research Fellow",
      organization: "UTHealth Houston",
      period: "May 2025 - Present",
      location: "Houston, Texas, USA",
      detail: "McWilliams School of Biomedical Informatics; supervised by Dr. Xiaoqian Jiang.",
      logo: "assets/img/uthealth-houston-stacked.png",
      logoAlt: "UTHealth Houston logo",
      highlights: [
        {
          label: "Medical world models",
          text: "Co-developed a capability and SATO-V evidence framework for medical world models, distinguishing action-conditioned simulation, counterfactual reasoning, and model-based planning in a survey submitted to TMLR."
        },
        {
          label: "Agentic medical AI",
          text: "Developed ClinAgent, an agentic medical-imaging research platform that orchestrates brain segmentation, longitudinal analysis, and evidence-linked reporting in a unified workflow for physician review."
        },
        {
          label: "Neuroimaging AI infrastructure",
          text: "Built complementary resources: BrainTRACE evaluates evidence-grounded MRI reasoning on 7,273 scored questions, and OpenBrain supplies 35,838 cases with generated segmentation labels, provenance, and quality scores."
        },
        {
          label: "Efficient medical imaging",
          text: "Developed compact 3D segmentation through distillation, achieving 93.7% fewer parameters and 3.0× CPU inference speedup while retaining 98.7% of teacher Dice on Mindboggle-101 (npj Health Systems)."
        },
        {
          label: "Autonomous agentic workflows",
          text: "Co-developed execution-guided workflow generation in ComfySearch, surpassing ComfyMind by 7.5 percentage points (71.5% task completion on 200 ComfyBench tasks), alongside difficulty-aware multi-agent orchestration in DAAO."
        }
      ]
    },
    {
      title: "Doctoral Research Assistant",
      organization: "University of Alabama at Birmingham & Bowling Green State University",
      period: "Aug 2021 - May 2025",
      location: "United States",
      detail: "Advisor: Dr. Qing Tian. BGSU: Aug 2021 - Jan 2024; UAB: Jan 2024 - May 2025.",
      highlights: [
        {
          label: "Efficient visual perception",
          text: "Developed adaptive teacher-student attention for distillation (ACAM-KD), raising RetinaNet-R50 by 3.8 mAP on COCO 2017 val over the undistilled student without adding inference-time computation."
        },
        {
          label: "Transformer detection for driving scenes",
          text: "Developed context- and location-aware transformer distillation (CLoCKDistill), boosting DINO-R18 by 6.4 AP points (56.1 to 62.5 COCO-style AP on KITTI) at unchanged inference cost."
        }
      ]
    }
  ],

  recognitionHighlights: [
    {
      venue: "CVPR 2026",
      title: "Outstanding Reviewer",
      link: {
        label: "Official reviewer list",
        url: "https://cvpr.thecvf.com/Conferences/2026/ProgramCommittee"
      }
    },
    {
      venue: "MICCAI 2026",
      title: "Best Paper & Young Scientist Award Shortlist",
      link: { label: "Time Matters", url: "#time-matters" }
    },
    {
      venue: "MICCAI 2026",
      title: "Spotlight Presentation",
      link: { label: "Detail Consistent Stage-Wise Distillation", url: "#dcd" }
    },
    {
      venue: "MICCAI 2026",
      title: "Oral Presentation",
      link: { label: "Time Matters", url: "#time-matters" }
    },
    {
      venue: "WACV 2025",
      title: "Oral Presentation",
      link: { label: "DDMR · Improving Deep Detector Robustness", url: "#ddmr" }
    }
  ],

  awards: [
    {
      year: "2027",
      title: "CPRIT BIG-TCR Postdoctoral Research Fellowship",
      detail: "Awarded at UTHealth Houston; $84,013/year + travel support."
    },
    {
      year: "2026",
      title: "NSF ACCESS Advanced Computing Allocation",
      detail: "Approximately $10,000 in GPU resources."
    },
    {
      year: "2023",
      title: "Graduate College Professional Development Funds"
    },
    {
      year: "2018",
      title: "Analytics Instructional Fee Award"
    }
  ],

  serviceGroups: [
    {
      title: "Program Chair & Organizer",
      items: [
        {
          label: "1st Latent Visual Reasoning (LVR) Workshop at WACV 2027",
          url: "https://chenliu-1996.github.io/LVR-WACV2027/"
        }
      ]
    },
    {
      title: "Conference Reviewer",
      items: [
        { label: "ICASSP 2027" },
        { label: "IJCAI 2027" },
        {
          label: "ICLR 2026",
          url: "https://iclr.cc/Conferences/2026"
        },
        {
          label: "WWW 2026",
          url: "https://www2026.thewebconf.org/"
        },
        {
          label: "NeurIPS 2026",
          url: "https://nips.cc/"
        },
        {
          label: "ACM MM 2026",
          url: "https://2026.acmmm.org/"
        },
        {
          label: "ACL ARR 2026",
          url: "https://aclrollingreview.org/"
        },
        {
          label: "MICCAI 2026",
          url: "https://conferences.miccai.org/2026/en/default.asp"
        },
        {
          label: "CVPR 2026",
          url: "https://cvpr2026.thecvf.com/"
        },
        {
          label: "AAAI 2025–2026",
          url: "https://aaai.org/conference/aaai/"
        },
        {
          label: "ISBI 2025–2026",
          url: "https://biomedicalimaging.org/"
        },
        {
          label: "WACV 2024–2026",
          url: "https://wacv.thecvf.com/Conferences/2026"
        }
      ]
    },
    {
      title: "Journal Reviewer",
      items: [
        { label: "npj Digital Medicine", url: "https://www.nature.com/npjdigitalmed/" },
        { label: "npj Mental Health Research" },
        { label: "BMC Medical Imaging" },
        { label: "Technology and Health Care" },
        { label: "npj Aging", url: "https://www.nature.com/npjamd/" },
        {
          label: "IEEE TCSVT",
          url: "https://ieee-cas.org/publication/tcsvt"
        },
        {
          label: "IEEE TNNLS",
          url: "https://cis.ieee.org/publications/t-neural-networks-and-learning-systems"
        },
        {
          label: "IEEE TMM",
          url: "https://ieee-cas.org/publication/ieee-transactions-multimedia"
        }
      ]
    }
  ]
};
