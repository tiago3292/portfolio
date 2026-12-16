export default function StackCard({ svg }){
    return(
        <div class="flex flex-col w-30 h-40 justify-center items-center border border-zinc-500 p-5">
            <img src={'/src/assets/icons/' + svg + '.svg'} width={60} height={60} />
            <p class="text-sm text-center pt-6">{svg}</p>
        </div>
    )
}