// src/js/data.js
// js/data.js
export const PAPERS = [
  {
    shortName: "LivMarX",
    title:
      "an optimized low-cost predictive model using biomarkers for interpretable liver cirrhosis stage classification",
    citations: 16,
    link: "https://ieeexplore.ieee.org/abstract/document/10583860",
    apa:
      "Rao, D., Dayma, R. R., Pendekanti, S. K., Kamath, S. K., & Holla, R. (2024). LivMarX: An optimized low-cost predictive model using biomarkers for interpretable liver cirrhosis stage classification. IEEE Access, 12, 96047–96063. https://doi.org/10.1109/ACCESS.2024.3424920",
    summary:
       "This work presents LivMarX, a low-cost and interpretable machine learning model for liver cirrhosis stage classification using clinically available biomarkers. The model emphasizes transparency and explainability while maintaining strong predictive performance, enabling medical professionals to understand contributing factors behind each prediction. Extensive evaluation demonstrates that LivMarX achieves competitive accuracy with reduced computational overhead, making it suitable for deployment in resource-constrained clinical settings.",
    tags: ["Biomarkers", "Interpretability", "Healthcare AI"],
  },
  {
    shortName: "OTONet",
    title: "Deep Neural Network for Precise Otoscopy Image Classification",
    citations: 12,
    link: "https://ieeexplore.ieee.org/abstract/document/10384880/",
    apa:
      "Rao, D., Singh, R., Kamath, S., Pendekanti, S., Pai, D., Kolekar, S., Holla, R., & Pathan, S. (2024). OTONet: Deep Neural Network for Precise Otoscopy Image Classification. IEEE Access, 12, 7734–7746. https://doi.org/10.1109/ACCESS.2024.3351668",
    summary:
      "OTONet introduces a deep neural network architecture designed for precise classification of otoscopy images in clinical environments. The approach leverages convolutional feature extraction to distinguish between multiple ear conditions while maintaining robustness across variations in image quality. Experimental results show improved diagnostic accuracy compared to traditional methods, highlighting the model’s potential to assist clinicians in early and reliable ear disease detection.",
    tags: ["Computer Vision", "Medical Imaging", "Deep Learning"],
  },
  {
    shortName: "PCOS-DL",
    title:
      "Deep learning model for diagnosing polycystic ovary syndrome using a comprehensive dataset from Kerala hospitals",
    citations: 7,
    link: "https://search.ebscohost.com/login.aspx?direct=true&profile=ehost&scope=site&authtype=crawler&jrnl=20888708&AN=179593896&h=YisYpj18EnNezHCmGpXcjdPfJp2mCadTflP0NXuC2vTdhoKsQjmL6LSgDkzv13P%2BwbqETnr7n7xtGgm9LcIG1A%3D%3D&crl=c",
    apa:
      "Rao, D., Dayma, R. R., Pendekanti, S. K., & Acharya, A. K. (2024). Deep learning model for diagnosing polycystic ovary syndrome using a comprehensive dataset from Kerala hospitals. International Journal of Electrical and Computer Engineering, 14(5), 5715–5727. https://doi.org/10.11591/ijece.v14i5.pp5715-5727",
    summary:
      "This paper proposes a deep learning-based diagnostic system for polycystic ovary syndrome (PCOS) using a comprehensive dataset collected from hospitals in Kerala. The model integrates multiple clinical and biochemical features to improve diagnostic reliability beyond rule-based methods. Results demonstrate strong predictive performance and generalizability, underscoring the feasibility of deploying data-driven PCOS screening tools in real-world healthcare environments.",
    tags: ["Healthcare AI", "Clinical Data", "Classification"],
  },
  {
    shortName: "IoT-AQ",
    title: "Recent Developments in IoT-Based Air Quality Monitoring and Control",
    citations: 2,
    link: "https://ieeexplore.ieee.org/abstract/document/10730893/",
    apa:
      "Pendekanti, S. K., Kamath, S. K., & Raj, R. N. (2024). Recent Developments in IoT-Based Air Quality Monitoring and Control. In Proceedings - ICNEWS 2024: 2nd International Conference on Networking, Embedded and Wireless Systems: Wireless Technology - Building a Digital World. Institute of Electrical and Electronics Engineers Inc.. https://doi.org/10.1109/ICNEWS60873.2024.10730893",
    summary:
      "This survey reviews recent advancements in IoT-based air quality monitoring and control systems, covering sensing technologies, communication protocols, data aggregation, and system architectures. The paper analyzes challenges related to scalability, energy efficiency, and real-time responsiveness while highlighting emerging trends in smart environmental monitoring. The study provides a comprehensive reference for researchers and practitioners designing next-generation air quality management solutions.",
    tags: ["IoT", "Air Quality", "Systems"],
  },
  {
    shortName: "AddictionTech",
    title:
      "Towards Sustainable Wellness: Leveraging Technology for Addiction Recovery Support",
    citations: 2,
    link: "https://ieeexplore.ieee.org/abstract/document/10574651/",
    apa:
      "Kamath, S. K., Pendekanti, S. K., Kanumuri, N. V., & Rao, D. (2024). Towards Sustainable Wellness: Leveraging Technology for Addiction Recovery Support. In 2024 3rd International Conference on Artificial Intelligence for Internet of Things, AIIoT 2024. Institute of Electrical and Electronics Engineers Inc.. https://doi.org/10.1109/AIIoT58432.2024.10574651",
    summary:
      "This work explores the role of technology-driven platforms in supporting addiction recovery and promoting sustainable wellness. The paper examines system design considerations, user engagement strategies, and ethical challenges associated with digital recovery tools. By combining behavioral insights with technological interventions, the proposed approach demonstrates how software systems can augment traditional recovery programs and improve long-term outcomes.",
    tags: ["Wellness", "HCI", "Healthcare Tech"],
  },
];


export const PROJECTS = [
    {
        name: "LegalDhara",
        stack: "React • MongoDB • Node.js • Spring Boot • Python",
        bullets: [
            "Full-stack legal case management with ML-based prioritization and secure REST APIs.",
            "Patent application approved/published for prioritization algorithm + workflow design.",
        ],
        link: "https://github.com/Kushal187/LegalDhara_SIH/tree/main",
        image: "./images/projects/legaldhara.png",
    },
    {
        name: "Domestigo",
        stack: "Android • Swift • Firebase • Maps",
        bullets: [
            "Cross-platform booking flows with realtime status updates and in-app messaging.",
            "Firebase Auth + Realtime Database + Maps for location-based matching.",
        ],
        link: "https://github.com/Kushal187/DomestiGoV1",
        image: "./images/projects/domestigo.png",
    },
    {
        name: "BorderlessBuy",
        stack: "React • Node.js • MongoDB • Razorpay",
        bullets: [
            "Marketplace connecting consumers with travelers for international goods delivery.",
            "Pricing + fees calculation, transaction management, ratings for trust and safety.",
        ],
        link: "https://github.com/Kushal187/BorderlessBuy",
        image: "./images/projects/borderlessbuy.png",
    },
    {
        name: "CardBuddy",
        stack: "Android • Java • Firebase",
        bullets: [
            "Credit card tracker with location-based recommendations to maximize rewards.",
            "Insights + reminders designed for daily usability and smarter spending.",
        ],
        link: "https://github.com/Kushal187/CardBuddy",
        image: "./images/projects/cardbuddy.png",
    },
];
