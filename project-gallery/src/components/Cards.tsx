import type { Project } from "../data/Project";

interface CardsProps {
    projects: Project[];
}

export function Cards({ projects }: CardsProps) {
    return (
        <div className="cards-grid">
            {projects.map((item) => (
                <div key={item.id} className="card">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="category">{item.category}</span>
                </div>
            ))}
        </div>)
}