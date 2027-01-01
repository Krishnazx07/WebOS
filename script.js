 function TimeUpdate() {
                var Time = new Date().toLocaleString();
                var TimeText = document.querySelector("#TimeEle");
                TimeText.innerHTML = Time;
                }

                setInterval(TimeUpdate, 1000);
        
ElementDrag(document.getElementById("welcome"));
function ElementDrag(element) {
    var Xinitial = 0;
    var Yinitial = 0;
    var Xcurrent = 0;
    var Ycurrent = 0;
    if (document.getElementById(element.id + "header")) {
        document.getElementById(element.id + "header").onmousedown = startDragging;
    } else {element.onmousedown = startDragging;}

    function startDragging(e) {
        e = e || window.event;
        e.preventDefault();
        Xinitial = e.clientX;
        Yinitial = e.clientY;
        document.onmouseup = stopDragging;
        document.onmousemove = dragElement;
    }

    function dragElement(e) {
        e = e || window.event;
        e.preventDefault();
        Xcurrent = Xinitial - e.clientX;
        Ycurrent = Yinitial - e.clientY;
        Xinitial = e.clientX;
        Yinitial = e.clientY;
        element.style.top = (element.offsetTop - Ycurrent) + "px";
        element.style.left = (element.offsetLeft - Xcurrent) + "px";
    }

    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }

}

var welcomeScreen = document.querySelector("#welcome");
function closeWindow(element) {
    element.style.display = "none";
}

function openWindow(element) {
    element.style.display = "flex";
}

var welcomeClose = document.querySelector("#welcomeclose");
var welcomeOpen = document.querySelector("#welcomeopen");
var kotesOpen = document.querySelector("#kotesopen");

welcomeClose.addEventListener("click", function() {
    closeWindow(welcomeScreen);
});

welcomeOpen.addEventListener("click", function() {
    openWindow(welcomeScreen);
});

kotesOpen.addEventListener("click", function() {
    openWindow(welcomeScreen);
});

var selectedApp = undefined;
function selectedApp(element) {
    element.classList.add("icon1");
    selectedApp = element
}

function deselectApp(element) {
    element.classList.remove(icon1);
    selectedApp = undefined;
}

function tapIcon(element) {
    if (element.classList.contains("icon1")) {
        deselectApp(element);
        openWindow(Window)
    } else {
        selectedApp(element);
    }
}