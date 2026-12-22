// Edit profile and publication data here. The Chinese abstracts travel with each paper.
// Use the author spelling in authors for equalContributors. See README.md for details.
window.homepage = {
  "profile": {
    "name": "Linfeng Wang",
    "chineseName": "汪琳丰",
    "role": "M.S. Student",
    "institution": "East China Normal University",
    "location": "Shanghai, China",
    "avatar": "person.jpg",
    "email": "lfwang@stu.ecnu.edu.cn",
    "links": [
      {
        "label": "Google Scholar",
        "url": "https://scholar.google.com/citations?user=cVpjug8AAAAJ&hl=zh-CN",
        "icon": "scholar"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/Linfeng-Wang-power",
        "icon": "github"
      },
      {
        "label": "CV",
        "url": "汪琳丰 华东师范大学.pdf",
        "icon": "file"
      }
    ],
    "wechat": "wlf0435xiao",
    "phone": "15901989972"
  },
  "bio": [
    [
      "I’m a master’s student in Data Science and Engineering at ",
      {
        "text": "East China Normal University",
        "bold": true
      },
      " in Shanghai. I work with Prof. ",
      {
        "text": "Chenjuan Guo",
        "url": "https://faculty.ecnu.edu.cn/_s37/gcj/main.psp"
      },
      " in the ",
      {
        "text": "Decision Intelligence Lab",
        "url": "https://decisionintelligence.github.io/index"
      },
      ", with guidance from ",
      {
        "text": "Bin Yang",
        "url": "https://binyangdk.github.io/"
      },
      ", ",
      {
        "text": "Yang Shu",
        "url": "https://faculty.ecnu.edu.cn/_s37/sy2/main.psp"
      },
      " and ",
      {
        "text": "Kai Zhao",
        "url": "https://faculty.ecnu.edu.cn/_s37/zk2_28885/main.psp"
      },
      "."
    ],
    [
      "I study ",
      {
        "text": "time series forecasting",
        "bold": true
      },
      ". What can a model learn from the timing of a measurement, beyond its value? In ",
      {
        "text": "QiYao-I",
        "url": "#qiyao-i"
      },
      ", we use the gaps between observations to guide a foundation model. In ",
      {
        "text": "ARISE",
        "url": "#arise"
      },
      ", we look for similar episodes in the past and learn from what happened next."
    ]
  ],
  "experience": [
    {
      "title": "NIO",
      "role": "Computer Vision Intern",
      "logo": "nio.png",
      "description": "I developed computer vision algorithms for NIO’s battery swap stations and deployed a system to calibrate the station cameras.",
      "period": "2024.11 — 2025.03"
    }
  ],
  "news": [],
  "papers": [
    {
      "title": "QiYao-I: A Manifold Based Foundation Model for Irregular Multivariate Time Series Forecasting",
      "authors": [
        "Linfeng Wang",
        "Ruitong Zhang",
        "Kai Zhao",
        "Yang Shu",
        "Zhongwen Rao",
        "Meng Wang",
        "Yijie Li",
        "Bin Yang",
        "Chenjuan Guo"
      ],
      "equalContributors": [],
      "venue": "ICLR 2027",
      "year": "2027",
      "badge": "QiYao-I",
      "description": "QiYao-I maps timestamps into a learned space that captures irregular sampling. It uses sampling frequency to share information across variables measured at different times, enabling zero-shot and few-shot forecasting.",
      "tags": [
        "Foundation Models",
        "Time Series Analysis"
      ],
      "image": "qiyao-i.png",
      "links": {
        "OpenReview": "https://openreview.net/forum?id=gLOLx4Nluw",
        "arXiv": "https://arxiv.org/abs/2610.06936",
        "PDF": "https://arxiv.org/pdf/2610.06936"
      },
      "descriptionZh": "QiYao-I 将不规则的观测间隔映射到可学习的时间流形上，并根据采样频率在不同步的变量间传递信息，支持零样本和少样本预测。"
    },
    {
      "title": "ARISE: Retrieval-Augmented Forecasting for Irregular Time Series",
      "authors": [
        "Tianen Shen",
        "Hanyin Cheng",
        "Linfeng Wang",
        "Xiangfei Qiu",
        "Xingjian Wu",
        "Chenjuan Guo",
        "Jilin Hu"
      ],
      "equalContributors": [],
      "venue": "ICLR 2027",
      "year": "2027",
      "badge": "ARISE",
      "description": "ARISE learns how far back to look for each forecast. It retrieves past sequences with similar sampling patterns, dynamics and values, then uses what happened next to guide the prediction.",
      "descriptionZh": "ARISE 为每次预测学习合适的回溯长度，从采样方式、变化趋势和观测值三个角度检索相似的历史片段，再利用这些片段的后续观测辅助预测。",
      "tags": [
        "Time Series Analysis"
      ],
      "image": "arise.png",
      "links": {
        "OpenReview": "https://openreview.net/forum?id=ebI50xHToH",
        "PDF": "https://openreview.net/pdf?id=ebI50xHToH"
      }
    },
    {
      "title": "QiYao-M: Multimodal Time Series Foundation Model with Role-Aware Modeling of Endogenous and Exogenous Modalities",
      "authors": [
        "Hanyin Cheng",
        "Linfeng Wang",
        "Zhengbo Qu",
        "Yang Shu",
        "Zhongwen Rao",
        "Meng Wang",
        "Yijie Li",
        "Xin Jiang",
        "Bin Yang",
        "Chenjuan Guo"
      ],
      "equalContributors": [
        "Hanyin Cheng",
        "Linfeng Wang"
      ],
      "venue": "arXiv preprint · 2026",
      "year": "2026",
      "badge": "QiYao-M",
      "description": "QiYao-M forecasts modalities that evolve with the time series and retrieves relevant external context. It can adapt to a new task without updating the foundation model’s weights.",
      "tags": [
        "Foundation Models",
        "Time Series Analysis"
      ],
      "image": "qiyao-m.png",
      "links": {
        "arXiv": "https://arxiv.org/abs/2609.34842",
        "PDF": "https://arxiv.org/pdf/2609.34842"
      },
      "descriptionZh": "QiYao-M 联合预测随时间序列变化的内生模态，并通过检索引入外部信息。适配新任务时无需更新基础模型的参数。"
    },
    {
      "title": "BITS: Rethinking Fair and Comprehensive Evaluation for Irregular Time Series Forecasting",
      "authors": [
        "Kangjia Yan",
        "Linfeng Wang",
        "Tianen Shen",
        "Xiangfei Qiu",
        "Ruitong Zhang",
        "Hao Miao",
        "Jilin Hu",
        "Chenjuan Guo",
        "Bin Yang",
        "Christian S. Jensen"
      ],
      "equalContributors": [
        "Kangjia Yan",
        "Linfeng Wang",
        "Tianen Shen"
      ],
      "venue": "arXiv preprint · 2026",
      "year": "2026",
      "badge": "BITS",
      "description": "How much does the choice of metric change which model ranks first? BITS compares forecasting methods under a shared protocol across 11 datasets from nine domains.",
      "tags": [
        "Time Series Analysis"
      ],
      "image": "bits.png",
      "links": {
        "arXiv": "https://arxiv.org/abs/2609.33303",
        "PDF": "https://arxiv.org/pdf/2609.33303"
      },
      "descriptionZh": "换一个评价指标，排名第一的模型还会相同吗？BITS 在九个领域的 11 个数据集上统一评测流程，考察不同指标如何影响模型排名。"
    },
    {
      "title": "UVTD: A Large-Scale Multilabel Data Set for Underwater Vision Tasks",
      "authors": [
        "Zhengyong Wang",
        "Meng Yu",
        "Lei Cao",
        "Pengyu Liu",
        "Linfeng Wang",
        "Xiang Li",
        "Yixiao Hong",
        "Chang He",
        "Liquan Shen"
      ],
      "equalContributors": [],
      "venue": "IEEE Journal of Oceanic Engineering · 50(2), 898–918 · 2025",
      "year": "2025",
      "badge": "UVTD",
      "description": "UVTD brings five underwater vision tasks together on the same 5,380 images, with annotations for enhancement, quality assessment, semantic segmentation, object detection and saliency.",
      "tags": [
        "Computer Vision"
      ],
      "image": "uvtd.png",
      "links": {
        "IEEE Xplore": "https://ieeexplore.ieee.org/abstract/document/10850640",
        "Dataset": "https://github.com/Underwater-Lab-SHU/UVTD"
      },
      "descriptionZh": "UVTD 为同一批 5,380 张水下图像提供五类标注，用于联合研究图像增强、质量评价、语义分割、目标检测和显著性检测。"
    }
  ],
  "education": [
    {
      "period": "2025.09 — Present",
      "title": "East China Normal University",
      "description": "M.S. in Data Science and Engineering"
    },
    {
      "period": "2021.09 — 2025.06",
      "title": "Shanghai University",
      "description": "Undergraduate studies"
    },
    {
      "period": "2018.09 — 2021.06",
      "title": "Shanghai Songjiang No. 2 High School",
      "description": "High school"
    }
  ],
  "honors": [
    {
      "period": "2025.06",
      "title": "Shanghai Municipal Scholarship",
      "description": "上海市奖学金"
    },
    {
      "period": "2025.06",
      "title": "Shanghai Outstanding Graduate",
      "description": "上海市优秀毕业生"
    }
  ],
  "service": [],
  "updated": "2026.12",
  "locales": {
    "zh": {
      "profile": {
        "role": "硕士研究生",
        "institution": "华东师范大学",
        "location": "中国，上海",
        "links": [
          {
            "label": "谷歌学术",
            "url": "https://scholar.google.com/citations?user=cVpjug8AAAAJ&hl=zh-CN",
            "icon": "scholar"
          },
          {
            "label": "GitHub",
            "url": "https://github.com/Linfeng-Wang-power",
            "icon": "github"
          },
          {
            "label": "简历",
            "url": "汪琳丰 华东师范大学.pdf",
            "icon": "file"
          }
        ]
      },
      "bio": [
        [
          "我在",
          {
            "text": "华东师范大学",
            "bold": true
          },
          "攻读数据科学与工程方向的硕士学位，是",
          {
            "text": "决策智能实验室",
            "url": "https://decisionintelligence.github.io/index"
          },
          "的成员。我师从",
          {
            "text": "郭晨娟",
            "url": "https://faculty.ecnu.edu.cn/_s37/gcj/main.psp"
          },
          "教授，也得到了",
          {
            "text": "杨彬",
            "url": "https://binyangdk.github.io/"
          },
          "、",
          {
            "text": "树扬",
            "url": "https://faculty.ecnu.edu.cn/_s37/sy2/main.psp"
          },
          "和",
          {
            "text": "赵锴",
            "url": "https://faculty.ecnu.edu.cn/_s37/zk2_28885/main.psp"
          },
          "老师的指导。"
        ],
        [
          "我研究",
          {
            "text": "时间序列预测",
            "bold": true
          },
          "。除了测量值，测量发生的时间还能告诉我们什么？在 ",
          {
            "text": "QiYao-I",
            "url": "#qiyao-i"
          },
          " 中，我们让基础模型从不规则的观测间隔中学习。在 ",
          {
            "text": "ARISE",
            "url": "#arise"
          },
          " 中，我们寻找相似的历史片段，借助它们的后续变化预测未来。"
        ]
      ],
      "experience": [
        {
          "title": "蔚来 · NIO",
          "role": "视觉算法实习生",
          "logo": "nio.png",
          "description": "参与换电站视觉算法研发，完成站内摄像头标定算法的开发与上线。",
          "period": "2024.11 — 2025.03"
        }
      ],
      "education": [
        {
          "period": "2025.09 — 至今",
          "title": "华东师范大学",
          "description": "数据科学与工程方向硕士研究生"
        },
        {
          "period": "2021.09 — 2025.06",
          "title": "上海大学",
          "description": "本科生"
        },
        {
          "period": "2018.09 — 2021.06",
          "title": "上海市松江二中",
          "description": "高中生"
        }
      ],
      "honors": [
        {
          "period": "2025.06",
          "title": "上海市奖学金",
          "description": ""
        },
        {
          "period": "2025.06",
          "title": "上海市优秀毕业生",
          "description": ""
        }
      ]
    }
  }
};
