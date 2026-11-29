(() => {
    "use strict";
    const root = document.querySelector(".practice-carousel");
    if (!root) return;
    const chapters = [...root.querySelectorAll("#practice-slides > article[data-item]")];
    const slides = [...root.querySelectorAll("#practice-slides [data-slide]")];
    const links = [...root.querySelectorAll(".jump a[href^='#']")];
    const controls = [...root.querySelectorAll("[data-carousel-controls]")];
    const previous = [...root.querySelectorAll("[data-carousel-prev]")];
    const next = [...root.querySelectorAll("[data-carousel-next]")];
    const positions = [...root.querySelectorAll("[data-carousel-position]")];
    const picker = root.querySelector("[data-carousel-picker]");
    if (!slides.length || links.length !== chapters.length || !picker) return;
    const groups = chapters.map((chapter, i) => slides.filter(slide => slide.dataset.chapter === String(i + 1)));
    if (groups.some(group => !group.length) || groups.flat().length !== slides.length) return;

    // Same semantic palette as the guided JDBC code carousel. Java lexical
    // highlighting only, not a parser/compiler. Use text nodes, never innerHTML.
    const keywords = new Set("abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static super switch synchronized this throw throws try var void volatile while true false null record sealed permits yield".split(" "));
    const tokens = /"""[\s\S]*?"""|\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@\w+|\b(?:\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFdDlL]?)\b|\b[A-Za-z_$][\w$]*\b/g;

    function highlightJava(target) {
        const source = target.textContent;
        const fragment = document.createDocumentFragment();
        let cursor = 0;
        for (const match of source.matchAll(tokens)) {
            const token = match[0];
            fragment.append(document.createTextNode(source.slice(cursor, match.index)));
            const rest = source.slice(match.index + token.length);
            let kind = "";
            if (/^\/[/*]/.test(token)) kind = "comment";
            else if (/^["']/.test(token)) kind = "string";
            else if (/^\d/.test(token)) kind = "number";
            else if (token.startsWith("@")) kind = "annotation";
            else if (keywords.has(token)) kind = "keyword";
            else if (/^[A-Z]/.test(token)) kind = "type";
            else if (/^\s*\(/.test(rest)) kind = "function";
            if (kind) {
                const span = document.createElement("span");
                span.className = "syntax-" + kind;
                span.textContent = token;
                fragment.append(span);
            } else {
                fragment.append(document.createTextNode(token));
            }
            cursor = match.index + token.length;
        }
        fragment.append(document.createTextNode(source.slice(cursor)));
        target.replaceChildren(fragment);
    }

    for (const code of root.querySelectorAll("#practice-slides pre > code")) highlightJava(code);

    let active = -1;
    let activeChapter = -1;
    function indexForHash() {
        const direct = slides.findIndex(slide => "#" + slide.id === location.hash);
        if (direct >= 0) return direct;
        const chapter = chapters.findIndex(item => "#" + item.id === location.hash);
        return chapter < 0 ? -1 : slides.indexOf(groups[chapter][0]);
    }

    function show(index, {navigate = false, focus = false} = {}) {
        if (index < 0 || index >= slides.length) return;
        const slide = slides[index];
        const chapter = Number(slide.dataset.chapter) - 1;
        const group = groups[chapter];
        const local = group.indexOf(slide);
        active = index;
        chapters.forEach((item, i) => { item.hidden = i !== chapter; });
        slides.forEach((item, i) => { item.hidden = i !== index; });
        links.forEach(link => {
            if (link.getAttribute("href") === "#" + chapters[chapter].id) link.setAttribute("aria-current", "step");
            else link.removeAttribute("aria-current");
        });
        if (activeChapter !== chapter) {
            picker.replaceChildren(...group.map(item => {
                const option = document.createElement("option");
                option.value = item.id;
                option.textContent = item.querySelector("h3").textContent;
                return option;
            }));
            activeChapter = chapter;
        }
        picker.value = slide.id;
        previous.forEach(button => { button.disabled = index === 0; });
        next.forEach(button => { button.disabled = index === slides.length - 1; });
        positions.forEach(position => {
            position.textContent = "Cap. " + (chapter + 1) + "/" + chapters.length + " · Slide " + (local + 1) + "/" + group.length;
        });
        if (navigate && location.hash !== "#" + slide.id) history.pushState(null, "", "#" + slide.id);
        if (focus) {
            const heading = slide.querySelector("h3");
            heading.setAttribute("tabindex", "-1");
            heading.focus({preventScroll: true});
            heading.scrollIntoView({block: "start"});
        }
    }
    previous.forEach(button => button.addEventListener("click", () => show(active - 1, {navigate: true, focus: true})));
    next.forEach(button => button.addEventListener("click", () => show(active + 1, {navigate: true, focus: true})));
    picker.addEventListener("change", () => show(slides.findIndex(slide => slide.id === picker.value), {navigate: true, focus: true}));
    links.forEach((link, chapter) => link.addEventListener("click", event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(slides.indexOf(groups[chapter][0]), {navigate: true, focus: true});
    }));
    function syncFromUrl() {
        const index = indexForHash();
        if (index >= 0 && index !== active) show(index, {focus: true});
        else if (!location.hash && active !== 0) show(0, {focus: true});
    }
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);
    const initial = indexForHash();
    show(initial < 0 ? 0 : initial, {focus: initial >= 0});
    controls.forEach(control => { control.hidden = false; });
})();
