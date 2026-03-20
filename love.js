const submit = document.getElementById("submit");

let s1,s2;

submit.onclick = function(){
    s1 = document.getElementById("name1").value;
    s2 = document.getElementById("name2").value;

    let ans = main(s1,s2);

    let emoji;

    if(ans >= 90) emoji = '🥳🥳';
    else if(ans < 90 && ans >= 50) emoji = '😓😓'
    else emoji = '😭😭'

    document.getElementById("result").innerHTML = `Your FLAMES-based love matching with <b>${s2}</b> is <br/><h1>${ans}%</h1>`;
    document.getElementById("exp").innerHTML = `<h1>${emoji}</h1>`;
}

function func(cur){
    if(cur.length == 2) return (cur[0]*10 + cur[1]);

    let temp = [];
    let n = cur.length;

    for(let i = 0;i < (Math.floor((n + 1) / 2));i++){
        if(n % 2 == 0){
            temp.push(cur[i] + cur[n - i - 1]);
        }else {
            if(i == Math.floor((n + 1)/2) - 1){
                temp.push(cur[i]);
            }else temp.push(cur[i] + cur[n - i - 1]);
        }
    }

    return func(temp);
}

function main(s1,s2){
    let mp = new Map();

    for(let ch of s1) {
        mp.set(ch, (mp.get(ch) || 0) + 1);
    }
    for(let ch of s2){
        mp.set(ch, (mp.get(ch) || 0) + 1);
    }

    let first = [];
    let visited = new Map();

    for(let ch of s1){
        if(!visited.get(ch)){
            visited.set(ch,true);
            first.push(mp.get(ch));
        }
    }

    for(let ch of s2){
        if(!visited.get(ch)){
            visited.set(ch,true);
            first.push(mp.get(ch));
        }
    }

    let ans = func(first);
    return ans;
    
}