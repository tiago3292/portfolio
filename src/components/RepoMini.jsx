import RepoList from './RepoList';

export default function RepoMini() {

    const listRepos = RepoList.map(repo =>
        
        repo.type === "mini" && (  
            <div key={repo.id} className="flex flex-col p-3 xl:p-8 justify-center border-l border-b dark:border-zinc-500 border-zinc-900">
                <div className="flex flex-col">
                    <h2 className="text-[3.5vw] md:text-[3vw] text-center font-black uppercase hover:text-orange-600 transition">{repo.title}</h2>
                    <p className="text-center text-[2vw] xl:text-[1vw] pt-2">{repo.about}</p>
                </div>
                <div className="flex justify-center pt-10">
                    <a href={repo.github} target="_blank" className="bg-orange-600 dark:hover:bg-zinc-300 hover:bg-zinc-900 hover:text-zinc-300 px-2 xl:px-6 py-1 xl:py-2 text-zinc-950 [clip-path:polygon(13px_0,100%_0,100%_calc(100%-13px),calc(100%-13px)_100%,0_100%,0_13px)]">Github</a>
                </div>
            </div>
        )
    );

    return listRepos;
};