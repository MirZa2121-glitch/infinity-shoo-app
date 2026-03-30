import { Intro } from "./sections.tsx";
import { About } from "./sections.tsx";
import { Product } from "./sections.tsx";
import { Testimonal } from "./sections.tsx";
import { Blog } from "./sections.tsx";
import { Rewiew } from "./sections.tsx";
import { Contact } from "./sections.tsx";

const Main = function() {
    return(
        <main>
            <Intro />
            <About />
            <Product />
            <Testimonal />
            <Blog />
            <Rewiew />
            <Contact />
        </main>
    )
}

export default Main;