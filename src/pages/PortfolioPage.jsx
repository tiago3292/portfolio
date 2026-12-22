import Navbar from "../components/NavBar";
import tsLogo from "../assets/ts.svg"
import selfie from "../assets/selfie.png"
import jsonString from "../components/JsonString";
import aboutMe from "../components/AboutMe";
import StackCard from "../components/StackCard";
import RepoFull from "../components/RepoFull";
import RepoMini from "../components/RepoMini";

function PortfolioPage() {

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-300 font-space-mono">
            <Navbar />

            {/* === Hero Page === */}
            <section className="flex flex-col h-dvh">
                <div className="flex flex-1 min-h-0">
                    <div className="bg-[url('/src/assets/grid.svg')] bg-size-[90px] bg-repeat flex flex-col justify-center w-3/5 pl-10 border-r border-zinc-500">
                        <h1 className="font-nyxerin text-big/30 text-transparent text-stroke-1 text-stroke-orange-600">
                            <span className="text-orange-600">//</span>Códigos,<br />métricas,<br />gráficos.
                        </h1>
                        <p className="text-[1.3rem]">
                            Desenvolvedor full-stack, designer gráfico e analista de marketing.<br />
                            Eu crio soluções que geram demanda, comunicam e <strong className="text-orange-600">funcionam.</strong>
                        </p>
                    </div>
                    <div className="flex items-center justify-center px-10 w-2/5">
                        <img src={tsLogo} width={400} alt="TypeScript" className="animate-pulse" />
                    </div>
                </div>
                <a
                    id="sobre"
                    href="#sobre"
                    aria-label="Rolar para a próxima seção"
                    className="flex shrink-0 justify-center items-center bg-zinc-950 border-t border-b border-zinc-500 font-black uppercase text-zinc-300 py-3 px-30 hover:text-orange-600 transition-colors"
                >
                    <span className="text-4xl">▼</span>
                </a>
            </section>

            {/* === Sobre === */}
            <section className="flex">
                <div className="flex items-center justify-center shrink-0 border-r border-zinc-500 px-2 py-4">
                    <h2 className="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 text-stroke-zinc-500 text-8xl">Sobre</h2>
                </div>
                <div className="flex flex-col shrink-0 border-r border-zinc-500 p-8">
                    <p className="text-zinc-950 font-bold uppercase text-sm bg-orange-600 pl-2">Subject</p>
                    <div className="flex">
                        <img src={selfie} width={300} className="border-2 border-orange-600 p-2"></img>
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
            <section id="stack" className="flex flex-col border-b border-zinc-500">
                <h2 className="flex justify-center font-nyxerin border-y border-zinc-500 pt-3 text-transparent text-stroke-1 text-stroke-zinc-500 text-8xl">Stack</h2>
                <div className="grid grid-flow-col lg:grid-rows-2 sm:grid-rows-3 gap-15 justify-center py-15">
                    <StackCard svg={'Antigravity'} />
                    <StackCard svg={'Claude'} />
                    <StackCard svg={'Docker'} />
                    <StackCard svg={'FastAPI'} />
                    <StackCard svg={'Flask'} />
                    <StackCard svg={'Gemini'} />
                    <StackCard svg={'Github Actions'} />
                    <StackCard svg={'Github'} />
                    <StackCard svg={'HTML5'} />
                    <StackCard svg={'JavaScript'} />
                    <StackCard svg={'Jinja2'} />
                    <StackCard svg={'Linux'} />
                    <StackCard svg={'PostgreSQL'} />
                    <StackCard svg={'Pytest'} />
                    <StackCard svg={'Python'} />
                    <StackCard svg={'React'} />
                    <StackCard svg={'SQLAlchemy'} />
                    <StackCard svg={'SQLite'} />
                </div>
            </section>

            {/* === Projetos === */}
            <section id="projetos" className="flex">
                <div className="flex items-center justify-center shrink-0 border-r border-zinc-500 pl-2 pr-4 py-4">
                    <h2 id="projetos" className="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 text-stroke-zinc-500 text-6xl">Projetos</h2>
                </div>
                <div className="flex flex-col w-full">
                    <div>
                        <RepoFull />
                    </div>
                    <div className="flex">
                        <div className="flex items-center border-r border-b border-zinc-500">
                            <p className="font-black uppercase text-4xl p-5">Outros<img src="/src/assets/icons/sign.svg" width={32} height={32} className="inline-block pl-2 pb-1" /><br/>projetos</p>
                        </div>
                        <RepoMini />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PortfolioPage;