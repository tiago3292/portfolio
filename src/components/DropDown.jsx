import { useState } from 'react';

import RepoList from './RepoList';

const Dropdown = ({ id }) => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleDropdown = (index) => {
        setOpenIndex((openIndex) => openIndex === index ? null : index);
    };

    return (
        <div onClick={() => toggleDropdown(id)} class="flex flex-col border-b border-zinc-500">

            <div class="flex">
                <h2>{RepoList[id].title}</h2>
                {openIndex === id ? (
                    <img src="/src/assets/icons/Antigravity.svg" width={30} height={30} class="rotate-45" />
                    ) : (
                    <img src="/src/assets/icons/Antigravity.svg" width={30} height={30} />
                    )
                }

            </div>
            {openIndex === id && (
                <div>
                    <p>{RepoList[id].text}</p>
                </div>
                )
            }
            
        </div>
    );
};

export default Dropdown;