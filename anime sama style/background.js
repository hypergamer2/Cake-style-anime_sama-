let background_img = "https://i.ibb.co/Sv6kc47/background.png";


const newStyle = `

    body {
        background-color: #000411 !important;
        background-size: cover !important;
        background-repeat: no-repeat !important;
        background-attachment: fixed !important;
        opacity: 100% !important;
    }

    #sousBlocRight, 
    #sousBlocLeft {
        visibility: hidden !important;
    }

    #customPopup {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #111;
        color: white;
        padding: 20px;
        border: 2px solid #fff;
        z-index: 9999;
        display: none;
        flex-direction: column;
        gap: 10px;
        border-radius: 8px;
        min-width: 200px;
    }

    #customPopup .popup-button {
        padding: 10px;
        background-color: #222;
        color: white;
        border: 1px solid white;
        cursor: pointer;
        border-radius: 5px;
    }

    #customPopup .popup-button:hover {
        background-color: #444;
    }

    #customPopup .close-btn {
        position: absolute;
        top: 5px;
        right: 10px;
        background: none;
        color: white;
        border: none;
        font-size: 18px;
        cursor: pointer;
    }
`;

function injectStyle() {
    const style = document.createElement('style');
    style.textContent = newStyle;
    document.head.appendChild(style);
}

function updateBackground(url) {
    background_img = url;
    document.body.style.backgroundImage = `url(${background_img})`;
}

function createPopup() {
    const popup = document.createElement('div');
    popup.id = 'customPopup';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-btn';
    closeBtn.textContent = '✖';
    closeBtn.onclick = () => popup.style.display = 'none';
    popup.appendChild(closeBtn);

    const button1 = document.createElement('button');
    button1.className = 'popup-button';
    button1.textContent = 'Background 1';
    button1.onclick = () => updateBackground("https://i.ibb.co/Sv6kc47/background.png");

    const button2 = document.createElement('button');
    button2.className = 'popup-button';
    button2.textContent = 'Background 2';
    button2.onclick = () => updateBackground("Null");

    const button3 = document.createElement('button');
    button3.className = 'popup-button';
    button3.textContent = 'Background 3';
    button3.onclick = () => updateBackground("Null");

    const button4 = document.createElement('button');
    button4.className = 'popup-button';
    button4.textContent = 'Background 4';
    button4.onclick = () => updateBackground("https://i.ibb.co/xqDJ0Y0X/wp9210476.webp");

    popup.appendChild(button1);
    popup.appendChild(button2);
    popup.appendChild(button3);
    popup.appendChild(button4);

    document.body.appendChild(popup);
}

function showPopup() {
    const popup = document.getElementById('customPopup');
    if (popup) popup.style.display = 'flex';
}

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        showPopup();
    }
});

injectStyle();
createPopup();
updateBackground(background_img); // appliquer le fond initial
