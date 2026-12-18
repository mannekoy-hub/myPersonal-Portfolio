import { useEffect, useState } from 'react';
import { FaBars, FaEnvelope, FaFolderOpen, FaHome, FaTimes, FaTools, FaUser } from 'react-icons/fa';
//import TabIcon from '../assets/tabicon2.png';
//import RevampedLogo from '../assets/RevampedLogo.png';
import Logo3 from '../assets/Logo3.png';


const linkClass =
    'inline-flex h-6 items-center gap-1.5 m-0 rounded-md px-2 text-xs font-medium leading-none tracking-[0.08em] uppercase ' +
    'text-[#c9d0f5] no-underline cursor-pointer border-b-2 border-transparent ' +
    'transition-colors duration-200 ease-in hover:bg-[rgba(59,79,216,0.2)] hover:text-[#f4f6ff] hover:border-b-[#3b4fd8] ' +
    'max-[700px]:h-9 max-[700px]:px-3';

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const updateActiveSection = () => {
            const activationPoint = window.innerHeight * 0.35;
            const sections = ['home', 'about', 'stack', 'projects', 'contact']
                .map((id) => document.getElementById(id))
                .filter((section): section is HTMLElement => section !== null);

            const currentSection = sections.find((section) => {
                const bounds = section.getBoundingClientRect();
                return bounds.top <= activationPoint && bounds.bottom > activationPoint;
            });

            if (currentSection) {
                setActiveSection(currentSection.id);
            }
        };

        updateActiveSection();
        window.addEventListener('scroll', updateActiveSection, { passive: true });
        window.addEventListener('resize', updateActiveSection);

        return () => {
            window.removeEventListener('scroll', updateActiveSection);
            window.removeEventListener('resize', updateActiveSection);
        };
    }, []);

    const getLinkClass = (section: string) =>
        `${linkClass} ${
            activeSection === section
                ? 'border-b-[#3b4fd8] bg-[rgba(59,79,216,0.3)] text-[#f4f6ff]'
                : ''
        }`;

    return (
        <header
            className="fixed top-4 left-1/2 z-[100] box-border flex h-[38px] w-[min(calc(100%_-_1rem),max(calc(60%_-_1rem),46rem))] max-w-6xl -translate-x-1/2 items-center rounded-2xl px-6
                 bg-[rgba(5,10,46,0.8)] backdrop-blur-[12px]
                 border border-[rgba(143,156,240,0.28)]
                 shadow-[0_12px_32px_rgba(2,5,30,0.45)]
                 max-[700px]:top-2 max-[700px]:w-[calc(100%-1rem)] max-[700px]:px-4"
        >
            <h1 className="m-0 flex h-full items-center gap-1.5 text-base leading-none font-bold tracking-[0.04em] text-[#f4f6ff] whitespace-nowrap max-[400px]:text-[0.95rem]">
                <img className="h-5 w-5 shrink-0 rounded object-cover" src={Logo3} alt="" />
                Manman<span className="text-[#8f9cf0]">.dev</span>
            </h1>

            <nav
                id="primary-navigation"
                aria-label="Primary navigation"
                className={`ml-auto flex h-full items-center justify-end gap-3 ${
                    menuOpen
                        ? 'max-[700px]:absolute max-[700px]:left-0 max-[700px]:right-0 max-[700px]:top-[calc(100%+8px)] max-[700px]:h-auto max-[700px]:flex max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-0 max-[700px]:rounded-2xl max-[700px]:border max-[700px]:border-[rgba(143,156,240,0.28)] max-[700px]:bg-[rgba(5,10,46,0.97)] max-[700px]:px-5 max-[700px]:py-2 max-[700px]:shadow-[0_12px_32px_rgba(2,5,30,0.45)]'
                        : 'max-[700px]:hidden'
                }`}
            >
                <p className="m-0">
                    <a href="#home" className={getLinkClass('home')} onClick={() => setMenuOpen(false)}>
                        <FaHome aria-hidden="true" />
                        home
                    </a>
                </p>
                <p className="m-0">
                    <a href="#about" className={getLinkClass('about')} onClick={() => setMenuOpen(false)}>
                        <FaUser aria-hidden="true" />
                        about
                    </a>
                </p>
                <p className="m-0">
                    <a href="#stack" className={getLinkClass('stack')} onClick={() => setMenuOpen(false)}>
                        <FaTools aria-hidden="true" />
                        stack
                    </a>
                </p>
                <p className="m-0">
                    <a href="#projects" className={getLinkClass('projects')} onClick={() => setMenuOpen(false)}>
                        <FaFolderOpen aria-hidden="true" />
                        projects
                    </a>
                </p>
                <p className="m-0">
                    <a href="#contact" className={getLinkClass('contact')} onClick={() => setMenuOpen(false)}>
                        <FaEnvelope aria-hidden="true" />
                        contact
                    </a>
                </p>
            </nav>

            <button
                type="button"
                className="ml-auto hidden h-6 w-6 items-center justify-center rounded-md text-xs text-[#f4f6ff] transition hover:bg-[rgba(143,156,240,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8f9cf0] max-[700px]:inline-flex"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
                onClick={() => setMenuOpen((open) => !open)}
            >
                {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
            </button>
        </header>
    );
}