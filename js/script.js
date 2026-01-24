
let todoInput = document.getElementById('todo-input')
let todoDate = document.getElementById('todo-date')
let todoButton = document.getElementById('todo-button')

let liList = []


todoButton.addEventListener('click', (e) => {
    if (todoInput.value === '' || todoDate.value === '') {
        alert('task or date is empty')
        e.preventDefault()
        return
    }
    let mixedDate = todoDate.value.split('-')
    let realDate = `${mixedDate[2]}/${mixedDate[1]}/${mixedDate[0]}`
    console.log(`${realDate} ${todoInput.value}`)

    addTodo(realDate, todoInput.value)
    e.preventDefault()
})

let todo

if (localStorage.length == 0) {
    todo = []
} else {
    loadTodo()
}


function loadTodo() {

    let UlListTask = document.getElementById('list-task')
    UlListTask.innerHTML = ''


    let validTodo = []
    for (let x = 0; x < localStorage.length + 1; x++) {
        if (localStorage.getItem(`todo_${x}`) !== null) {
            validTodo.push(JSON.parse(localStorage.getItem(`todo_${x}`)))
        }
    }

    localStorage.clear()

    validTodo.forEach((data, index) => {
        localStorage.setItem(`todo_${index}`, JSON.stringify(data))
        console.log(validTodo)
    })


    for (let i = 0; i < localStorage.length; i++) {

        let retrievedData = JSON.parse(localStorage.getItem(`todo_${i}`))

        let date = retrievedData.theDate
        let task = retrievedData.theTask

        UlListTask.innerHTML += `
        <li class="todo">
        <input type="checkbox" id="todo_${i}" class="display-checked">
        <label for="todo_${i}" class="checklist-padding">
        <svg class="checklist" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="transparent"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
        </label>
        <label for="todo_${i}" class="date-padding">${date}</label>
        <label for="todo_${i}" class="todo-list">${task}</label>
        <label class="trashbin">
        <svg class="trashbin" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
        fill="#e3e3e3">
        <path class="trashbin" d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
        </svg>
        </label>
        </li>
        `

        if (document.querySelectorAll('li') != undefined) {
            liList = document.querySelectorAll('li')
            loadtrashbin()
        }

    }

    liList.forEach(li => {
        li.addEventListener('change', function (e) {
            let checkbox = this.querySelector('input')
            let checklist = this.querySelector('svg')
            console.log(checkbox.checked)
            if (checkbox.checked == true) {
                this.style.textDecoration = 'line-through'
                this.style.opacity = '0.6'
                checklist.classList.add('circle')
                checklist.style.color = 'black'
                checklist.style.fill = 'white'
                this.style.transition = '0.3s ease'
                checklist.style.transition = '0.3s ease'
            } else {
                this.style.textDecoration = 'none'
                this.style.opacity = '1'
                checklist.classList.remove('circle')
                checklist.style.fill = 'transparent'
                this.style.transition = '0.3s ease'
                checklist.style.transition = '0.3s ease'
            }
        })
    })

}


function addTodo(date, task) {
    let storedData = { theDate: date, theTask: task }

    let UlListTask = document.getElementById('list-task')
    UlListTask.innerHTML += `
    <li class="todo">
    <input type="checkbox" id="todo_${localStorage.length}" class="display-checked">
    <label for="todo_${localStorage.length}" class="checklist-padding">
    <svg class="checklist"  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="transparent"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
    </label>
    <label for="todo_${localStorage.length}" class="date-padding">${date}</label>
    <label for="todo_${localStorage.length}" class="todo-list">${task}</label>
    <label >
    <svg class="trashbin" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
    fill="#e3e3e3">
    <path class="trashbin" d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
    </svg>
    </label>
    </li>
    `

    console.log(liList)


    if (localStorage.length == 0) {
        localStorage.setItem('todo_0', JSON.stringify(storedData))
    } else {
        localStorage.setItem(`todo_${localStorage.length}`, JSON.stringify(storedData))
    }

    if (document.querySelectorAll('li') != undefined) {
        liList = document.querySelectorAll('li')
        loadtrashbin()
    }

    liList.forEach(li => {
        li.addEventListener('change', function (e) {
            let checkbox = this.querySelector('input')
            let checklist = this.querySelector('svg')
            console.log(checkbox.checked)
            if (checkbox.checked == true) {
                this.style.textDecoration = 'line-through'
                this.style.opacity = '0.6'
                checklist.classList.add('circle')
                checklist.style.color = 'black'
                checklist.style.fill = 'white'
                this.style.transition = '0.3s ease'
                checklist.style.transition = '0.3s ease'
            } else {
                this.style.textDecoration = 'none'
                this.style.opacity = '1'
                checklist.classList.remove('circle')
                checklist.style.fill = 'transparent'
                this.style.transition = '0.3s ease'
                checklist.style.transition = '0.3s ease'
            }
        })
    })
}

