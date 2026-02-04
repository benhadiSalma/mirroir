// =================================================================
// 📚 1. SECTION MANHWA HONEY (Sauvegarde + Checkbox + Liste Complète)
// =================================================================

let inputTitre = document.getElementById("manhwaName");
let inputChap = document.getElementById("manhwaChap");
let inputFini = document.getElementById("manhwaFini");
let btnAddManhwa = document.getElementById("btnAddManhwa");
let listeManhwa = document.getElementById("manhwaList");

// --- 1. LISTE DE DÉPART ---
const listeParDefaut = [
    { titre: "Solo Leveling", statut: "Terminé" },
    { titre: "Weak Hero", statut: "Terminé" },
    { titre: "The Boxer", statut: "Terminé" },
    { titre: "Tower of God", statut: "Terminé" },
    { titre: "Hero Ticket", statut: "Terminé" },
    { titre: "My Secretly Hot Husband", statut: "Terminé" },
    { titre: "See You in My 19th Life", statut: "Terminé" },
    { titre: "Business Proposal", statut: "Terminé" },
    { titre: "Food Chain", statut: "Terminé" },
    { titre: "I Can't Wait To Eat You", statut: "Terminé" },
    { titre: "I Became A Level 999 Demon Queen", statut: "Terminé" },
    { titre: "Hidden Villain, I'll Save You", statut: "Terminé" },
    { titre: "Back to Spring", statut: "Terminé" },
    { titre: "It Was Just a Contractual Marriage", statut: "Terminé" },
    { titre: "The Villainess is a Marionette", statut: "Terminé" },
    { titre: "As the Heart Leads", statut: "Terminé" },
    { titre: "Follow Your Heart", statut: "Terminé" },
    { titre: "How to Get My Husband on My Side", statut: "Terminé" },
    { titre: "Surviving as the Illegitimate Princess", statut: "Terminé" },
    { titre: "I Became the Mother of the Villain", statut: "Terminé" },
    { titre: "My Failing Divorce", statut: "Terminé" },
    { titre: "Reborn As a Character That Never Existed", statut: "Terminé" },
    { titre: "Love by Mistake", statut: "Terminé" },
    { titre: "Only for Love", statut: "Terminé" },
    { titre: "Reasoning With A Beast", statut: "Terminé" },
    { titre: "The Daughter of the Elemental King", statut: "Terminé" },
    { titre: "I Stan the Prince", statut: "Terminé" },
    { titre: "The Villainess Flips the Script!", statut: "Terminé" },
    { titre: "Revelation of Youth", statut: "Terminé" },
    { titre: "Savor the Taste", statut: "Terminé" },
    { titre: "The Predator's Fiancée", statut: "Terminé" },
    { titre: "The Remarried Empress", statut: "Terminé" },
    { titre: "Death Is the Only Ending for the Villainess", statut: "Terminé" },
    { titre: "Who Made Me a Princess", statut: "Terminé" },
    { titre: "The Reason Why Raeliana...", statut: "Terminé" },
    { titre: "Marriage of Convenience", statut: "Terminé" },
    { titre: "Father, I don't Want this Marriage", statut: "Terminé" },
    { titre: "I Shall Master This Family", statut: "Terminé" },
    { titre: "Roxana", statut: "Terminé" },
    { titre: "Beware the Villainess!", statut: "Terminé" },
    { titre: "Solitary Lady", statut: "Terminé" },
    { titre: "Kill the Villainess", statut: "Terminé" },
    { titre: "The Broken Ring", statut: "Terminé" },
    { titre: "Secret Lady", statut: "Terminé" },
    { titre: "A Stepmother's Märchen", statut: "Terminé" },
    { titre: "Leveling Up My Husband to the Max", statut: "Terminé" },
    { titre: "Beatrice", statut: "Terminé" }
];

// --- 2. CHARGEMENT (SAUVEGARDE) ---
let mesLectures = JSON.parse(localStorage.getItem("mesLecturesSauvegardees")) || listeParDefaut;

function sauvegarder() {
    localStorage.setItem("mesLecturesSauvegardees", JSON.stringify(mesLectures));
}

function afficherLectures() {
    listeManhwa.innerHTML = "";
    mesLectures.forEach(lecture => {
        let li = document.createElement("li");
        
        let badgeText = lecture.statut;
        if(!badgeText && lecture.chapitre) badgeText = `Chap. ${lecture.chapitre}`;
        if(!badgeText) badgeText = "À lire";

        li.innerHTML = `
            <span><strong>${lecture.titre}</strong></span>
            <span style="background:var(--accent-deco); color:var(--accent); padding:2px 8px; border-radius:10px; font-size:0.85rem;">${badgeText}</span>
        `;
        listeManhwa.appendChild(li);
    });
}

