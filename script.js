function generateQRcode() {
    const text = document.getElementById("text").value.trim();
    const qrCodeContainer = document.getElementById("qrcode");

    qrCodeContainer.innerHTML = "";

    if (!text) {
        qrCodeContainer.innerHTML = "<p class='message'>Please enter text or a URL first.</p>";
        return;
    }

    new QRCode(qrCodeContainer, {
        text: text,
        width: 180,
        height: 180,
        colorDark: "#0f172a",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
}

document.getElementById("text").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        generateQRcode();
    }
});
