/* =====================================================================
   PORTFOLIO DATA — edit this file to update the website.
   Open it in any text editor (Notepad, VS Code), change the text inside
   the quotes, save, and re-upload. You do not need to touch index.html.
   ===================================================================== */

/* ---------- Certificates ----------
   group: "ai" = shown first and highlighted (AI / ML / computer vision); "other" = the rest.
   verify: the Coursera verification code (the part after /verify/). img: file name in img/ (cert-NAME.jpg and cert-NAME-thumb.jpg).
   learned: one short line on what you learned. */
const CERTS = [
  { group:"ai", key:"ml-spec", icon:"fa-solid fa-award", org:"DeepLearning.AI and Stanford University · Specialization (3 courses)", t:"Machine Learning Specialization", by:"Andrew Ng", date:"January 2025", verify:"specialization/Q3CO83KHCM51",
    learned:"Supervised learning (linear and logistic regression, neural networks, decision trees), unsupervised learning (clustering, anomaly detection), recommender systems, reinforcement learning, and best practices for building models.", star:true },
  { group:"ai", key:"ml-supervised", icon:"fa-solid fa-chart-line", org:"DeepLearning.AI and Stanford · Course 1", t:"Supervised Machine Learning: Regression and Classification", date:"December 2024", verify:"DA0SZACGIDVL",
    learned:"Linear and logistic regression, gradient descent, feature scaling and regularization." },
  { group:"ai", key:"ml-advanced", icon:"fa-solid fa-brain", org:"DeepLearning.AI and Stanford · Course 2", t:"Advanced Learning Algorithms", date:"January 2025", verify:"GJ5Y41AZFU34",
    learned:"Neural networks in TensorFlow, decision trees and ensembles, and how to diagnose and improve a model." },
  { group:"ai", key:"ml-unsupervised", icon:"fa-solid fa-diagram-project", org:"DeepLearning.AI and Stanford · Course 3", t:"Unsupervised Learning, Recommenders, Reinforcement Learning", date:"January 2025", verify:"USBKUSA720A3",
    learned:"Clustering, anomaly detection, recommender systems and reinforcement learning." },
  { group:"ai", key:"opencv", icon:"fa-solid fa-camera", org:"EDUCBA", t:"Master OpenCV Fundamentals for Real-Time Computer Vision", date:"June 2026", verify:"25F7H604CZ92",
    learned:"OpenCV basics for working with images and video in real-time computer vision." },
  { group:"ai", key:"ibm-ml-python", icon:"fa-brands fa-python", org:"IBM", t:"Machine Learning with Python", date:"February 2025", verify:"9SBUR27FY9VP",
    learned:"Building and evaluating machine learning models in Python with scikit-learn." },
  { group:"ai", key:"ibm-eda", icon:"fa-solid fa-chart-column", org:"IBM · with honors", t:"Exploratory Data Analysis for Machine Learning", date:"February 2025", verify:"KH7O7O3OX0LR",
    learned:"Cleaning, exploring and visualizing data before modelling." },
  { group:"other", key:"meta-mysql", icon:"fa-solid fa-database", org:"Meta", t:"Database Structures and Management with MySQL", date:"February 2025", verify:"C3G29NJN4271",
    learned:"Relational database design and SQL queries." },
  { group:"other", key:"meta-backend", icon:"fa-solid fa-server", org:"Meta", t:"Introduction to Back-End Development", date:"October 2024", verify:"OLC4FJZQKZN0",
    learned:"Server-side development basics." },
  { group:"other", key:"meta-frontend", icon:"fa-solid fa-code", org:"Meta", t:"Introduction to Front-End Development", date:"October 2024", verify:"X7HC3GEKHUGF",
    learned:"Building web pages with HTML, CSS and JavaScript." },
  { group:"other", key:"ms-excel-prep", icon:"fa-solid fa-table", org:"Microsoft", t:"Preparing Data for Analysis with Microsoft Excel", date:"October 2024", verify:"YOQE1JWHZZCC",
    learned:"Preparing and cleaning data in Excel for analysis." },
  { group:"other", key:"excel-start", icon:"fa-solid fa-table-cells", org:"Coursera Project", t:"Getting Started with Microsoft Excel", date:"October 2024", verify:"2OS4QI3USEC2",
    learned:"Spreadsheet basics and formulas." },
  { group:"other", key:"html-intro", icon:"fa-brands fa-html5", org:"Coursera Project", t:"Introduction to HTML", date:"October 2024", verify:"7X1ZH5H1OV1D",
    learned:"The structure of a web page in HTML." },
  { group:"other", key:"leeds-online", icon:"fa-solid fa-graduation-cap", org:"University of Leeds", t:"Training and Learning Online", date:"October 2024", verify:"4IT05EECO4JJ",
    learned:"Learning and teaching effectively online." },
];

