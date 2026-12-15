function NewLine(){
    const nwElement = document.createElement('div');
    nwElement.innerHTML = `<span class="js-root root">msmayank@portfolio:~$</span> <input type="text" class="js-input input">`;
    document.body.append(nwElement);
    nwElement.querySelector('.js-input').focus();
}

let value = '';
const input = document.querySelector('.js-input');
document.body.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') {
        value = input.value;
        NewLine();
    }     
})



