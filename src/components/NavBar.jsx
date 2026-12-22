import tsLogo from "../assets/ts.svg"

export default function NavBar() {
    return(
        <nav className="flex w-full justify-center fixed top-0 z-50 bg-bg/60 backdrop-blur-md border-b border-zinc-500 font-space-mono font-black uppercase text-lg text-zinc-300 py-3">
            <a href="#inicio"><img src={tsLogo} width={30} className="absolute left-0 ml-3" /></a>
            <a href="#sobre" className="px-20 hover:text-orange-600 transition-colors">Sobre</a>
            <a href="#stack" className="px-20 hover:text-orange-600 transition-colors">Stack</a>
            <a href="#projetos" className="px-20 hover:text-orange-600 transition-colors">Projetos</a>
            <a href="#contato" className="px-20 hover:text-orange-600 transition-colors">contato</a>
        </nav>
    )
}