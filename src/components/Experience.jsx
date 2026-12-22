const items = [
  { role: "Generative AI Technology Intern", place: "Tata Group", when: "Jun 2025" },
  { role: "UI/UX Design Intern", place: "Code Tech Solution", when: "Dec 2024 to Jan 2025" },
  { role: "B.Tech Information Technology", place: "Knowledge Institute of Technology, Salem", when: "2023 to 2027" },
];

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-heading">
        <span className="section-label">04 / EXPERIENCE</span>
        <h2>Where I have <span>learned.</span></h2>
      </div>
      <ul className="timeline">
        {items.map((item) => (
          <li key={item.role}>
            <h3>{item.role}</h3>
            <p>{item.place}</p>
            <span>{item.when}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Experience;
