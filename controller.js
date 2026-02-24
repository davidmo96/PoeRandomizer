


// Function tied to the first button on initial page
function randomAscendancy(){
    ascendancyPicked();
}


// Function that chooses a random part of the ascendancy string 15 times with a delay and updates it visually. 
// The function saves the ascendancy at each step but overwrites it so we only get one .
let ascendancyPicked = async() =>{
    for (let i = 0; i < 15; i++) {
        ascendancyPicked  = ascendancy[(Math.random()*ascendancy.length) | 0];
        await delay(250);
        updateTypeChoice();
        console.log(ascendancyPicked);
    }
    assignClass();
}


// Returns the right object (in-game class) based on ascendancy, so we can use attributes from that object for later parts of the code
function assignClass(){

    if(ascendancyPicked == "Necromancer"||ascendancyPicked == "Occultist"||ascendancyPicked =="Elementalist"){
        console.log("Witch");
        return witchClass;
        }
    else if (ascendancyPicked == "Juggernaut"||ascendancyPicked =="Berserker"||ascendancyPicked =="Chieftan"){
        console.log("Marauder");
        return witchClass;
    }
    else if(ascendancyPicked == "Slayer"||ascendancyPicked =="Gladiator"||ascendancyPicked =="Champion"){
        console.log("Duelist");
        return witchClass;
    }
    else if(ascendancyPicked == "Deadeye"||ascendancyPicked =="Warden"||ascendancyPicked =="Pathfinder"){
        console.log("Ranger");
        return witchClass;
    }
    else if(ascendancyPicked == "Assassin"||ascendancyPicked =="Saboteur"||ascendancyPicked == "Trickster"){
        console.log("Shadow");
        return witchClass;
    }
    else if(ascendancyPicked == "Inquisitor"||ascendancyPicked == "Hierophant"||ascendancyPicked == "Guardian"){
        console.log("Templar");
        return witchClass;
    }
    else if (ascendancyPicked == "Ascendant"){
        console.log("Scion");
        return witchClass;
    }
    
}

//Sets correct mode for randomizer run
function trueRandom(){
    istrueRandom = true;
    updateMainView();
    nextQuest();
}

//Sets correct mode for randomizer run
function draftMode(){
    isdraftMode = true;
    updateMainView();
    nextQuest();
}

// Assigns which quest rewards to roll from the in-game class object.
// Assigned class is static at this point but which attribute within the object is used dynamically changes based on the value of the button in our view function.
function setQuest(val){
    assignedClass = assignClass();
    questStage = val ;
    console.log(assignedClass);
    console.log(questStage);
    questPicked = assignedClass[questStage];
    pickQuest(questPicked);
}

// pickQuest provides 1 quest reward if on True Random, or 3 different quest rewards on Draft Mode, and updates the view to reflect these as buttons. 
// If it picks the same quest reward more than once it reruns until they're all different on Draft Mode
function pickQuest(questPicked){
    console.log(questPicked)
    questOneRewardFirst = questPicked[(Math.random()*questPicked.length) | 0];
    if (isdraftMode == true){
    questOneRewardSecond = questPicked[(Math.random()*questPicked.length) | 0];
    questOneRewardThird = questPicked[(Math.random()*questPicked.length) | 0];
    console.log("New Test")
    console.log(questOneRewardFirst,);
    console.log(questOneRewardSecond,);
    console.log(questOneRewardThird,);
    if (questOneRewardFirst == questOneRewardSecond || questOneRewardFirst == questOneRewardThird || questOneRewardSecond == questOneRewardThird){
        pickQuest(questPicked);
        console.log("redo")
    }
    else
        questGemChoice([questOneRewardFirst, questOneRewardSecond, questOneRewardThird,])
        console.log("Should Work")
}

    else if (istrueRandom == true) {
        questGemChoice([questOneRewardFirst])
        console.log("TrueRandom")
    }
}


// Lets us pick from the 3 rewards which to keep, then saves the choice in user object. It then removes the buttons.
function pickSkill(questReward){
    skillSave = questReward;
    console.log(`skill picked: ${skillSave}`);
    user.Spells.push(skillSave);
    console.log(user.Spells);
    const skills = document.getElementsByClassName('skills')[0];
    skills.innerHTML = `` ;
    showPickedSkill()
} 

