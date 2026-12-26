import imports from "/src/assets/imports";

export default function NavBar() {
    return(
        <nav className="flex w-full justify-center items-center fixed top-0 z-2 bg-bg/60 backdrop-blur-md border-b dark:border-zinc-500 border-zinc-900 font-space-mono font-black uppercase text-[2.5vw] md:text-lg dark:text-zinc-300 text-zinc-900 py-5 md:py-3 pr-10">
            <a href="#inicio"><img src={imports.assets.tsLogo} width={30} className="absolute left-3 top-3" /></a>
            <a href="#sobre" className="px-2 md:px-10 xl:px-20 hover:text-orange-600 transition-colors">Sobre</a>
            <a href="#stack" className="px-2 md:px-10 xl:px-20 hover:text-orange-600 transition-colors">Stack</a>
            <a href="#projetos" className="px-2 md:px-10 xl:px-20 hover:text-orange-600 transition-colors">Projetos</a>
            <a href="#contato" className="px-2 md:px-10 xl:px-20 hover:text-orange-600 transition-colors">contato</a>
        </nav>
    )
}