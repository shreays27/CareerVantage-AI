
import { JobRole } from './types';

export const JOB_SKILLS_MAP: Record<string, string[]> = {
  // Software & IT
  [JobRole.SOFTWARE_ENGINEER]: ["python", "data structures", "algorithms", "git", "java", "sql", "system design"],
  [JobRole.FRONTEND_DEVELOPER]: ["javascript", "react", "html", "css", "typescript", "tailwind", "next.js", "browser apis"],
  [JobRole.BACKEND_DEVELOPER]: ["node.js", "python", "go", "sql", "nosql", "apis", "docker", "microservices"],
  [JobRole.FULLSTACK_DEVELOPER]: ["react", "node.js", "sql", "javascript", "cloud hosting", "git", "rest apis"],
  [JobRole.MOBILE_DEVELOPER]: ["react native", "flutter", "swift", "kotlin", "mobile ui", "firebase"],
  [JobRole.DEVOPS_ENGINEER]: ["docker", "kubernetes", "linux", "aws", "terraform", "ci/cd", "jenkins"],
  [JobRole.CYBERSECURITY_ANALYST]: ["network security", "penetration testing", "firewalls", "cryptography", "incident response"],
  [JobRole.CLOUD_ARCHITECT]: ["aws", "azure", "gcp", "serverless", "cloud security", "iac"],
  [JobRole.QA_ENGINEER]: ["selenium", "jest", "cypress", "automated testing", "unit testing"],
  [JobRole.SYSTEM_ADMINISTRATOR]: ["linux", "windows server", "active directory", "networking", "bash"],
  [JobRole.DATABASE_ADMINISTRATOR]: ["sql", "postgresql", "oracle", "database tuning", "sharding"],
  [JobRole.IT_SUPPORT_SPECIALIST]: ["troubleshooting", "hardware", "os installation", "ticketing systems"],
  [JobRole.BLOCKCHAIN_DEVELOPER]: ["solidity", "ethereum", "smart contracts", "web3.js", "cryptography"],

  // Data & AI
  [JobRole.DATA_SCIENTIST]: ["python", "statistics", "machine learning", "pandas", "sql", "r"],
  [JobRole.DATA_ANALYST]: ["sql", "excel", "tableau", "power bi", "python", "data cleaning"],
  [JobRole.DATA_ENGINEER]: ["spark", "hadoop", "etl", "sql", "data warehousing", "airflow"],
  [JobRole.ML_ENGINEER]: ["python", "pytorch", "tensorflow", "scikit-learn", "deep learning", "nlp"],
  [JobRole.AI_RESEARCHER]: ["neural networks", "mathematics", "research", "computer vision", "transformers"],
  [JobRole.BI_DEVELOPER]: ["power bi", "tableau", "data modeling", "sql server", "dashboards"],

  // Engineering & Hardware
  [JobRole.ELECTRICAL_ENGINEER]: ["circuit design", "matlab", "autocad", "power systems", "control systems"],
  [JobRole.MECHANICAL_ENGINEER]: ["solidworks", "cad", "thermodynamics", "manufacturing", "ansys"],
  [JobRole.CIVIL_ENGINEER]: ["autocad", "structural analysis", "project management", "surveying", "revit"],
  [JobRole.EMBEDDED_SYSTEMS_ENGINEER]: ["c", "c++", "microcontrollers", "rtos", "firmware"],
  [JobRole.HARDWARE_DESIGN_ENGINEER]: ["pcb design", "altium", "asic", "signal integrity"],
  [JobRole.VLSI_ENGINEER]: ["verilog", "vhdl", "systemverilog", "physical design", "synthesis"],
  [JobRole.ROBOTICS_ENGINEER]: ["ros", "computer vision", "control theory", "kinematics", "sensors"],
  [JobRole.AEROSPACE_ENGINEER]: ["aerodynamics", "propulsion", "orbital mechanics", "fea"],
  [JobRole.BIOMEDICAL_ENGINEER]: ["medical devices", "biomaterials", "labview", "regulatory compliance"],
  [JobRole.CHEMICAL_ENGINEER]: ["process engineering", "aspen hysys", "thermodynamics", "chemical reactions"],

  // Business & Management
  [JobRole.PRODUCT_MANAGER]: ["agile", "scrum", "product roadmap", "user stories", "stakeholder management"],
  [JobRole.PROJECT_MANAGER]: ["pmp", "jira", "resource allocation", "budgeting", "risk management"],
  [JobRole.BUSINESS_ANALYST]: ["requirements gathering", "process modeling", "uat", "sql"],
  [JobRole.HR_MANAGER]: ["recruiting", "employee relations", "performance management", "payroll"],
  [JobRole.FINANCIAL_ANALYST]: ["financial modeling", "excel vba", "forecasting", "valuation"],
  [JobRole.MARKETING_MANAGER]: ["brand strategy", "campaign management", "seo", "analytics"],
  [JobRole.SALES_EXECUTIVE]: ["crm", "negotiation", "lead generation", "cold calling"],
  [JobRole.OPERATIONS_MANAGER]: ["logistics", "lean manufacturing", "six sigma", "vendor management"],
  [JobRole.SUPPLY_CHAIN_ANALYST]: ["inventory management", "sap", "erp", "procurement"],
  [JobRole.CUSTOMER_SUCCESS_MANAGER]: ["churn reduction", "customer onboarding", "relationship management", "saas"],

  // Creative & Design
  [JobRole.UI_UX_DESIGNER]: ["figma", "adobe xd", "wireframing", "user research", "prototyping"],
  [JobRole.GRAPHIC_DESIGNER]: ["photoshop", "illustrator", "indesign", "typography", "branding"],
  [JobRole.CONTENT_WRITER]: ["seo writing", "copywriting", "editing", "storytelling"],
  [JobRole.VIDEO_EDITOR]: ["premiere pro", "after effects", "final cut pro", "color grading"],
  [JobRole.DIGITAL_MARKETER]: ["google ads", "social media marketing", "email marketing", "analytics"],
  [JobRole.ARCHITECT]: ["revit", "rhino", "bim", "sustainable design", "blueprints"],

  // Healthcare, Legal & Education
  [JobRole.HEALTHCARE_ADMINISTRATOR]: ["health informatics", "compliance", "hospital operations", "emr"],
  [JobRole.MEDICAL_RESEARCHER]: ["clinical trials", "biostatistics", "laboratory techniques", "irb"],
  [JobRole.ENVIRONMENTAL_SCIENTIST]: ["gis", "sustainability", "sampling", "impact assessment"],
  [JobRole.LEGAL_CONSULTANT]: ["contract law", "compliance", "legal research", "litigation"],
  [JobRole.EDUCATOR]: ["curriculum development", "lesson planning", "classroom management", "edtech"],
  [JobRole.CHEF_CULINARY_MANAGER]: ["menu planning", "food safety", "inventory control", "culinary arts"],
  [JobRole.PHARMACIST]: ["pharmacology", "dosage calculation", "patient counseling", "compounding"]
};

export const DEFAULT_ROLES = Object.values(JobRole).sort();
