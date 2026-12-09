const maps = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export const venues = [
  {
    id: "barfly",
    name: "Barfly",
    full: "Barfly Social Hub",
    opens: "18:00",
    photos: ["barfly-1", "barfly-2", "barfly-3"],
    instagram: "https://www.instagram.com/barfly.social.hub.baku/",
    branches: [
      {
        address: { az: "Böyük Qala küç. 41, İçərişəhər", ru: "ул. Бёюк Гала 41, Ичеришехер", en: "41 Boyuk Qala St, Old City" },
        phone: "+994552914616",
        phoneLabel: "055 291 46 16",
        map: maps("Barfly Social Hub, 41 Boyuk Qala, Baku"),
        menu: "https://menu.goryachka.az/barfly.pdf",
      },
    ],
  },
  {
    id: "suzmeli",
    name: "Süzməli",
    full: "Süzməli Pub & Restaurant",
    opens: "16:00",
    closes: "02:00",
    photos: ["suzmeli-0", "suzmeli-2", "suzmeli-3"],
    instagram: "https://www.instagram.com/suzmeli.baku/",
    branches: [
      {
        label: { az: "Yasamal", ru: "Ясамал", en: "Yasamal" },
        address: { az: "Yasamal filialı", ru: "Филиал в Ясамале", en: "Yasamal branch" },
        phone: "+994702208586",
        phoneLabel: "070 220 85 86",
        map: maps("Süzməli Pub Yasamal Baku"),
        menu: "https://menu.goryachka.az/SY",
      },
      {
        label: { az: "Xaqani", ru: "Хагани", en: "Khagani" },
        address: { az: "Xaqani küç. filialı", ru: "Филиал на ул. Хагани", en: "Khagani St branch" },
        phone: "+994707508586",
        phoneLabel: "070 750 85 86",
        map: maps("Süzməli Pub Xaqani Baku"),
        menu: "https://menu.goryachka.az/SX",
      },
    ],
  },
  {
    id: "jiguli",
    name: "Jiguli",
    full: "Jiguli Ryumochnaya",
    opens: "12:00",
    photos: ["jiguli-3", "jiguli-0", "jiguli-1"],
    instagram: "https://www.instagram.com/jiguli.ryumka.baku/",
    branches: [
      {
        address: { az: "Xaqani küç. 105", ru: "ул. Хагани 105", en: "105 Khagani St" },
        phone: "+994107270071",
        phoneLabel: "010 727 00 71",
        map: maps("Jiguli Ryumochnaya, 105 Khagani Street, Baku"),
        menu: "https://menu.goryachka.az/jiguli.pdf",
      },
    ],
  },
  {
    id: "myaso",
    name: "Myaso",
    full: "Myaso BBQ & Beer",
    opens: "16:00",
    photos: ["myaso-3", "myaso-1", "myaso-2"],
    instagram: "https://www.instagram.com/myaso.bbq.beer/",
    branches: [
      {
        address: { az: "İzzət Nəbiyev küç. 22", ru: "ул. Иззета Набиева 22", en: "22 Izzat Nabiyev St" },
        phone: "+994104208586",
        phoneLabel: "010 420 85 86",
        map: maps("Myaso BBQ & Beer, 22 Izzat Nabiyev St, Baku"),
        menu: "https://menu.goryachka.az/myaso.pdf",
      },
    ],
  },
  {
    id: "canciger",
    name: "Can Cigər",
    full: "Can Cigər Shashlichka",
    opens: "12:00",
    photos: ["canciger-0", "canciger-1", "canciger-3"],
    instagram: "https://www.instagram.com/can.ciger.shashlichka/",
    branches: [
      {
        address: { az: "Nizami küç. 92", ru: "ул. Низами 92", en: "92 Nizami St" },
        phone: "+994107240007",
        phoneLabel: "010 724 00 07",
        map: maps("Can Ciger Shashlichka, 92 Nizami St, Baku"),
        menu: "https://menu.goryachka.az/canciger.pdf",
      },
    ],
  },
];
