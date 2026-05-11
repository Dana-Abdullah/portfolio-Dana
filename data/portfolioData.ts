export type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

export type ExperienceRole = {
  role: string;
  company: string;
  period: string;
  location: string;
  responsibilities: string[];
};

export type EducationItem = {
  title: string;
  institution: string;
  year: string;
};

export type CertificationItem = {
  title: string;
  provider: string;
  year: string;
};

export const portfolioData = {
  hero: {
    name: "Dana Alyabis",
    title: "Human Resources Professional | English Language & Translation",
    contact: [
      {
        label: "Phone",
        value: "+966 550 183 342",
        href: "tel:+966550183342",
      },
      {
        label: "Email",
        value: "danaalyabis4@gmail.com",
        href: "mailto:danaalyabis4@gmail.com",
      },
      {
        label: "Location",
        value: "Riyadh, Saudi Arabia",
      },
      {
        label: "LinkedIn",
        value: "Dana Alyabis",
      },
    ] as ContactItem[],
  },
  about: [
    "HR professional with hands-on experience across government platforms, HR systems, payroll, and employee lifecycle management.",
    "Holds a Bachelor's degree in English Language and Translation from King Saud University, with practical exposure gained through two HR traineeships at leading Saudi organisations.",
    "Proficient in SAP, SuccessFactors, Qiwa, and GOSI, with a strong track record of supporting HR operations, ensuring regulatory compliance, and maintaining accurate employee records.",
    "Seeking to leverage a solid HR foundation and technical skill set in a full-time HR role.",
  ],
  experiences: [
    {
      role: "Human Resources Tamheer",
      company: "Smart National Solutions",
      period: "Dec 2025 - Jun 2026",
      location: "Riyadh",
      responsibilities: [
        "Managed employee contracts through Qiwa.",
        "Handled GOSI processes, including certificate issuance and invoice management.",
        "Prepared official letters through the Riyadh Chamber of Commerce.",
        "Calculated end-of-service settlements and managed full employee offboarding.",
        "Updated job positions and onboarded employees via SuccessFactors.",
        "Generated regular attendance and payroll reports.",
        "Prepared and validated SAP Payroll data before finance submission.",
        "Resolved payroll discrepancies to ensure salary accuracy.",
      ],
    },
    {
      role: "Human Resources Intern",
      company: "The Saudi Investment Bank",
      period: "Aug 2024 - Dec 2024",
      location: "Riyadh",
      responsibilities: [
        "Supported HR administrative operations and document management.",
        "Coordinated recruitment activities and scheduled interviews.",
        "Contributed to onboarding and prepared bilingual HR communications.",
        "Gained exposure to HR policies and procedures in a major financial institution.",
      ],
    },
  ] as ExperienceRole[],
  education: [
    {
      title: "Bachelor's Degree in English Language and Translation",
      institution: "King Saud University, Riyadh",
      year: "2024",
    },
  ] as EducationItem[],
  certifications: [
    {
      title: "Introduction to Human Resources Functions",
      provider: "Doroob",
      year: "2024",
    },
    {
      title: "Introduction to Strategic Planning for Human Resources",
      provider: "Doroob",
      year: "2024",
    },
  ] as CertificationItem[],
  skills: [
    "SAP Payroll System",
    "SAP SuccessFactors",
    "Qiwa Platform & GOSI",
    "Employee lifecycle management",
    "HR documentation",
    "Microsoft Office Suite",
    "Time management",
  ],
  languages: ["Arabic", "English"],
};