// --- 3. AJOUT ---
if(btnAddManhwa){
    btnAddManhwa.addEventListener("click", function() {
        let titre = inputTitre.value;
        let chap = inputChap.value;
        let isFinished = inputFini.checked;

        if(titre === "") {
            alert("Il manque le titre chef !");
            return;
        }

        let badgeFinal = isFinished ? "Terminé" : `Chap. ${chap}`;
        if(!isFinished && chap === "") badgeFinal = "À lire"; 

        mesLectures.unshift({ titre: titre, statut: badgeFinal });
        sauvegarder();
        afficherLectures();

        inputTitre.value = "";
        inputChap.value = "";
        inputFini.checked = false;
    });
}
afficherLectures();


// =================================================================
// 👗 2. SECTION FASHION ADVISOR (Version ULTRA DÉTAILLÉE)
// =================================================================

let inputTemp = document.getElementById("tempInput");
let btnFashion = document.getElementById("btnFashion");
let affichageFashion = document.getElementById("resultatOutfit");

if(btnFashion){
    btnFashion.addEventListener("click", function() {
        let temp = Number(inputTemp.value);
        let suggestion = "";

        // --- ❄️ FROID (< 10°C) - Tout est détaillé (Haut, Bas, Gants...) ---
        if (temp < 10) {
            let outfitsFroid = [
                `❄️ <strong>Mood Snow Queen :</strong><br>🧥 <strong>Manteau :</strong> Cape/Poncho blanc.<br>👚 <strong>Haut :</strong> Pull col roulé crème épais.<br>👖 <strong>Bas :</strong> Jupe longue droite blanche.<br>🧕 <strong>Hijab :</strong> Jersey Blanc Premium.<br>🧤 <strong>Accessoires :</strong> Moufles fourrure + Sac bandoulière.<br>💎 <strong>Bijoux :</strong> Bagues argent fines.<br>👢 <strong>Chaussures :</strong> Bottines beiges à talons.`,
                
                `🐻 <strong>Mood Teddy Bear :</strong><br>🧥 <strong>Manteau :</strong> Manteau Teddy Camel/Beige.<br>👚 <strong>Haut :</strong> Gros pull torsadé crème.<br>👖 <strong>Bas :</strong> Legging simili cuir noir fourré.<br>🧕 <strong>Hijab :</strong> Jersey Camel (ton sur ton).<br>🧤 <strong>Accessoires :</strong> Écharpe camel géante.<br>💎 <strong>Bijoux :</strong> Créoles Or épaisses.<br>👢 <strong>Chaussures :</strong> Uggs Classic.`,
                
                `🖤 <strong>Mood Dark Drama :</strong><br>🧥 <strong>Manteau :</strong> Veste noire fausse fourrure.<br>👗 <strong>Base :</strong> Robe noire cintrée en maille.<br>🧕 <strong>Hijab :</strong> Jersey Noir Premium (bien serré).<br>🧤 <strong>Accessoires :</strong> Gants en cuir noir + Sac vernis.<br>💎 <strong>Bijoux :</strong> Collier chaîne argent.<br>👢 <strong>Chaussures :</strong> Bottines vernies pointues.`,
                
                `☕ <strong>Mood Aspen Chic :</strong><br>🧥 <strong>Manteau :</strong> Veste fourrure longue beige.<br>👚 <strong>Haut :</strong> Body beige manches évasées.<br>👖 <strong>Bas :</strong> Jean Bleu Foncé brut.<br>🧕 <strong>Hijab :</strong> Jersey Taupe.<br>🧤 <strong>Accessoires :</strong> Gants suédine bruns.<br>💎 <strong>Bijoux :</strong> Montre dorée carrée.<br>👢 <strong>Chaussures :</strong> Bottines cuir marron.`,
                
                `🌲 <strong>Mood Forest Elegant :</strong><br>🧥 <strong>Manteau :</strong> Manteau long laine noir.<br>👚 <strong>Haut :</strong> Chemise noire col fermé.<br>👖 <strong>Bas :</strong> Pantalon Classique Vert Sapin.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>🧤 <strong>Accessoires :</strong> Sac main structuré.<br>💎 <strong>Bijoux :</strong> Broche Or vintage sur le col.<br>👢 <strong>Chaussures :</strong> Bottines noires talons carrés.`,
                
                `🛹 <strong>Mood Sporty Winter :</strong><br>🧥 <strong>Manteau :</strong> Doudoune longue noire brillante.<br>👚 <strong>Haut :</strong> Sweat à capuche gris.<br>👖 <strong>Bas :</strong> Jogging gris chiné assorti.<br>🧕 <strong>Hijab :</strong> Jersey Gris (rentré dans le sweat).<br>🧤 <strong>Accessoires :</strong> Mitaines noires.<br>💎 <strong>Bijoux :</strong> Puces d'oreilles simples.<br>👟 <strong>Chaussures :</strong> Baskets montantes ou Moonboots.`,
                
                `🧣 <strong>Mood Cosy Knit :</strong><br>🧥 <strong>Manteau :</strong> Trench en laine beige.<br>👗 <strong>Base :</strong> Robe pull grosse maille crème.<br>🧕 <strong>Hijab :</strong> Jersey Beige Sable.<br>🧤 <strong>Accessoires :</strong> Collants polaires + Ceinture taille.<br>💎 <strong>Bijoux :</strong> Sautoir doré long.<br>👢 <strong>Chaussures :</strong> Bottes hautes daim beige.`,
                
                `🍷 <strong>Mood Burgundy :</strong><br>🧥 <strong>Manteau :</strong> Veste laine Bordeaux.<br>👚 <strong>Haut :</strong> Col roulé noir.<br>👖 <strong>Bas :</strong> Jupe simili cuir noire.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>🧤 <strong>Accessoires :</strong> Gants noirs + Sac bordeaux.<br>💎 <strong>Bijoux :</strong> Boucles d'oreilles perles.<br>👢 <strong>Chaussures :</strong> Bottines noires.`,
                
                `🎱 <strong>Mood Monochrome :</strong><br>🧥 <strong>Manteau :</strong> Manteau Pied-de-poule noir/blanc.<br>👚 <strong>Haut :</strong> Pull noir simple.<br>👖 <strong>Bas :</strong> Pantalon cuir droit noir.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>🧤 <strong>Accessoires :</strong> Sac blanc contrastant.<br>💎 <strong>Bijoux :</strong> Gros collier maillons argent.<br>🥾 <strong>Chaussures :</strong> Rangers ou Dr. Martens.`,
                
                `🧸 <strong>Mood Soft Brown :</strong><br>🧥 <strong>Manteau :</strong> Doudoune courte marron glacé.<br>👚 <strong>Haut :</strong> Pull col camionneur beige.<br>👖 <strong>Bas :</strong> Jean large brut.<br>🧕 <strong>Hijab :</strong> Jersey Cappuccino.<br>🧤 <strong>Accessoires :</strong> Bonnet beige (sur le voile).<br>💎 <strong>Bijoux :</strong> Anneaux or.<br>👟 <strong>Chaussures :</strong> Baskets blanches.`,
                
                `🌂 <strong>Mood Rainy Day :</strong><br>🧥 <strong>Manteau :</strong> Trench imperméable beige.<br>👚 <strong>Haut :</strong> Hoodie gris oversize.<br>👖 <strong>Bas :</strong> Legging noir épais.<br>🧕 <strong>Hijab :</strong> Jersey Gris.<br>🧤 <strong>Accessoires :</strong> Parapluie transparent.<br>💎 <strong>Bijoux :</strong> Puces diamants.<br>👟 <strong>Chaussures :</strong> Baskets ou Bottes de pluie.`
            ];
            suggestion = outfitsFroid[Math.floor(Math.random() * outfitsFroid.length)];
        } 
        // --- 🍂 MI-SAISON (10-20°C) ---
        else if (temp >= 10 && temp < 20) {
            let outfitsMoyen = [
                `🤎 <strong>Mood CEO :</strong><br>🧥 <strong>Veste :</strong> Tailleur Brun structuré.<br>👚 <strong>Haut :</strong> Top noir près du corps.<br>👖 <strong>Bas :</strong> Pantalon tailleur noir.<br>🧕 <strong>Hijab :</strong> Jersey Chocolat.<br>👜 <strong>Sac :</strong> Mini sac bordeaux.<br>💎 <strong>Bijoux :</strong> Montre Or + Bracelet fin.<br>👠 <strong>Chaussures :</strong> Escarpins beiges ou noirs.`,
                
                `🧥 <strong>Mood Trench Classy :</strong><br>🧥 <strong>Veste :</strong> Trench Coat Beige classique.<br>👚 <strong>Haut :</strong> Marinière (rayée noir/blanc).<br>👖 <strong>Bas :</strong> Jean droit brut.<br>🧕 <strong>Hijab :</strong> Jersey Rouge (pour le pop) ou Noir.<br>👜 <strong>Sac :</strong> Cabas noir.<br>💎 <strong>Bijoux :</strong> Perles aux oreilles.<br>👞 <strong>Chaussures :</strong> Mocassins noirs.`,

                `🍂 <strong>Mood Elegant Utility :</strong><br>🧥 <strong>Veste :</strong> Blazer croisé Kaki.<br>👚 <strong>Haut :</strong> T-shirt blanc basique.<br>👖 <strong>Bas :</strong> Jupe longue noire droite.<br>🧕 <strong>Hijab :</strong> Jersey Taupe.<br>👜 <strong>Sac :</strong> Sac seau cuir.<br>💎 <strong>Bijoux :</strong> Chaine or épaisse.<br>👞 <strong>Chaussures :</strong> Mocassins noirs chunky.`,
                
                `✨ <strong>Mood Preppy Satin :</strong><br>🧥 <strong>Veste :</strong> Blazer Beige posé sur les épaules.<br>👚 <strong>Haut :</strong> Chemise Blanche rentrée.<br>👖 <strong>Bas :</strong> Jupe en Satin Beige.<br>🧕 <strong>Hijab :</strong> Jersey Nude.<br>👜 <strong>Sac :</strong> Petit sac blanc.<br>💎 <strong>Bijoux :</strong> Collier de perles ras de cou.<br>👟 <strong>Chaussures :</strong> Baskets blanches propres.`,
                
                `💙 <strong>Mood Blue Velvet :</strong><br>🧥 <strong>Veste :</strong> Veste en Jeans oversize.<br>👚 <strong>Haut :</strong> Top blanc.<br>👖 <strong>Bas :</strong> Pantalon classique Bleu Roi ou Noir.<br>🧕 <strong>Hijab :</strong> Jersey Bleu Nuit.<br>👜 <strong>Sac :</strong> Banane argentée.<br>💎 <strong>Bijoux :</strong> Créoles Argent.<br>👠 <strong>Chaussures :</strong> Talons blancs.`,
                
                `🕌 <strong>Mood Modest Luxe :</strong><br>👗 <strong>Ensemble :</strong> Abaya en Soie Noire.<br>🧥 <strong>Veste :</strong> Blazer blanc cintré.<br>🧕 <strong>Hijab :</strong> Jersey Gris Foncé.<br>👜 <strong>Sac :</strong> Pochette noire.<br>💎 <strong>Bijoux :</strong> Bagues or en accumulation.<br>👞 <strong>Chaussures :</strong> Mocassins ou Mules.`,

                `☕ <strong>Mood Coffee Date :</strong><br>🧥 <strong>Veste :</strong> Veste légère matelassée.<br>👚 <strong>Haut :</strong> Cardigan crème boutonné.<br>👖 <strong>Bas :</strong> Jean Mum fit clair.<br>🧕 <strong>Hijab :</strong> Jersey Rose Poudré.<br>👜 <strong>Sac :</strong> Tote bag stylé.<br>💎 <strong>Bijoux :</strong> Collier médaillon.<br>👟 <strong>Chaussures :</strong> Converses montantes.`,
                
                `📓 <strong>Mood Librarian :</strong><br>👚 <strong>Haut :</strong> Chemise sous Pull sans manches losanges.<br>👖 <strong>Bas :</strong> Pantalon velours marron.<br>🧕 <strong>Hijab :</strong> Jersey Beige.<br>👜 <strong>Sac :</strong> Cartable cuir.<br>💎 <strong>Bijoux :</strong> Montre bracelet cuir.<br>👞 <strong>Chaussures :</strong> Derbies vernies.`,
                
                `🖼️ <strong>Mood Museum :</strong><br>👚 <strong>Haut :</strong> Col roulé noir fin.<br>👖 <strong>Bas :</strong> Jupe plissée mi-longue camel.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>👜 <strong>Sac :</strong> Sac bandoulière minimaliste.<br>💎 <strong>Bijoux :</strong> Long sautoir or.<br>👢 <strong>Chaussures :</strong> Bottes hautes noires.`,
                
                `🎱 <strong>Mood Rock Chic :</strong><br>🧥 <strong>Veste :</strong> Perfecto cuir noir.<br>👗 <strong>Base :</strong> Robe longue fleurie fond noir.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>👜 <strong>Sac :</strong> Sac noir clouté.<br>💎 <strong>Bijoux :</strong> Multiples bagues argent.<br>🥾 <strong>Chaussures :</strong> Boots militaires.`,
                
                `🎓 <strong>Mood University :</strong><br>👚 <strong>Haut :</strong> Sweat US Navy vintage.<br>👖 <strong>Bas :</strong> Jean large délavé.<br>🧕 <strong>Hijab :</strong> Jersey Blanc.<br>👜 <strong>Sac :</strong> Sac à dos cuir.<br>💎 <strong>Bijoux :</strong> Aucun (chill).<br>👟 <strong>Chaussures :</strong> Jordan ou Dunk Low.`
            ];
            suggestion = outfitsMoyen[Math.floor(Math.random() * outfitsMoyen.length)];
        } 
        // --- ☀️ CHAUD (> 20°C) ---
        else {
            let outfitsChaud = [
                `👒 <strong>Mood Bridgerton :</strong><br>👗 <strong>Robe :</strong> Robe Beige/Rose manches bouffantes.<br>🧕 <strong>Hijab :</strong> Jersey Blanc (drapé lâche).<br>👜 <strong>Sac :</strong> Mini sac bordeaux.<br>💎 <strong>Bijoux :</strong> Collier perles ras de cou.<br>👡 <strong>Chaussures :</strong> Sandales à petits talons.`,
                
                `🌿 <strong>Mood Linen Love :</strong><br>👔 <strong>Ensemble :</strong> Chemise oversize + Pantalon large en Lin Beige.<br>🧕 <strong>Hijab :</strong> Jersey Beige Sable.<br>👜 <strong>Sac :</strong> Panier en osier.<br>💎 <strong>Bijoux :</strong> Bracelets bois et or.<br>👡 <strong>Chaussures :</strong> Mules plates cuir (Oran).`,

                `🌸 <strong>Mood Summer Breeze :</strong><br>👗 <strong>Base :</strong> Total look blanc (Top + Jupe).<br>🧥 <strong>Veste :</strong> Kimono long coloré/fleuri.<br>🧕 <strong>Hijab :</strong> Jersey Vieux Rose.<br>👜 <strong>Sac :</strong> Pochette paille.<br>💎 <strong>Bijoux :</strong> Bagues orteils et bracelets chevilles.<br>👡 <strong>Chaussures :</strong> Sandales dorées.`,
                
                `🌙 <strong>Mood Summer Night :</strong><br>👖 <strong>Bas :</strong> Jupe en Satin Noir.<br>👚 <strong>Haut :</strong> Chemisier Blanc satiné.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>👜 <strong>Sac :</strong> Petit sac Rouge vif.<br>💎 <strong>Bijoux :</strong> Longues boucles d'oreilles strass.<br>👠 <strong>Chaussures :</strong> Escarpins noirs ouverts.`,
                
                `🍪 <strong>Mood Latte :</strong><br>👗 <strong>Robe :</strong> Robe Brune cintrée simple.<br>🧕 <strong>Hijab :</strong> Jersey Cappuccino.<br>👜 <strong>Sac :</strong> Sac beige structuré.<br>💎 <strong>Bijoux :</strong> Créoles Or épaisses.<br>👡 <strong>Chaussures :</strong> Mules blanches à talons.`,
                
                `🍋 <strong>Mood Lemonade :</strong><br>👖 <strong>Bas :</strong> Jupe Jaune pastel ou vif.<br>👚 <strong>Haut :</strong> Chemise Blanche nouée à la taille.<br>🧕 <strong>Hijab :</strong> Jersey Blanc.<br>👜 <strong>Sac :</strong> Sac blanc.<br>💎 <strong>Bijoux :</strong> Bracelet fil coloré.<br>👟 <strong>Chaussures :</strong> Baskets blanches fines.`,
                
                `🏙️ <strong>Mood City Girl :</strong><br>👚 <strong>Haut :</strong> T-shirt oversize graphique.<br>👖 <strong>Bas :</strong> Jupe longue plissée noire.<br>🧕 <strong>Hijab :</strong> Jersey Noir.<br>👜 <strong>Sac :</strong> Sac banane porté épaule.<br>💎 <strong>Bijoux :</strong> Montre argent style homme.<br>👟 <strong>Chaussures :</strong> New Balance grises.`,
                
                `🍊 <strong>Mood Vitamin :</strong><br>👚 <strong>Haut :</strong> Chemise Orange ouverte sur T-shirt blanc.<br>👖 <strong>Bas :</strong> Jean clair coupe droite.<br>🧕 <strong>Hijab :</strong> Jersey Blanc.<br>👜 <strong>Sac :</strong> Cabas toile.<br>💎 <strong>Bijoux :</strong> Grosse chaîne or.<br>👡 <strong>Chaussures :</strong> Sandales plates cuir (Birkenstock chic).`,
                
                `🌊 <strong>Mood Sea Side :</strong><br>👗 <strong>Robe :</strong> Robe chemise rayée Bleu/Blanc.<br>🧕 <strong>Hijab :</strong> Jersey Bleu Ciel.<br>👜 <strong>Sac :</strong> Sac filet.<br>💎 <strong>Bijoux :</strong> Collier ras de cou coquillage.<br>👡 <strong>Chaussures :</strong> Espadrilles compensées.`,
                
                `🌵 <strong>Mood Boho :</strong><br>👚 <strong>Haut :</strong> Tunique blanche brodée.<br>👖 <strong>Bas :</strong> Jean Flare (pattes d'eph).<br>🧕 <strong>Hijab :</strong> Jersey Terracotta.<br>👜 <strong>Sac :</strong> Sac franges.<br>💎 <strong>Bijoux :</strong> Bagues pierres turquoises.<br>👡 <strong>Chaussures :</strong> Sabots ou sandales cuir.`,
                
                `🍦 <strong>Mood Pastel :</strong><br>👖 <strong>Bas :</strong> Pantalon fluide Lilas.<br>👚 <strong>Haut :</strong> T-shirt blanc simple.<br>🧕 <strong>Hijab :</strong> Jersey Parme.<br>👜 <strong>Sac :</strong> Petit sac mauve.<br>💎 <strong>Bijoux :</strong> Collier argent fin.<br>👟 <strong>Chaussures :</strong> Baskets blanches.`,
                
                `🦢 <strong>Mood Swan :</strong><br>👗 <strong>Robe :</strong> Robe Satin Blanche longue.<br>🧕 <strong>Hijab :</strong> Jersey Blanc Premium.<br>👜 <strong>Sac :</strong> Pochette perles.<br>💎 <strong>Bijoux :</strong> Tout Or (Bagues + Collier fin).<br>👠 <strong>Chaussures :</strong> Talons transparents ou blancs.`
            ];
            suggestion = outfitsChaud[Math.floor(Math.random() * outfitsChaud.length)];
        }
        
        affichageFashion.style.opacity = 0;
        setTimeout(() => {
            affichageFashion.innerHTML = suggestion;
            affichageFashion.style.opacity = 1;
        }, 200);
    });
}


