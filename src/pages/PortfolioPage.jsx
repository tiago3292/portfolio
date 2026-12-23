import { useState } from "react";

import Navbar from "../components/NavBar";
import jsonString from "../components/JsonString";
import aboutMe from "../components/AboutMe";
import StackCards from "../components/StackCards";
import RepoFull from "../components/RepoFull";
import RepoMini from "../components/RepoMini";
import SocialButtons from "../components/SocialButtons";

function PortfolioPage() {

    const [theme, setTheme] = useState("");

    return (
        <div className={`${theme === "dark" ? "dark" : ""} transition-colors min-h-screen bg-zinc-300 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-300 font-space-mono`}>
            
            {/* === Toggle Button === */}
            <button onClick={() => {theme === "" ? (setTheme("dark")) : (setTheme(""))}} className="fixed right-5 top-1.5 z-3 cursor-pointer">
                <div className="bg-orange-600 hover:bg-orange-500 transition-colors p-2">
                    {theme === "" ? (
                        <img src="/src/assets/icons/Moon.svg" width={23} />
                    ) : (
                        <img src="/src/assets/icons/Sun.svg" width={23} />
                    )}
                </div>
            </button>

            <Navbar />

            {/* === Hero Page === */}
            <section id="inicio" className="flex flex-col h-dvh">
                
                <div className="flex flex-1 min-h-0">
                    <img className="absolute inset-0 z-0 bg-[url('/src/assets/grid.svg')] bg-size-[90px] bg-repeat border border-zinc-950 opacity-10 dark:opacity-100 h-[calc(100dvh-7.4rem)] w-3/5 mt-13" />
                    <div className="flex flex-col justify-center z-1 w-3/5 pl-10 border-r dark:border-zinc-500 border-zinc-900">
                        <h1 className="font-nyxerin text-big/30 dark:text-transparent dark:text-stroke-1 dark:text-stroke-orange-600 text-orange-600">
                            <span className="dark:text-orange-600 text-transparent text-stroke-1 text-stroke-orange-600 relative">//</span>Códigos,<br />métricas,<br />gráficos.
                        </h1>
                        <p className="text-[1.3rem]">
                            Desenvolvedor full-stack, designer gráfico e analista de marketing.<br />
                            Eu crio soluções que geram demanda, comunicam e <strong className="text-orange-600">funcionam.</strong>
                        </p>
                    </div>
                    <div className="flex items-center justify-center px-10 w-2/5">
                        <img src="/src/assets/ts.svg" width={400} alt="TypeScript" className="animate-pulse" />
                    </div>
                </div>
                <a id="sobre" href="#sobre" className="flex shrink-0 justify-center items-center border-t border-b dark:border-zinc-500 border-zinc-900 font-black uppercase py-3 px-30 hover:text-orange-600 transition-colors">
                    <span className="text-4xl">▼</span>
                </a>
            </section>

            {/* === Sobre === */}
            <section className="flex">
                <div className="flex items-center justify-center shrink-0 border-r dark:border-zinc-500 border-zinc-900 px-2 py-4">
                    <h2 className="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-8xl">Sobre</h2>
                </div>
                <div className="flex flex-col shrink-0 border-r dark:border-zinc-500 border-zinc-900 p-8">
                    <p className="text-zinc-950 font-bold uppercase text-sm bg-orange-600 pl-2">Subject</p>
                    <div className="flex">
                        <img src="/src/assets/selfie.png" width={300} className="border-2 border-orange-600 p-2"></img>
                        <pre className="text-[17px] border-2 font-extralight border-orange-600 p-5">
                        {jsonString}
                        </pre>
                    </div>
                </div>
                <div className="flex px-30">
                    <pre className="self-center text-justify text-wrap text-lg">{aboutMe}</pre>
                </div>
            </section>

            {/* === Stack === */}
            <section id="stack" className="flex flex-col border-b dark:border-zinc-500 border-zinc-900">
                <h2 className="flex justify-center font-nyxerin border-y dark:border-zinc-500 border-zinc-900 pt-3 text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-8xl">Stack</h2>
                <div className="grid grid-flow-col lg:grid-rows-2 sm:grid-rows-3 gap-15 justify-center py-15">
                    <StackCards />
                </div>
            </section>

            {/* === Projetos === */}
            <section id="projetos" className="flex">
                <div className="flex items-center justify-center shrink-0 border-r border-b dark:border-zinc-500 border-zinc-900 pl-2 pr-4 py-4">
                    <h2 id="projetos" className="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-6xl">Projetos</h2>
                </div>
                <div className="flex flex-col w-full">
                    <div>
                        <RepoFull />
                    </div>
                    <div className="flex">
                        <div className="flex items-center border-b dark:border-zinc-500 border-zinc-900">
                            <p className="font-black uppercase text-4xl p-5">Outros<img src="/src/assets/icons/sign.svg" width={32} height={32} className="inline-block pl-2 pb-1" /><br/>projetos</p>
                        </div>
                        <RepoMini />
                    </div>
                </div>
            </section>

            {/* === Contato === */}
            <section id="contato" className="flex flex-col border-b dark:border-zinc-500 border-zinc-900">
                <h2 className="flex justify-center font-nyxerin border-b dark:border-zinc-500 border-zinc-900 pt-3 text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-8xl">Contato</h2>
                <p className="text-center pt-10">Entre em contato e me siga nas redes sociais!</p>
                <div className="flex justify-center pt-8 pb-15">
                    <SocialButtons />
                </div>
            </section>
        </div>
    )
}

export default PortfolioPage;