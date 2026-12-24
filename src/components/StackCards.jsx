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
        <div key={icon} className="flex md:flex-col md:w-26 md:h-35 justify-center items-center border dark:border-zinc-500 border-zinc-900 dark:bg-zinc-950 bg-zinc-200 p-1 xl:p-5">
            <img src={'/src/assets/icons/' + icon + '.svg'} className="w-5 h-5 md:w-10 md:h-10" />
            <p className="xl:flex text-[12px] md:text-sm text-center md:pt-6">{icon}</p>
        </div>
    )

    return stackList;
}