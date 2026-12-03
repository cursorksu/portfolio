import {useEffect, useState} from 'react';
import './App.css';
import {DownloadIcon} from './icons/DownloadIcon';
import {Hero} from './screens/Hero/Hero';
import {About} from "./screens/About/About";
import {Background} from './screens/Background/Background';
import {Projects} from './screens/Projects/Projects';
import {Skills} from './screens/Skills/Skills';
import {SelectedProjects} from './screens/Projects/SelectedProjects';
import {Contacts} from './screens/Contacts/Contacts';
import {ScreenPager} from './screens/ScreenPager/ScreenPager';

const screens = [
    {id: 'home', title: 'Home', View: Hero},
    {id: 'about', title: 'About', View: About},
    {id: 'background', title: 'Background', View: Background},
    {id: 'experience', title: 'Work Experience', View: Projects},
    {id: 'skills', title: 'Skills', View: Skills},
    {id: 'selected-projects', title: 'Selected Projects', View: SelectedProjects},
    {id: 'contacts', title: 'Work With Me', View: Contacts},
];

const mobileScreenQuery = '(max-width: 800px), (hover: none) and (pointer: coarse)';
const legacyScreenIds = new Map([
    ['projects', 'experience'],
    ['code-examples', 'selected-projects'],
]);

function getScreenIndex() {
    const fragment = window.location.hash.slice(1);
    const id = legacyScreenIds.get(fragment) ?? fragment;
    return Math.max(0, screens.findIndex((screen) => screen.id === id));
}

function App() {
    const [activeIndex, setActiveIndex] = useState(getScreenIndex);

    useEffect(() => {
        function followFragment() {
            const index = getScreenIndex();
            setActiveIndex(index);
            if (window.location.hash && window.matchMedia?.(mobileScreenQuery).matches) {
                document.getElementById(screens[index].id)?.scrollIntoView?.({behavior: 'instant' as ScrollBehavior});
            }
        }

        followFragment();
        window.addEventListener('hashchange', followFragment);
        return () => window.removeEventListener('hashchange', followFragment);
    }, []);

    return (
        <div className="App">
            <div className="permanent-background"/>
            <a className="download-cv" href={`${process.env.PUBLIC_URL}/Oksana_Salohubova_CV.pdf`} download>
                <DownloadIcon/>
                Download CV
            </a>
            <main className="portfolio-slides">
                {screens.map(({id, View}, index) => (
                    <div className="portfolio-slide" data-active={index === activeIndex || undefined} key={id}>
                        <View/>
                    </div>
                ))}
            </main>
            <ScreenPager screens={screens} activeIndex={activeIndex}/>
        </div>
    );
}

export default App;
