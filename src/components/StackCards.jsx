export default function StackCards(){

    const iconName = [
        "Antigravity",
        "Claude",
        "Docker",
        "FastAPI",
        "Flask",
        "Gemini",
        "Github Actions",
        "Github",
        "HTML5",
        "JavaScript",
        "Jinja2",
        "Linux",
        "PostgreSQL",
        "Pytest",
        "Python",
        "React",
        "SQLAlchemy",
        "SQLite",
    ]

    const stackList = iconName.map(icon =>
        <div key={icon} className="flex flex-col w-30 h-40 justify-center items-center border dark:border-zinc-500 border-zinc-900 dark:bg-zinc-950 bg-zinc-200 p-5">
            <img src={'/src/assets/icons/' + icon + '.svg'} width={60} height={60} />
            <p className="text-sm text-center pt-6">{icon}</p>
        </div>
    )

    return stackList;
}