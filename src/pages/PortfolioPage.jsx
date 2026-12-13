import { useState, useEffect } from "react";
import tsLogo from "../assets/ts.svg"

function PortfolioPage() {
    return (
        <div class="flex justify-between min-h-screen bg-zinc-950 text-zinc-300">
            <div class="bg-[url('/src/assets/grid.svg')] bg-size-[90px] bg-repeat flex flex-2 flex-col justify-center pl-10 pr-30 border-r border-zinc-500">
                <h1 class="font-nyxerin text-9xl text-transparent text-stroke-1 text-stroke-orange-600"><span class="text-orange-600">//</span>Códigos,<br />métricas,<br />gráficos.</h1>
                <p class="text-2xl font-space-mono w-220">
                    Desenvolvedor full-stack, designer gráfico e analista de marketing. 
                    Eu crio soluções que atendem demanda, comunicam e <strong class="text-orange-600">funcionam.</strong></p>
                
            </div>
            <div class="flex flex-auto justify-center">
                <img src={tsLogo} width={450} class="animate-pulse" />
            </div>
        </div>
    )
}

export default PortfolioPage;