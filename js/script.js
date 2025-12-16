let toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', function (){
    document.body.classList.toggle('dark-mode');
    toggleBtn.innerHTML = document.body.classList.contains('dark-mode') ?
        `  <i class="fa-solid fa-sun text-warning fs-3 mx-3 "></i>`:
        ` <i class="fa-solid fa-moon text-warning fs-3 mx-3 "></i> `
});
// validation
let form = document.getElementById('formContact');
let box = document.getElementById('alertMassege');
form.addEventListener('submit',function(e){
    e.preventDefault();
    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let message = document.getElementById('message').value;

    if (name === '' || email === '' || message==='') {
        box.innerHTML =`<div class="alert alert-danger alert-dismissible fade show" role="alert">
        please fill all fields
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
return;
    }
if(email.indexOf('@')=== -1 || email.indexOf('.')=== -1){
        box.innerHTML =`<div class="alert alert-danger alert-dismissible fade show" role="alert">
        please enter vaild email
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
return;
}
box.innerHTML =`<div class="alert alert-success alert-dismissible fade show" role="alert">
        Form Sumbitted Successfuly!
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
form.reset();
})