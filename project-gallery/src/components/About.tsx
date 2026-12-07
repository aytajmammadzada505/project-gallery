export default function About() {
    const Skills = ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Next.js", "Tailwind CSS", "Git"];
    return (
        <section className="title" id="about">
            <h2>Haqqımda ve Bacarıqlar</h2>
            <p className="description">Hazırda CSS, JavaScript,React,TypeScript,HTML, Git kimi texnalogiyalar ilə işləyirəm.Frontend və backend tərəfdən layihələr yaratmaq istəyirəm.</p>
            <ul className="skills-list">
                {Skills.map((skill) => (
                    <li key={skill} className="skill-item">
                        {skill}
                    </li>
                ))}
            </ul>
        </section>
    )
}