




let attempt=0;
function searchHotel () {
attempt++;
if(attempt===1){
    console.log(`The search attempt id ${attempt}`);     
    return {
        price:6000
    }
}
    return {
        price:3500
    }
}

 
function AgentLoop() { 
    let searchResult = searchHotel();
    if(searchResult.price > 5000){
        console.log("Too expensive , please show little less one",searchResult.price)
        searchResult = searchHotel()
    }
        console.log("Ohh it's seems fine to me",searchResult.price)
    

}

AgentLoop()
