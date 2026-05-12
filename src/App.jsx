function App() {
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        fontFamily: "Arial",
        background:
          "linear-gradient(to bottom right, #000033, #000066, #2d0b59)",
      }}
    >
      {/* HOME SECTION */}
      <div
        style={{
          height: "100vh",
          width: "100%",
        }}
      >
        {/* NAVIGATION BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "70px",
            paddingTop: "40px",
            flexWrap: "wrap",
          }}
        >
          <a href="#about" style={navStyle}>
            ABOUT
          </a>

          <a href="#education" style={navStyle}>
            EDUCATION
          </a>

          <a href="#skills" style={navStyle}>
            SKILLS
          </a>

          <a href="#projects" style={navStyle}>
            PROJECTS
          </a>

          <a href="#experience" style={navStyle}>
            EXPERIENCE
          </a>

          <a href="#contact" style={navStyle}>
            CONTACT
          </a>
        </div>

        {/* MAIN CONTENT */}
        <div
          style={{
            height: "55vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "20px",
          }}
        >
          <h1
            style={{
              color: "white",
              fontSize: "45px",
              fontWeight: "bold",
              marginBottom: "40px",
            }}
          >
            Welcome To My Portfolio
          </h1>

          <h1
            style={{
              color: "white",
              fontSize: "100px",
              fontWeight: "bold",
              lineHeight: "140px",
              margin: 0,
            }}
          >
            VADDINURI DEDEEPYA
          </h1>
        </div>
      </div>

      {/* ABOUT */}
      <div id="about" style={sectionStyle}>
        <h1 style={headingStyle}>ABOUT</h1>

        <p style={textStyle}>
          As a 4rd-year Computer Science student with hands-on experience
          in dynamic tech environments, I am actively seeking an internship
          to further develop my skills and contribute to impactful projects.
          Proficient in ML, Data Science, HTML, CSS, Python, C++, and Java,
          I have a strong track record in software development and am
          passionate about learning and collaboration.My goal is to leverage
          my technical abilities and enthusiasm to deliver high-quality 
          solutions while gaining valuable industry experience.
        </p>
      </div>

      {/* EDUCATION */}
      <div id="education" style={sectionStyle}>
        <h1 style={headingStyle}>EDUCATION</h1>

        <p style={textStyle}>
          Integrated MTech Software Engineering
          <br />
          Vellore Institute of Technology, Vellore
          <br />
          2022 - 2027
          <br />
          CGPA: 8.0
          <br />
          <br />
          

          Intermediate (MPC)
          <br />
          Narayana Junior College, Tirupati
          <br />
          2020 - 2022
          <br />
          CGPA: 9.64
        </p>
      </div>
      

      {/* SKILLS */}
      <div id="skills" style={sectionStyle}>
        <h1 style={headingStyle}>SKILLS</h1>

        <p style={textStyle}>
          Programming Languages:
          <br />
          Java, Python, C++, R
          <br />
          <br />

          Web Technologies:
          <br />
          HTML, CSS, JavaScript, React
          <br />
          <br />

          Databases:
          <br />
          MySQL
          <br />
          <br />

          Technical Skills:
          <br />
          Machine Learning
          <br />
          Data Science
          <br />
          DBMS
          <br />
          Object Oriented Programming
          <br />
          Data Structures and Algorithms
        </p>
      </div>

      {/* PROJECTS */}
      <div id="projects" style={sectionStyle}>
        <h1 style={headingStyle}>PROJECTS</h1>

        <p style={textStyle}>
          <strong>Testing Bus Reservation System</strong>
          <br />
          Jan 2024 - Jul 2024
          <br />
          Performed rigorous testing of Morning Star Travels website
          using Selenium automation.
          Created and executed test scripts for functionality validation
          and defect identification.
          <br />
          <br />

          <strong>Hostel Management System</strong>
          <br />
          Jan 2024 - Jun 2024
          <br />
          Created DFDs and design viewpoints for system modules.
          Developed dynamic web pages using JSP and data dictionaries.
          <br />
          <br />

          <strong>Medical Store Management System in JAVA</strong>
          <br />
          Jun 2023 - Dec 2023
          <br />
          Developed Java Swing based management system.
          Implemented multithreading for inventory and transactions.
          Managed inventory, sales, and customer data efficiently.
          <br />
          <br />

          <strong>Admission Prediction using Machine Learning</strong>
          <br />
          Developed regression-based admission prediction models.
          Used Random Forest, Decision Tree, SVR, and Bayesian Ridge.
          Evaluated models using MAE metrics.
          <br />
          <br />

          <strong>Loan Approval Prediction using Machine Learning</strong>
          <br />
          Implemented Logistic Regression, Decision Tree,
          Naïve Bayes, KNN, and SVC.
          Achieved 84% accuracy using Logistic Regression.
          Performed preprocessing and model optimization.
        </p>
      </div>

      {/* EXPERIENCE */}
      <div id="experience" style={sectionStyle}>
        <h1 style={headingStyle}>EXPERIENCE</h1>

        <p style={textStyle}>
          <strong>
            NATIONAL INSTITUTE OF ELECTRONICS &
            INFORMATION TECHNOLOGY (NIELIT)
          </strong>
          <br />
          Feb 2025 - Apr 2025
          <br />
          <br />

          Hands-on training in Data Science,
          Machine Learning, and AI using Python.
          Worked with NumPy, Pandas, Matplotlib,
          Scikit-learn, and TensorFlow.
          Built models for regression,
          classification, clustering,
          and image recognition.
          Developed and deployed machine learning
          models using Flask and web frameworks.
        </p>
      </div>

      {/* CONTACT */}
      <div id="contact" style={sectionStyle}>
        <h1 style={headingStyle}>CONTACT</h1>

        <p style={textStyle}>
          Phone:
          <br />
          +91 6302379445
          <br />
          <br />

          Email:
          <br />
          dedeepyavaddinuri@gmail.com
          <br />
          <br />

          LinkedIn:
          <br />

          <a
            href="https://www.linkedin.com/in/dedeepya-vaddinuri-0b6471275"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#60a5fa",
              textDecoration: "none",
            }}
          >
            Dedeepya Vaddinuri
          </a>
        </p>
      </div>
    </div>
  );
}

/* STYLES */

const navStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "20px",
  fontWeight: "bold",
};

const sectionStyle = {
  color: "white",
  paddingLeft: "120px",
  paddingRight: "120px",
  paddingTop: "40px",
  paddingBottom: "80px",
};

const headingStyle = {
  color: "white",
  fontSize: "60px",
  fontWeight: "bold",
  marginBottom: "40px",
};

const textStyle = {
  color: "white",
  fontSize: "28px",
  lineHeight: "55px",
};

export default App;