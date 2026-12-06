export interface FilterProps {
    categories: string[];
    selectedCategory: string;
    onSelectedCategory: (category: string) => void;
}
export function Filter({
    categories,
    onSelectedCategory,
    selectedCategory
}: FilterProps) {
    return (
        <div className="filbar">
            {categories.map((category) => (
                <button
                    key={category}
                    type="button"
                    className={selectedCategory === category ? "active" : undefined}
                    onClick={() => onSelectedCategory(category)}
                >
                    {category}
                </button>
            ))}
        </div>
    )
}