
export enum JobRole {
  // Software & IT
  SOFTWARE_ENGINEER = "Software Engineer",
  FRONTEND_DEVELOPER = "Frontend Developer",
  BACKEND_DEVELOPER = "Backend Developer",
  FULLSTACK_DEVELOPER = "Fullstack Developer",
  MOBILE_DEVELOPER = "Mobile App Developer",
  DEVOPS_ENGINEER = "DevOps Engineer",
  CYBERSECURITY_ANALYST = "Cybersecurity Analyst",
  CLOUD_ARCHITECT = "Cloud Architect",
  QA_ENGINEER = "Quality Assurance Engineer",
  SYSTEM_ADMINISTRATOR = "System Administrator",
  DATABASE_ADMINISTRATOR = "Database Administrator",
  IT_SUPPORT_SPECIALIST = "IT Support Specialist",
  BLOCKCHAIN_DEVELOPER = "Blockchain Developer",
  
  // Data & AI
  DATA_SCIENTIST = "Data Scientist",
  DATA_ANALYST = "Data Analyst",
  DATA_ENGINEER = "Data Engineer",
  ML_ENGINEER = "Machine Learning Engineer",
  AI_RESEARCHER = "AI Researcher",
  BI_DEVELOPER = "Business Intelligence Developer",
  
  // Engineering & Hardware
  ELECTRICAL_ENGINEER = "Electrical Engineer",
  MECHANICAL_ENGINEER = "Mechanical Engineer",
  CIVIL_ENGINEER = "Civil Engineer",
  EMBEDDED_SYSTEMS_ENGINEER = "Embedded Systems Engineer",
  HARDWARE_DESIGN_ENGINEER = "Hardware Design Engineer",
  VLSI_ENGINEER = "VLSI Engineer",
  ROBOTICS_ENGINEER = "Robotics Engineer",
  AEROSPACE_ENGINEER = "Aerospace Engineer",
  BIOMEDICAL_ENGINEER = "Biomedical Engineer",
  CHEMICAL_ENGINEER = "Chemical Engineer",
  
  // Business & Management
  PRODUCT_MANAGER = "Product Manager",
  PROJECT_MANAGER = "Project Manager",
  BUSINESS_ANALYST = "Business Analyst",
  HR_MANAGER = "HR Manager",
  FINANCIAL_ANALYST = "Financial Analyst",
  MARKETING_MANAGER = "Marketing Manager",
  SALES_EXECUTIVE = "Sales Executive",
  OPERATIONS_MANAGER = "Operations Manager",
  SUPPLY_CHAIN_ANALYST = "Supply Chain Analyst",
  CUSTOMER_SUCCESS_MANAGER = "Customer Success Manager",
  
  // Creative & Design
  UI_UX_DESIGNER = "UI/UX Designer",
  GRAPHIC_DESIGNER = "Graphic Designer",
  CONTENT_WRITER = "Content Strategist",
  VIDEO_EDITOR = "Video Editor",
  DIGITAL_MARKETER = "Digital Marketer",
  ARCHITECT = "Architect (Building/Structural)",
  
  // Healthcare, Legal & Education
  HEALTHCARE_ADMINISTRATOR = "Healthcare Administrator",
  MEDICAL_RESEARCHER = "Medical Researcher",
  ENVIRONMENTAL_SCIENTIST = "Environmental Scientist",
  LEGAL_CONSULTANT = "Legal Consultant",
  EDUCATOR = "Educator / Teacher",
  CHEF_CULINARY_MANAGER = "Chef / Culinary Manager",
  PHARMACIST = "Pharmacist"
}

export interface RoadmapStep {
  phase: string;
  youtubeLink: string;
  linkTitle: string;
}

export interface MarketTrendsData {
  overview: string;
  saturation: {
    level: string;
    description: string;
    index: number;
  };
  prioritySkills: Array<{
    name: string;
    impact: "Critical" | "High" | "Emerging";
  }>;
  hotspots: string[];
}

export interface ATSMetric {
  category: string;
  score: number;
  status: "Pass" | "Fail" | "Warning";
  details: string;
}

export interface CareerIntelligence {
  expectedSalaryIndia: string;
  expectedSalaryAbroad: string;
  marketDemandIndia: string;
  marketDemandAbroad: string;
  interviewQuestions: string[];
  roadmap12Month: RoadmapStep[];
}

export interface ScanHistoryItem {
  id: string;
  date: string;
  role: JobRole;
  score: number;
  eligibilityScore: number;
  fileName: string;
}

export interface AnalysisResult {
  score: number;
  eligibilityScore: number;
  strengths: string[];
  missingSkills: string[];
  improvements: string[];
  aiFeedback: string;
  matchedSkills: string[];
  atsMetrics: ATSMetric[];
  intelligence: CareerIntelligence;
}

export type AppView = 'analyze' | 'dashboard' | 'trends';
