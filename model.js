const main = document.getElementById("main")

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

let istrueRandom = false;
let isdraftMode = false;
let skillChoiceMade = [false, false];
var questCount = 0;



let user = {
    Spells: [],
    

}

const quests = ["Enemy at the Gate", "Siren's Cadance", "Intruders in Black", "The Root of the Problem", "Lost in Love",]

const ascendancy = ["Juggernaut","Berserker","Chieftan",
                    "Slayer","Gladiator","Champion",
                    "Deadeye","Warden","Pathfinder",
                    "Assassin","Saboteur","Trickster",
                    "Necromancer","Occultist","Elementalist",
                    "Inquisitor","Hierophant","Guardian",
                    "Ascendant"]

let witchClass = {
    Ascendancies: ["Necromancer","Occultist", "Elementalist"],
    0: ["Blight","Freezing Pulse","Kinetic Bolt","Lightning Tendrils","Raise Zombie","Rolling Magma"],
    1: ["Arc","Blazing Salvo","Creeping Forst","Essence Drain","Flesh Offering","Ice Nova","Manabond","Scorching Ray","Volatile Dead"],
    2: ["Contaigon","Detonate Dead","Flame Wall","Frost Bomb","Frostblink","Orb of Storms","Summon Raging Spirit"],
    
}


