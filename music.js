// ==========================
// ORV 星流背景音樂系統
// 多頁續播版本
// ==========================


let bgMusic = new Audio("music.mp3");



bgMusic.loop = true;

bgMusic.volume = 0.3;



// 讀取播放時間

let savedTime = localStorage.getItem("musicTime");

if(savedTime){

    bgMusic.currentTime = Number(savedTime);

}





// 儲存播放位置

setInterval(()=>{


    if(!bgMusic.paused){

        localStorage.setItem(
            "musicTime",
            bgMusic.currentTime
        );

    }


},1000);






// ==========================
// 開始播放
// ==========================

function startMusic(){


    bgMusic.play()


    .then(()=>{


        localStorage.setItem(
            "musicPlaying",
            "true"
        );


        console.log(
        "星流音樂播放"
        );


    })

    .catch(error=>{


        console.log(
        "播放失敗",
        error
        );


    });


}








// ==========================
// 暫停
// ==========================

function pauseMusic(){


    bgMusic.pause();


    localStorage.setItem(
        "musicPlaying",
        "false"
    );


}







// ==========================
// 靜音
// ==========================

function muteMusic(){


    bgMusic.muted=true;


}







// ==========================
// 解除靜音
// ==========================

function unMuteMusic(){


    bgMusic.muted=false;


}






// ==========================
// 自動恢復播放
// ==========================


window.addEventListener(
"load",
()=>{


let playing =
localStorage.getItem(
"musicPlaying"
);



if(playing==="true"){


    bgMusic.play()
    .catch(()=>{});


}



});