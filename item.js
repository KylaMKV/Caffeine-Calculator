let START = 0.0;
let END = 0.0;
let TIME = Math.floor(Date.now()/1000/60/60)
let AMNT = 0;
// This bullshit that gets the current time in hours of the current day, took me 3 hours to figure out.
// This fucking bullshit took 3 hours, and it's the shittiest possible way to do it.
// Fuck me


setInterval(() => {
    let time_in_hours = (new Date() - new Date(new Date().toLocaleString().split(", ")[0] + ", 12:00 AM"))/1000/60/60

    // console.log(END)
    let startend_diff = END;
    
    let time = time_in_hours - startend_diff;

    let mg_remaining = AMNT * (0.5 **(time/5 ) )
    console.log(mg_remaining, AMNT, time)

    document.getElementById("mg").innerHTML = Math.round(mg_remaining*100)/100



}, 1000)


addEventListener("message", evnt => {
    const data = evnt.data
    document.getElementById("name").innerHTML = data.item_name;

    // const start = data.time_start.split(":")
    // START = parseFloat(start[0] + (start[1]/60))

    const end = data.time_end.split(":")
    END = parseFloat(end[0]) + parseFloat(end[1]/60)
    console.log(END, end)
    AMNT = data.caff_amount
})
