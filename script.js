document.getElementById('year').textContent = new Date().getFullYear();

// filter the projects. The grid's class decides which cards the CSS hides

function filterProjects(category, button) {

    document.getElementById('grid').className = 'row filter-' + category;

    document.querySelector('#filters .active').classList.remove('active');

    button.classList.add('active');

}

// fill the pop-up with the project whose button was clicked

function showDetails(button) {

    const project = button.parentElement;

    document.getElementById('modalTitle').textContent = project.querySelector('h5').textContent;

    document.getElementById('modalImg').src = project.querySelector('img').src;

    document.getElementById('modalDesc').textContent = button.dataset.desc;

}

// dark mode. Remember the visitor's choice for next time

const themeBtn = document.getElementById('themeBtn');

function applyTheme(dark) {

    document.body.classList.toggle('dark', dark);

    themeBtn.textContent = dark ? 'Light' : 'Dark';

}

applyTheme(localStorage.getItem('theme') === 'dark');

themeBtn.addEventListener('click', function () {

    const dark = !document.body.classList.contains('dark');

    applyTheme(dark);

    localStorage.setItem('theme', dark ? 'dark' : 'light');

});

const MY_EMAIL = 'mysterious.gamer.1225@gmail.com';
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    const nameOK = nameBox.value.trim().length >= 2;
    const emailOK = emailBox.value.includes('@');
    const messageOK = messageBox.value.trim().length >= 10;
    nameBox.classList.toggle('is-invalid', !nameOK);
    emailBox.classList.toggle('is-invalid', !emailOK);
    messageBox.classList.toggle('is-invalid', !messageOK);
    if (nameOK && emailOK && messageOK) {
        const subject = 'Portfolio message from ' + nameBox.value.trim();
        const body = messageBox.value.trim() + '\n\n' + emailBox.value.trim();
        window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        form.reset();
    }

});

const hour = new Date().getHours();

let greeting = 'Good evening';

if (hour < 12) greeting = 'Good morning';

else if (hour < 18) greeting = 'Good afternoon';

document.getElementById('greeting').textContent = greeting + ', welcome to my portfolio';