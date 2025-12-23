
import { Weapon, MapData, Language } from './types';

export const TRANSLATIONS: Record<Language, any> = {
  EN: {
    sidebar: {
      title: "Gnarou Reke",
      subtitle: "Classified Design Doc",
      role: "Senior Designer",
      project: "Project: Vanguard",
      sections: {
        VISION: "The Vision",
        GAMEPLAY: "Core Mechanics",
        LEVELS: "World Design",
        CHARACTERS: "Characters",
        AI: "Enemy Logic",
        AUDIO_ART: "Art & Sound",
        MOBILE: "Mobile Optiz.",
        TRAILER: "Trailer",
        AUTH: "Enlist Now"
      }
    },
    auth: {
      title: "ENLISTMENT BUREAU",
      subtitle: "Create your service record for the global online front.",
      form: {
        username: "Callsign",
        email: "Military Email",
        password: "Clearance Key",
        faction: "Faction Preference",
        region: "Operational Region",
        submit: "Sign Service Record",
        success: "Welcome to the Front, Soldier.",
        idCard: "Military ID Issued"
      }
    },
    vision: {
      quote: '"The hidden war is fought in the soul as much as the soil."',
      coreTitle: "Core Vision",
      coreDesc1: "A gritty, hyper-realistic FPS that strips away the 'super-soldier' fantasy. Players are vulnerable, weapons are temperamental.",
      coreDesc2: "Spanning three major fronts, focusing on the psychological weight of command and the spiritual resolve of the soldiers.",
      goalsTitle: "Project Goals",
      goals: [
        "Authentic period-specific weapon ballistics.",
        "Atmospheric immersion via desaturated visuals.",
        "Tactical squad-based AI prioritizing survival.",
        "Full support for Offline & Online play.",
        "Spiritual warfare: Grigris and Prayers affecting morale."
      ],
      modes: {
        camp: "Campaign: Human stories behind the uniform.",
        multi: "Multiplayer: 64-player objective battles.",
        surv: "Survival: Resource-scarce co-op mode."
      },
      connectivity: {
        title: "HYBRID CONNECTIVITY",
        desc: "Designed for total accessibility. Play the full campaign and survival modes completely OFFLINE with advanced bots, or join the global front ONLINE for intense distance-based matches."
      }
    },
    gameplay: {
      title: "MECHANICS & COMBAT",
      gunplay: "The Gunplay Engine",
      gunplayDesc: "Every weapon has 'Weight' and 'Wander'. Hip-fire is inaccurate, sustained fire causes climb.",
      sway: "Dynamic Sway: Affected by exhaustion and pulse.",
      ui: "Limited UI: No crosshairs. Check magazines manually.",
      trauma: "Trauma System",
      traumaQuote: '"Health does not regenerate. Injuries have consequences."',
      wounds: {
        leg: "Leg Wound: Limits sprint, causes groans.",
        arm: "Arm Wound: Increases weapon sway.",
        shock: "Shell Shock: Blurred vision near blasts."
      },
      spiritual: {
        title: "SPIRITUAL RESOLVE",
        desc: "Beyond bullets, faith and tradition play a key role in the soldier's survival.",
        grigris: "Grigris: Sacred amulets providing passive buffs like 'Lion's Breath' (Stamina) or 'Stone Skin' (Explosion resistance).",
        prayers: "Prayers & Psalms: Reciting verses (e.g., Psalm 23) creates a calm aura that suppresses enemy aggression and reduces their accuracy."
      }
    },
    characters: {
      title: "ICONS OF THE FRONT",
      subtitle: "Key figures and legendary inspirations of the regional campaigns.",
      olympio: {
        name: "Sylvanus Olympio",
        role: "The Strategic Liaison",
        desc: "A key leader in Lomé. He provides the Allied forces with vital logistics and intelligence to secure the West African supply lines."
      },
      toure: {
        name: "Samori Touré",
        role: "The Spirit of Resistance",
        desc: "A legendary figure whose tactical legacy of mobile warfare inspires the local resistance fighting for their land's future."
      },
      muammar: {
        name: "Muammar",
        role: "The Desert Witness",
        desc: "A young child of the Libyan nomads. His people's knowledge of the deep Sahara is the only map the SAS can trust."
      }
    },
    levels: {
      title: "THEATERS OF WAR",
      desc: "Designed around 'Combat Lanes' and 'Natural Cover'. Including the forgotten West African supply routes.",
      tactical: "Tactical Analysis",
      interaction: "Environmental Interaction",
      interDesc: [
        "Destruction: Bullets penetrate wood.",
        "Weather: Rain affects footstep noise.",
        "Debris: Barricade doors from within."
      ],
      locations: {
        malo: { title: "Saint-Malo Ruins", front: "Western Europe", desc: "A pulverized French village. Verticality is key." },
        cauldron: { title: "The Iron Cauldron", front: "Eastern Front", desc: "A frozen factory district. Heavy snow reduces visibility." },
        accra: { title: "Accra Airfield", front: "West Africa", desc: "A critical Allied transit hub. Dense heat and colonial hangars." },
        lome: { title: "Lomé Docks", front: "West Africa", desc: "Strategic coastal port. Battle across shipping crates and sand dunes." },
        ivory: { title: "Ivory Jungle", front: "West Africa", desc: "Deep rainforest combat. High humidity affects weapon reliability." }
      }
    },
    ai: {
      title: "ADAPTIVE AI",
      behavior: "Behavioral Tree",
      desc: "Communicates and adapts based on morale.",
      states: [
        { s: "Suppressed", r: "Drops prone, calls backup." },
        { s: "Outflanked", r: "Relocates, uses smoke." },
        { s: "Dominating", r: "Advances in patterns." },
        { s: "Wounded", r: "Drags to cover." }
      ]
    }
  },
  FR: {
    sidebar: {
      title: "Gnarou Reke",
      subtitle: "Doc. Design Classifié",
      role: "Designer Senior",
      project: "Projet : Vanguard",
      sections: {
        VISION: "La Vision",
        GAMEPLAY: "Mécaniques Core",
        LEVELS: "Design du Monde",
        CHARACTERS: "Personnages",
        AI: "Logique Ennemie",
        AUDIO_ART: "Art & Son",
        MOBILE: "Opti. Mobile",
        TRAILER: "Trailer",
        AUTH: "S'engager"
      }
    },
    auth: {
      title: "BUREAU D'ENRÔLEMENT",
      subtitle: "Créez votre dossier de service pour le front mondial en ligne.",
      form: {
        username: "Nom de Code",
        email: "Email Militaire",
        password: "Clé d'Accès",
        faction: "Préférence de Faction",
        region: "Zone d'Opération",
        submit: "Signer le Dossier",
        success: "Bienvenue au Front, Soldat.",
        idCard: "Carte d'ID Militaire Émise"
      }
    },
    vision: {
      quote: '"La guerre cachée se livre dans l\'âme autant que sur le sol."',
      coreTitle: "Vision Principale",
      coreDesc1: "Un FPS réaliste et sombre qui brise le fantasme du 'super-soldat'. Joueurs vulnérables, armes capricieuses.",
      coreDesc2: "Sur trois fronts majeurs, mettant l'accent sur le poids psychologique du commandement et la force spirituelle des soldats.",
      goalsTitle: "Objectifs du Projet",
      goals: [
        "Balistique d'époque authentique.",
        "Immersion atmosphérique via visuels désaturés.",
        "IA tactique privilégiant la survie.",
        "Support complet Hors-ligne & En ligne.",
        "Guerre spirituelle : Grigris et Prières affectant le moral."
      ],
      modes: {
        camp: "Campagne : Histoires humaines derrière l'uniforme.",
        multi: "Multijoueur : Batailles d'objectifs à 64.",
        surv: "Survie : Mode coopératif à ressources limitées."
      },
      connectivity: {
        title: "CONNECTIVITÉ HYBRIDE",
        desc: "Conçu pour une accessibilité totale. Jouez à la campagne et aux modes survie entièrement HORS-LIGNE avec une IA avancée, ou rejoignez le front mondial EN LIGNE pour des matchs à distance intenses."
      }
    },
    gameplay: {
      title: "MÉCANIQUES ET COMBAT",
      gunplay: "Moteur de Tir",
      gunplayDesc: "Chaque arme a un 'Poids'. Le tir au jugé est imprécis, le tir continu provoque un recul sévère.",
      sway: "Oscillation : Affectée par l'épuisement et le pouls.",
      ui: "Interface Limitée : Pas de viseur. Vérifiez vos chargeurs.",
      trauma: "Système de Traumatisme",
      traumaQuote: '"La santé ne se régénère pas. Les blessures ont des conséquences."',
      wounds: {
        leg: "Blessure Jambe : Limite le sprint.",
        arm: "Blessure Bras : Augmente l'oscillation.",
        shock: "Choc : Vision floue près des explosions."
      },
      spiritual: {
        title: "RÉSOLVE SPIRITUELLE",
        desc: "Au-delà des balles, la foi et les traditions jouent un rôle clé dans la survie du soldat.",
        grigris: "Grigris : Amulettes sacrées offrant des bonus passifs comme 'Souffle du Lion' (Endurance) ou 'Peau de Pierre' (Résistance explosions).",
        prayers: "Prières & Psaumes : Réciter des versets (ex: Psaume 23) crée une aura de calme qui opprime l'agressivité ennemie et réduit leur précision."
      }
    },
    characters: {
      title: "ICÔNES DU FRONT",
      subtitle: "Figures clés et inspirations légendaires des campagnes régionales.",
      olympio: {
        name: "Sylvanus Olympio",
        role: "Le Liaison Stratégique",
        desc: "Un leader clé à Lomé. Il fournit aux forces alliées une logistique et des renseignements vitaux pour sécuriser les lignes d'Afrique de l'Ouest."
      },
      toure: {
        name: "Samori Touré",
        role: "L'Esprit de Résistance",
        desc: "Une figure légendaire dont l'héritage tactique de guerre mobile inspire la résistance locale luttant pour l'avenir de leur terre."
      },
      muammar: {
        name: "Mouammar",
        role: "Le Témoin du Désert",
        desc: "Un jeune enfant des nomades libyens. La connaissance du Sahara profond de son peuple est la seule carte en laquelle le SAS peut avoir confiance."
      }
    },
    levels: {
      title: "THÉÂTRES DE GUERRE",
      desc: "Conçus autour des 'Lignes de Combat' et du 'Couvert Naturel'. Incluant les routes d'approvisionnement oubliées d'Afrique de l'Ouest.",
      tactical: "Analyse Tactique",
      interaction: "Interaction Environnementale",
      interDesc: [
        "Destruction : Les balles pénètrent le bois.",
        "Météo : La pluie masque les bruits de pas.",
        "Debris : Barricadez les portes de l'intérieur."
      ],
      locations: {
        malo: { title: "Ruines de Saint-Malo", front: "Europe de l'Ouest", desc: "Un village français pulvérisé. La verticalité est la clé." },
        cauldron: { title: "Le Chaudron de Fer", front: "Front de l'Est", desc: "Un quartier industriel gelé. La neige réduit la visibilité." },
        accra: { title: "Aérodrome d'Accra", front: "Afrique de l'Ouest", desc: "Un hub de transit Allié critique. Chaleur dense et hangars coloniaux." },
        lome: { title: "Docks de Lomé", front: "Afrique de l'Ouest", desc: "Port côtier stratégique. Bataille entre conteneurs et dunes." },
        ivory: { title: "Jungle d'Ivoire", front: "Afrique de l'Ouest", desc: "Combat en forêt tropicale. L'humidité affecte la fiabilité des armes." }
      }
    },
    ai: {
      title: "IA ADAPTATIVE",
      behavior: "Arbre Comportemental",
      desc: "Communique et s'adapte selon le moral.",
      states: [
        { s: "Sous Pression", r: "Se couche, appelle du renfort." },
        { s: "Contourné", r: "Se déplace, utilise des fumigènes." },
        { s: "Dominant", r: "Avance en formation de couverture." },
        { s: "Blessé", r: "Rampe vers un abri." }
      ]
    }
  },
  RU: {
    sidebar: { title: "Gnarou Reke", subtitle: "Секретный Документ", role: "Старший Дизайнер", project: "Проект: Авангард", sections: { VISION: "Видение", GAMEPLAY: "Механики", LEVELS: "Мир", CHARACTERS: "Персонажи", AI: "ИИ Врагов", AUDIO_ART: "Арт и Звук", MOBILE: "Мобильная Версия", TRAILER: "Трейлер", AUTH: "Регистрация" } },
    auth: { title: "БЮРО ПРИЗЫВА", subtitle: "Создайте свой послужной список для глобального онлайн-фронта.", form: { username: "Позывной", email: "Военная почта", password: "Ключ доступа", faction: "Фракция", region: "Регион", submit: "Подписать документ", success: "Добро пожаловать на фронт, солдат.", idCard: "Военный билет выдан" } },
    vision: { quote: '"Скрытая война идет в душе так же, как и на земле."', coreTitle: "Основная Концепция", coreDesc1: "Мрачный, гиперреалистичный шутер. Игроки уязвимы, оружие капризно.", coreDesc2: "Три фронта, акцент на психологическом давлении и духовной стойкости солдат.", goalsTitle: "Цели Проекта", goals: [ "Подлинная баллистика.", "Атмосферное погружение.", "Тактический ИИ.", "Полная поддержка Офлайн.", "Духовная война: гри-гри и молитвы." ], modes: { camp: "Кампания.", multi: "Мультиплеер.", surv: "Выживание." }, connectivity: { title: "ГИБРИДНАЯ СВЯЗЬ", desc: "Играйте полностью автономно или в сети." } },
    gameplay: { title: "МЕХАНИКА И БОЙ", gunplay: "Система Стрельбы", gunplayDesc: "Вес и инерция.", sway: "Колебание.", ui: "Минимальный интерфейс.", trauma: "Система Травм", traumaQuote: '"Здоровье не восстанавливается."', wounds: { leg: "Рана ноги.", arm: "Рана руки.", shock: "Контузия." }, spiritual: { title: "ДУХОВНАЯ РЕШИМОСТЬ", desc: "Вера и традиции помогают выжить.", grigris: "Гри-гри: Священные амулеты для пассивных бонусов.", prayers: "Молитвы и псалмы: Чтение стихов подавляет агрессию врага." } }
  },
  DE: {
    sidebar: { title: "Gnarou Reke", subtitle: "Geheimes Design-Dok.", role: "Senior Designer", project: "Projekt: Vanguard", sections: { VISION: "Die Vision", GAMEPLAY: "Kernmechaniken", LEVELS: "Weltdesign", CHARACTERS: "Charaktere", AI: "Gegnerlogik", AUDIO_ART: "Grafik & Sound", MOBILE: "Mobile Opti.", TRAILER: "Trailer", AUTH: "Registrieren" } },
    auth: { title: "REKRUTIERUNGSBÜRO", subtitle: "Erstellen Sie Ihre Dienstakte für die globale Online-Front.", form: { username: "Rufname", email: "Militär-E-Mail", password: "Sicherheitsschlüssel", faction: "Fraktion", region: "Region", submit: "Dienstakte unterschreiben", success: "Willkommen an der Front, Soldat.", idCard: "Militär-ID ausgestellt" } },
    vision: { quote: '"Der verborgene Krieg wird in der Seele ebenso wie auf dem Boden gefochten."', coreTitle: "Kernvision", coreDesc1: "Düsterer, realistischer FPS. Verwundbare Soldaten.", coreDesc2: "Drei Fronten, Fokus auf psychologischem Gewicht und spiritueller Entschlossenheit.", goalsTitle: "Projektziele", goals: [ "Authentische Ballistik.", "Atmosphärische Immersion.", "Taktische KI.", "Offline- & Online-Support.", "Spirituelle Kriegsführung: Grigris und Gebete." ], modes: { camp: "Kampagne.", multi: "Multiplayer.", surv: "Survival." }, connectivity: { title: "HYBRIDE KONNEKTIVITÄT", desc: "Komplett Offline spielbar oder Online." } },
    gameplay: { title: "MECHANIK & KAMPF", gunplay: "Waffensystem", gunplayDesc: "Gewicht und Präzision.", sway: "Schwanken.", ui: "Begrenztes UI.", trauma: "Verletzungssystem", traumaQuote: '"Gesundheit regeneriert nicht."', wounds: { leg: "Beinwunde.", arm: "Armwunde.", shock: "Shell Shock." }, spiritual: { title: "SPIRITUELLE ENTSCHLOSSENHEIT", desc: "Glaube und Tradition spielen eine Schlüsselrolle.", grigris: "Grigris: Heilige Amulette für passive Boni.", prayers: "Gebete & Psalmen: Das Rezitieren schwächt die gegnerische Aggression." } }
  }
};

