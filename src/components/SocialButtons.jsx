export default function SocialButtons(){
    const socials = [
        {name: "CodeWars", url: "https://www.codewars.com/users/tiago3292"},
        {name: "GitHub", url: "https://github.com/tiago3292"},
        {name: "LeetCode", url: "https://leetcode.com/u/Tiago3292/"},
        {name: "LinkedIn", url: "https://www.linkedin.com/in/tiagosantos92/"},
        {name: "Whatsapp", url: "https://api.whatsapp.com/send?phone=5511968297172"},
    ]

    const listButtons = socials.map(social =>
        <a key={social.name} href={social.url} target="_blank" className="flex items-center border dark:border-zinc-500 border-zinc-900 hover:border-orange-600 hover:text-orange-600 transition-colors mx-8 p-3">
            <img src={"/src/assets/icons/" + social.name + ".svg"} width={30} />
            <p className="text-lg font-black uppercase pl-3">{social.name}</p>
        </a>
    )
    return listButtons;
}