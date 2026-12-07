import type { Project } from "../data/Project";

interface CardsProps {
    projects: Project[];
}

export function Cards({ projects }: CardsProps) {
    return (
        <div className="cards-grid">
            {projects.map((item) => (

                <a key={item.id} className="card" href={item.githubLink} target="_blank" rel="noopener noreferrer">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <span className="category">{item.category}</span>

                    <div className="techology-list">
                        <span className="techology-item">
                            {item.techology}
                        </span>
                    </div>
                </a>
            ))}
        </div>)
}