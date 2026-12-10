type Znamky = 1 | 2 | 3 | 4 | 5;

type Razeni = "znamka-vzestupne" | "znamka-sestupne" | "jmeno";

interface ZaznamyZnamek {
	jmeno: string;
	body: number;
	MaxBody: number;
	procento: number;
	znamka: Znamky;
}

// 2. Pole objektů slouží jako paměť aplikace
const zaznamy: ZaznamyZnamek[] = [];

// 3. Funkce pro výpočet BMI a určení kategorie
function vypocitejProcenta(body: number, MaxBody: number): number {
	const procento = body / MaxBody * 100;
	return procento;
}

function urciZnamku(procento: number): Znamky {
    if (procento >= 90) {
        return 1;
    }
    if (procento >= 75) {
        return 2;
    }
    if (procento >= 60) {
        return 3;
    }
    if (procento >= 50) {
        return 4;
    }

    return 5;
}

// 4. Přístup k HTML prvkům (typování DOM)
const formular = document.querySelector("#znamky-form") as HTMLFormElement;
const jmenoInput = document.querySelector("#jmeno") as HTMLInputElement;
const bodyInput = document.querySelector("#body") as HTMLInputElement;
const maxBodyInput = document.querySelector("#max-body") as HTMLInputElement;
const razeniInput = document.querySelector("#razeni") as HTMLSelectElement;
const radky = document.querySelector("#radky") as HTMLTableSectionElement;
const tabulka = document.querySelector("#tabulka") as HTMLTableElement;
const prazdne = document.querySelector("#prazdne") as HTMLParagraphElement;
const pocet = document.querySelector("#pocet") as HTMLParagraphElement;
const stav = document.querySelector("#stav") as HTMLParagraphElement;
const vymazat = document.querySelector("#vymazat") as HTMLButtonElement;

const potrebne = {
    formular, jmenoInput, bodyInput, maxBodyInput,
    razeniInput, radky, tabulka, prazdne, pocet, stav, vymazat
};
for (const [nazev, prvek] of Object.entries(potrebne)) {
	if (!prvek) console.error(`Chybí prvek: ${nazev}`);
}

// 5. Seřazení pole podle vybrané možnosti
function seradZaznamy(): void {
	const razeni = razeniInput.value as Razeni;

	zaznamy.sort((a, b) => {
		switch (razeni) {
			case "znamka-vzestupne":
    			return Number(a.znamka) - Number(b.znamka);
			case "znamka-sestupne":
    			return Number(b.znamka) - Number(a.znamka);
			case "jmeno":
				return a.jmeno.localeCompare(b.jmeno); // Abecedně podle jména (A–Z)
			default:
				return 0;
		}
	});
}

// 6. Zobrazení celého pole v tabulce
function vykresliTabulku(): void {
	seradZaznamy();
	radky.replaceChildren();

	zaznamy.forEach((zaznam: ZaznamyZnamek, index: number) => {
		const tr = document.createElement("tr");
		const hodnoty: string[] = [
			String(index + 1),
    		zaznam.jmeno,
    		String(zaznam.body),
    		String(zaznam.MaxBody),
    		`${zaznam.procento.toFixed(1).replace(".", ",")} %`,
    		String(zaznam.znamka)
		];

		hodnoty.forEach((hodnota: string) => {
			const td = document.createElement("td");
			td.textContent = hodnota;
			tr.appendChild(td);
		});

		radky.appendChild(tr);
	});

	const n = zaznamy.length;
	pocet.textContent = `${n} ${n === 1 ? "záznam" : n >= 2 && n <= 4 ? "záznamy" : "záznamů"}`;
	tabulka.hidden = n === 0;
	prazdne.hidden = n !== 0;
}

// 7. Odeslání formuláře
formular.addEventListener("submit", (udalost: SubmitEvent): void => {
    udalost.preventDefault();

    const jmeno = jmenoInput.value.trim();
    const body = Number(bodyInput.value);
    const MaxBody = Number(maxBodyInput.value);

    if (!jmeno || bodyInput.value === "" || isNaN(body) || 
        isNaN(MaxBody) || body < 0 || MaxBody <= 0 || body > MaxBody) {
        stav.textContent = "Prosím zadejte platné hodnoty.";
        return;
    }

    const procento = vypocitejProcenta(body, MaxBody);
    const znamka = urciZnamku(procento);

    const novyZaznam: ZaznamyZnamek = {
        jmeno,
        body,
        MaxBody,
        procento,
        znamka
    };

    zaznamy.push(novyZaznam);
    vykresliTabulku();

    formular.reset();
    jmenoInput.focus();
    stav.textContent = `Záznam pro "${jmeno}" byl úspěšně přidán.`;
});

// 8. Změna řazení a vymazání záznamů
razeniInput.addEventListener("change", (): void => {
	vykresliTabulku();
});

vymazat.addEventListener("click", (): void => {
	zaznamy.length = 0; // Vymazání všech záznamů v poli
	vykresliTabulku();
	stav.textContent = "Všechny záznamy byly vymazány.";
});