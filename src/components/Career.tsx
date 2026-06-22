import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Science</h4>
                <h5>Shaheed Zulfikar Ali Bhutto Institute of Science and Technology</h5>
              </div>
              <h3>2023-2027</h3>
            </div>
            <p>
              Currently pursuing a Bachelor of Computer Science with a focus on Software Engineering.
              Building web applications and database-driven solutions using modern full-stack technologies.

            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend / Web Developer</h4>
                <h5>devlink.live</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed and maintained REST APIs using Node.js and Express.js.
              Designed and managed MongoDB databases.
              Implemented authentication, authorization, and backend business logic.
              Worked with Docker and cloud deployment workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>devlink.live</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Built full-stack web applications using the MERN stack (MongoDB, Express.js, React.js and Node.js). Developed responsive user interfaces and integrated backend APIs. Implemented authentication systems and database-driven features.
              Collaborated on delivering scalable and user-friendly web solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
