console.log("popup.js loaded");

const statusE1 = document.querySelector("#status");

async function send(action) {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    return await chrome.tabs.sendMessage(tab.id, {action});
}

document.querySelector("#recordBtn").addEventListener("click", async () =>{
    await send("start");
    statusE1.textContent = "Recording....scroll the chat!";
});

document.querySelector("#stopBtn").addEventListener("click", async ()=>{
    const res = await send("stop");
    statusE1.textContent = `Stopped - ${res.count} messages`;
})