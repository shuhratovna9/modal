let mod = document.getElementById('mod')
let btn = document.getElementById('btn')
let modal = document.querySelector('.modal')
let back = document.querySelector('.back')

function diab(){
    modal.classList.remove('hidden')
    back.classList.remove('hidden')
}

function abstle(){
    modal.classList.add('hidden')
    back.classList.add('hidden')
}


function esstle(){
    modal.classList.add('hidden')
    back.classList.add('hidden')
}



function stled(){
    modal.classList.add('hidden')
    back.classList.add('hidden')
}


mod.addEventListener('click', ()=>{
    diab()
})


btn.addEventListener('click', ()=>{
 abstle()
})

document.addEventListener('keydown', (event)=>{
    if(event.key == 'Escape')

      esstle()
})

back.addEventListener('click', ()=>{
   stled()
})


