const menu = documentQuerySelector('.menu');
const navMenu = documentQuerySelector('.nav-menu');

menu.addEventListener('click',()=>{
    menu.classList.toggle('ativo');
    navMenu.classList.toggle('ativo');
})