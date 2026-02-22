
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let ascendancyPicked = async() =>{
    for (let i = 0; i < 15; i++) {
        ascendancyPicked  = ascendancy[(Math.random()*ascendancy.length) | 0];
        await delay(250);
        updateTypeChoice();
        console.log(ascendancyPicked);
    }
    assignClass();
}

function randomAscendancy(){
    ascendancyPicked();
}

function assignClass(witchClass){
    if(ascendancyPicked == "Necromancer"||"Occultist"||"Elementalist"){
        console.log(ascendancyPicked);
        return witchClass;
        }
    else if (ascendancyPicked == "Juggernaut"||"Berserker"||"Chieftan"){
        console.log(ascendancyPicked);
        return witchClass;
    }
    else if(ascendancyPicked == "Slayer"||"Gladiator"||"Champion"){
        console.log(ascendancyPicked);
        return witchClass;
    }
    else if(ascendancyPicked == "Deadeye"||"Warden"||"Pathfinder"){
        console.log(ascendancyPicked);
        return witchClass;
    }
    else if(ascendancyPicked == "Assassin"||"Saboteur"||"Trickster"){
        console.log(ascendancyPicked);
        return witchClass;
    }
    else if(ascendancyPicked == "Inquisitor"||"Hierophant"||"Guardian"){
        console.log(ascendancyPicked);
        return witchClass;
    }
    else if(ascendancyPicked == "Ascendant"){
        console.log(ascendancyPicked);
        return witchClass;
    }
}

function questOne(questOneRewardFirst, questOneRewardSecond, questOneRewardThird){
    questOneRewardFirst = witchClass.actOneQuestOne[(Math.random()*witchClass.actOneQuestOne.length) | 0];
    questOneRewardSecond = witchClass.actOneQuestOne[(Math.random()*witchClass.actOneQuestOne.length) | 0];
    questOneRewardThird = witchClass.actOneQuestOne[(Math.random()*witchClass.actOneQuestOne.length) | 0];
    console.log("New Test")
    console.log(questOneRewardFirst,);
    console.log(questOneRewardSecond,);
    console.log(questOneRewardThird,);
    if (questOneRewardFirst == questOneRewardSecond || questOneRewardFirst == questOneRewardThird || questOneRewardSecond == questOneRewardThird){
        questOne();
    }
    else 
    return questOneRewardFirst, questOneRewardSecond, questOneRewardThird;
}

function pickSkill(){

}