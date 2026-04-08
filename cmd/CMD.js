const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const csvFile = path.join(__dirname, 'uren.csv');

// Functie om een vraag te stellen
function vraag(vraag) {
  return new Promise((resolve) => {
    rl.question(vraag, (antwoord) => {
      resolve(antwoord);
    });
  });
}

// Hoofd functie
async function main() {
  console.log('Welkom bij het urenregistratie systeem!');

  // Controleer of CSV bestand bestaat, anders maak header
  if (!fs.existsSync(csvFile)) {
    fs.writeFileSync(csvFile, 'Datum,Project,Uren,Beschrijving\n');
  }

  let doorgaan = true;

  while (doorgaan) {
    // Vragen stellen
    const datumInput = await vraag('Datum (YYYY-MM-DD, druk enter voor vandaag): ');
    const datum = datumInput || new Date().toISOString().split('T')[0];

    const project = await vraag('Project naam: ');

    let uren;
    do {
      const urenInput = await vraag('Aantal uren: ');
      uren = parseFloat(urenInput);
      if (isNaN(uren)) {
        console.log('Voer een geldig aantal uren in.');
      }
    } while (isNaN(uren));

    const beschrijving = await vraag('Beschrijving: ');

    // Opslaan naar CSV
    const regel = `${datum},${project},${uren},"${beschrijving}"\n`;
    fs.appendFileSync(csvFile, regel);

    console.log('Uren geregistreerd!');

    // Vraag om door te gaan
    const nogEen = await vraag('Nog een registratie? (ja/nee): ');
    doorgaan = nogEen.toLowerCase() === 'ja';
  }

  console.log('Bedankt voor het gebruiken van het systeem. Gegevens opgeslagen in uren.csv');
  rl.close();
}

main();
