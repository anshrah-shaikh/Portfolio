
/* =========================
   Book Collection
========================= */


const books = [
    {
        "title": "The last One Standing",
        "genre": "SCI-FI",
        "bg": "#b85e54",
        "fg": "#f4d6c8",
       "summary": `When a simple trip turns into a sick, gruesome game of life and death, when the secrets known to none start unveiling, and when humankind is forced to become marionettes, act by the thread held by their mysterious beholder who call themselves 'players', Ketsueki must survive, and find a way to come back to Earth. but then-

        "let's sign a Blood Contract", says one 'player', holding out a knife in his bloodstained hands.`
    },


    {
        "title": "Daughter of the Dragons: The Heir to the Throne of the Fallen Kingdom",
        "genre": "EPIC ROMANTASY",
        "bg": "#526d88",
        "fg": "#dce6ed",
        "summary": `"don't forget, Neveah" 
        Her mother said to her as she witnessed what was known by the world as the 'Ellefian Bloodbath',

        "I haven't forgotten, Mother", She whispered back, looking up at the sky through a window, seven years later.

        Neveah Elixir, the last remaining descendant of the Phoenix Dragon, is left alive to be raised as the war soldier of the kingdom that ambushed and seized their throne under the guise of forming friendly relations with the alliance pact. Now she remains the lonely war soldier among the remaining of her own people, like a stranger, with the curse of the memory no one possesses.`
    },


    {
        "title": "Daughter of the Dragons: Let there be Blood",
        "genre": "EPIC ROMANTASY",
        "bg": "#343b4c",
        "fg": "#d5d7dc",
        "summary": `Neveah Elixir, cursed by the blood that she is forced to live with, finds out that she is not the only one. 
        In the worst way possible`
    },


    {
        "title": "Nighiningales",
        "genre": "SCI-FI",
        "bg": "#477c7b",
        "fg": "#d7eee4",
        "summary": `There's Mysterioes all around the world. But they didn't think they'd become one of them, when they encountered a certain bracelet. All of which ensued chaotic shenaningans, and what was to be remembered by
the world as 'Nightiningales'`
    },


    {
        "title": "Nevermore",
        "genre": "SCI-FI · THRILLER · HORROR",
        "bg": "#b18a4e",
        "fg": "#f4e0b5",
        "summary": `"I want to cry" she whispers, softly.
        There was only so much someone could take. Except-she could take a lot more. A lot more than that. Maybe she could keep taking, and still never break
        
        And that was the problem.
        To those who feel, it is only pain, but to her who doesn't feel anything, all she wishes is to feel. 
        Even if it is pain`
    },


    {
        "title": "The Secrt of Ethera: Androids and Gynoids",
        "genre": "DYSTOPIAN · POST-APOCALYPTIC · SCI-FI",
        "bg": "#77647d",
        "fg": "#e8dced",
        "summary": `Something is very wrong with Ethera.
        
        the unneasieness had been there for quite some time. And it didn't help that when he finally opened his eye, all he could see was 'Don't let them know you're awake' scribbled everywhere`
    },


    {
        "title": "Hearts in Fire, Hearts of ice",
        "genre": "DYSTOPIAN FANTASY",
        "bg": "#64717e",
        "fg": "#e2e8ed",
        "summary": `"you kill not for evil, you kill for the greater good. Remember that"
        
        "I will not disappoint you"
        how is she not supposed to disappoint when the greater good she is supposed to kill for is so evil.`
    },
    {
        "title": "Bloodborne",
        "genre": "POETRY",
        "bg": "#9a715c",
        "fg": "#f2dfc9",
        "summary": `"They ask me why I picked up the pen, 
        When the Blade was right next to it"`
    },
    {
        "title": "Nefarious",
        "genre": "DYSTOPIAN FANTASY",
        "bg": "#60734d",
        "fg": "#e3ebcf",
        "summary": `An arrow laced in Poison. Right at aim. When the moon was right above, there would be screams.
        
        "When met with the dark
        Even Bravery hides.
        Do you have it in you, 
        to be the one that hell abides?"

        When the moon was above and the arrow was pulled, the only thing he remembers is that darkness had looked him in the eyes`
    },


    {
        "title": "Enchant: The Shield Breaker",
        "genre": "ADVENTURE",
        "bg": "#4c5b8b",
        "fg": "#dbe1ff",
        "summary": `Ever since the shield locked them out, she had been locked in, for her safety, they say.
        
        Unsafe is how she is not thinking about it even now, when there's a door in front of her, looking so enchanting that she forgets why the shield appeared in the first place`
    },
    {
        "title": "Canopy",
        "genre": "EXPERIMENTAL",
        "bg": "#9b536d",
        "fg": "#f3d5df",
        "summary": `As the Title says; Canopy.`
    }
];



