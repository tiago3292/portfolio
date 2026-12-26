import imports from "/src/assets/imports";

export default function SocialButtons(){
    const socials = [
        {name: "codeWars", url: "https://www.codewars.com/users/tiago3292"},
        {name: "gitHub", url: "https://github.com/tiago3292"},
        {name: "leetCode", url: "https://leetcode.com/u/Tiago3292/"},
        {name: "linkedIn", url: "https://www.linkedin.com/in/tiagosantos92/"},
        {name: "whatsapp", url: "https://api.whatsapp.com/send?phone=5511968297172"},
    ]

    const listButtons = socials.map(social =>
        <a key={social.name} href={social.url} target="_blank" className="xl:flex justify-center items-center border dark:border-zinc-500 border-zinc-900 hover:border-orange-600 hover:text-orange-600 transition-colors p-1 m-2">
            <div className="flex flex-col md:hidden">
                <img src={imports.icons[social.name]} className="w-5 self-center" />
                <p className="text-sm text-center font-bold uppercase">{social.name}</p>
            </div>
            <div className="hidden md:flex">
                <img src={imports.icons[social.name]} className="w-5" />
                <p className="text-center text-lg font-black uppercase pl-1">{social.name}</p>
            </div>
        </a>
    )
    return listButtons;
}