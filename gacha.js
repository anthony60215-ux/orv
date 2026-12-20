// =======================
// ORV 背後星召喚系統
// =======================


let coin = 100;


let pity = 0;



const characters = [


{
name:"隱密的謀略家",
rarity:"SSR",
type:"古夢的走狗"
},

{
name:"緊箍兒的囚犯",
rarity:"SSR",
type:"齊天大聖孫悟空"
},

{
name:"救贖的魔王",
rarity:"SR",
type:"傳說級存在"
},

{
name:"最晦暗的春日女王",
rarity:"SR",
type:"波瑟芬妮"
},

{
name:"富裕夤夜之父",
rarity:"SR",
type:"黑帝斯"
},

{
name:"刺瞎雙眼之人",
rarity:"SR",
type:"伊底帕斯"
},

{
name:"美酒與幻境之神",
rarity:"SR",
type:"戴歐尼修斯"
},

{
name:"正午日輪",
rarity:"SSR",
type:"蘇利耶"
},


{
name:"天界的書記官",
rarity:"SSR",
type:"梅塔特隆"
},


{
name:"深淵的黑炎龍",
rarity:"SSR",
type:"幻想種"
},


{
name:"惡魔般的火之審判者",
rarity:"SSR",
type:"烏列爾"
},


{
name:"禿頭義兵長",
rarity:"R",
type:"四溟大師"
},


{
name:"海上戰神",
rarity:"R",
type:"李舜臣"
}


];






function randomCard(){


let rate=Math.random();



pity++;



// 90抽保底SSR

if(pity>=90){

    pity=0;

    return getSSR();

}



// 機率


if(rate<0.05){

    pity=0;

    return getSSR();

}


else if(rate<0.35){

    return getSR();

}


else{

    return getR();

}



}






function getSSR(){

let list=characters.filter(
c=>c.rarity==="SSR"
);


return list[
Math.floor(Math.random()*list.length)
];


}



function getSR(){

let list=characters.filter(
c=>c.rarity==="SR"
);


return list[
Math.floor(Math.random()*list.length)
];


}




function getR(){

let list=characters.filter(
c=>c.rarity==="R"
);


return list[
Math.floor(Math.random()*list.length)
];


}








function showCard(card){


let result=document.getElementById(
"result"
);



result.innerHTML+=`


<div class="card ${card.rarity}">


<h2>

${card.rarity}

</h2>


<h3>

${card.name}

</h3>


<p>

${card.type}

</p>


</div>


`;



addHistory(card);


}







function drawOne(){


if(coin<10){

alert("星幣不足");

return;

}



coin-=10;

updateCoin();



document.getElementById(
"result"
).innerHTML="";


let card=randomCard();


showCard(card);



}







function drawTen(){


if(coin<100){

alert("星幣不足");

return;

}


coin-=100;


updateCoin();


document.getElementById(
"result"
).innerHTML="";



for(let i=0;i<10;i++){


showCard(
randomCard()
);


}



}








function updateCoin(){


document.getElementById(
"coin"
).innerHTML=coin;


}








function addHistory(card){


let history=document.getElementById(
"history"
);


if(history.innerHTML==="尚無紀錄"){

history.innerHTML="";

}



history.innerHTML+=`

<p>

${card.rarity}
｜
${card.name}

</p>

`;

}

// =======================
// 補充星幣
// =======================

function addCoin(){


    coin += 100;


    updateCoin();



    document.getElementById("result").innerHTML = `


    <div class="highlight star-message">


        <h2>
        星流回應
        </h2>


        <p>

        星流回應你的祈願，

        <br><br>

        獲得 100 星幣。

        </p>


    </div>


    `;


}