// =================================================================
// ✨ 3. SECTION VIBE DIVA (Citations Étendues)
// =================================================================

let btnVibe = document.getElementById("btnVibe");
let vibeDisplay = document.getElementById("vibeDisplay");

let vibes = [
    "\"Deviens ce que tu es.\" <br><small>— Friedrich Nietzsche</small>",
    "\"He who has a why to live can bear almost any how.\" <br><small>— Friedrich Nietzsche</small>",
    "\"Tout ce qui ne me tue pas me rend plus fort.\" <br><small>— Friedrich Nietzsche</small>",
    "\"Au milieu de l'hiver, j'apprenais enfin qu'il y avait en moi un été invincible.\" <br><small>— Albert Camus</small>",
    "\"Be yourself; everyone else is already taken.\" <br><small>— Oscar Wilde</small>",
    "\"L'élégance est la seule beauté qui ne se fane jamais.\" <br><small>— Audrey Hepburn</small>",
    "\"La mode se démode, le style jamais.\" <br><small>— Coco Chanel</small>",
    "\"Pour être irremplaçable, il faut être différente.\" <br><small>— Coco Chanel</small>",
    "\"Les modes passent, le style est éternel.\" <br><small>— Yves Saint Laurent</small>",
    "\"Nothing is impossible, the word itself says 'I'm possible'!\" <br><small>— Audrey Hepburn</small>",
    "\"Tu n'es pas une goutte dans l'océan. Tu es l'océan tout entier dans une goutte.\" <br><small>— Rumi</small>",
    "\"Ce que tu cherches te cherche aussi.\" <br><small>— Rumi</small>",
    "\"Don't be like the rest of them, darling.\" <br><small>— Grace Kelly</small>",
    "\"A girl should be two things: who and what she wants.\" <br><small>— Coco Chanel</small>",
    "\"The most courageous act is still to think for yourself. Aloud.\" <br><small>— Coco Chanel</small>",
    "\"I don't do fashion. I am fashion.\" <br><small>— Coco Chanel</small>",
    "\"La beauté commence au moment où vous décidez d'être vous-même.\" <br><small>— Coco Chanel</small>",
    "\"Fais de ta vie un rêve, et d'un rêve, une réalité.\" <br><small>— Antoine de Saint-Exupéry</small>",
    "\"Slay them with success.\" <br><small>— Unknown</small>",
    "\"Invest in yourself, it pays the best interest.\" <br><small>— Benjamin Franklin</small>",
    "\"La simplicité est la sophistication suprême.\" <br><small>— Léonard de Vinci</small>",
    "\"Your self-worth is determined by you. You don't have to depend on someone telling you who you are.\" <br><small>— Beyoncé</small>"
];

