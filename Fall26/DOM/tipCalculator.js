document.getElementById("fifteenpercent").onclick=computeTip;
document.getElementById("twentypercent").onclick=computeTip;
document.getElementById("twentyfivepercent").onclick=computeTip;

function computeTip(){
    let subtotal = parseFloat(document.getElementById("subtottal").value);
    let tipPercent = parseInt(this.innerContent);
    let total = (subtotal * tipPercent / 100)+ subtotal;
    document.getElementById("total").textContent = `Total: ${total}`;

    //Show it in the span
}