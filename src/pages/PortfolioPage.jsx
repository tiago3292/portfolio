import { useState } from "react";

import NavBar from "/src/components/NavBar"
import jsonString from "/src/components/jsonString";
import aboutMe from "/src/components/aboutMe";
import StackCards from "/src/components/StackCards";
import RepoFull from "/src/components/RepoFull";
import RepoMini from "/src/components/RepoMini";
import SocialButtons from "/src/components/SocialButtons";

import imports from "/src/assets/imports";

function PortfolioPage() {

    const [theme, setTheme] = useState("");

    return (
        <div className={`${theme === "dark" ? "dark" : ""} transition-colors min-h-screen bg-zinc-300 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-300 font-space-mono`}>
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />

            {/* === Toggle Button === */}
            <button onClick={() => {theme === "" ? (setTheme("dark")) : (setTheme(""))}} className="fixed right-10 xl:right-10 top-1.5 z-3 cursor-pointer">
                <div className="bg-orange-600 hover:bg-orange-500 transition-colors p-2">
                    {theme === "" ? (
                        <img src={imports.icons.moon} width={23} className="src-[url('/src/assets/icons/Moon.svg')]" />
                    ) : (
                        <img src={imports.icons.sun} width={23} />
                    )}
                </div>
            </button>

            <NavBar />

            {/* === Hero Page === */}
            <section id="inicio" className="flex flex-col h-dvh">
                <div className="flex flex-1">
                    <img className="absolute inset-0 z-0 bg-[url('/src/assets/grid.svg')] bg-size-[90px] bg-repeat border border-zinc-950 opacity-10 dark:opacity-100 h-[calc(100dvh-7.4rem)] w-full xl:w-3/5 mt-13" />
                    <div className="flex flex-col justify-center z-1 w-full xl:w-3/5 xl:pl-10 xl:border-r dark:border-zinc-500 border-zinc-900">
                        <h1 className="font-nyxerin text-[12vw]/15 md:text-[12vw]/25 xl:text-big/30 text-center xl:text-left dark:text-transparent dark:text-stroke-1 dark:text-stroke-orange-600 text-orange-600">
                            <span className="dark:text-orange-600 text-transparent text-stroke-1 text-stroke-orange-600 relative">//</span>Códigos,<br />métricas,<br />gráficos.
                        </h1>
                        <p className="text-[2.5vw] text-center font-bold xl:text-left xl:text-[1.05vw]">
                            Desenvolvedor full-stack, designer gráfico e analista de marketing.<br />
                            Eu crio soluções que geram demanda, comunicam e <strong className="text-orange-600">funcionam.</strong>
                        </p>
                        <div className="flex justify-center mt-10 xl:hidden">
                            <img src={imports.assets.tsLogo} width={100} className="animate-pulse" />
                        </div>
                    </div>
                    <div className="hidden xl:flex items-center justify-center px-10 w-2/5">
                        <img src={imports.assets.tsLogo} width={400} className="animate-pulse" />
                    </div>
                </div>
                <a id="sobre" href="#sobre" className="flex shrink-0 justify-center items-center border-t border-b dark:border-zinc-500 border-zinc-900 font-black uppercase py-3 hover:text-orange-600 transition-colors">
                    <span className="text-4xl">▼</span>
                </a>
            </section>

            {/* === Sobre === */}
            <section className="xl:flex">
                <div className="xl:flex items-center justify-center shrink-0 border-b xl:border-b-0 xl:border-r dark:border-zinc-500 border-zinc-900 px-2 xl:py-4 pt-2 xl:pt-0">
                    <h2 className="xl:text-flip whitespace-nowrap font-nyxerin text-center text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-6xl md:text-8xl">Sobre</h2>
                </div>
                <div className="justify-center shrink-0 xl:border-r dark:border-zinc-500 border-zinc-900 p-8">
                    <div className="flex justify-center">
                        <img src={imports.assets.selfie} className="flex h-50 md:h-80 xl:h-110 xl:w-77 object-scale-down border-y-2 border-l-2 border-orange-600 p-1"></img>
                        <pre className="text-[8px] md:text-[13px] xl:text-[17px] border-2 font-extralight border-orange-600 p-2 xl:p-5 w-80 xl:w-98">
                        {jsonString}
                        </pre>
                    </div>
                </div>
                <div className="flex px-10 md:px-20 xl:px-30 py-5">
                    <pre className="self-center text-justify text-wrap text-sm md:text-lg">{aboutMe}</pre>
                </div>
            </section>

            {/* === Stack === */}
            <section id="stack" className="flex flex-col border-b dark:border-zinc-500 border-zinc-900">
                <h2 className="flex justify-center font-nyxerin border-y dark:border-zinc-500 border-zinc-900 pt-3 text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-6xl md:text-8xl">Stack</h2>
                <div className="grid grid-flow-col xl:grid-rows-2 grid-rows-6 md:grid-rows-3 gap-4 xl:gap-8 justify-center py-8 xl:py-15">
                    <StackCards />
                </div>
            </section>

            {/* === Projetos === */}
            <section id="projetos" className="xl:flex">
                <div className="xl:flex items-center justify-center border-b xl:border-r dark:border-zinc-500 border-zinc-900 px-2 py-4">
                    <h2 className="xl:text-flip whitespace-nowrap font-nyxerin text-center text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-5xl md:text-6xl">Projetos</h2>
                </div>
                <div className="flex flex-col w-full">
                    <div>
                        <RepoFull />
                    </div>
                    <div className="flex">
                        <div className="hidden xl:flex items-center border-b dark:border-zinc-500 border-zinc-900">
                            <p className="font-black uppercase text-4xl p-5">Outros<img src={imports.icons.sign} width={32} height={32} className="inline-block pl-2 pb-1" /><br/>projetos</p>
                        </div>
                        <RepoMini />
                    </div>
                </div>
            </section>

            {/* === Contato === */}
            <section id="contato" className="flex flex-col border-b dark:border-zinc-500 border-zinc-900">
                <h2 className="flex justify-center font-nyxerin border-b dark:border-zinc-500 border-zinc-900 pt-3 text-transparent text-stroke-1 dark:text-stroke-zinc-500 text-stroke-zinc-900 text-5xl xl:text-8xl">Contato</h2>
                <p className="text-center pt-10">Entre em contato e me siga nas redes sociais!</p>
                <div className="grid grid-flow-col grid-rows-2 md:flex justify-center pt-8 pb-15">
                    <SocialButtons />
                </div>
            </section>
        </div>
    )
}

export default PortfolioPage;