if(btnVibe){
    btnVibe.addEventListener("click", function() {
        vibeDisplay.style.opacity = 0;
        setTimeout(() => {
            let randomVibe = vibes[Math.floor(Math.random() * vibes.length)];
            vibeDisplay.innerHTML = randomVibe;
            vibeDisplay.style.opacity = 1;
        }, 200);
    });
}


// =================================================================
// 👠 4. SECTION RUNWAY RUN (Complet + Fix Espace + Sauvegarde Score)
// =================================================================
(function(){
    const container = document.getElementById('game-container');
    const character = document.getElementById('character');
    const obstacle = document.getElementById('obstacle');
    const overlay = document.getElementById('game-overlay');
    const scoreSpan = document.getElementById('scoreSpan');
    const bestSpan = document.getElementById('bestScore');
    const btnStart = document.getElementById('btnStart');
    const btnPlayPause = document.getElementById('btnPlayPause');
    const btnRestart = document.getElementById('btnRestart');
    const btnThemeToggle = document.getElementById('btnThemeToggle');
    const particlesContainer = document.getElementById('particles');
    const levelSpan = document.getElementById('levelSpan');

    if(!container || !character || !obstacle) return;

    // --- Audio ---
    let audioCtx = null;
    function ensureAudio(){
        if(!audioCtx){ audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
        if(audioCtx.state === 'suspended') audioCtx.resume();
    }
    function playJumpSound(){
        try{
            ensureAudio();
            const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(700, audioCtx.currentTime);
            g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.1, audioCtx.currentTime + 0.02);
            o.connect(g); g.connect(audioCtx.destination); o.start();
            g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.16);
            o.stop(audioCtx.currentTime + 0.17);
        }catch(e){}
    }
    function playCrashSound(){
        try{
            ensureAudio();
            const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
            o.type = 'sawtooth'; o.frequency.setValueAtTime(160, audioCtx.currentTime);
            g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime + 0.01);
            o.connect(g); g.connect(audioCtx.destination); o.start();
            g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.28);
            o.stop(audioCtx.currentTime + 0.29);
        }catch(e){}
    }

    // --- Particules ---
    function spawnSparkles(x,y,count=8){
        if(!particlesContainer) return;
        const isDark = document.body.classList.contains('dark');
        for(let i=0;i<count;i++){
            const p = document.createElement('div');
            p.className = 'particle';
            const dx = (Math.random()-0.5) * 60;
            const dy = -Math.random() * 30;
            p.style.left = (x + dx) + 'px'; p.style.top = (y + dy) + 'px';
            p.style.background = isDark ? `hsl(${34+Math.random()*20}, 60%, 60%)` : `hsl(${320+Math.random()*30}, 80%, 70%)`;
            particlesContainer.appendChild(p);
            p.addEventListener('animationend', ()=> p.remove());
        }
    }

    // --- Données du jeu ---
    const obstacleShapes = ['🥀', '🌵', '👠', '👒', '💄']; 
    let score = 0; let scoreTimer = null; let running = false;
    let isJumping = false; let rafId = null; let paused = false;
    let difficulty = 0; let difficultyTimer = null;
    let best = Number(localStorage.getItem('runway_best') || 0);
    if(bestSpan) bestSpan.textContent = best;
    
    // Visuel Perso
    character.innerText = "❤"; 

    function startGame(){
        clearInterval(scoreTimer); clearInterval(difficultyTimer); if(rafId) cancelAnimationFrame(rafId);
        score = 0; scoreSpan.textContent = score; difficulty = 0; paused = false; running = true;
        overlay.classList.remove('show'); overlay.textContent = '';
        if(btnStart){ btnStart.disabled = true; btnStart.textContent = 'Restart'; }
        if(btnPlayPause){ btnPlayPause.disabled = false; btnPlayPause.textContent = 'Pause'; }
        if(btnRestart){ btnRestart.disabled = false; }
        
        resetObstacleAnimation();
        obstacle.style.animationPlayState = 'running';
        scoreTimer = setInterval(()=>{ score++; scoreSpan.textContent = score; }, 150);
        difficultyTimer = setInterval(()=>{ if(running && !paused){ difficulty++; if(levelSpan) levelSpan.textContent = difficulty + 1; resetObstacleAnimation(); } }, 4000);
        rafId = requestAnimationFrame(gameLoop);
    }

    function pauseGame(){
        if(!running || paused) return; paused = true; overlay.textContent = 'Paused'; overlay.classList.add('show');
        if(btnPlayPause) btnPlayPause.textContent = 'Play';
        clearInterval(scoreTimer); clearInterval(difficultyTimer); cancelAnimationFrame(rafId);
        obstacle.style.animationPlayState = 'paused';
    }

    function resumeGame(){
        if(!running || !paused) return; paused = false; overlay.classList.remove('show');
        if(btnPlayPause) btnPlayPause.textContent = 'Pause';
        scoreTimer = setInterval(()=>{ score++; scoreSpan.textContent = score; }, 150);
        difficultyTimer = setInterval(()=>{ if(running && !paused){ difficulty++; if(levelSpan) levelSpan.textContent = difficulty + 1; resetObstacleAnimation(); } }, 4000);
        obstacle.style.animationPlayState = 'running';
        rafId = requestAnimationFrame(gameLoop);
    }

    function resetObstacleAnimation(){
        obstacle.style.animation = 'none'; void obstacle.offsetWidth;
        const base = (Math.random() * 1.4 + 1.6);
        const adjusted = Math.max(base - (difficulty * 0.08), 0.6);
        obstacle.style.animation = `obstacleMove ${adjusted.toFixed(2)}s linear infinite`;
        if(paused) obstacle.style.animationPlayState = 'paused';
        const idx = Math.min(Math.floor(difficulty / 2), obstacleShapes.length - 1);
        obstacle.textContent = obstacleShapes[idx];
    }

    function jump(){
        if(!running || paused) return; if(isJumping) return;
        isJumping = true; character.classList.add('jump');
        const cr = character.getBoundingClientRect(); const parent = container.getBoundingClientRect();
        spawnSparkles(cr.left - parent.left + cr.width/2, cr.top - parent.top + cr.height/2, 10);
        playJumpSound();
        setTimeout(()=>{ character.classList.remove('jump'); isJumping = false; }, 600);
    }

    function isColliding(a,b){
        const ra = a.getBoundingClientRect(); const rb = b.getBoundingClientRect();
        const horizOverlap = !(ra.right < rb.left + 4 || ra.left > rb.right - 4);
        const groundTop = container.getBoundingClientRect().bottom - 14; 
        const charOnGround = (ra.bottom >= groundTop - 8);
        return horizOverlap && charOnGround;
    }

    function gameLoop(){
        if(isColliding(character, obstacle)){ gameOver(); return; }
        rafId = requestAnimationFrame(gameLoop);
    }

    function gameOver(){
        running = false; clearInterval(scoreTimer); clearInterval(difficultyTimer);
        overlay.textContent = 'Game Over'; overlay.classList.add('show');
        obstacle.style.animation = 'none'; cancelAnimationFrame(rafId);
        playCrashSound(); container.classList.add('shake'); setTimeout(()=> container.classList.remove('shake'), 420);
        if(score > best){ best = score; localStorage.setItem('runway_best', String(best)); if(bestSpan) bestSpan.textContent = best; }
        if(btnStart) btnStart.disabled = false;
    }

    // Interactions
    container.addEventListener('click', ()=>{ ensureAudio(); jump(); });

   
    window.addEventListener('keydown', (e)=>{ 
       
        if(e.target.tagName === 'INPUT') return;

        if(e.code === 'Space'){ e.preventDefault(); ensureAudio(); jump(); }
        if(e.key === 'p' || e.key === 'P'){ if(paused) resumeGame(); else pauseGame(); }
    });

    if(btnPlayPause) btnPlayPause.addEventListener('click', ()=>{ if(paused) resumeGame(); else pauseGame(); });
    if(btnRestart) btnRestart.addEventListener('click', startGame);
    if(btnStart) btnStart.addEventListener('click', startGame);

    // Theme Logic
    function applyTheme(mode){
        if(mode === 'dark'){ document.body.classList.add('dark'); if(btnThemeToggle) btnThemeToggle.textContent = 'Light Mode'; localStorage.setItem('theme','dark'); }
        else { document.body.classList.remove('dark'); if(btnThemeToggle) btnThemeToggle.textContent = 'Dark Mode'; localStorage.setItem('theme','light'); }
    }
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
    if(btnThemeToggle){
        btnThemeToggle.addEventListener('click', ()=>{
            const next = document.body.classList.contains('dark') ? 'light' : 'dark';
            applyTheme(next);
        });
    }

    overlay.classList.add('show'); overlay.textContent = 'Press Start';
})();