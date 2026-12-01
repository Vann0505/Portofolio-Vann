
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  images?: string[];
  technologies: string[];
  github: string;
  demo?: string;
  details: string;

  implementation?: {
    title: string;
    description: string;
  }[];

  features?: string[];
}



export const projects: Project[] = [
{
  id: 1,
  title: "LearningHub",

  description:
    "An AI-powered learning and productivity platform featuring an intelligent AI assistant that helps students manage assignments, organize study schedules, and interact with Google Calendar through natural language instructions.",

  image: "/Picture/1.jpeg",

  images: [
    "/Picture/1-1.jpeg",
    "/Picture/1-2.jpeg",
    "/Picture/1-3.jpeg",
    "/Picture/1-4.jpeg",
    "/Picture/1-5.jpeg",
    "/Picture/1-6.jpeg",

  ],

  technologies: [
    "Python",
    "FastAPI",
    "React",
    "Vite",
    "PostgreSQL",
    "Gemini AI",
    "Google Calendar API",
  ],

  github: "https://github.com/Vann0505/LearningHub",

  details:
    "LearningHub is an AI-powered learning management and productivity platform designed to help students organize their academic activities through an intelligent AI assistant. Unlike traditional productivity applications that rely entirely on manual input, LearningHub integrates a Gemini-powered AI agent that allows users to interact with their academic schedules and assignments using natural language. The AI assistant can understand user requests, retrieve assignment information, search for existing Google Calendar events, and assist with creating or deleting calendar events through a confirmation-based workflow. Built with React and Vite on the frontend, FastAPI on the backend, and PostgreSQL for persistent data storage, the platform combines AI agent capabilities with practical productivity features to create a more intuitive and efficient learning experience.",

  implementation: [
    {
      title: "AI Agent Development & Integration",
      description:
        "Developed an intelligent AI assistant powered by Google's Gemini API using the Google Gen AI SDK. Instead of functioning as a simple question-and-answer chatbot, the assistant uses tool calling to interact with application services and external APIs. It interprets natural language instructions, determines the appropriate tools to execute, and generates context-aware responses based on retrieved information.",
    },
    {
      title: "Function Calling & Tool Orchestration",
      description:
        "Implemented a set of tools that allows the AI agent to interact with different application functionalities. These include retrieving assignment information, listing Google Calendar events, searching for existing events using fuzzy matching, and preparing calendar event creation or deletion requests. The backend manages tool execution and returns the results to Gemini, allowing the assistant to handle multi-step user requests rather than relying solely on predefined responses.",
    },
    {
      title: "Google Calendar Integration",
      description:
        "Integrated the Google Calendar API to connect students' schedules with their existing calendars. Users can ask the AI assistant to search for events or prepare new calendar entries through natural language instructions. Implemented a confirmation-based workflow where event creation and deletion requests are first stored as temporary drafts with a 30-minute expiration period. Actual calendar modifications are only performed after explicit user confirmation.",
    },
    {
      title: "Assignment Management & Database Integration",
      description:
        "Developed assignment management functionality backed by PostgreSQL, allowing users to organize and retrieve their academic tasks. Connected the AI assistant with assignment-related tools so it can access relevant information and respond to user requests using application data. This connects the AI interaction layer with the platform's underlying database and backend services.",
    },
    {
      title: "Backend Architecture & API Development",
      description:
        "Built the backend using FastAPI with a modular structure separating AI agent logic, authentication, application services, database operations, and API schemas. Implemented API endpoints to support communication between the frontend, AI assistant, and external integrations, including confirmation endpoints for Google Calendar operations.",
    },
    {
      title: "Frontend & Application Integration",
      description:
        "Developed the React and Vite frontend, integrating the AI chatbot with assignment management and dashboard features. Connected the interface to backend services through API calls, while Google Calendar events are retrieved through the calendar integration endpoint and displayed alongside the user's academic activities.",
    },
  ],  
},
  {
    id: 2,
    title: "Study Assistant Using RAG",
    description:
      "AI-powered document Q&A system built with Retrieval-Augmented Generation (RAG), combining semantic search and LLM-based generation to deliver context-aware answers from uploaded documents.",
    image: "/Picture/2.jpeg",
    images: [
      "/Picture/2-1.jpeg",
      "/Picture/2-2.png",
      "/Picture/2-3.jpeg",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "Sentence Transformers",
      "Gemini API",
      "ChromaDB",
      "PyPDF",
      "python-docx"
    ],
    github: "https://github.com/YOUR_USERNAME/YOUR_REPOSITORY",
    details:
      "An AI-powered document question-answering system built using Retrieval-Augmented Generation (RAG). The application allows users to upload learning materials in PDF, DOCX, and TXT formats, then ask questions in natural language. It retrieves relevant information from the uploaded documents through semantic search and uses Google Gemini API to generate context-aware responses grounded in the provided content.",
    implementation: [
      {
        title: "Document Processing",
        description:
          "Extracted and preprocessed text from PDF, DOCX, and TXT documents, followed by text chunking to prepare content for embedding generation."
      },
      {
        title: "Embedding Generation",
        description:
          "Used Sentence Transformers (all-MiniLM-L6-v2) to convert text chunks into 384-dimensional vector embeddings."
      },
      {
        title: "Vector Storage & Retrieval",
        description:
          "Integrated ChromaDB to store vector embeddings and perform semantic similarity search to retrieve relevant document chunks."
      },
      {
        title: "LLM Integration",
        description:
          "Integrated Google Gemini API to generate context-aware answers using retrieved document context and prompt engineering."
      },
      {
        title: "Backend Development",
        description:
          "Developed RESTful API endpoints using FastAPI to handle document uploads, question processing, and health checks."
      }
    ],
  },
  {
    id: 3,
    title: "TaskWeaver",
    description:
      "A team project management web app that splits group work into tasks and distributes them using fairness-based rules, so workloads stay balanced without endless negotiation. My role: Frontend Developer.",
    image: "/Picture/3.jpeg",
    images: [
      "/Picture/3.jpeg",
      "/Picture/3-2.jpeg",
      "/Picture/3-3.jpeg",
    ],
    technologies: [
      "JavaScript",
      "CSS",
      "Supabase",
      "WebSockets",
    ],
    github: "https://github.com/rfvvel/TaskWeaver",
    details:
      "Group projects rarely fail because the work is too hard. They fail because nobody agrees on who should do what: task lists get built ad hoc, workloads end up lopsided, and arguments over who did more eat into time meant for the project itself. TaskWeaver takes that negotiation out of people's hands by splitting group work into tasks and distributing them with rules designed around fairness rather than seniority or volume. Built as a five-person team project, where I was responsible for the frontend.",
    implementation: [
      {
        title: "Interface & Dark Mode",
        description:
          "Built the main user interface and a dark mode theme, keeping the look consistent across every page of the app.",
      },
      {
        title: "Reusable Component Library",
        description:
          "Created a set of shared components used throughout the app. Once the base components existed, new pages came together much faster for the whole five-person frontend effort.",
      },
      {
        title: "Real-Time Chat",
        description:
          "Implemented real-time team chat using socket-based communication, so members see each other's messages instantly. Keeping the feed in sync across multiple clients required careful decisions about where state lives and how it updates.",
      },
      {
        title: "Additional Pages",
        description:
          "Developed the pages beyond the core allocation flow to round out the user experience.",
      },
      {
        title: "Backend Integration & Debugging",
        description:
          "Connected the frontend to the backend and Supabase, and fixed the integration bugs that surfaced along the way.",
      },
    ],
  },
  {
    id: 4,
    title: "Obesity Predictor",
    description:
      "A machine learning web app built with Streamlit that predicts a person's obesity level across 7 categories from physical attributes and daily lifestyle habits, powered by a Random Forest model with 95% test accuracy.",
    image: "/Picture/4.png",
    images: [
      "/Picture/4-2.jpeg",
      "/Picture/4-3.jpeg",
    ],
    technologies: [
      "Python",
      "Machine Learning",
      "Streamlit",
      "Scikit-learn",
      "XGBoost",
      "Imbalanced-learn (SMOTE)",
      "Pandas & NumPy",
      "Matplotlib & Seaborn",
    ],
    github: "https://github.com/Vann0505/ObesityPredictor",
    demo: "https://obesitypredictor-7spq9qsudewot5b85edf5i.streamlit.app/",
    details:
      "An interactive web application that estimates a user's obesity risk level in real time. Users enter physical attributes (age, height, weight) and lifestyle habits (eating patterns, water intake, physical activity, screen time, and transportation method), and the app classifies them into one of seven categories, from Insufficient Weight to Obesity Type III. The model was trained on a dataset of 2,111 records with 16 features, and I compared three algorithms (Random Forest, XGBoost, and Logistic Regression) before choosing the final model for deployment.",
    implementation: [
      {
        title: "Data Exploration",
        description:
          "Analyzed 2,111 records across 16 features, checked for missing values, and visualized the class distribution and the per-class distribution of numerical features to understand how lifestyle habits relate to obesity levels.",
      },
      {
        title: "Preprocessing & Encoding",
        description:
          "Encoded binary features (gender, family history, high-calorie food, smoking, calorie monitoring) as 0/1, mapped ordinal features (snacking and alcohol frequency) to ordered values, and encoded the transportation method and the 7-class target label.",
      },
      {
        title: "Scaling & Class Balancing",
        description:
          "Split the data 80/20, scaled continuous features with RobustScaler (fit on training data only to avoid data leakage), and applied SMOTE on the training set to balance all 7 classes to 273 samples each.",
      },
      {
        title: "Model Training & Comparison",
        description:
          "Trained and evaluated Random Forest (95.27%), XGBoost (95.51%), and Logistic Regression (83.92%) using accuracy, per-class precision/recall/F1, and confusion matrices. The tree-based models clearly outperformed the linear baseline.",
      },
      {
        title: "Feature Importance & Model Export",
        description:
          "Analyzed feature importance from the Random Forest to see which attributes drive predictions, then exported the model, scaler, and label encoder with Joblib so the Streamlit app applies the exact same preprocessing at inference time.",
      },
      {
        title: "Web Application",
        description:
          "Built the Streamlit interface that collects user inputs, applies the saved scaler and encodings, and returns the predicted obesity category instantly. Deployed on Streamlit Community Cloud.",
      },
    ],
  },
  {
    id: 5,
    title: "Used Car Intelligence Platform",
    description:
      "An end-to-end data and machine learning platform for analyzing the Indonesian used car market, processing vehicle listings, monitoring data quality, and predicting used car prices.",
    image: "/Picture/5.png",
    images: [
      "/Picture/5.png",
    ],
    technologies: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Pandas",
      "Scikit-learn",
      "SQL",
    ],
    github: "-",
    details:
      "Used Car Intelligence Platform is an end-to-end data engineering and machine learning project designed to analyze the Indonesian used car market. The platform processes vehicle listing data through ETL pipelines, organizes data into structured PostgreSQL schemas, and provides data quality monitoring and market analytics. It also integrates a machine learning model to predict used car prices based on vehicle brand, model, location, year, and mileage. Additionally, the platform features automatic vehicle image retrieval with PostgreSQL caching to improve efficiency and reduce repeated external API requests. Built with React and Vite for the frontend, FastAPI for backend services, and PostgreSQL for data storage, the project demonstrates practical applications of data engineering, analytics, and machine learning in a real-world use case.",
  },
  {
    id: 6,
    title: "Face Mask Detection",
    description:
      "An AI-powered computer vision application that detects and classifies face mask usage into three categories: with mask, without mask, and mask worn incorrectly. Built using YOLO11n with support for image and webcam-based detection.",
    image: "/Picture/6.jpeg",
    images: [
      "/Picture/6-2.jpeg",
    ],
    technologies: [
      "Python",
      "YOLO11",
      "Ultralytics",
      "PyTorch",
      "OpenCV",
      "Streamlit",
    ],
    github: "https://github.com/Vann0505/Face-Mask-Detection",
    details:
      "Face Mask Detection is a computer vision project developed using YOLO11n to detect and classify face mask usage into three categories: with mask, without mask, and mask worn incorrectly. The model was trained for 50 epochs using a dataset of 2,204 images, consisting of 2,034 training images and 170 validation images. It achieved a Precision of 90.02%, Recall of 78.84%, mAP@50 of 84.80%, and mAP@50-95 of 56.34%. The project also includes image-based and webcam-based inference, integrated into a Streamlit application for interactive detection.",
    implementation: [
      {
        title: "Dataset Preparation",
        description:
          "Prepared and organized a dataset of 2,204 images for object detection, covering three classes: with mask, without mask, and mask worn incorrectly. Split the dataset into training and validation sets to support model training and evaluation.",
      },
      {
        title: "YOLO11 Model Training",
        description:
          "Trained a YOLO11n object detection model for 50 epochs using the Ultralytics framework. Configured the training process and evaluated model performance using Precision, Recall, mAP@50, and mAP@50-95.",
      },
      {
        title: "Model Evaluation & Prediction",
        description:
          "Evaluated the trained model and performed image-based predictions to identify face mask usage. Detection results include bounding boxes, predicted classes, and confidence scores.",
      },
      {
        title: "Real-Time Webcam Detection",
        description:
          "Implemented webcam-based inference using OpenCV, allowing the trained YOLO11 model to detect and classify face mask usage directly from a live camera feed.",
      },
      {
        title: "Streamlit Application",
        description:
          "Integrated the trained model into a Streamlit application, providing an interactive interface where users can upload images or use a camera for face mask detection.",
      },
    ],
  },
  {
    id: 7,
    title: "NoiseCore",
    description:
      "A modern e-commerce website for audio peripherals, featuring product browsing, exclusive deals, membership benefits, and a clean user-focused shopping experience.",
    image: "/Picture/7.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Vann0505/NoiseCore---Website",
    details:
      "NoiseCore is an e-commerce website designed for selling audio peripherals such as headphones, earphones, and other audio accessories. The website includes Home, Product, About NC, Deals, and Join Member pages, providing users with an organized way to explore products, discover special offers, and learn more about the brand. Built from scratch using HTML, CSS, and JavaScript with a focus on responsive design and interactive user experience.",
  },
  {
    id: 8,
    title: "Data Analytics (Used Car Price)",
    description:
      "Analyzed used car prices using Python and SQL to uncover patterns related to brand, model year, mileage, and accident history.",
    image: "/Picture/8.png",
    technologies: ["Python", "SQL"],
    github: "https://github.com/Vann0505/used-car-price-analysis",
    details:
      "A data analytics project focused on analyzing 4,009 used car listings to identify patterns and relationships between vehicle characteristics and price.The project uses Python with Pandas, NumPy, Matplotlib, and Seaborn for data cleaning, exploratory data analysis, and visualization. SQLite was also used to perform SQL-based analysis, including aggregation, CASE WHEN, CTEs, and reusable SQL views.The analysis examines how brand, model year, mileage, and accident history are associated with used car prices, producing data-driven insights while considering data quality issues, missing values, and extreme price values.",
  },
  {
    id: 9,
    title: "AI APP - Plastic Waste",
    description:
      "An AI-powered React Native web application that helps users manage plastic waste through recycling information, waste collection schedules, and AI-powered waste classification.",
    image: "/Picture/9.png",
    images: [],
    technologies: ["React Native", "LLM", "ChatGPT API", "AI Image Classification"],
    github: "https://github.com/Vann0505/AI-APP---Plastic-Waste",
    demo: "https://recycling-ai-app.pages.dev/",
    details:
      "An AI-powered application designed to support SDG 12: Responsible Consumption and Production by helping users make better decisions about plastic waste. The application provides waste collection schedules, an AI chatbot for recycling-related questions, and image-based waste classification to identify whether an item can be recycled or should be treated as non-recyclable waste. Built with React Native and an LLM, the project combines AI with practical waste management features to encourage more responsible recycling habits.",
  },
];
