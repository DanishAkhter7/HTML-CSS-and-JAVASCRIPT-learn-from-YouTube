let heloBtn = document.querySelector('button');
heloBtn.addEventListener('click',inputMsg);

function inputMsg(){
    let name = prompt('Enter Name of Student: ');
    heloBtn.textContent = 'Roll No: 5: '+name;
}
