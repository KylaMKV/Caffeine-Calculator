function finish() {
    top.postMessage({
        "time_end": document.getElementById("timeend").value,
        // "time_start": document.getElementById("timestart").value,
        "caff_amount": Number.parseInt(document.getElementById("customamount").value),
        "item_name": document.getElementById("drinkselect").value.split(" (")[0]
    }, "*")
    
}

function itemchanged() {
    drink = document.getElementById("drinkselect").value;

    const customamount = document.getElementById("customamount");

    if (drink == "custom") {
        customamount.removeAttribute("disabled");
        customamount.value = "";
    } else {
        customamount.setAttribute("disabled", "");

        // name (caffeine amount)
        let caffeineamnt = drink.split("(")[1].split(")")[0];
        customamount.value = caffeineamnt;
    }
}

async function load_drinks() {
    let req = await fetch("drinks.json");
    const data = await req.json()
    for(const drink of Object.keys(data)) {
        const opt = document.createElement("option");
        opt.value = drink + ` (${data[drink]})`
        opt.innerHTML = drink + ` (${data[drink]}mg)`
        document.getElementById("drinkselect").append(opt)
    }
}
load_drinks()
