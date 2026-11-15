export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  demo?: string;
  details: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "OBESITY PREDICTOR",
    description:
      "Machine Learning powered web application built with Streamlit to assess and predict an individual's obesity risk levels.",
    image: "/Picture/1.png",
    technologies: ["Python", "Maching Learning", "Streamlit", "Pandas & NumPy"],
    github: "https://github.com/Vann0505/ObesityPredictor",
    demo: "https://obesitypredictor-7spq9qsudewot5b85edf5i.streamlit.app/",
    details:
      "This project is an interactive, Machine Learning-powered web application built with Streamlit to assess and predict an individual's obesity risk levels. By taking inputs regarding a user's physical attributes (age, height, weight) and daily lifestyle habits (eating patterns, physical activity levels, and transportation methods), the application provides real-time, data-driven health insights.",
  },
  {
    id: 2,
    title: "Study Assistant Using RAG",
    description:
      "AI-powered document Q&A system that uses RAG to retrieve relevant information from uploaded documents and generate contextual answers with Gemini AI.",
    image: "/Picture/2.png",
    technologies: ["Python", "FastAPI", "Gemini API", "ChromaDB", "PyPDF"],
    github: "https://github.com/",
    details:
      "An AI-powered document Q&A system built with Retrieval-Augmented Generation (RAG). Users can upload PDF documents and ask questions about their content. The system extracts and chunks the text, stores it as vector embeddings, retrieves relevant information, and uses Gemini AI to generate contextual answers.",
  },
  {
    id: 3,
    title: "Task-Weaver",
    description:
      "A web app that automatically analyzes team capacity, skill sets, and project deadlines to distribute tasks fairly and boost productivity.",
    image: "/Picture/3.jpeg",
    technologies: ["JavaScript", "CSS", "SupaBase"],
    github: "https://github.com/rfvvel/TaskWeaver",
    details:
      "AI Task Allocator is an intelligent web application designed to eliminate manual project coordination by using artificial intelligence to evaluate team capacity, skill sets, and deadlines for automatic task distribution. By continuously analyzing real-time workloads and task priorities, the platform prevents burnout, ensures fair work distribution, and cuts project planning time by up to 80%. This data-driven approach removes delegation bias and administrative overhead, allowing modern teams to focus entirely on high-impact execution.",
  },
  {
    id: 4,
    title: "AI APP - Plastic Waste",
    description:
      "An AI-powered React Native web application that helps users manage plastic waste through recycling information, waste collection schedules, and AI-powered waste classification.",
    image: "/Picture/4.png",
    technologies: ["React Native", "LLM", "ChatGPT API", "AI Image Classification"],
    github: "https://github.com/Vann0505/AI-APP---Plastic-Waste",
    demo: "https://recycling-ai-app.pages.dev/",
    details:
      "An AI-powered application designed to support SDG 12: Responsible Consumption and Production by helping users make better decisions about plastic waste. The application provides waste collection schedules, an AI chatbot for recycling-related questions, and image-based waste classification to identify whether an item can be recycled or should be treated as non-recyclable waste. Built with React Native and an LLM, the project combines AI with practical waste management features to encourage more responsible recycling habits.",
  },
  {
    id: 5,
    title: "Data Analytic (Used Car Price)",
    description:
      "Analyzed used car prices using Python and SQL to uncover patterns related to brand, model year, mileage, and accident history.",
    image: "/Picture/5.png",
    technologies: ["Python", "SQL"],
    github: "https://github.com/Vann0505/used-car-price-analysis",
    details:
      "A data analytics project focused on analyzing 4,009 used car listings to identify patterns and relationships between vehicle characteristics and price.The project uses Python with Pandas, NumPy, Matplotlib, and Seaborn for data cleaning, exploratory data analysis, and visualization. SQLite was also used to perform SQL-based analysis, including aggregation, CASE WHEN, CTEs, and reusable SQL views.The analysis examines how brand, model year, mileage, and accident history are associated with used car prices, producing data-driven insights while considering data quality issues, missing values, and extreme price values.",
  },
  {
    id: 6,
    title: "Face Mask Detection",
    description:
      "An AI-powered computer vision application that detects whether people are wearing masks correctly using YOLO11.",
    image: "/Picture/6.jpeg",
    technologies: ["Python","YOLO11","Ultralytics","OpenCV","Streamlit"],
    github: "https://github.com/Vann0505/Face-Mask-Detection",
    details:
      "Face Mask Detection is a computer vision application built using YOLO11 to detect and classify face mask usage into three categories: with mask, without mask, and mask worn incorrectly. The model was trained on 2,204 images and achieved a Precision of 90.02%, Recall of 78.84%, and mAP@50 of 84.80%. The application provides image-based detection through a Streamlit interface, allowing users to upload or capture an image and receive real-time detection results with confidence scores.",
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
    title: "LearningHub",
    description:
      "An AI-powered learning and productivity platform that helps users manage assignments, organize study schedules, and integrate Google Calendar through an intelligent AI assistant.",
    image: "/Picture/8.png",
    technologies: [
      "React",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Gemini AI",
      "Google Calendar API",
    ],
    github: "https://github.com/Vann0505/LearningHub",
    details:
      "LearningHub is an AI-powered learning management and productivity application designed to help students organize their academic activities more efficiently. The platform provides assignment management, an interactive AI assistant powered by Gemini, and Google Calendar integration for managing study schedules and events. Built with React and Vite on the frontend, FastAPI on the backend, and PostgreSQL for data storage, LearningHub combines AI-driven assistance with practical productivity tools in a modern and user-friendly interface.",
  },
  

  {
    id: 9,
    title: "Used Car Intelligence Platform",
    description:
      "An end-to-end data and machine learning platform for analyzing the Indonesian used car market, processing vehicle listings, monitoring data quality, and predicting used car prices.",
    image: "/Picture/9.png",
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
];
