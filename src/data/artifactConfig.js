export const ARTIFACT_CONFIG = {
  projects: {
    layoffs: {
      tags: ['Problem Analysis', 'Investigation', 'Use of Engineering Tools'],
      caption: 'Tagged Problem Analysis and Investigation because I cleaned 12,000+ messy records, resolved 2,500+ inconsistencies, and traced the 38% tech-sector trend. Tagged Use of Engineering Tools for the SQL, Python, and Power BI pipeline.',
      reflection: {
        retell: 'I cleaned a real-world tech layoffs dataset using SQL. I removed duplicates, standardized company, industry, and country names, fixed inconsistent dates, and handled missing values before analyzing layoffs by company, industry, country, and year.',
        relate: 'This supports my SMART goal of testing my conclusions instead of trusting the first answer that looks right. It also shows Problem Analysis, because the data had to be fixed before it could be trusted.',
        reflect: 'I learned that cleaning data takes most of the work and changes the results. For example, filling missing industries by matching company names changed which sectors looked largest. Next time I would keep a written log of every cleaning decision so someone else can check it.'
      }
    },
    carRental: {
      tags: ['Design', 'Knowledge Base for Engineering', 'Use of Engineering Tools'],
      caption: 'Tagged Design because I modelled a normalized 3NF schema across 8 tables. Tagged Knowledge Base for Engineering for applying database theory from EECS 3421, and Use of Engineering Tools for the MySQL and ER modelling work.',
      reflection: {
        retell: 'For EECS 3421, my team designed a database for a car rental platform modelled after Rentalcars.com. We built an ER model, normalized the schema from 1NF to 3NF, and wrote queries for vehicle availability, reservation history, and extras.',
        relate: 'This connects to Design and Knowledge Base for Engineering, and to Individual and Teamwork, since several people had to agree on one schema.',
        reflect: 'The hardest part was many-to-many relationships, such as reservations and extras, because a small design choice changed every query that used them. I learned to agree on the schema as a team before writing any queries.'
      }
    },
    stockEasy: {
      tags: ['Design', 'Individual and Teamwork', 'Use of Engineering Tools'],
      caption: 'Tagged Design for the Spring Boot backend architecture and live market data integration. Tagged Individual and Teamwork because we used GitHub reviews and API debugging to keep data consistent. Tagged Use of Engineering Tools for Java, Spring Boot, and 500+ test cases.',
      reflection: {
        retell: 'For EECS 3311, my team built a Java and Spring Boot backend for a stock trading simulator. It pulled live market data through APIs and handled portfolio tracking, transaction logging, and profit and loss calculations.',
        relate: 'This ties to Individual and Teamwork and Design. We used GitHub code reviews and shared API debugging to keep everyone\'s code compatible, and it applied the software design principles from the course.',
        reflect: 'Testing 500+ cases showed me that money calculations are unforgiving, because a small rounding error becomes a visible wrong balance. I also learned that code reviews catch problems I would never find alone.'
      }
    },
    laLiga: {
      tags: ['Investigation', 'Use of Engineering Tools'],
      caption: 'Tagged Investigation because I analyzed 11 seasons of results to find the points and wins needed for each finishing position. Tagged Use of Engineering Tools for the Python, Pandas, and Jupyter workflow.',
      reflection: {
        retell: 'I collected 11 seasons of La Liga results and calculated what it historically takes to win the title, qualify for Europe, or avoid relegation, for example about 90 points to win and about 39 to survive. I then used those benchmarks to predict the 25/26 table.',
        relate: 'This is a personal project that applies my goal of analyzing data and forming conclusions I can defend. It shows Investigation, since I had to decide which metrics matter.',
        reflect: 'My method cannot handle newly promoted teams. Oviedo had no historical data, so I could not predict them at all. The 25/26 season has finished, so a good next step is comparing my predictions with the real final table and writing down where I was wrong.'
      }
    },
    jobSurvey: {
      tags: ['Communication Skills', 'Use of Engineering Tools'],
      caption: 'Tagged Communication Skills because the dashboard is designed so non-technical stakeholders can explore the results with slicers and KPI cards. Tagged Use of Engineering Tools for the Excel cleaning and Power BI work.',
      reflection: {
        retell: 'I cleaned a real data professional survey dataset in Excel, then built an interactive Power BI dashboard showing salary ranges by role, job satisfaction, work-life balance, and career transitions.',
        relate: 'This supports my Communication Skills goal, because the dashboard was designed for non-technical users to explore with slicers and KPI cards.',
        reflect: 'I learned that a dashboard succeeds when someone else can answer their own question without me explaining it. I would test it with a real non-technical user before calling it finished.'
      }
    }
  }
};
