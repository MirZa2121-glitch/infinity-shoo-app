import { useState } from "react";
import $logo from '../assets/img/logo/logo.svg';

const Header =  function() {
    const [isOpen, setIsOpen] = useState(false);

    const navigation = [
        {id: 1, name: 'Home', href: '#home'},
        {id: 2, name: 'About Us', href: '#about_us'},
        {id: 3, name: 'Products', href: '#products'},
        {id: 4, name: 'Testimonial', href: '#testimonal'},
        {id: 5, name: 'Blog', href: '#blog'},
        {id: 6, name: 'Contact Us', href: '#contact_us'},
    ]

    return(
        <header className="w-full z-50 fixed top-0 right-0 shadow bg-[#F6F4ED]">
            <div className="max-w-7xl px-4 m-auto">
                <div className="p-2 md:p-6 flex justify-between items-center">
                    <a href="#home">
                        <img src={$logo} alt="logo"/>
                    </a>
                    <nav className="hidden md:block">
                        <ul className="flex items-center justify-center gap-8">
                            {navigation.map(nav => (
                                <li key={nav.id}>
                                    <a className="text-sm md:text-base text-black duration-100 hover:text-amber-500" href={nav.href}>{nav.name}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="hidden md:flex gap-3">
                        <a className="w-16 h-8 md:h-10 justify-center items-center flex text-sm font-bold hover:underline duration-100" href="#">Sign In</a>
                        <a className="w-16 h-8 md:h-10 justify-center items-center flex bg-amber-500 text-sm font-bold" href="#">SingUp</a>
                    </div>
                    <button
                        className="md:hidden text-2xl"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        ☰
                    </button>
                </div>
                {isOpen && (
                    <div className="md:hidden bg-[#F6F4ED] border-t">
                        <ul className="flex flex-col items-center py-4 gap-4">
                            {navigation.map(nav => (
                                <li key={nav.id}>
                                    <a className="text-black duration-100 hover:text-amber-500" href={nav.href} onClick={() => setIsOpen(false)}>{nav.name}</a>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col items-center gap-2 pb-4">
                            <a className="w-20 h-10 justify-center items-center flex font-bold hover:underline duration-100" href="#">Sign In</a>
                            <a className="w-20 h-10 justify-center items-center flex bg-amber-500 font-bold" href="#">SingUp</a>
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header;