liList.forEach((li, index) => {
    li.addEventListener('change', function (e) {
        let checkbox = this.querySelector('input')
        let checklist = this.querySelector('svg')
        console.log(checkbox.checked)
        if (checkbox.checked == true) {
            this.style.textDecoration = 'line-through'
            this.style.opacity = '0.6'
            checklist.classList.add('circle')
            checklist.style.color = 'black'
            checklist.style.fill = 'white'
            this.style.transition = '0.3s ease'
            checklist.style.transition = '0.3s ease'

        } else {
            this.style.textDecoration = 'none'
            this.style.opacity = '1'
            checklist.classList.remove('circle')
            checklist.style.fill = 'transparent'
            this.style.transition = '0.3s ease'
            checklist.style.transition = '0.3s ease'
            
        }
    })
})

function loadtrashbin() {
    liList.forEach(li => {
        li.addEventListener('click', function (e) {
            let trashbin = this.querySelectorAll('.trashbin')
            let idList = this.querySelector('input')
            if (e.target.classList.contains('trashbin')) {
                this.remove()
                // console.log(idList.id)
                localStorage.removeItem(`${idList.id}`)
                loadTodo()
            }
        })
    })
}


let deleteAll = document.getElementById('delete-all')

deleteAll.addEventListener('click', (e) => {
    let confirmation = confirm('are you sure?')
    if (confirmation) {
        localStorage.clear()
        loadTodo()
    }
})

let filter = document.getElementById('filter')
let filterValue = document.getElementById('filter-value')

let condition = false
filter.addEventListener('click', (e) => {
    if (condition == false) {
        filterValue.textContent = 'NEWEST'
        console.log('berhasil')
        condition = true
        filterValue.style.opacity = '1'
        filterValue.style.transition = '1s ease'
        toNewest()
        setTimeout(() => {
            filterValue.style.opacity = '0'
            filterValue.style.transition = '1s ease'
        }, 3000);
    }
    else {
        filterValue.textContent = 'OLDEST'
        condition = false
        toOldest()
        filterValue.style.opacity = '1'
        filterValue.style.transition = '1s ease'
        setTimeout(() => {
            filterValue.style.opacity = '0'
            filterValue.style.transition = '1s ease'
        }, 3000);
    }
})


function toNewest() {
    let todoArray = []
    for (let i = 0; i < localStorage.length; i++) {

        if (localStorage.key(i).includes('todo_')) {
            todoArray.push(JSON.parse(localStorage.getItem(`todo_${i}`)))
        } else {
            continue
        }
    }

    let formattedArray = []
    for (let y = 0; y < localStorage.length; y++) {
        let localFormat = todoArray[y].theDate.split('/')
        let machineFormat = `${localFormat[2]}-${localFormat[1]}-${localFormat[0]}`
        formattedArray.push(machineFormat)
    }

    for (z = 0; z < localStorage.length; z++) {
        todoArray[z].theDate = formattedArray[z]
    }

    todoArray.sort((a, b) => {
        return new Date(b.theDate) - new Date(a.theDate)
    })

    for (let x = 0; x < localStorage.length; x++) {
        todoArray[x].theDate = todoArray[x].theDate.split('-').reverse().join('/')
        localStorage.setItem(`todo_${x}`, JSON.stringify(todoArray[x]))
    }

    document.getElementById('list-task').innerHTML = ''
    loadTodo()
}


function toOldest() {
    let todoArray = []
    for (let i = 0; i < localStorage.length; i++) {
        if (localStorage.key(i).includes('todo_')) {
            todoArray.push(JSON.parse(localStorage.getItem(`todo_${i}`)))
        } else {
            continue
        }
    }

    let formattedArray = []
    for (let y = 0; y < localStorage.length; y++) {
        console.log(todoArray)
        let localFormat = todoArray[y].theDate.split('/')
        let machineFormat = `${localFormat[2]}-${localFormat[1]}-${localFormat[0]}`
        formattedArray.push(machineFormat)
    }

    for (z = 0; z < localStorage.length; z++) {
        todoArray[z].theDate = formattedArray[z]
        console.log(todoArray[z].theDate)
    }

    todoArray.sort((a, b) => {
        return new Date(a.theDate) - new Date(b.theDate)
    })

    for (let x = 0; x < localStorage.length; x++) {
        todoArray[x].theDate = todoArray[x].theDate.split('-').reverse().join('/')
        localStorage.setItem(`todo_${x}`, JSON.stringify(todoArray[x]))
    }

    document.getElementById('list-task').innerHTML = ''
    loadTodo()
}