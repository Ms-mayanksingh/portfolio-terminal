function NewLine(){
    const nwElement = document.createElement('div');
    nwElement.innerHTML = `<span class="js-root root">msmayank@portfolio:~$</span>
    <input type="text" class="js-input input">`;
    cmdB.append(nwElement);
    nwElement.querySelector('.js-input').focus();
}

function run(value){
    if(value === 'help'){
        const nwElement = document.createElement('ul');
        nwElement.innerHTML = `Here are list of commands you can try :)
        <li><span class="cmd">about</span> Learn more about me</li>
        <li><span class="cmd">skills</span> View my tech stack and tools</li>
        <li><span class="cmd">projects</span> See my featured work</li>
        <li><span class="cmd">experience</span> Work history and education</li>
        <li><span class="cmd">contact</span> Email, GitHub, and LinkedIn links</li>
        <li><span class="cmd">clear</span> Clear the terminal screen</li>
        <li><span class="cmd">help</span> Show this help menu</li>
        <li><span class="cmd">auto</span> Run all commands</li>`;
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
    else if(value === 'clear'){
        cmdB.innerHTML = ``;   
    }
    else if(value === 'whoami'){
        const nwElement = document.createElement('pre');
        nwElement.textContent = String.raw`CRZY>>>>>>>>>>>>>>>>>>>>>>>
███████▀▀▀░░░░░░░▀▀▀███████
████▀░░░░░░░░░░░░░░░░░▀████
███│░░░░░░░░░░░░░░░░░░░│███
██▌│░░░░░░░░░░░░░░░░░░░│▐██
██░└┐░░░░░░░░░░░░░░░░░┌┘░██
██░░└┐░░░░░░░░░░░░░░░┌┘░░██
██░░┌┘▄▄▄▄▄░░░░░▄▄▄▄▄└┐░░██
██▌░│██████▌░░░▐██████│░▐██
███░│▐███▀▀░░▄░░▀▀███▌│░███
██▀─┘░░░░░░░▐█▌░░░░░░░└─▀██
██▄░░░▄▄▄▓░░▀█▀░░▓▄▄▄░░░▄██
████▄─┘██▌░░░░░░░▐██└─▄████
█████░░▐█─┬┬┬┬┬┬┬─█▌░░█████
████▌░░░▀┬┼┼┼┼┼┼┼┬▀░░░▐████
█████▄░░░└┴┴┴┴┴┴┴┘░░░▄█████
███████▄░░░░░░░░░░░▄███████
██████████▄▄▄▄▄▄▄██████████
███████████████████████████`
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
    else if(value === 'about'){
        const nwElement = document.createElement('div');
        nwElement.innerHTML = `Hi! I am <span class="name">Mayank Singh</span>, a 2nd-year student currently pursuing an undergraduate 
        degree in CSE from NIT Calicut. I define myself as more of a person who is interested in building things 
        instead of jotting down on paper all day.` 
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
    else if(value === 'skills'){
        const nwElement = document.createElement('div');
        nwElement.innerHTML = `Languages: C, Python, JavaScript | Web Development: HTML5, CSS3, , Vanilla JS 
        | Tools & Workflow: Git, GitHub, VS Code` 
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
    else if(value === 'contact'){
        const nwElement = document.createElement('ul');
        nwElement.innerHTML = `
        <li><span class="cmd">Email</span>: msmayanksingh27@gmail.com</li>
        <li><span class="cmd">Links</span>: 
        <a class="links" target="_blank" href="https://www.linkedin.com/in/mayank-singh-a9277837b?utm_source=share_via&utm_content=profile&utm_medium=member_android">Linkedin</a>
        <a class="links" target="_blank" href="https://github.com/Ms-mayanksingh">Github</a></li>
        ` 
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
    else if(value === 'projects'){
        const nwElement = document.createElement('div');
        nwElement.innerHTML = `Projects are currently <span class="name">under development</span>. Please check back later.` 
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
    else if(value === 'experience'){
        const nwElement = document.createElement('ul');
        nwElement.innerHTML = `
        <li><span class="name">Changemaker: AI for Good Hackathon — 10-Member Team</span> My very first hackathon. 
        We cleared the idea submission stage and got the chance to build an MVP. Even though I vibe-coded mostly
        , getting thrown into the deep end was the exact kickstart I needed to get into development.</li>
        <li><span class="name">Adobe University Hackathon — 3-Member Team</span> Cleared the online assessment 
        round alongside two teammates.</li>
        <li><span class="name">Gridlock Hackathon 2.0 — 4-Member Team</span> Worked in a four-person team where 
        I picked up practical experience and learned a lot about Exploratory Data Analysis (EDA) and supervised 
        learning.</li>
        <li><span class="name">IEEE NITC Website — Web Development Contributor</span> Made a small contribution 
        to the web development of the IEEE NITC website. It gave me firsthand exposure to contributing to a 
        project beyond solo practice.</li>
        <span class="links">---Beyond Coding I am also a designer---</span>` 
        nwElement.classList.add('output');
        nwElement.style.removeProperty('display');
        cmdB.append(nwElement);
    }
    else if(value === 'auto'){
        const inp = ['about','skills','projects','experience','contact']
        for (const i of inp){
            run(i);
        }
    }
    else{
        const nwElement = document.createElement('div');
        nwElement.innerHTML = `Command not found. Type <span class="name">help</span> to see the list of available commands.` 
        nwElement.classList.add('output');
        cmdB.append(nwElement);
    }
}

let value = '';
const cmdB = document.querySelector('.js-cmdBody');
cmdB.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') {
        value = e.target.value;
        run(value);
        NewLine();
    }     
})



