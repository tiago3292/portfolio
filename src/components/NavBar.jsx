import tsLogo from "../assets/ts.svg"

export default function NavBar() {
    return(
        <nav class="flex justify-center sticky top-0 z-50 bg-bg/60 backdrop-blur-md border-b border-zinc-500 font-space-mono font-black uppercase text-lg text-zinc-300 py-3">
            <img src={tsLogo} width={30} class="absolute left-0 ml-3" />
            <a href="#sobre" class="px-20 hover:text-orange-600 transition-colors">Sobre</a>
            <a href="#stack" class="px-20 hover:text-orange-600 transition-colors">Stack</a>
            <a href="#projetos" class="px-20 hover:text-orange-600 transition-colors">Projetos</a>
            <a class="px-20 hover:text-orange-600 transition-colors">contato</a>
        </nav>
    )
}