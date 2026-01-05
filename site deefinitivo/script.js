function sendMessage() {
    const name = document.getElementById("username").value;
    const message = document.getElementById("messageInput").value;
    const messagesDiv = document.getElementById("messages");

    if (name === "" || message === "") return;

    const msg = document.createElement("p");
    msg.innerHTML = `<strong>${name}:</strong> ${message}`;
    messagesDiv.appendChild(msg);

    document.getElementById("messageInput").value = "";
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
