let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');
let roomImg = new Image();
let furnitureImg = new Image();
let posX = 50, posY = 50;
let dragging = false;

// Handle upload
document.getElementById('uploadForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const res = await fetch('/upload', { method: 'POST', body: formData });
    const data = await res.json();

    roomImg.src = data.imagePath;
    roomImg.onload = () => {
        canvas.width = roomImg.width;
        canvas.height = roomImg.height;
        ctx.drawImage(roomImg, 0, 0);
    }

    const furnitureList = document.getElementById('furnitureList');
    furnitureList.innerHTML = "<h3>Furniture Options:</h3>";
    data.items.forEach(item => {
        const btn = document.createElement('button');
        btn.textContent = `${item.name} - ₹${item.price}`;
        btn.onclick = () => {
            furnitureImg.src = item.image;
            furnitureImg.onload = draw;
        };
        furnitureList.appendChild(btn);
    });
});

// Drag & Drop
canvas.addEventListener('mousedown', e => { dragging = true; });
canvas.addEventListener('mouseup', e => { dragging = false; });
canvas.addEventListener('mousemove', e => {
    if(dragging){
        posX = e.offsetX - 100;
        posY = e.offsetY - 100;
        draw();
    }
});

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(roomImg,0,0,canvas.width,canvas.height);
    if(furnitureImg.src) ctx.drawImage(furnitureImg,posX,posY,200,200);
}

// Chatbot
async function sendMessage(){
    let msg = document.getElementById('userMessage').value;
    if(!msg) return;
    document.getElementById('chatBox').innerHTML += `<b>You:</b> ${msg}<br>`;
    const res = await fetch('/chat',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({message: msg})
    });
    const data = await res.json();
    document.getElementById('chatBox').innerHTML += `<b>Bot:</b> ${data.reply}<br>`;
    document.getElementById('userMessage').value = '';
}
