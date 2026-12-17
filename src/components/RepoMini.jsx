import RepoList from './RepoList';

export default function RepoMini() {

    const listRepos = RepoList.map(repo =>
        
        repo.type === "mini" && (
            <div key={repo.id} onClick={() => toggleDropdown(repo.id)} className="flex flex-between border-b border-zinc-500 cursor-pointer">     
                <div className="flex flex-col">
                    <div className='flex flex-col justify-center'>
                        <h2 className="text-5xl text-center font-black uppercase hover:text-orange-600 transition">{repo.title}</h2>
                        <p className='text-center'>{repo.about}</p>
                    </div>
                    <div className='flex justify-center'>
                        <a href={repo.github} target="_blank" className='bg-orange-600 px-6 py-2 text-zinc-950 [clip-path:polygon(13px_0,100%_0,100%_calc(100%-13px),calc(100%-13px)_100%,0_100%,0_13px)]'>Github</a>
                    </div>
                </div>
            </div>        
        )
    );

    return listRepos;
};