class gameStats{
    _success;
    _failure;

    constructor(){
        this._success = 0;
        this._failure = 0;
    }

    get success(){return this._success;}
    get failure(){return this._failure;}

    increment(result){
        if(result){
            this._success++;
        }
        else{
            this._failure++;
        }
    }
}

export const controller ={

    successScore : document.querySelector("#successScore"),
    failureScore : document.querySelector("#failureScore"),
    explanation : document.querySelector("#explanation"),
    towers : document.querySelector(".towers"),
    correctMessage : document.querySelector(".correctMessage"),
    wrongMessage : document.querySelector(".incorrectMessage"),
    towerSection : document.querySelector(".towerSection"),

    scoreManagement : new gameStats(),

    currentDifficulty : 0,

    defaultSetup(){
        this.scoreManagement = new gameStats();
        this.freshRound();
    },

    freshRound(){
        this.placeTowers();
        this.setForDifficulty();
        this.updateScore();
    },

    setForDifficulty(){
        if(this.currentDifficulty == 1){
        this.towers.style.display = "flex";
        this.towerSection.style.flexDirection = "row";
        this.towers.style.flexDirection = "row";
        this.towers.style.position = "static";
        }
        else if(this.currentDifficulty == 2){
        this.towers.style.display = "flex";
        this.towerSection.style.flexDirection = "column";
        this.towers.style.flexDirection = "column";
        this.towers.style.position = "static";
        }
        else if(this.currentDifficulty == 3){
        this.towers.style.display = "";
        this.towers.style.position = "absolute";
        this.towers.style.width = "100px";
        this.towers.style.height = "50px";
        }
    },

    setDifficultyOne(){    
        this.currentDifficulty = 1;
        this.explanation.textContent = "Explanation: Starting from the A marker, we count to the right, please select the SECOND tower from the A marker going towards the right";
        this.towers.style.display = "flex";
        this.towerSection.style.flexDirection = "row";
        this.towers.style.flexDirection = "row";
        this.towers.style.position = "static";
        this.defaultSetup();
    },

    setDifficultyTwo(){   
        this.currentDifficulty = 2;
        this.explanation.textContent = "Explanation: Starting from the A marker, we count from top to botton, please select the SECOND tower from the A marker going towards the bottom";
        this.towers.style.display = "flex";
        this.towerSection.style.flexDirection = "column";
        this.towers.style.flexDirection = "column";
        this.towers.style.position = "static";
        this.defaultSetup();
    },

    setDifficultyThree(){
        this.currentDifficulty = 3;
        this.explanation.textContent = "Explanation: Starting from the A marker, we count clockwise, please select the SECOND tower from the A marker going clockwise";
        this.towers.style.display = "";
        this.towers.style.position = "absolute";
        this.towers.style.width = "100px";
        this.towers.style.height = "100px";
        //this.towers.style.margin = "0 auto";
        //this.towers.style.transform = "translate (-50%, -90%)";

        this.defaultSetup();
    },

    placeTowers(){
        this.clearTowers();
        for(let i = 0; i<4;i++){
            let newTower = document.createElement("div");
            newTower.classList.add("tower");
            newTower.id = i+1;
            newTower.textContent = ".";
            this.towers.appendChild(newTower);
        }
        this.updateListeners();
        this.randomizeDistance();
    },

    updateScore(){
        this.successScore.textContent = this.scoreManagement.success;
        this.failureScore.textContent = this.scoreManagement.failure;
    },

    handleCircularPlacement(){
        let radius = 70;
        let mainHeight = this.towerSection.clientHeight;
        let theta = [Math.PI / 2, 2 * (Math.PI / 3), 3 * (Math.PI / 4),
             5 * (Math.PI / 6), Math.PI, 7 * (Math.PI / 6), 5 * (Math.PI / 4), 4 * (Math.PI / 3), 3 * (Math.PI / 2),
              5 * (Math.PI / 3), 7 * (Math.PI / 4), 11 * (Math.PI / 6), 0, Math.PI / 6, Math.PI / 4, Math.PI / 3 ];
        let towerList = document.getElementsByClassName("tower");
        let lastUsed = 0
        for(let i =0; i<towerList.length; i++){
            let randomTheta = Math.floor(Math.random() * ((lastUsed+3)- lastUsed+1)+ lastUsed);
            while(randomTheta<=lastUsed){
                randomTheta = Math.floor(Math.random() * ((lastUsed+3)- lastUsed+1)+ lastUsed);
            }
            console.log(randomTheta);
            lastUsed = randomTheta+1;
            towerList[i].posx = Math.round(radius * (Math.cos(theta[randomTheta])))+"px";
            towerList[i].posy = Math.round(radius * (Math.sin(theta[randomTheta]))) + "px";
            towerList[i].style.position = "absolute";
            towerList[i].style.top = ((mainHeight/1.5) - parseInt(towerList[i].posy.slice(0, -2))) + 'px';
            towerList[i].style.left = ((mainHeight / 9) - parseInt(towerList[i].posx.slice(0, -2))) + 'px';
        }
        console.log("RESET");

    },

    randomizeDistance(){
        if(this.currentDifficulty == 3){
            this.handleCircularPlacement()
            return;
        }
        let towerList = document.getElementsByClassName("tower");
        for(let i =0; i<towerList.length; i++){
            let distance = Math.random() * (20-5) + 5;
            if(this.currentDifficulty == 1){
            towerList[i].style.marginLeft = distance+"px";
            towerList[i].style.marginRight = distance+"px";
            }
            if(this.currentDifficulty == 2){
            towerList[i].style.marginTop = distance+"px";
            towerList[i].style.marginBottom = distance+"px";
            }

        }
    },


    updateListeners(){
        let towerList = document.getElementsByClassName("tower");
        for(let i =0; i<towerList.length; i++){
            towerList[i].addEventListener("click", function(e){
                if(e.target.id === "2"){
                    e.target.style.backgroundColor = "green";
                    controller.scoreManagement.increment(true);
                    controller.openCorrect();
                }
                else{
                    e.target.style.backgroundColor = "red";
                    controller.scoreManagement.increment(false);
                    controller.openWrong();
                }
                controller.updateScore();
            })
        }
    },

    clearTowers(){
        document.querySelector(".towers").remove();
        let newItem = document.createElement("div");
        newItem.classList.add("towers");
        this.towerSection.appendChild(newItem);
        this.towers = document.querySelector(".towers");
    },

    openCorrect(){
        this.correctMessage.showModal();
    },

    closeCorrect(){
        this.correctMessage.close();
        this.freshRound();
    },

    openWrong(){
        this.wrongMessage.showModal();
    },

    closeWrong(){
        this.wrongMessage.close();
        this.freshRound();
    },

    initialLaunch(){
        document.querySelector("#Diff1Select").addEventListener(
            "click", function(){
                controller.setDifficultyOne();
            }
        )

        document.querySelector("#Diff2Select").addEventListener(
            "click", function(){
                controller.setDifficultyTwo();
            }
        )

        document.querySelector("#Diff3Select").addEventListener(
            "click", function(){
                controller.setDifficultyThree();
            }
        )

        document.querySelector("#correctButton").addEventListener(
            "click", function(){
                controller.closeCorrect();
            }
        )

        document.querySelector("#wrongButton").addEventListener(
            "click", function(){
                controller.closeWrong();
            } 
        )
    }

}