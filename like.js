let btn = document.getElementById("btn");
let like = document.getElementById("like");
let output = document.getElementById("output");

like = 0;


btn.addEventListener("click", () => {
    if (like == 0) {
        like++;
        output.innerHTML = `<h2>Likes : ${like}</h2>`;
        // console.log(like);
        btn.innerText = 'Dislike';
    }
    else if (like == 1) {
        like--;
        output.innerHTML = `<h2>Likes : ${like}</h2>`;
        // console.log(like);
        btn.innerText = 'like';
    }

})
