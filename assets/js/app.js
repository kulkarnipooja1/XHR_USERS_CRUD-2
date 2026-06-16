
const cl = console.log
const spinner = document.getElementById('spinner')

const BASE_URL = `https://jsonplaceholder.typicode.com`
const USER_URL = `${BASE_URL}/users`

const userForm = document.getElementById('userForm')
const userContainer = document.getElementById('userContainer')

const nameControl = document.getElementById('name')
const usernameControl = document.getElementById('username')
const emailControl = document.getElementById('email')
const phoneControl = document.getElementById('phone')
const websiteControl = document.getElementById('website')
const companyControl = document.getElementById('company')

const addUserBtn = document.getElementById('addUserBtn')
const updateUserBtn = document.getElementById('updateUserBtn')

userContainer


function snackbar(msg, icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}


function createUserCards(arr){

    const userContainer = document.getElementById('userContainer')
    let result = ''
    arr.forEach(user => {

        result += `
        <div class="col-md-4 mb-3" id="${user.id}">
            <div class="card h-100">

                <div class="card-header">
                    <h4>${user.name}</h4>
                </div>

                <div class="card-body">
                    <p><strong>Username :</strong> ${user.username}</p>
                    <p><strong>Email :</strong> ${user.email}</p>
                    <p><strong>Phone :</strong> ${user.phone}</p>
                    <p><strong>Website :</strong> ${user.website}</p>
                    <p><strong>Company :</strong> ${user.company.name}</p>
                </div>

                <div class="card-footer d-flex justify-content-between">

                    <button
                        onclick="onEdit(this)"
                        class="btn btn-sm btn-primary">
                        Edit
                    </button>

                    <button
                        onclick="onRemove(this)"
                        class="btn btn-sm btn-danger">
                        Remove
                    </button>

                </div>
            </div>
        </div>
        `
    })
    userContainer.innerHTML = result
}



function fetchUsers(){

    let xhr = new XMLHttpRequest()
    xhr.open('GET', USER_URL, true)
    xhr.send(null)
    xhr.onload = function(){

        if(xhr.status >= 200 && xhr.status <= 299){

            let data = JSON.parse(xhr.response)

            createUserCards(data.reverse())

        }else{
            snackbar('Something went wrong', 'error')
        }
    }
}

fetchUsers()

function onUserSubmit(eve){
    eve.preventDefault()

    let USER_OBJ = {
        name : nameControl.value,
        username : usernameControl.value,
        email : emailControl.value,
        phone : phoneControl.value,
        website : websiteControl.value,
        company : {
            name : companyControl.value
        }
    }

    let xhr = new XMLHttpRequest()
    xhr.open('POST', USER_URL)
    xhr.send(JSON.stringify(USER_OBJ))
    xhr.onload = function(){

        if(xhr.status >= 200 && xhr.status <= 299){

            let res = JSON.parse(xhr.response)
            userForm.reset()
            snackbar('User Added Successfully !!!', 'success')

            let col = document.createElement('div')
            col.className = 'col-md-4 mb-3'
            col.id = res.id

            col.innerHTML = `
            <div class="card h-100">

                <div class="card-header">
                    <h4>${USER_OBJ.name}</h4>
                </div>

                <div class="card-body">
                    <p><strong>Username :</strong> ${USER_OBJ.username}</p>
                    <p><strong>Email :</strong> ${USER_OBJ.email}</p>
                    <p><strong>Phone :</strong> ${USER_OBJ.phone}</p>
                    <p><strong>Website :</strong> ${USER_OBJ.website}</p>
                    <p><strong>Company :</strong> ${USER_OBJ.company.name}</p>
                </div>

                <div class="card-footer d-flex justify-content-between">

                    <button
                        onclick="onEdit(this)"
                        class="btn btn-sm btn-primary">
                        Edit
                    </button>

                    <button
                        onclick="onRemove(this)"
                        class="btn btn-sm btn-danger">
                        Remove
                    </button>

                </div>
            </div>`

            const userContainer = document.getElementById('userContainer')
            userContainer.prepend(col)

        }else{
            snackbar('Something went wrong', 'error')
        }
    }
}



function onEdit(ele){

    selectedCard = ele.closest('.col-md-4')
    let EDIT_ID = selectedCard.id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_URL = `${USER_URL}/${EDIT_ID}`
	
    let xhr = new XMLHttpRequest()
    xhr.open('GET', EDIT_URL)
    xhr.send(null)
    xhr.onload = function(){

        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)

            nameControl.value = res.name
            usernameControl.value = res.username
            emailControl.value = res.email
            phoneControl.value = res.phone
            websiteControl.value = res.website
            companyControl.value = res.company.name
			
			addUserBtn.classList.add('d-none')
            updateUserBtn.classList.remove('d-none')
			
			userForm.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
    }
}

function onUserUpdate(){

    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATE_URL = `${USER_URL}/${UPDATE_ID}`

    let UPDATE_OBJ = {
        name : nameControl.value,
        username : usernameControl.value,
        email : emailControl.value,
        phone : phoneControl.value,
        website : websiteControl.value,
        company : {
            name : companyControl.value
        },
        id : UPDATE_ID
    }
     
    
  
    let xhr = new XMLHttpRequest()
	 spinner.classList.add('d-none')
    xhr.open('PATCH', UPDATE_URL)
	xhr.setRequestHeader('Content-Type', 'application/json')
    xhr.send(JSON.stringify(UPDATE_OBJ))
    xhr.onload = function(){

        if(xhr.status >= 200 && xhr.status <= 299){

            let col = document.getElementById(UPDATE_ID)
            col.querySelector('.card-header h4').innerText = UPDATE_OBJ.name

            let pTags = col.querySelectorAll('.card-body p')
            pTags[0].innerHTML =`<strong>Username :</strong> ${UPDATE_OBJ.username}`
            pTags[1].innerHTML =`<strong>Email :</strong> ${UPDATE_OBJ.email}`
            pTags[2].innerHTML =`<strong>Phone :</strong> ${UPDATE_OBJ.phone}`
            pTags[3].innerHTML =`<strong>Website :</strong> ${UPDATE_OBJ.website}`
            pTags[4].innerHTML =`<strong>Company :</strong> ${UPDATE_OBJ.company.name}`



               updateUserBtn.classList.add('d-none')
			   addUserBtn.classList.remove('d-none')
              userForm.reset()

            snackbar('User Updated Successfully !!!', 'success')
			
			setTimeout(() => {
             
			  selectedCard.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
           });

           }, 500);
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}



function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id

    Swal.fire({
        title : 'Are you sure?',
        text : 'Do you want to remove this user?',
        icon : 'warning',
        showCancelButton : true,
        confirmButtonText : 'Yes, Remove',
        cancelButtonText : 'Cancel'
    })

    .then(result => {

        if(result.isConfirmed){
            spinner.classList.remove('d-none')
            let REMOVE_URL = `${USER_URL}/${REMOVE_ID}`

            let xhr = new XMLHttpRequest()
            xhr.open('DELETE', REMOVE_URL)
            xhr.send()
            xhr.onload = function(){

                if(xhr.status >= 200 && xhr.status <= 299){

                    ele.closest('.col-md-4').remove()
                    snackbar('User Removed Successfully !!!','success')
                }else{
                    snackbar('Something went wrong', 'error')
                }
                spinner.classList.add('d-none')
            }
			
            xhr.onerror = function(){
                spinner.classList.add('d-none')
                snackbar('Something went wrong', 'error')
            }
        }
    })
}

userForm.addEventListener('submit', onUserSubmit)
updateUserBtn.addEventListener('click', onUserUpdate)



