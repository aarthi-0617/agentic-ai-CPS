export interface SampleProfile {
  id: string;
  label: string;
  targetRole: string;
  targetIndustry: string;
  targetSeniority: string;
  rawText: string;
}

export const SAMPLE_PROFILES: SampleProfile[] = [
  {
    id: 'frontend-to-ai',
    label: 'Frontend Dev → Fullstack AI Engineer',
    targetRole: 'Fullstack AI Engineer',
    targetIndustry: 'Technology & AI Startups',
    targetSeniority: 'Senior',
    rawText: `Alex Rivera - Frontend Web Developer
Email: alex.rivera@example.com | San Francisco, CA

PROFESSIONAL SUMMARY
Creative Frontend Developer with 3 years of experience building scalable web applications using React, TypeScript, and Tailwind CSS. Proven track record of improving site performance by 35% and building accessible UI components. Looking to transition into AI-driven web applications and LLM orchestration.

EXPERIENCE
Frontend Software Engineer | TechPulse Inc. (2023 - Present)
- Developed modern React & TypeScript web interfaces serving over 200k monthly active users.
- Reduced initial page load times by 35% by implementing code splitting and dynamic image loading.
- Integrated REST and GraphQL APIs, handling complex asynchronous client-side state with React Query.
- Collaborated with UI/UX designers to implement WCAG 2.1 AA accessible design components.

Web Developer | Creative Bytes Studio (2021 - 2023)
- Built 15+ responsive client websites using React, HTML5, CSS3, and Node.js.
- Implemented client-side caching and local storage solutions for offline web functionality.

SKILLS & TECHNICAL ABILITIES
- Languages: TypeScript, JavaScript (ES6+), HTML5, CSS3, SQL (Basic)
- Frameworks & Libraries: React, Next.js, Redux, Tailwind CSS, Vite, Jest
- Tools & Utilities: Git, Docker (Basic), REST APIs, GraphQL, Webpack, Figma
- Soft Skills: Agile Development, Technical Communication, Problem Solving, Cross-functional Collaboration`
  },
  {
    id: 'marketing-to-product',
    label: 'Marketing Specialist → Technical Product Manager',
    targetRole: 'Technical Product Manager',
    targetIndustry: 'SaaS & Enterprise Tech',
    targetSeniority: 'Mid-Senior',
    rawText: `Jordan Taylor - Marketing Operations Specialist
Email: jordan.taylor@example.com | Chicago, IL

SUMMARY
Data-driven Marketing Specialist with 4 years of experience analyzing user behavior, leading product launch campaigns, and utilizing analytics tools (Mixpanel, Google Analytics) to increase conversion rates by 28%. Strong cross-functional leader eager to step into Technical Product Management.

EXPERIENCE
Marketing Specialist | SaaSify Corp (2022 - Present)
- Managed end-to-end user onboarding marketing funnels, driving a 28% increase in free-to-paid conversions.
- Partnered directly with engineering teams to define user tracking telemetry and event taxonomies in Mixpanel.
- Conducted quarterly A/B testing on pricing pages, driving $150k in incremental ARR.

Digital Marketing Associate | BrandGrow (2020 - 2022)
- Executed multi-channel acquisition campaigns across Google Ads and LinkedIn.
- Built automated SQL reporting dashboards to evaluate customer acquisition cost (CAC) and customer lifetime value (LTV).

SKILLS
- Product Strategy: User Research, Funnel Analytics, A/B Testing, Feature Prioritization, Agile/Scrum
- Analytics & Tools: SQL, Mixpanel, Google Analytics, Jira, Confluence, Figma, Tableau
- Interpersonal: Stakeholder Alignment, Storytelling, Cross-functional Leadership`
  },
  {
    id: 'analyst-to-datascientist',
    label: 'Data Analyst → Senior Data Scientist',
    targetRole: 'Senior Data Scientist',
    targetIndustry: 'Finance & FinTech',
    targetSeniority: 'Senior',
    rawText: `Morgan Vance - Business Intelligence & Data Analyst
Email: morgan.vance@example.com | New York, NY

SUMMARY
Analytical Business Intelligence Analyst with 4 years of experience writing advanced SQL, Python scripts, and building predictive forecasting dashboards. Passionate about machine learning, statistical modeling, and deep data insights in finance.

EXPERIENCE
Senior Data Analyst | FinTech Global (2022 - Present)
- Built automated financial fraud detection dashboards in Tableau and Python, reducing fraud losses by $400k annually.
- Wrote optimized PostgreSQL and Snowflake queries across databases containing over 50M transaction records.
- Built baseline linear regression and decision tree models in scikit-learn for credit risk assessment.

Data Analyst | Capital Metrics (2020 - 2022)
- Created daily executive reporting pipelines in Python and Pandas.
- Automated ETL pipelines using Apache Airflow and SQL scripts.

SKILLS
- Languages: Python (Pandas, NumPy, Scikit-learn), SQL (PostgreSQL, Snowflake, BigQuery), R
- Analytics: Predictive Modeling, Regression, Hypothesis Testing, A/B Testing, Data Visualization
- Tools: Tableau, PowerBI, Git, Airflow, Jupyter Notebooks`
  }
];
