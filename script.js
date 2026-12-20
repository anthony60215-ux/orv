
// ============================
// 星流互動系統
// ============================


// 首頁選擇

function choose(answer){


    let result = document.getElementById("answer");


    if(answer === "相信故事"){


        result.innerHTML =
        `
        <br>
        【星流回應】

        <br><br>

        你選擇相信既定的命運。

        <br>

        劇情同步率提升。

        <br><br>

        獲得稱號：

        <strong>忠實的讀者</strong>
        `;


        localStorage.setItem(
            "choice",
            "相信故事"
        );


    }


    else{


        result.innerHTML =
        `
        <br>
        【星流回應】

        <br><br>

        你選擇改變原本的故事。

        <br>

        未知的可能性正在增加。

        <br><br>

        獲得稱號：

        <strong>命運改寫者</strong>
        `;


        localStorage.setItem(
            "choice",
            "改變故事"
        );


    }



}



// ============================
// 使用者名稱系統
// 給之後登入頁使用
// ============================


function saveName(){


    let name =
    document.getElementById("username").value;



    if(name.trim()===""){


        alert("請輸入名字");


        return;


    }



    localStorage.setItem(
        "userName",
        name
    );



    alert(
        "化身建立完成：" + name
    );



    location.href="story.html";


}



// ============================
// 顯示玩家名字
// ============================


function showName(){


    let name =
    localStorage.getItem(
        "userName"
    );



    let box =
    document.getElementById(
        "playerName"
    );



    if(name && box){


        box.innerHTML =
        `
        觀測者：

        <span>
        ${name}
        </span>

        `;


    }



}



// ============================
// 頁面載入
// ============================


window.onload=function(){


    showName();



};

