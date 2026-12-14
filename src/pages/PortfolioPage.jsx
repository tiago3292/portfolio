import { useState, useEffect } from "react";
import Navbar from "../components/NavBar";
import tsLogo from "../assets/ts.svg"
import selfie from "../assets/selfie.png"
import jsonString from "../components/jsonString";
import aboutMe from "../components/aboutMe";

function PortfolioPage() {
    return (
        <div class="min-h-screen bg-zinc-950 text-zinc-300 font-space-mono scroll-smooth">
        
            <section className="flex flex-col h-dvh">
                <Navbar />

                <div className="flex flex-1 min-h-0">
                    <div className="bg-[url('/src/assets/grid.svg')] bg-size-[90px] bg-repeat flex flex-col justify-center w-3/5 pl-10 border-r border-zinc-500">
                    <h1 className="font-nyxerin text-big/30 text-transparent text-stroke-1 text-stroke-orange-600">
                        <span className="text-orange-600">//</span>Códigos,<br />métricas,<br />gráficos.
                    </h1>
                    <p className="text-small">
                        Desenvolvedor full-stack, designer gráfico e analista de marketing.<br />
                        Eu crio soluções que atendem demanda, comunicam e <strong className="text-orange-600">funcionam.</strong>
                    </p>
                    </div>

                    <div className="flex items-center justify-center px-10 w-2/5">
                    <img src={tsLogo} width={400} alt="TypeScript" className="animate-pulse" />
                    </div>
                </div>

                <a
                    href="#sobre"
                    aria-label="Rolar para a próxima seção"
                    className="flex shrink-0 justify-center items-center bg-zinc-950 border-t border-b border-zinc-500 font-black uppercase text-zinc-300 py-3 px-30 hover:text-orange-600 transition-colors"
                >
                    <span className="text-4xl">▼</span>
                </a>
            </section>

            <div class="flex">
                <div class="flex items-center justify-center shrink-0 border-r border-zinc-500 px-2 py-4">
                    <h2 id="sobre" class="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 text-stroke-zinc-500 text-8xl">Sobre</h2>
                </div>
                <div class="flex flex-col border-r border-zinc-500 p-8">
                    <p class="text-zinc-950 font-bold uppercase text-sm bg-orange-600 pl-2">Subject</p>
                    <img src={selfie} width={269} class="border-2 border-orange-600 p-2"></img>
                    <pre class="text-[10px] border-2 font-extralight border-orange-600 p-2">
                        {jsonString}
                    </pre>
                </div>
                <pre class="flex self-center px-30 text-justify text-wrap text-lg">{aboutMe}</pre>
            </div>
        </div>
    )
}

export default PortfolioPage;