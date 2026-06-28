-- =====================================================
-- Ronin Portfolio - MySQL Schema
-- =====================================================
CREATE DATABASE IF NOT EXISTS ronin_portfolio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ronin_portfolio;

-- ---------- PROJECTS ----------
CREATE TABLE IF NOT EXISTS projects (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  title        VARCHAR(200) NOT NULL,
  description  TEXT NOT NULL,
  image_url    VARCHAR(500),
  tech_stack   JSON,                 -- ["React","Node","MySQL"]
  features     JSON,                 -- ["Auth","RealTime"]
  github_url   VARCHAR(500),
  live_url     VARCHAR(500),
  featured     TINYINT(1) DEFAULT 0,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ---------- SKILLS ----------
CREATE TABLE IF NOT EXISTS skills (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  category   ENUM('frontend','backend','database','cybersecurity','tools') NOT NULL,
  level      INT NOT NULL DEFAULT 80, -- 0-100
  icon       VARCHAR(100),            -- react-icons name e.g. "SiReact"
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------- EDUCATION ----------
CREATE TABLE IF NOT EXISTS education (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  degree       VARCHAR(200) NOT NULL,
  institution  VARCHAR(200) NOT NULL,
  location     VARCHAR(150),
  start_year   VARCHAR(20),
  end_year     VARCHAR(20),
  grade        VARCHAR(50),
  description  TEXT,
  sort_order   INT DEFAULT 0,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------- EXPERIENCES ----------
CREATE TABLE IF NOT EXISTS experiences (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  company     VARCHAR(200) NOT NULL,
  role        VARCHAR(200) NOT NULL,
  location    VARCHAR(150),
  start_date  VARCHAR(50),
  end_date    VARCHAR(50),
  description TEXT,
  responsibilities JSON,
  technologies     JSON,
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ---------- RESUME (single row, key/value style for flexibility) ----------
CREATE TABLE IF NOT EXISTS resume (
  id                  INT AUTO_INCREMENT PRIMARY KEY,
  full_name           VARCHAR(150) NOT NULL,
  title               VARCHAR(150),
  email               VARCHAR(150),
  phone               VARCHAR(50),
  location            VARCHAR(150),
  career_objective    TEXT,
  technical_skills    JSON,
  internships         JSON,
  leadership          JSON,
  basketball          JSON,
  certifications      JSON,
  languages           JSON,
  soft_skills         JSON,
  achievements        JSON,
  resume_pdf_url      VARCHAR(500),
  updated_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ---------- CONTACT MESSAGES ----------
CREATE TABLE IF NOT EXISTS contact_messages (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(150) NOT NULL,
  email      VARCHAR(200) NOT NULL,
  subject    VARCHAR(250),
  message    TEXT NOT NULL,
  read_flag  TINYINT(1) DEFAULT 0,
  ip_address VARCHAR(64),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- SEED DATA
-- =====================================================
INSERT INTO projects (title, description, image_url, tech_stack, features, github_url, live_url, featured, sort_order) VALUES
('NeonChat — Realtime Cyber Messenger',
 'Encrypted realtime chat with neon UI, presence, typing indicators and E2E channels.',
 '/uploads/sample-neonchat.jpg',
 JSON_ARRAY('React','Node.js','Socket.io','MySQL','Redis'),
 JSON_ARRAY('End-to-end encryption','Realtime presence','File sharing','Dark UI'),
 'https://github.com/ronin/neonchat','https://neonchat.demo',1,1),
('Kenshi — AI Code Reviewer',
 'AI-powered code review SaaS that scans PRs and suggests refactors with a samurai persona.',
 '/uploads/sample-kenshi.jpg',
 JSON_ARRAY('React','Express','MySQL','OpenAI','Docker'),
 JSON_ARRAY('PR scanning','AI suggestions','Team dashboards'),
 'https://github.com/ronin/kenshi','https://kenshi.demo',1,2),
('Shogun Dashboard',
 'Cybersecurity SOC dashboard with threat heatmaps, log streams and incident timelines.',
 '/uploads/sample-shogun.jpg',
 JSON_ARRAY('React','D3','Three.js','Node','MySQL'),
 JSON_ARRAY('Threat intel','Live streams','3D globe'),
 'https://github.com/ronin/shogun','https://shogun.demo',0,3);

INSERT INTO skills (name, category, level, icon, sort_order) VALUES
('React','frontend',95,'SiReact',1),
('Next.js','frontend',88,'SiNextdotjs',2),
('TypeScript','frontend',90,'SiTypescript',3),
('Three.js','frontend',82,'SiThreedotjs',4),
('Node.js','backend',92,'SiNodedotjs',1),
('Express','backend',90,'SiExpress',2),
('GraphQL','backend',78,'SiGraphql',3),
('MySQL','database',90,'SiMysql',1),
('MongoDB','database',82,'SiMongodb',2),
('Redis','database',75,'SiRedis',3),
('Burp Suite','cybersecurity',80,'SiBurpsuite',1),
('Wireshark','cybersecurity',78,'SiWireshark',2),
('Metasploit','cybersecurity',70,'SiKalilinux',3),
('Docker','tools',85,'SiDocker',1),
('Git','tools',95,'SiGit',2),
('AWS','tools',78,'SiAmazonaws',3);

INSERT INTO education (degree, institution, location, start_year, end_year, grade, description, sort_order) VALUES
('B.Tech (Computer Science Engineering)','Amity University Jharkhand','India','2022','2026','CGPA 8.9/10','Specialization in software engineering & cybersecurity.',1),
('Higher Secondary (PCM)','Delhi Public School','India','2020','2022','94%','Science stream with computer science.',2);

INSERT INTO experiences (company, role, location, start_date, end_date, description, responsibilities, technologies, sort_order) VALUES
('Microsoft','Software Engineering Intern','Hyderabad, IN','May 2025','Aug 2025',
 'Built internal developer tools used across the Azure org.',
 JSON_ARRAY('Designed REST APIs','Shipped React UI to 5k+ devs','Reduced build time by 40%'),
 JSON_ARRAY('TypeScript','React','Azure','Node'), 1),
('CyberCorp','Cybersecurity Intern','Remote','Dec 2024','Feb 2025',
 'Performed VAPT on internal apps and authored remediation playbooks.',
 JSON_ARRAY('OWASP Top 10 audits','Wrote secure code guidelines','Built scanner CLI'),
 JSON_ARRAY('Burp Suite','Python','Docker'), 2);

INSERT INTO resume (full_name,title,email,phone,location,career_objective,
  technical_skills,internships,leadership,basketball,certifications,languages,soft_skills,achievements,resume_pdf_url)
VALUES (
 'Ronin',
 'Full Stack Developer',
 'ronin@example.com',
 '+91 90000 00000',
 'India',
 'Driven full-stack developer passionate about crafting cinematic, performant web experiences and shipping secure, scalable systems for global users.',
 JSON_OBJECT('Frontend',JSON_ARRAY('React','Next.js','TypeScript','Three.js'),
             'Backend',JSON_ARRAY('Node.js','Express','REST','GraphQL'),
             'Database',JSON_ARRAY('MySQL','MongoDB','Redis'),
             'DevOps',JSON_ARRAY('Docker','AWS','CI/CD')),
 JSON_ARRAY(JSON_OBJECT('company','Microsoft','role','SWE Intern','period','May–Aug 2025'),
            JSON_OBJECT('company','CyberCorp','role','Security Intern','period','Dec–Feb 2025')),
 JSON_ARRAY('Tech lead — College Coding Club (300+ members)',
            'Organizer — National Hackathon 2024'),
 JSON_ARRAY('Captain — University Basketball Team',
            'MVP — Inter-College Championship 2024',
            'Gold — State-level tournament 2023'),
 JSON_ARRAY('AWS Certified Cloud Practitioner',
            'Google Cybersecurity Professional',
            'Meta Front-End Developer'),
 JSON_ARRAY('English','Hindi','Japanese (Basic)'),
 JSON_ARRAY('Leadership','Problem Solving','Communication','Adaptability'),
 JSON_ARRAY('Winner — Smart India Hackathon 2024',
            'Top 1% — LeetCode India',
            'Published research on web security'),
 '/uploads/ronin-resume.pdf'
);
