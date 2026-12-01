
let count = Number(localStorage.getItem("azkar4Count")) || 0;
document.getElementById("h1").innerText = count;
function increment() {
    count = count + 1
    document.getElementById("h1").innerText = count;

    localStorage.setItem("azkar4Count", 0);

    if (count >= 100) {
        document.getElementById("doneMsg").innerText = "تم بفضل الله";
        document.getElementById("h1").style.color = "green";
        document.getElementById("doneMsg").style.color = "green";
        setTimeout(function () {
            count = 0;
            localStorage.setItem("azkar4", 0);
            document.getElementById("h1").innerText = count;
            document.getElementById("h1").style.color = "black";
            document.getElementById("doneMsg").innerText = " ";
        }, 2000);
    } else {
        localStorage.setItem("azkar4Count", count);
    }
}

