console.log("The script is Working...")

// Creating function that will generate seconds randomly from 1 to 7
let randomSec = {
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
}
function generateRandomSec() {
    let randomSecond = Math.floor(Math.random() * 7) + 1
    return randomSecond
}

// Now create text elements and then append them into container

let container = document.querySelector(".container")

let text1 = document.createElement("p")
text1.className = "text"
text1.innerText = "Initializing Hacking...."

let text2 = document.createElement("p")
text2.className = "text"
text2.innerText = "Reading your Files....."

let text3 = document.createElement("p")
text3.className = "text"
text3.innerText = "Password Files Detected...."

let text4 = document.createElement("p")
text4.className = "text"
text4.innerText = "Sending all passwords and personal files to server...."

let text5 = document.createElement("p")
text5.className = "text"
text5.innerText = "cleaning up....."

let array = [text1, text2, text3, text4, text5]

let blinkInterval = null;

function startBlinking(element) {
    let dots = "";
    const baseText = element.innerText.replace(/\.*$/, "");

    blinkInterval = setInterval(() => {
        dots = dots.length === 3 ? "" : dots + ".";
        element.innerText = baseText + dots;
    }, 400);
}

function stopBlinking() {
    if (blinkInterval) {
        clearInterval(blinkInterval);
        blinkInterval = null;
    }
}
array.forEach(el => el.dataset.base = el.innerText);

const observer = new MutationObserver(() => {
    stopBlinking();
    const last = container.lastElementChild;
    if (last) startBlinking(last);
});

observer.observe(container, { childList: true });

const autoScroll = new MutationObserver(() => {
    container.scrollTop = container.scrollHeight;
});

autoScroll.observe(container, { childList: true });



// Now function to delay and show texts 
const showText = async () => {

    for (let i = 0; i < array.length; i++) {
        await new Promise((resolve, reject) => {
            setTimeout(() => {
                container.append(array[i])
                resolve()
            }, generateRandomSec() * 1000)
        })
        
    }

    // await new Promise((resolve, reject) => {
    //     setTimeout(() => {
    //         container.append(text1)
    //         resolve()
    //     }, generateRandomSec() * 1000)
    // })

    // await new Promise((resolve, reject) => {
    //     setTimeout(() => {
    //         container.append(text2)
    //         resolve()
    //     }, generateRandomSec() * 1000)
    // })

    // await new Promise((resolve, reject) => {
    //     setTimeout(() => {
    //         container.append(text3)
    //         resolve()
    //     }, generateRandomSec() * 1000)
    // })

    // await new Promise((resolve, reject) => {
    //     setTimeout(() => {
    //         container.append(text4)
    //         resolve()
    //     }, generateRandomSec() * 1000)
    // })

    // await new Promise((resolve, reject) => {
    //     setTimeout(() => {
    //         container.append(text5)
    //         resolve()
    //     }, generateRandomSec() * 1000)
    // })

}

showText()