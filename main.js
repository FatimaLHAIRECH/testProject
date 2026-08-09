/* 1ere Method:
function createPage(){
    const app = document.getElementById('app');
    const nav = document.createElement('nav');
    const homeLink = document.createElement('a');
    homeLink.textContent = 'Accueil';
     const aboutLink = document.createElement('a');
     aboutLink.textContent = 'A propos';
     const fetchDataLink = document.createElement('a');
    fetchDataLink.textContent = 'Fetch';
     const networksLink = document.createElement('a');
    networksLink.textContent = 'Réseaux';

    nav.appendChild(homeLink);
    nav.appendChild(aboutLink );
    nav.appendChild(fetchDataLink);
    nav.appendChild(networksLink );
    app.appendChild(nav);
}
createPage()**/

/* 2eme Method:**/
function createAndStyleElement(tag, className, content = ''){
    const element = document.createElement(tag);
    if(className) element.className = className;
    if(content) element.innerHTML = content;

    return element;
}
function setupCounter(element){
    let counter= 0;
    const setCounter = (count) => {
        counter = count;
        element.innerHTML = `<button>$(count)</button>`;
    };
    element.addEventListener('click', () => setCounter(counter + 1));
    setCounter(0);

}

function createPage(){
    const app = document.getElementById('app');
    const nav = document.createElement('nav');
    const homeLink = createAndStyleElement('a', '', 'Accueil');
    const aboutLink = createAndStyleElement('a', '', 'A propos');
    const fetchDataLink = createAndStyleElement('a', '', 'Fetch');
    const networksLink = createAndStyleElement('a', '', 'Réseaux');

    nav.appendChild(homeLink);
    nav.appendChild(aboutLink);
    nav.appendChild(fetchDataLink);
    nav.appendChild(networksLink);

    const mainContent = createAndStyleElement('div', 'main-content');

    const homeSection = createAndStyleElement('div', 'section active', `
        <h2> Bienvenue sur JavaScript DOM </h2>
        <p> Cliquez sur le bouton pour augmenter le compteur </p>
        <div id="counter" class="counter"> </div>

    `)
    const aboutSection = createAndStyleElement('div', 'section', 'cette page a entiérement été crée en JavaScript.');

    const dataSection = createAndStyleElement('div', 'section data-container', '');


    mainContent.appendChild(homeSection);
    mainContent.appendChild(aboutSection);
    mainContent.appendChild(dataSection);
   

    const footer = createAndStyleElement('footer', '', `
        <p>&copy; 2024 Javascript DOM. Tous droits réservés.</p>
        <p>
             <a href="https://twitter.com" target="_blank">Twitter</a> |
             <a href="https://facebook.com" target="_blank">Facebook</a> |
             <a href="https://linkedin.com" target="_blank">Linkedin</a> 
        </p>    
  
    `) 

    app.appendChild(nav);
    app.appendChild(mainContent);
    app.appendChild(footer);

    homeLink.addEventListener('click', () => {
        showSection(homeSection)
    })

    aboutLink.addEventListener('click', () => {
        showSection(aboutSection)
    })

    fetchDataLink.addEventListener('click', () => {
        showSection(dataSection)
    })
    const counterElement = document.getElementById('counter');
    setupCounter(counterElement); 


    
   

}

function showSection(section){
        document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
        section.classList.add('active');
     }
async function fetchData() {
    const dataContainer = document.querySelector('.data-container');
    dataContainer.innerHTML = '';

    const loadingElement = createAndStyleElement('div', 'loading', 'Loading...');
    dataContainer.appendChild(loadingElement);

    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();

        setTimeout(() => {
            dataContainer.removeChild(loadingElement);

            data.slice(0, 5).forEach(item => {
                const dataTitle = createAndStyleElement('h2', '', item.title);
                const dataBody = createAndStyleElement('p', '', item.body);

                dataContainer.appendChild(dataTitle);
                dataContainer.appendChild(dataBody);
            });

        }, 1000);

    } catch (error) {
        dataContainer.removeChild(loadingElement);
        dataContainer.textContent = 'Failed to fetch data';
    }
    
}
createPage()


