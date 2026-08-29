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

    scoreManagement : new gameStats(),

    setDifficultyOne(){

    },

    setDifficultyTwo(){

    },

    setDifficultyThree(){

    },

    initialLaunch(){
        document.querySelector("#Diff1Select").addEventListener(
            "click", function(){
                controller.setDifficultyOne();
            }
        )

        document.querySelector("Diff2Select").addEventListener(
            "click", function(){
                controller.setDifficultyTwo();
            }
        )

        document.querySelector("Diff3Select").addEventListener(
            "click", function(){
                controller.setDifficultyThree();
            }
        )
    }

}