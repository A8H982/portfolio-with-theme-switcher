const toggleButton = document.querySelector('#theme-toggle');

toggleButton.addEventListener('click', () => {
    let currentTheme = document.documentElement.getAttribute('data-theme');

    if(currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        toggleButton.textContent = 'Dark';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        toggleButton.textContent = 'Light';
    }
})

