function additem() {
    let cover = document.createElement("div");
    cover.setAttribute("id", "cover")
    
    let popup = document.createElement("iframe");
    popup.setAttribute("id", "popup");
    popup.src = "popup.html"
    cover.append(popup)

    document.body.prepend(cover)

    addEventListener("message", evnt => {
        console.log(evnt)
        let visual = document.createElement("iframe");
        visual.src = "item.html"
        visual.setAttribute("class", "items")
        document.getElementById("items").append(visual);
        visual.addEventListener("load", () => {
            visual.contentWindow.postMessage(evnt.data, "*")
            document.body.removeChild(cover)
        })

    })
}
