import imports from "/src/assets/imports";

export default function StackCards(){

    const iconName = [
        "antigravity",
        "claude",
        "docker",
        "fastapi",
        "flask",
        "gemini",
        "githubActions",
        "gitHub",
        "html5",
        "javaScript",
        "jinja2",
        "linux",
        "postgreSQL",
        "pytest",
        "python",
        "react",
        "SQLAlchemy",
        "SQLite",
    ]

    const stackList = iconName.map(icon =>
        <div key={icon} className="flex md:flex-col md:w-26 md:h-35 justify-center items-center border dark:border-zinc-500 border-zinc-900 dark:bg-zinc-950 bg-zinc-200 p-1 xl:p-5">
            <img src={imports.icons[icon]} className="w-5 h-5 md:w-10 md:h-10" />
            <p className="xl:flex text-sm md:text-sm text-center md:pt-6 capitalize">{icon === "githubActions" ? ("Github Actions") : (icon)}</p>
        </div>
    )

    return stackList;
}