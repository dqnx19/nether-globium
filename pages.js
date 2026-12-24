import * as Vorxel from "https://vorxel.nether.click/vorxel/vorxel.js"

import * as App from "https://resolvedui.nether.click/components/js/App.js"
import * as Cards from "https://resolvedui.nether.click/components/js/Cards.js"
import * as Popup from "https://resolvedui.nether.click/components/js/Popup.js"
import * as Main from "https://resolvedui.nether.click/components/js/Main.js"
import * as Image from "https://resolvedui.nether.click/components/js/Image.js"
import * as Header from "https://resolvedui.nether.click/components/js/Header.js"
import * as Footer from "https://resolvedui.nether.click/components/js/Footer.js"

App.useStyles();
Cards.useStyles();
Popup.useStyles();
Main.useStyles();
Image.useStyles();
Header.useStyles();
Footer.useStyles();

App.create({
    lang: "en",
    theme: "dark"
});

Vorxel.setFavicon({ url: "img/icons/favicon.svg" })

Header.create({
    parent: App.getAppRoot(),
    logo: ""
});

Vorxel.createElement({
    element: "main",
    parent: App.getAppRoot()
});

Footer.create({
    screens: [
        {
            image: "img/links-icons/home.svg",
            onclick: () => { showHome() }
        },
        {
            image: "img/links-icons/countries.svg",
            onclick: () => { showCountries() }
        }
    ]
})

import { setAppDrawerContent } from "https://nether.click/js/import-app-drawer.js"
setAppDrawerContent();

function showHome() {
    Vorxel.scrollUp();
    Vorxel.setTitle({ title: "Nether Globium" })
    Vorxel.setHTML({ selector: "main", content: "" })

    Cards.create({
        parent: "main",
        id: "home",
        cards: [
            {
                onclick: () => showCountries(),
                image: "img/links-icons/countries.svg",
                heading: "Countries"
            }
        ]
    });
}

async function showCountries() {
    Vorxel.scrollUp();
    Vorxel.setTitle({ title: "Nether Globium" })
    Vorxel.setHTML({ selector: "main", content: "" })

    const countries = await fetch("https://countries.dev/countries?fields=name,iflag&full=true").then(r => r.json());

    Cards.create({
        parent: "main",
        id: "countries",
        cards: []
    });

    countries.forEach(country => {
        Cards.addCard({
            parent: "countries",
            onclick: () => {
                Popup.create({
                    id: country.name.toLowerCase(),
                    innerHTML: `
                        <img width: "200px" height="200px" src="${country.flags.svg}">
                        <h1>Name: ${country.name}</h1>
                        <p>Capital City: ${country.capital}</p>
                    `,
                    addCloseButton: true
                })
            },
            image: country.flags.svg,
            heading: `${country.name}`
        })
    });
}

showHome();