import { useLanguage } from '@/context/LanguageContext';
import './TechStack.css';

export default function TechStack() {
    const { translate } = useLanguage();
    
    return (
        <section id="tech-stack" className="fade-in">
            <h1>{translate('section.techstack')}</h1>
            <div className="tech-grid">
                <div className="tech-icon" title="React">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" />
                    <span>React</span>
                </div>
                <div className="tech-icon" title="TypeScript">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TypeScript" />
                    <span>TypeScript</span>
                </div>
                <div className="tech-icon" title="Tailwind CSS">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" />
                    <span>Tailwind</span>
                </div>
                <div className="tech-icon" title="Node.js">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" />
                    <span>Node.js</span>
                </div>
                <div className="tech-icon" title="PostgreSQL">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" />
                    <span>PostgreSQL</span>
                </div>
            </div>
        </section>
        
    );
}
