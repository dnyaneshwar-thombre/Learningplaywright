let browser=["chrome","firefox","edge","safari","opera"];
console.log(browser);
console.log(browser.length);

browser.pop();//last element removed
console.log(browser);

 console.log("------------------------------");
//first element removed and stored in removed variable
let removed= browser.shift();
console.log(browser);
console.log(removed);

for(let i=0; i<browser.length; i++){
    console.log(browser[i]);
    if(browser[i]=="safari"){
        console.log("safari is found at index " +i);
    }
}