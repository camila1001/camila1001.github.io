const fecha = document.querySelector('#fecha');
const lista = document.querySelector('#lista');
const input = document.querySelector('#input');
const btnEnter = document.querySelector('#btn-enter');
const check = 'fa-check-circle';
const uncheck = 'fa-circle';
const lineThrough = 'line-through';
let id = 0

const FECHA = new Date ()
fecha.innerHTML = FECHA.toLocaleDateString('es-PE',{weekday: 'long', month: 'short', day:'numeric'})


function addtarea (tareas ,id ,realizado , eliminado) {

    if(eliminado == true){
        return;
    }




    const REALIZADO = realizado ?check:uncheck
    const LINE = realizado ?lineThrough :''



const elemento = `
                    <li>
                    <i class="far ${REALIZADO}" data="realizado" id="${id}"></i>
                    <p class="text ${LINE}">${tareas}</p>
                    <i class="fas fa-trash de" data="eliminado" id="${id}"></i>
                    </li>
                    `
    lista.insertAdjacentHTML("beforeend",elemento)

}

function tareaRealizada(element) {
    element.classList.toggle(check)
    element.classList.toggle(uncheck)
    element.parentNode.querySelector('.text').classList.toggle(lineThrough)
}


function tareaEliminada(element){
    element.parentNode.parentNode.removeChild(element.parentNode)
    LIST[element.id].eliminado = true
    console.log(LIST)
}




btnEnter.addEventListener('click', ()=> {
    const tareas = input.value

    if(tareas) {
        addtarea(tareas,id ,false ,false)
    }

    input.value='' ;
    id++ 
})


document.addEventListener('keyup', function(event){
    if(event.key =='Enter') {
        const tareas = input.value 
        if(tareas) {
            addtarea(tareas,id,false,false)
        }
        input.value=''
        id++
    }
})


lista.addEventListener('click',function(event){
    const element = event.target 
    const elementData = element.attributes.data.value
    console.log(elementData)
    
    if(elementData == 'realizado') {
        tareaRealizada(element)
    }
    else if(elementData == 'eliminado') {
        tareaEliminada(element)
        console.log("elimnado")
    }
    localStorage.setItem('TODO',JSON.stringify(LIST))
})