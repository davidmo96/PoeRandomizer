
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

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


// Function tied to the first button on initial page
function randomAscendancy(){
    ascendancyPicked();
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

// pickQuest provides 3 different quest rewards and updates the view to reflect these as buttons. 
// If it picks the same quest reward more than once it reruns until they're all different
function pickQuest(questPicked){
    console.log(questPicked)
    questOneRewardFirst = questPicked[(Math.random()*questPicked.length) | 0];
    questOneRewardSecond = questPicked[(Math.random()*questPicked.length) | 0];
    questOneRewardThird = questPicked[(Math.random()*questPicked.length) | 0];
    console.log("New Test")
    console.log(questOneRewardFirst,);
    console.log(questOneRewardSecond,);
    console.log(questOneRewardThird,);
    if (questOneRewardFirst == questOneRewardSecond || questOneRewardFirst == questOneRewardThird || questOneRewardSecond == questOneRewardThird){
        pickQuest(questPicked);
    }
    else
        questGemChoice([questOneRewardFirst, questOneRewardSecond, questOneRewardThird,])
}

// Lets us pick from the 3 rewards which to keep, then saves the choice in user object.
function pickSkill(questReward){
    skillSave = questReward
    console.log(`skill picked: ${skillSave}`)
    user.Spells.push(skillSave);
    console.log(user.Spells);
    
} 