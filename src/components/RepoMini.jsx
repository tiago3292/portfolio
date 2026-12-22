import RepoList from './RepoList';

export default function RepoMini() {

    const listRepos = RepoList.map(repo =>
        
        repo.type === "mini" && (
            <div key={repo.id} onClick={() => toggleDropdown(repo.id)} className="flex w-full border-b border-r border-zinc-500">     
                <div className="flex flex-col px-8 py-8 justify-center">
                    <div className="flex flex-col">
                        <h2 className="text-5xl text-center font-black uppercase hover:text-orange-600 transition">{repo.title}</h2>
                        <p className="text-center">{repo.about}</p>
                    </div>
                    <div className="flex justify-center pt-10">
                        <a href={repo.github} target="_blank" className="bg-orange-600 hover:bg-zinc-300 px-6 py-2 text-zinc-950 [clip-path:polygon(13px_0,100%_0,100%_calc(100%-13px),calc(100%-13px)_100%,0_100%,0_13px)]">Github</a>
                    </div>
                </div>
            </div>
        )
    );

    return listRepos;
};