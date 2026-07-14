const user_input = document.querySelector('.container input');
const sub_btn = document.querySelector('.container #submit');
const del_btn = document.querySelector('.container #delete');
const show_result_area = document.querySelector('.container #demo');


const users = [];

sub_btn.onclick = function() {
    if (user_input.value != "") {
        users.push( user_input.value );
        show_result_area.innerText = users;
        user_input.value = "";
    } else {
        alert('field is empty!!');
    }
}

del_btn.onclick = function() {
    if (users.length < 1) {
        alert('you don\'t have values added to delete them');
    } else {
        users.pop();
        show_result_area.innerText = users;
    }
}