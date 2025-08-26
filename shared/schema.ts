import { z } from "zod";

// User schema
export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  passwordHash: z.string(),
  role: z.enum(["Admin", "Customer success officer", "Analyst", "Operations", "Manager"]),
  email: z.string().email(),
  phone: z.string(),
});

export const insertUserSchema = userSchema.omit({ id: true });
export const createUserSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["Admin", "Customer success officer", "Analyst", "Operations", "Manager"]),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
});
export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;

// Partner schema
export const PartnerSchema = z.object({
  id: z.string(),
  name: z.string(),
  businessName: z.string(),
  contactPerson: z.string(),
  email: z.string().email(),
  phone: z.string(),
  companyDetails: z.string(),
  businessType: z.string(),
  gstNumber: z.string().optional(),
  panNumber: z.string().optional(),
  status: z.string().default("Active"),
  registrationDate: z.string(),
  type: z.enum(["Grant", "Equity", "Both"]),
  equityLink: z.string().optional(),
  grantLink: z.string().optional(),
  qrEquity: z.string().optional(),
  qrGrant: z.string().optional(),
});

export const insertPartnerSchema = PartnerSchema.omit({ id: true, equityLink: true, grantLink: true, qrEquity: true, qrGrant: true, registrationDate: true });
export type Partner = z.infer<typeof PartnerSchema>;
export type InsertPartner = z.infer<typeof insertPartnerSchema>;

// Lead schema
export const leadSchema = z.object({
  id: z.string(),
  createdOnDate: z.string(),
  companyName: z.string(),
  founderName: z.string(),
  ownerName: z.string(),
  contact: z.string(),
  email: z.string().email(),
  phone: z.string(),
  deliveryType: z.enum(["Grant", "Equity"]),
  serviceType: z.enum(["Grant", "Equity"]),
  formDataJSON: z.string(),
  lastStatus: z.string(),
  lastStatusUpdatedDate: z.string(),
  currentStatus: z.string(),
  PartnerId: z.string(),
  PartnerName: z.string(), // Partner name field
  createdByUserId: z.string(),
  assignedToUserId: z.string().optional(), // New field for lead assignment
});

export const insertLeadSchema = leadSchema.omit({ id: true, createdOnDate: true, lastStatusUpdatedDate: true });
export type Lead = z.infer<typeof leadSchema>;
export type InsertLead = z.infer<typeof insertLeadSchema>;

// Status hierarchy schema
export const statusHierarchySchema = z.object({
  id: z.string(),
  statusName: z.string(),
  nextStatuses: z.string(), // semicolon-separated values
  daysLimit: z.number().optional(),
  autoMoveTo: z.string().optional(),
});

export const insertStatusHierarchySchema = statusHierarchySchema.omit({ id: true });
export type StatusHierarchy = z.infer<typeof statusHierarchySchema>;
export type InsertStatusHierarchy = z.infer<typeof insertStatusHierarchySchema>;

// Activity log schema
export const activityLogSchema = z.object({
  id: z.string(),
  timestamp: z.string(),
  userId: z.string(),
  action: z.string(),
  entity: z.string(),
  entityId: z.string(),
  details: z.string(),
});

export const insertActivityLogSchema = activityLogSchema.omit({ id: true, timestamp: true });
export type ActivityLog = z.infer<typeof activityLogSchema>;
export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;