/* =========================
   Book Shelf Setup
========================= */

const track = document.querySelector('.shelf-track');


/* =========================
   Create Individual Books
========================= */

function makeBook(book, i) {
    const item = document.createElement('button');

    item.className = 'book-item';
    item.type = 'button';

    item.setAttribute('aria-label', 'Open ' + book.title);

    item.innerHTML = `
        <span class="book-cover" style="background:${book.bg};color:${book.fg}">
            <span class="cover-no">
                KETSUEKI
            </span>

            <strong>${book.title}</strong>

            <small>
                ${book.genre} · A WORK IN PROGRESS
            </small>
        </span>

        <span class="book-title-tip">
            ${book.title}
        </span>
    `;

    item.addEventListener('click', () => openBook(book, i));

    return item;
}


/* =========================
   Populate Book Shelf
========================= */

books.forEach((b, i) => {
    track.appendChild(makeBook(b, i));
});

// Seamless visual loop
books.slice(0, 5).forEach((b, i) => {
    track.appendChild(makeBook(b, i));
});


/* =========================
   Book Modal Setup
========================= */

const modal = document.querySelector('.book-modal');


/* =========================
   Open Selected Book
========================= */

function openBook(book, i) {

    // Left page: Book information
    document.querySelector('.book-page.left .chapter-mark').textContent =
        String(i + 1).padStart(2, '0');

    document.querySelector('.book-page.left h2').textContent =
        book.title;

    document.querySelector('.book-page.left .book-meta').textContent =
        book.genre + '\\ manuscript from the personal archive';


    // Right page: Story synopsis
    document.querySelector('.book-page.right h2').textContent =
        'A note on the story';

    document.querySelector('.book-page.right .summary').textContent =
        book.summary.replace(/<br\s*\/?>/gi, '\n');

    document.querySelector('.book-page.right .page-kicker').textContent =
        'SYNOPSIS';


    // Display modal
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}


/* =========================
   Close Book Modal
========================= */

function closeBook() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

document.querySelector('.modal-close').addEventListener('click', closeBook);

modal.addEventListener('click', e => {
    if (e.target === modal) {
        closeBook();
    }
});


/* =========================
   Escape Key Support
========================= */

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeBook();
    }
});


/* =========================
   Shelf Navigation
========================= */

const viewport = document.querySelector('.shelf-viewport');

const prev = document.querySelector('.shelf-prev');
const next = document.querySelector('.shelf-next');


/* =========================
   Scroll Amount
========================= */

const scrollAmount = () =>
    Math.max(260, Math.round(viewport.clientWidth * .72));


/* =========================
   Previous & Next Buttons
========================= */

prev.addEventListener('click', () => {
    viewport.scrollBy({
        left: -scrollAmount(),
        behavior: 'smooth'
    });
});

next.addEventListener('click', () => {
    viewport.scrollBy({
        left: scrollAmount(),
        behavior: 'smooth'
    });
});


/* =========================
   Mouse Wheel Navigation
========================= */

// A normal vertical trackpad/mouse-wheel gesture also moves the shelf horizontally.

viewport.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        viewport.scrollLeft += e.deltaY;
    }
}, {
    passive: false
});


/* =========================
   Keyboard Shelf Navigation
========================= */

// Arrow keys work whenever the shelf region is focused.

viewport.addEventListener('keydown', e => {

    if (e.key === 'ArrowRight') {
        e.preventDefault();

        viewport.scrollBy({
            left: 190,
            behavior: 'smooth'
        });
    }

    if (e.key === 'ArrowLeft') {
        e.preventDefault();

        viewport.scrollBy({
            left: -190,
            behavior: 'smooth'
        });
    }
});
