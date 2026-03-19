let shower = document.getElementById("shower");
let shower2 = document.getElementById("shower2");
let shower3 = document.getElementById("shower3");

shower.onclick = function () {
    shower.textContent = "v"
    let main2 = document.getElementsByClassName("main2")[0];

    if (main2.style.display === "none") {
        shower.textContent = "^";
        main2.style.display = "block";
    } else {
        main2.style.display = "none";
    }
};

shower2.onclick = function () {
    shower2.textContent = "v"
    let main3 = document.getElementsByClassName("main3")[0];

    if (main3.style.display === "none") {
        shower2.textContent = "^";
        main3.style.display = "block";
    } else {
        main3.style.display = "none";
    }
};

shower3.onclick = function () {
    shower3.textContent = "v"
    let main4 = document.getElementsByClassName("main4")[0];

    if (main4.style.display === "none") {
        shower3.textContent = "^";
        main4.style.display = "block";
    } else {
        main4.style.display = "none";
    }
};