export const WEAPONS: Weapon[] = [
  {
    name: "M1 Ironclad",
    type: "Semi-Auto Rifle",
    origin: "Allied (West)",
    recoil: "Medium",
    magSize: 8,
    description: "Standard issue with a distinct mechanical ping upon empty chamber."
  },
  {
    name: "MP-41 Storm",
    type: "Submachine Gun",
    origin: "Axis",
    recoil: "Low",
    magSize: 32,
    description: "High rate of fire, designed for urban suppression."
  },
  {
    name: "Takouba Blade",
    type: "Traditional Melee",
    origin: "West Africa (Tuareg)",
    recoil: "N/A",
    magSize: 0,
    description: "A legendary straight sword. Silent, deadly, and inspires nearby allies when used for a kill."
  },
  {
    name: "Mambele Thrower",
    type: "Curved Throwing Knife",
    origin: "Central Africa (Azande)",
    recoil: "Low",
    magSize: 3,
    description: "Multi-bladed weapon designed to be thrown. Can hit enemies behind light cover."
  }
];

export const MAPS: MapData[] = [
  {
    title: "malo",
    front: "Western Europe",
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1599427303058-f06cb9e980ee?q=80&w=800&auto=format&fit=crop",
    tacticalPoints: ["The Town Square Choke", "Cellar Flank Routes"]
  },
  {
    title: "cauldron",
    front: "Eastern Front",
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    tacticalPoints: ["Blast Furnace Cover", "Train Track Sniping"]
  },
  {
    title: "accra",
    front: "West Africa",
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800&auto=format&fit=crop",
    tacticalPoints: ["Hangar 7 Ambush", "Fuel Depot Control"]
  },
  {
    title: "lome",
    front: "West Africa",
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=800&auto=format&fit=crop",
    tacticalPoints: ["Dockside Crane Sniper", "Marketplace Choke"]
  },
  {
    title: "ivory",
    front: "West Africa",
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
    tacticalPoints: ["River Crossing", "Ancient Tree Observation"]
  }
];
