import Navbar from "../components/NavBar";
import tsLogo from "../assets/ts.svg"
import selfie from "../assets/selfie.png"
import jsonString from "../components/JsonString";
import aboutMe from "../components/AboutMe";
import StackCard from "../components/StackCard";
import Dropdown from "../components/DropDown";

function PortfolioPage() {

    return (
        <div class="min-h-screen bg-zinc-950 text-zinc-300 font-space-mono scroll-smooth">
            <Navbar />

            {/* === Hero Page === */}
            <section class="flex flex-col h-[calc(100dvh-55px)]">
                <div class="flex flex-1 min-h-0">
                    <div class="bg-[url('/src/assets/grid.svg')] bg-size-[90px] bg-repeat flex flex-col justify-center w-3/5 pl-10 border-r border-zinc-500">
                        <h1 class="font-nyxerin text-big/30 text-transparent text-stroke-1 text-stroke-orange-600">
                            <span class="text-orange-600">//</span>Códigos,<br />métricas,<br />gráficos.
                        </h1>
                        <p class="text-small">
                            Desenvolvedor full-stack, designer gráfico e analista de marketing.<br />
                            Eu crio soluções que criam demanda, comunicam e <strong className="text-orange-600">funcionam.</strong>
                        </p>
                    </div>
                    <div class="flex items-center justify-center px-10 w-2/5">
                        <img src={tsLogo} width={400} alt="TypeScript" class="animate-pulse" />
                    </div>
                </div>
                <a
                    href="#sobre"
                    aria-label="Rolar para a próxima seção"
                    class="flex shrink-0 justify-center items-center bg-zinc-950 border-t border-b border-zinc-500 font-black uppercase text-zinc-300 py-3 px-30 hover:text-orange-600 transition-colors"
                >
                    <span class="text-4xl">▼</span>
                </a>
            </section>

            {/* === Sobre === */}
            <section id="sobre" class="flex">
                <div class="flex items-center justify-center shrink-0 border-r border-zinc-500 px-2 py-4">
                    <h2 class="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 text-stroke-zinc-500 text-8xl">Sobre</h2>
                </div>
                <div class="flex flex-col shrink-0 border-r border-zinc-500 p-8">
                    <p class="text-zinc-950 font-bold uppercase text-sm bg-orange-600 pl-2">Subject</p>
                    <div class="flex">
                        <img src={selfie} width={300} class="border-2 border-orange-600 p-2"></img>
                        <pre class="text-[17px] border-2 font-extralight border-orange-600 p-5">
                        {jsonString}
                        </pre>
                    </div>
                </div>
                <div class="flex px-30">
                    <pre class="self-center text-justify text-wrap text-lg">{aboutMe}</pre>
                </div>
            </section>

            {/* === Stack === */}
            <section class="flex flex-col border-b border-zinc-500">
                <h2 id="stack" class="flex justify-center font-nyxerin border-y border-zinc-500 pt-3 text-transparent text-stroke-1 text-stroke-zinc-500 text-8xl">Stack</h2>
                <div class="grid grid-flow-col lg:grid-rows-2 sm:grid-rows-3 gap-15 justify-center py-15">
                    <StackCard svg={'antigravity'} />
                    <StackCard svg={'claude'} />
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
            <section class="flex">
                <div class="flex items-center justify-center shrink-0 border-r border-zinc-500 px-2 py-4">
                    <h2 id="projetos" class="text-flip whitespace-nowrap font-nyxerin text-transparent text-stroke-1 text-stroke-zinc-500 text-8xl">Projetos</h2>
                </div>
                <div class="shink-0 flex-col w-full">

                    <Dropdown id={0} />
                    <Dropdown id={1} />
                </div>
            </section>
        </div>
    )
}

export default PortfolioPage;