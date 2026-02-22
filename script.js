function generateQr(){
    
    let img = document.getElementById("qrImage");
    let text = document.getElementById("qrText");
    if(text.value === ""){
        alert("Please enter text");
        
        return;
    }
    img.src = "https://api.qrserver.com/v1/create-qr-code/?data=" + text.value;
    img.style.display = "block";
}
