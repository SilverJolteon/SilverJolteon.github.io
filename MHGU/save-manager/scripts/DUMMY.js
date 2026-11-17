const DUMMY_DATA = {
    "Studio Pass" : {
        "ID" : 0x0B59,
        "Flags" : [
            [0x3A12, 0xF0], [0x3C4A, 0xF0], [0x3E87, 0xF0], [0x40C0, 0x0F], [0x430B, 0x0F], // Armor
            [0x4480, 0x20], [0x4509, 0x01], [0x4591, 0x01], // Cat
            
            [0x22602, 0x02] // Unlock Flag
        ],
		"Equipment" : [
			["Promising Helm", "Head", 0x029E], ["Promising Plate", "Chest", 0x029E], ["Promising Braces", "Arms", 0x029E], ["Promising Girdle", "Waist", 0x029E], ["Promising Sabatons", "Legs", 0x029E],
			["Halcyon Helm", "Head", 0x029F], ["Halcyon Plate", "Chest", 0x029F], ["Halcyon Braces", "Arms", 0x029F], ["Halcyon Girdle", "Waist", 0x029F], ["Halcyon Sabatons", "Legs", 0x029F],
			["Lucid Crown", "Head", 0x02CA], ["Lucid Robe", "Chest", 0x02CA], ["Lucid Gauntlets", "Arms", 0x02CA], ["Lucid Tassets", "Waist", 0x02CA], ["Lucid Pleats", "Legs", 0x02CA],
			["Dreamy Crown", "Head", 0x02CB], ["Dreamy Robe", "Chest", 0x02CB], ["Dreamy Gauntlets", "Arms", 0x02CB], ["Dreamy Tassets", "Waist", 0x02CB], ["Dreamy Pleats", "Legs", 0x02CB],
			["F Meowstar Gunbai", "Palico Weapon", 0x00FB], ["F Meowstar Helm", "Palico Head", 0x00F6], ["F Meowstar Haori", "Palico Chest", 0x00F6]
		]
    },
    "Happy Egg" : {
        "ID" : 0x0B5A,
        "Flags" : [
            [0x3892, 0x40], // Hunting Horn
            [0x3A13, 0x30], [0x3C4B, 0x30], [0x3E88, 0x30], [0x430C, 0x03], // Low Rank Armor
            [0x3A1A, 0x03], [0x3C52, 0x30], [0x3E8E, 0x03], [0x4312, 0x30], // High Rank Armor
            
            [0x22602, 0x04] // Unlock Flag
        ],
		"Equipment" : [
			["Tama Frypan/Hot Tama Frypan", "Hunting Horn", 0x0058],
			["Nisetama Mask", "Head", 0x02A6], ["Nisetama Suit", "Chest", 0x02A6], ["Nisetama Gloves", "Arms", 0x02A6], ["Nisetama Greaves", "Legs", 0x02A6],
			["Nisetama Hood", "Head", 0x02A7], ["Nisetama Body", "Chest", 0x02A7], ["Nisetama Sleeves", "Arms", 0x02A7], ["Nisetama Leggings", "Legs", 0x02A7],
			["Nisetama Mask S", "Head", 0x02A8], ["Nisetama Suit S", "Chest", 0x02A8], ["Nisetama Gloves S", "Arms", 0x02A8], ["Nisetama Greaves S", "Legs", 0x02A8],
			["Nisetama Hood S", "Head", 0x02A9], ["Nisetama Body S", "Chest", 0x02A9], ["Nisetama Sleeves S", "Arms", 0x02A9], ["Nisetama Leggings S", "Legs", 0x02A9]
		]
    },
    "Soulstone" : {
        "ID" : 0x0B5B,
        "Flags" : [
            [0x4480, 0x40], [0x4509, 0x04], [0x4591, 0x04], // Low Rank Cat
            [0x4484, 0x10], [0x450D, 0x40], [0x4595, 0x40], // High Rank Cat
            
            [0x22602, 0x08] // Unlock Flag
        ],
		"Equipment" : [
			["F Spirits Sword", "Weapon", 0x00FC], ["F Spirits Helm", "Head", 0x00F8], ["F Spirits Armor", "Body", 0x00F8],
			["F Spirits Sword S", "Weapon", 0x0118], ["F Spirits Helm S", "Head", 0x0119], ["F Spirits Armor S", "Body", 0x0119]
		]
    },
    "Extraordinary Pass" : {
        "ID" : 0x0B69,
        "Flags" : [
            [0x37CC, 0x01], // Long Sword
            [0x3A17, 0x30], [0x3C50, 0x03], [0x3E8B, 0x30], [0x40C4, 0x03], [0x4310, 0x03], // Armor
            [0x4482, 0x10], [0x450B, 0x08], [0x4593, 0x08], // Cat
            
            [0x22604, 0x02] // Unlock Flag
        ],
		"Equipment" : [
			["Starlight Gate/Eternal Gate", "Long Sword", 0x0064],
			["Blue Star Lobos", "Head", 0x02A0], ["Blue Star Suit", "Chest", 0x02A0], ["Blue Star Braces", "Arms", 0x02A0], ["Blue Star Coil", "Waist", 0x02A0], ["Blue Star Boots", "Legs", 0x02A0],
			["Blue Star Hat", "Head", 0x02A1], ["Blue Star Jacket", "Chest", 0x02A1], ["Blue Star Sleeves", "Arms", 0x02A1], ["Blue Star Coat", "Waist", 0x02A1], ["Blue Star Footwear", "Legs", 0x02A1],
			["F Supreme Gunbai", "Weapon", 0x0108], ["F Supreme Helm", "Head", 0x0106], ["F Supreme Haori", "Body", 0x0106]
		]
    },
    "Gold Studio Pass" : {
        "ID" : 0x0B6A,
        "Flags" : [
            [0x38E3, 0x04], // Charge Blade
            [0x3A18, 0x30], [0x3A19, 0x0F], // Head
            [0x3C51, 0xF3], // Chest
            [0x3E8C, 0x30], [0x3E8D, 0x0F], // Arms
            [0x40C5, 0xF3], // Waist
            [0x4311, 0xF3], // Legs
            [0x4482, 0x20], [0x450B, 0x10], [0x4593, 0x10], // Cat
            
            [0x22604, 0x04] // Unlock Flag
        ],
		"Equipment" : [
			["Starlight Axe/Grandstar Axe", "Charge Blade", 0x003B],
			["Star Rook Helm", "Head", 0x02A2], ["Star Rook Mail", "Chest", 0x02A2], ["Star Rook Vambraces", "Arms", 0x02A2], ["Star Rook Coil", "Waist", 0x02A2], ["Star Rook Greaves", "Legs", 0x02A2],
			["Star Rook Cap", "Head", 0x02A3], ["Star Rook Vest", "Chest", 0x02A3], ["Star Rook Guards", "Arms", 0x02A3], ["Star Rook Coat", "Waist", 0x02A3], ["Star Rook Leggings", "Legs", 0x02A3],
			["Promising Archhelm", "Head", 0x02C8], ["Promising Archplate", "Chest", 0x02C8], ["Promising Archbraces", "Arms", 0x02C8], ["Promising Archgirdle", "Waist", 0x02C8], ["Promising Archpleats", "Legs", 0x02C8],
			["Halcyon Archhelm", "Head", 0x02C9], ["Halcyon Archplate", "Chest", 0x02C9], ["Halcyon Archbraces", "Arms", 0x02C9], ["Halcyon Archgirdle", "Waist", 0x02C9], ["Halcyon Archpleats", "Legs", 0x02C9],
			["Lucid Miter", "Head", 0x02CC], ["Lucid Archrobe", "Chest", 0x02CC], ["Lucid Archbraces", "Arms", 0x02CC], ["Lucid Archgirdle", "Waist", 0x02CC], ["Lucid Archpleats", "Legs", 0x02CC],
			["Dreamy Miter", "Head", 0x02CD], ["Dreamy Archrobe", "Chest", 0x02CD], ["Dreamy Archbraces", "Arms", 0x02CD], ["Dreamy Archgirdle", "Waist", 0x02CD], ["Dreamy Archpleats", "Legs", 0x02CD],
			["F Star World", "Weapon", 0x0109], ["F Star Hat", "Head", 0x0107], ["F Star Suit", "Body", 0x0107]
		]
    },
    "Wonderful Pass" : {
        "ID" : 0x0B6B,
        "Flags" : [
            [0x36DC, 0x04], // Sword & Shield
            [0x386C, 0x40], // Dual Blades
            [0x3A18, 0x03], [0x3C50, 0x30], [0x3E8C, 0x03], [0x40C4, 0x30], [0x4310, 0x30], // Armor
            [0x4482, 0x40], [0x450B, 0x20], [0x4593, 0x20], // Cat
            
            [0x22604, 0x08] // Unlock Flag
        ],
		"Equipment" : [
			["Star Knight Sword/Eternal Sword", "Sword & Shield", 0x0064],
			["Twin Star Blades/Eternal Star Blades", "Dual Blades", 0x0063],
			["Star Knight Helm", "Head", 0x02A4], ["Star Knight Mail", "Chest", 0x02A4], ["Star Knight Vambraces", "Arms", 0x02A4], ["Star Knight Coil", "Waist", 0x02A4], ["Star Knight Greaves", "Legs", 0x02A4],
			["Star Knight Cap", "Head", 0x02A5], ["Star Knight Vest", "Chest", 0x02A5], ["Star Knight Guards", "Arms", 0x02A5], ["Star Knight Coat", "Waist", 0x02A5], ["Star Knight Leggings", "Legs", 0x02A5],
			["F Magical Baton", "Weapon", 0x010A], ["F Magical Hat", "Head", 0x0108], ["F Magical Robe", "Body", 0x0108]
		]
    },
    "Salmon Fillet" : {
        "ID" : 0x0B6C,
        "Flags" : [
            [0x4482, 0x80], [0x4593, 0x40], // Cat
            
            [0x22604, 0x10] // Unlock Flag
        ],
		"Equipment" : [
			["F Kirimi Stick", "Weapon", 0x010B], ["F Kirimi-Chan", "Body", 0x0109]
		]
    },
    "Macross Delta Coin" : {
        "ID" : 0x0B6D,
        "Flags" : [
            [0x4483, 0x01], [0x450B, 0x80], [0x4593, 0x80], // Cat
            
            [0x22604, 0x20] // Unlock Flag
        ],
		"Equipment" : [
			["F Nyankyrie Weapon", "Weapon", 0x010C], ["F Nyankyrie Head", "Head", 0x010A], ["F Nyankyrie Suit", "Body", 0x010A]
		]
    },
    "Studio Pass U" : {
        "ID" : 0x0B8C,
        "Flags" : [
            [0x37CA, 0x08], // Long Sword
            [0x3A13, 0x0F], [0x3C4B, 0x0F], [0x3E88, 0x0F], [0x40C0, 0xF0], [0x430B, 0xF0], // Armor
            [0x4480, 0x80], [0x4509, 0x10], [0x4591, 0x10], // Cat
            
            [0x22608, 0x10] // Unlock Flag
        ],
		"Equipment" : [
			["Flame Katana", "Long Sword", 0x007E],
			["Arcfire Kasa", "Head", 0x04EB], ["Arcfire Dogi", "Chest", 0x04EB], ["Arcfire Kote", "Arms", 0x04EB], ["Arcfire Obi", "Waist", 0x04EB], ["Arcfire Hakama", "Legs", 0x04EB],
			["Bonfire Kasa", "Head", 0x04EC], ["Bonfire Dogi", "Chest", 0x04EC], ["Bonfire Kote", "Arms", 0x04EC], ["Bonfire Obi", "Waist", 0x04EC], ["Bonfire Hakama", "Legs", 0x04EC],
			["Waka Kasa", "Head", 0x04ED], ["Waka Dogi", "Chest", 0x04ED], ["Waka Kote", "Arms", 0x04ED], ["Waka Obi", "Waist", 0x04ED], ["Waka Hakama", "Legs", 0x04ED],
			["Wagaku Kasa", "Head", 0x04EE], ["Wagaku Dogi", "Chest", 0x04EE], ["Wagaku Kote", "Arms", 0x04EE], ["Wagaku Obi", "Waist", 0x04EE], ["Wagaku Hakama", "Legs", 0x04EE],
			["F Flame Naginata", "Weapon", 0x01EE], ["F Nyatfire Kasa", "Head", 0x01F8], ["F Nyatfire Suit", "Body", 0x01F8]
		]
    },
    "Crowded Egg" : {
        "ID" : 0x0B8E,
        "Flags" : [
            [0x4485, 0x88], [0x4596, 0x80], [0x4597, 0x20], // Cat
            
            [0x22608, 0x40] // Unlock Flag
        ],
		"Equipment" : [
			["F Q.Bacon Skewer", "Weapon", 0x01F4], ["F Gudetama Ppoi", "Body", 0x0200], ["F Gudetama Ppoi X", "Body", 0x0206],
		]
    },
    "Hunter Cert" : {
        "ID" : 0x0B94,
        "Flags" : [
            [0x3A1E, 0x03], [0x3C58, 0x30], [0x3E91, 0x30], [0x4316, 0x30], // Armor
            
            [0x22609, 0x10] // Unlock Flag
        ],
		"Equipment" : [
			["Gon Helm", "Head", 0x04E9], ["Gon Mail", "Chest", 0x04E9], ["Gon Braces", "Arms", 0x04E9], ["Gon Greaves", "Legs", 0x04E9],
			["Gon Cap", "Head", 0x04EA], ["Gon Vest", "Chest", 0x04EA], ["Gon Guards", "Arms", 0x04EA], ["Gon Leggings", "Legs", 0x04EA]
		]
    },
    "Live Ticket" : {
        "ID" : 0x0B98,
        "Flags" : [
            [0x37F4, 0x04], // Switch Axe
            
            [0x2260A, 0x01] // Unlock Flag
        ],
		"Equipment" : [
			["Red Tomahawk/Crimson Tomahawk", "Switch Axe", 0x006D]
		]
    },
    "Studio Pass O" : {
        "ID" : 0x0B99,
        "Flags" : [
            [0x3A19, 0xF0], [0x3C52, 0x0F], [0x3E8D, 0xF0], [0x40C6, 0x0F], [0x4312, 0x0F], // Armor
            [0x4484, 0x80], [0x450E, 0x04], [0x4596, 0x04], // Cat
            
            [0x2260A, 0x02] // Unlock Flag
        ],
		"Equipment" : [
			["Ruler Arcfire Kasa", "Head", 0x04EF], ["Ruler Arcfire Dogi", "Chest", 0x04EF], ["Ruler Arcfire Kote", "Arms", 0x04EF], ["Ruler Arcfire Obi", "Waist", 0x04EF], ["Ruler Arcfire Hakama", "Legs", 0x04EF],
			["Ruler Bonfire Kasa", "Head", 0x04F0], ["Ruler Bonfire Dogi", "Chest", 0x04F0], ["Ruler Bonfire Kote", "Arms", 0x04F0], ["Ruler Bonfire Obi", "Waist", 0x04F0], ["Ruler Bonfire Hakama", "Legs", 0x04F0],
			["Ruler Waka Kasa", "Head", 0x04F1], ["Ruler Waka Dogi", "Chest", 0x04F1], ["Ruler Waka Kote", "Arms", 0x04F1], ["Ruler Waka Obi", "Waist", 0x04F1], ["Ruler Waka Hakama", "Legs", 0x04F1],
			["Ruler Wagaku Kasa", "Head", 0x04F2], ["Ruler Wagaku Dogi", "Chest", 0x04F2], ["Ruler Wagaku Kote", "Arms", 0x04F2], ["Ruler Wagaku Obi", "Waist", 0x04F2], ["Ruler Wagaku Hakama", "Legs", 0x04F2],
			["F Conquest Naginata", "Weapon", 0x01F0], ["F Nyatfire Kasa+", "Head", 0x01FB], ["F Nyatfire Suit+", "Body", 0x01FB]
		]
    },
    "Studio Pass XX" : {
        "ID" : 0x0B9A,
        "Flags" : [
            [0x3A1F, 0x0F], [0x3C59, 0xF0], [0x3E92, 0xF0], [0x40C8, 0x0F], [0x4317, 0xF0], // Armor
            
            [0x2260A, 0x04] // Unlock Flag
        ],
		"Equipment" : [
			["Supreme Arcfire Kasa", "Head", 0x04F3], ["Supreme Arcfire Dogi", "Chest", 0x04F3], ["Supreme Arcfire Kote", "Arms", 0x04F3], ["Supreme Arcfire Obi", "Waist", 0x04F3], ["Supreme Arcfire Hakama", "Legs", 0x04F3],
			["Supreme Bonfire Kasa", "Head", 0x04F4], ["Supreme Bonfire Dogi", "Chest", 0x04F4], ["Supreme Bonfire Kote", "Arms", 0x04F4], ["Supreme Bonfire Obi", "Waist", 0x04F4], ["Supreme Bonfire Hakama", "Legs", 0x04F4],
			["Supreme Waka Kasa", "Head", 0x04F5], ["Supreme Waka Dogi", "Chest", 0x04F5], ["Supreme Waka Kote", "Arms", 0x04F5], ["Supreme Waka Obi", "Waist", 0x04F5], ["Supreme Waka Hakama", "Legs", 0x04F5],
			["Supreme Wagaku Kasa", "Head", 0x04F6], ["Supreme Wagaku Dogi", "Chest", 0x04F6], ["Supreme Wagaku Kote", "Arms", 0x04F6], ["Supreme Wagaku Obi", "Waist", 0x04F6], ["Supreme Wagaku Hakama", "Legs", 0x04F6]
		]
    },
    "Studio Pass N" : {
        "ID" : 0x0B9B,
        "Flags" : [
            [0x4486, 0x08], [0x4510, 0x20], [0x4598, 0x20], // Cat
            
            [0x2260A, 0x08] // Unlock Flag
        ],
		"Equipment" : [
			["F Zenith Naginata", "Weapon", 0x01FC], ["F Nyatfire Kasa Z", "Head", 0x020E], ["F Nyatfire Suit Z", "Body", 0x020E]
		]
    },
    "Titles" : {
        "Flags" : [
            [0x3034, 0x3E], [0x3035, 0x1C], [0x303A, 0x03], [0x305D, 0x78], [0x305E, 0xFE], [0x305F, 0x7F], [0x3064, 0x86], [0x3065, 0xFF], [0x3066, 0x7F], // Guild Card
            [0x321C, 0x3E], [0x321D, 0x1C], [0x3222, 0x03], [0x3229, 0xCF], [0x322A, 0xFF], [0x322B, 0x0F], [0x322F, 0xC0], [0x3230, 0xF0], [0x3231, 0xFF], [0x3232, 0x0F] // Trader
        ]
    },
    "Backgrounds" : {
        "Flags" : [
            [0x3136, 0x18], [0x3137, 0x04], [0x3138, 0x81], [0x313A, 0x10], [0x313E, 0x88], [0x313F, 0x0C], // Guild Card
            [0x3275, 0xC0], [0x3276, 0x60], [0x3277, 0x08], [0x3278, 0x04], [0x3279, 0x80], [0x327D, 0x40], [0x327E, 0x64] // Trader
        ]
    }
};