// Auth schemas
export const loginSchema = z.object({
  username: z.string().min(1, "Email or username is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginRequest = z.infer<typeof loginSchema>;

// Grant form schema (legacy - for basic form)
export const grantFormSchema = z.object({
  websiteLink: z.string().url().optional(),
  isRegistered: z.enum(["yes", "no"]),
  trademarkRegistered: z.enum(["yes", "no"]).optional(),
  address: z.string(),
  dpiitRegistered: z.enum(["yes", "no"]).optional(),
  companyType: z.string(),
  startupSector: z.string(),
  numberOfFounders: z.number(),
  linkedProfile: z.string().optional(),
  gender: z.string(),
  area: z.string(),
  womenEntrepreneurs: z.enum(["yes", "no"]).optional(),
  oneLiner: z.string(),
  keyFocusArea: z.string(),
  linkedinProfile: z.string().url().optional(),
  companyAge: z.number(),
  lastYearRevenue: z.number().optional(),
  fundingRequirement: z.number(),
  angelInvestorStartup: z.enum(["yes", "no"]).optional(),
  debtRaise: z.enum(["yes", "no"]).optional(),
  source: z.string(),
  sourceFile: z.string().optional(),
});

export type GrantFormData = z.infer<typeof grantFormSchema>;

// Detailed Grant form schema (new comprehensive form)
export const detailedGrantFormSchema = z.object({
  // Lead ID reference
  leadId: z.string(),
  
  // Founder Information
  founderCount: z.number().min(1).max(10),
  founders: z.array(z.object({
    name: z.string(),
    gender: z.enum(["Mr", "Mrs", "Ms"]),
    age: z.number().min(18).max(100)
  })),
  
  // Services & Assignment
  serviceType: z.enum(["Grant", "Equity", "Debt", "Other"]),
  otherService: z.string().optional(),
  source: z.enum(["LinkedIn", "WhatsApp", "Email", "Staff", "Website", "Referral", "Other"]),
  otherSource: z.string().optional(),
  assignedTo: z.enum(["Shiva", "Keshav", "Swetha"]),
  
  // Remarks
  initialRemarks: z.string().optional(),
  additionalInformation: z.string().optional(),
  
  // Company Details
  brandName: z.string(),
  stage: z.enum(["Idea", "Prototype", "Pilot", "Early Revenue", "Growth"]),
  website: z.string().url().optional(),
  companyType: z.enum(["Proprietor", "Partnership", "LLP", "Pvt Ltd", "Idea Stage"]),
  dateOfIncorporation: z.string().optional(),
  ceoLinkedin: z.string().url().optional(),
  companyLinkedin: z.string().url().optional(),
  
  // Sector & Classification
  startupSector: z.enum([
    "Technology & Digital", "Consumer & Retail", "Healthcare & Life Sciences", 
    "Manufacturing & DeepTech", "Energy & Sustainability", "Social Impact & Development", 
    "Other Emerging Areas"
  ]),
  startupSubsector: z.enum([
    "AI / ML", "FinTech / InsurTech", "HealthTech / MedTech", "EdTech", "AgriTech", 
    "CleanTech / GreenTech", "MobilityTech (EV, shared mobility, logistics tech)", 
    "SaaS / Enterprise Software", "Cybersecurity", "Blockchain / Web3", 
    "E-Commerce & Marketplaces", "FoodTech / D2C Brands", "Consumer Internet & Mobile Apps", 
    "Gaming & Esports", "MediaTech / Content & Streaming", "Fashion / Lifestyle / Beauty", 
    "Pharmaceuticals & Biotech", "Diagnostics & Devices", "Digital Health / Telemedicine", 
    "Wellness, Fitness & Mental Health", "Assisted Living / Elder Care", 
    "Advanced Materials / Nanotechnology", "Robotics & Automation", "Aerospace & Defence Tech", 
    "IoT / Industry 4.0", "3D Printing / Additive Manufacturing", "SpaceTech", 
    "Renewable Energy (Solar, Wind, Hydro)", "Waste Management & Recycling", "Water Tech", 
    "Sustainable Agriculture & Food Systems", "ClimateTech & Carbon Solutions", 
    "Rural & Inclusive Innovation", "Women-led / Diversity Startups", "Education for All", 
    "Financial Inclusion", "Nonprofit & Social Enterprises", "Smart Cities & Urban Tech", 
    "Tourism & Hospitality Tech", "PropTech / Real Estate Tech", "Supply Chain & Logistics", 
    "Creative Economy (Art, Culture, Design, AR/VR/XR)"
  ]),
  startupId: z.string().optional(),
  
  // Registrations & Compliance
  msmeRegistered: z.boolean().optional(),
  udyamNumber: z.string().optional(),
  dpiitRegistered: z.boolean().optional(),
  startupIdNumber: z.string().optional(),
  trademarkRegistered: z.boolean().optional(),
  womenEntrepreneur: z.boolean().optional(),
  
  // Address
  addressLine1: z.string(),
  addressLine2: z.string().optional(),
  city: z.string(),
  state: z.string(),
  pincode: z.string(),
  
  // Business Details
  ideaOneLiner: z.string(),
  revenueLastYear: z.number().optional(),
  currentMRR: z.enum(["0", "<1L", "1–5L", "₹5–25L", ">₹25L"]).optional(),
  employeesCount: z.enum(["1–5", "6–10", "11–25", "26–50", "51–100", ">100"]).optional(),
  incubatorAffiliationName: z.string().optional(),
  
  // Funding Requirements
  fundingRequirement: z.string(),
  useOfFunds: z.array(z.enum(["Product Development", "Marketing", "Team Expansion", "Working Capital", "Other"])),
  otherUseOfFunds: z.string().optional(),
  
  // Previously Raised Funds
  hasPreviouslyRaisedFunds: z.boolean().optional(),
  typeOfFundRaised: z.enum(["Grant", "Equity", "Debt"]).optional(),
  amountRaised: z.number().optional(),
  typeNameOfGrant: z.string().optional(),
  fundingSource: z.enum(["F&F", "Angel", "PE / VC"]).optional(),
  valuationDuringLastRound: z.number().optional(),
  sourceOfDebt: z.enum(["Individual", "Financial Institution"]).optional(),
  
  // Metadata
  createdAt: z.string(),
  updatedAt: z.string()
});

export type DetailedGrantFormData = z.infer<typeof detailedGrantFormSchema>;

// Equity form schema
export const equityFormSchema = z.object({
  foundersLinkedin: z.string().url().optional(),
  address: z.string(),
  companyName: z.string(),
  registrationType: z.string(),
  problemSolution: z.string(),
  website: z.string().url().optional(),
  keyTeam: z.string(),
  pastGrants: z.string().optional(),
  incubationAccelerator: z.string().optional(),
  industry: z.string(),
  businessStage: z.string(),
  certifications: z.string().optional(),
  competitors: z.string(),
  lastYearRevenue: z.number().optional(),
  revenueProjections: z.number(),
  profitability: z.string(),
  ebitda: z.number().optional(),
  gmv: z.number().optional(),
  margins: z.number().optional(),
  expenses: z.number(),
  runway: z.number(),
  liabilities: z.number().optional(),
  fundingAmount: z.number(),
  purpose: z.string(),
  valuation: z.number(),
  equityWillingness: z.enum(["yes", "no"]),
  percentageEquity: z.number(),
  cac: z.number().optional(),
  ltv: z.number().optional(),
  nps: z.number().optional(),
  milestones: z.string(),
  threeToFiveYearVision: z.string(),
  exitStrategy: z.string(),
  pastAcquisitionInterest: z.enum(["yes", "no"]).optional(),
  fundingType: z.string(),
  source: z.string(),
  sourceFile: z.string().optional(),
});

export type EquityFormData = z.infer<typeof equityFormSchema>;

// Bulk upload schema
export const bulkUploadSchema = z.object({
  leads: z.array(z.object({
    companyName: z.string(),
    founderName: z.string(),
    contact: z.string(),
    email: z.string().email(),
    phone: z.string().optional(),
    serviceType: z.enum(["Grant", "Equity"]),
    assignedToUserId: z.string().optional(),
  }))
});

export type BulkUploadData = z.infer<typeof bulkUploadSchema>;
