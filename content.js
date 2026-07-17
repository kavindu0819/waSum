console.log("🟢 waSum content script loaded!");

var box = null;
var recorded = new Map();
var observer = null;

function grab(){
    document.querySelectorAll("[data-pre-plain-text]").forEach(n =>{
        var meta = n.getAttribute("data-pre-plain-text");
        var text = n.querySelector(".selectable-text")?.innerText || "";
        recorded.set(meta + "|" + text, {meta, text});
    });
}

function startRecording() {
    box = document.querySelector('[data-testid="conversation-panel-messages"]');
    recorded.clear();
    grab();
    observer = new MutationObserver(grab);
    observer.observe(box, {childList:true, subtree:true});
    console.log("🔴 RECORDING — scroll around now!");
    box.style.border = "5px solid red";
}

function stopRecording(){
    observer.disconnect();
    box.style.border = "";
    console.log("⏹️ STOPPED — recorded", recorded.size, "messages");
    console.table([...recorded.values()]);
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) =>{
    if(msg.action === "start"){
        startRecording();
        sendResponse({ok: true});
    }
    if(msg.action === "stop"){
        stopRecording();
        sendResponse({ok: true, count: recorded.size});
    }
});