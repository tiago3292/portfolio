import { useState } from 'react';

import RepoList from './RepoList';
import imports from "/src/assets/imports";

export default function RepoFull() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleDropdown = (index) => {
        setOpenIndex((openIndex) => openIndex === index ? null : index);
    };

    const listRepos = RepoList.map(repo =>
        
        repo.type === "full" && (
            <li key={repo.id} onClick={() => toggleDropdown(repo.id)} className="flex shrink-0 w-full flex-col py-2 border-b border-l xl:border-l-0 dark:border-zinc-500 border-zinc-900 dark:hover:bg-zinc-900 hover:bg-zinc-200 cursor-pointer">     
                <div className="flex pl-5">
                    {openIndex === repo.id ? (
                    <img src={imports.icons.sign} width={40} height={40} className="-rotate-90" />
                    ) : (
                    <img src={imports.icons.sign} width={40} height={40} />
                    )
                    }
                    <div className="flex w-full justify-between items-center">
                        <h2 className="pl-5 hover:pl-10 text-[7vw]/15 xl:text-[4vw]/25 font-black uppercase hover:text-orange-600 transition">{repo.title}</h2>
                        <p className="pr-12 font-bold hidden xl:flex">{repo.about}</p>
                    </div>
                </div>
                {openIndex === repo.id && (
                    <div className="flex p-10 justify-between">
                        <div className="flex flex-col">
                            <p className="text-lg text-justify md:w-[40vw] border-t border-zinc-500 pt-2">{repo.text}</p>      
                            <div className="flex pt-3">
                                <div className="flex flex-col justify-center pr-5">
                                    <a href={repo.live} target="_blank" className="bg-orange-600 dark:hover:bg-zinc-300 hover:bg-zinc-900 hover:text-zinc-300 px-6 py-2 text-zinc-950 [clip-path:polygon(13px_0,100%_0,100%_calc(100%-13px),calc(100%-13px)_100%,0_100%,0_13px)]">Live App</a>
                                </div>
                                <div className="flex justify-center">
                                    <a href={repo.github} target="_blank" className="bg-orange-600 dark:hover:bg-zinc-300 hover:bg-zinc-900 hover:text-zinc-300 px-6 py-2 text-zinc-950 [clip-path:polygon(13px_0,100%_0,100%_calc(100%-13px),calc(100%-13px)_100%,0_100%,0_13px)]">Github</a>
                                </div>
                            </div>
                        </div>
                        <img src={repo.screenshot} className="hidden md:flex h-[20vw] p-5 border border-zinc-500" />
                    </div>
                    )
                }
            </li>        
        )
    );

    return <ul>{listRepos}</ul>;
}