const countries = [
  "Afrique du Sud", "Albanie", "Algérie", "Allemagne", "Andorre", "Angola", "Antigua-et-Barbuda", "Arabie saoudite", "Argentine", "Arménie", "Australie", "Autriche", "Azerbaïdjan", "Bahamas", "Bahreïn", "Bangladesh", "Barbade", "Belgique", "Belize", "Bénin", "Bhoutan", "Biélorussie", "Bolivie", "Bosnie-Herzégovine", "Botswana", "Brésil", "Brunei", "Bulgarie", "Burkina Faso", "Burundi", "Cameroun", "Canada", "Cap-Vert", "Chili", "Chine", "Chypre", "Colombie", "Comores", "Congo", "Corée du Nord", "Corée du Sud", "Costa Rica", "Côte d’Ivoire", "Croatie", "Cuba", "Danemark", "Djibouti", "Dominique", "Égypte", "Émirats arabes unis", "Équateur", "Érythrée", "Espagne", "Estonie", "Eswatini", "États-Unis", "Éthiopie", "Fidji", "Finlande", "France", "Gabon", "Gambie", "Géorgie", "Ghana", "Grèce", "Grenade", "Guatemala", "Guinée", "Guinée-Bissau", "Guinée équatoriale", "Guyana", "Haïti", "Honduras", "Hongrie", "Îles Marshall", "Îles Salomon", "Inde", "Indonésie", "Irak", "Iran", "Irlande", "Islande", "Israël", "Italie", "Jamaïque", "Japon", "Jordanie", "Kazakhstan", "Kenya", "Kirghizistan", "Kiribati", "Kosovo", "Koweït", "Laos", "Lesotho", "Lettonie", "Liban", "Liberia", "Libye", "Liechtenstein", "Lituanie", "Luxembourg", "Macédoine du Nord", "Madagascar", "Malaisie", "Malawi", "Maldives", "Mali", "Malte", "Maroc", "Maurice", "Mauritanie", "Mexique", "Micronésie", "Moldavie", "Monaco", "Mongolie", "Monténégro", "Mozambique", "Myanmar", "Namibie", "Nauru", "Népal", "Nicaragua", "Niger", "Nigeria", "Norvège", "Nouvelle-Zélande", "Oman", "Ouganda", "Ouzbékistan", "Pakistan", "Palaos", "Palestine", "Panama", "Papouasie-Nouvelle-Guinée", "Paraguay", "Pays-Bas", "Pérou", "Philippines", "Pologne", "Portugal", "Qatar", "République centrafricaine", "République démocratique du Congo", "République dominicaine", "République tchèque", "Roumanie", "Royaume-Uni", "Russie", "Rwanda", "Saint-Christophe-et-Niévès", "Sainte-Lucie", "Saint-Marin", "Saint-Vincent-et-les-Grenadines", "Salvador", "Samoa", "Sao Tomé-et-Principe", "Sénégal", "Serbie", "Seychelles", "Sierra Leone", "Singapour", "Slovaquie", "Slovénie", "Somalie", "Soudan", "Soudan du Sud", "Sri Lanka", "Suède", "Suisse", "Suriname", "Syrie", "Taïwan", "Tadjikistan", "Tanzanie", "Tchad", "Thaïlande", "Timor oriental", "Togo", "Tonga", "Trinité-et-Tobago", "Tunisie", "Turkménistan", "Turquie", "Tuvalu", "Ukraine", "Uruguay", "Vanuatu", "Vatican", "Venezuela", "Viêt Nam", "Yémen", "Zambie", "Zimbabwe"
];

const universitiesByCountry = {
  "Burundi": ["Université du Burundi", "Université Lumière de Bujumbura", "Université du Lac Tanganyika", "Université Espoir d’Afrique", "Université de Ngozi", "Université de Mwaro", "Université Sagesse d’Afrique", "Université Polytechnique de Gitega", "Hope Africa University", "East Africa Star University"],
  "Rwanda": ["University of Rwanda", "Kigali Independent University", "Adventist University of Central Africa", "University of Kigali", "African Leadership University"],
  "République démocratique du Congo": ["Université de Kinshasa", "Université de Lubumbashi", "Université de Kisangani", "Université Catholique de Bukavu", "Université Protestante au Congo"],
  "France": ["Sorbonne Université", "Université Paris-Saclay", "Université de Strasbourg", "Aix-Marseille Université", "Université de Lyon"],
  "Belgique": ["Université libre de Bruxelles", "Université catholique de Louvain", "Université de Liège", "Université de Mons", "Université de Namur"],
  "Canada": ["Université de Montréal", "Université Laval", "Université McGill", "Université d’Ottawa", "Université de Toronto"],
  "Sénégal": ["Université Cheikh Anta Diop de Dakar", "Université Gaston Berger de Saint-Louis", "Université de Thiès", "Université de Ziguinchor"],
  "Côte d’Ivoire": ["Université Félix Houphouët-Boigny", "Université Nangui Abrogoua", "Université Alassane Ouattara", "Université de Man"],
  "Maroc": ["Université Mohammed V de Rabat", "Université Hassan II de Casablanca", "Université Cadi Ayyad", "Université Ibn Zohr", "Université Sidi Mohamed Ben Abdellah"]
};

const countrySelect = document.querySelector("#country");
const universitySelect = document.querySelector("#university");
const universityStatus = document.querySelector("#university-status");
const form = document.querySelector("#application-form");
const formMessage = document.querySelector("#form-message");
const candidatePreview = document.querySelector("#candidate-preview");
const universityCache = new Map();
let countryTranslationsPromise;
let countryCodesPromise;

const apiCountryNames = {
  "Afrique du Sud": "South Africa", "Allemagne": "Germany", "Arabie saoudite": "Saudi Arabia", "Australie": "Australia",
  "Belgique": "Belgium", "Brésil": "Brazil", "Burundi": "Burundi", "Cameroun": "Cameroon", "Canada": "Canada",
  "Chine": "China", "Colombie": "Colombia", "Côte d’Ivoire": "Ivory Coast", "Danemark": "Denmark", "Égypte": "Egypt",
  "Émirats arabes unis": "United Arab Emirates", "Espagne": "Spain", "États-Unis": "United States", "Éthiopie": "Ethiopia",
  "France": "France", "Ghana": "Ghana", "Inde": "India", "Indonésie": "Indonesia", "Italie": "Italy", "Japon": "Japan",
  "Kenya": "Kenya", "Maroc": "Morocco", "Mexique": "Mexico", "Nigeria": "Nigeria", "Norvège": "Norway",
  "Nouvelle-Zélande": "New Zealand", "Ouganda": "Uganda", "Pays-Bas": "Netherlands", "Pérou": "Peru", "Philippines": "Philippines",
  "Pologne": "Poland", "Portugal": "Portugal", "République démocratique du Congo": "Democratic Republic of the Congo",
  "République tchèque": "Czech Republic", "Royaume-Uni": "United Kingdom", "Russie": "Russia", "Rwanda": "Rwanda",
  "Sénégal": "Senegal", "Suède": "Sweden", "Suisse": "Switzerland", "Tanzanie": "Tanzania", "Tunisie": "Tunisia",
  "Turquie": "Turkey", "Zambie": "Zambia", "Zimbabwe": "Zimbabwe"
};

const apiCountryCodes = {
  "Afrique du Sud": "ZA", "Algérie": "DZ", "Angola": "AO", "Bénin": "BJ", "Botswana": "BW", "Burkina Faso": "BF",
  "Burundi": "BI", "Cameroun": "CM", "Cap-Vert": "CV", "Comores": "KM", "Congo": "CG", "Côte d’Ivoire": "CI",
  "Djibouti": "DJ", "Égypte": "EG", "Érythrée": "ER", "Eswatini": "SZ", "Éthiopie": "ET", "Gabon": "GA", "Gambie": "GM",
  "Ghana": "GH", "Guinée": "GN", "Guinée-Bissau": "GW", "Guinée équatoriale": "GQ", "Kenya": "KE", "Lesotho": "LS",
  "Liberia": "LR", "Libye": "LY", "Madagascar": "MG", "Malawi": "MW", "Mali": "ML", "Maroc": "MA", "Maurice": "MU",
  "Mauritanie": "MR", "Mozambique": "MZ", "Namibie": "NA", "Niger": "NE", "Nigeria": "NG", "Ouganda": "UG",
  "République centrafricaine": "CF", "République démocratique du Congo": "CD", "Rwanda": "RW", "Sao Tomé-et-Principe": "ST",
  "Sénégal": "SN", "Seychelles": "SC", "Sierra Leone": "SL", "Somalie": "SO", "Soudan": "SD", "Soudan du Sud": "SS",
  "Tanzanie": "TZ", "Tchad": "TD", "Togo": "TG", "Tunisie": "TN", "Zambie": "ZM", "Zimbabwe": "ZW",
  "France": "FR", "Belgique": "BE", "Canada": "CA", "Suisse": "CH", "Allemagne": "DE", "Italie": "IT", "Espagne": "ES",
  "Portugal": "PT", "Royaume-Uni": "GB", "États-Unis": "US", "Brésil": "BR", "Inde": "IN", "Chine": "CN", "Japon": "JP",
  "Australie": "AU", "Russie": "RU", "Turquie": "TR", "Maroc": "MA", "Rwanda": "RW"
};

countries.forEach((country) => {
  const option = document.createElement("option");
  option.value = country;
  option.textContent = country;
  countrySelect.append(option);
});

function renderUniversities(universities) {
  universitySelect.replaceChildren();
  universitySelect.add(new Option("Sélectionnez une université", ""));
  universities.forEach((university) => universitySelect.add(new Option(university, university)));
  universitySelect.disabled = false;
}

async function getApiCountryName(country) {
  if (apiCountryNames[country]) return apiCountryNames[country];
  countryTranslationsPromise ||= fetchWithTimeout("https://restcountries.com/v3.1/all?fields=name,translations")
    .then((response) => response.json())
    .then((items) => new Map(items.map((item) => [item.translations?.fra?.common, item.name.common])))
    .catch(() => new Map());
  const translations = await countryTranslationsPromise;
  return translations.get(country) || country;
}

async function getApiCountryCode(country) {
  if (apiCountryCodes[country]) return apiCountryCodes[country];
  countryCodesPromise ||= fetchWithTimeout("https://raw.githubusercontent.com/umpirsky/country-list/master/data/fr/country.csv")
    .then((response) => response.text())
    .then((csv) => new Map(csv.split(/\r?\n/).slice(1).filter(Boolean).map((line) => {
      const [code, rawName] = line.split(",");
      return [rawName.replace(/^"|"$/g, ""), code];
    })))
    .catch(() => new Map());
  const codes = await countryCodesPromise;
  const translatedCode = codes.get(country);
  if (translatedCode) return translatedCode;
  try {
    const normalizedCountry = country.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return [...codes.entries()].find(([name]) => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() === normalizedCountry)?.[1];
  } catch (error) {
    return undefined;
  }
}

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchOpenAlexUniversities(country) {
  const countryCode = await getApiCountryCode(country);
  if (!countryCode) return [];
  const response = await fetchWithTimeout(`https://api.openalex.org/institutions?filter=country_code:${countryCode}&per-page=200&select=display_name`);
  if (!response.ok) throw new Error("OpenAlex est indisponible.");
  const data = await response.json();
  return data.results.map((item) => item.display_name).filter(Boolean);
}

async function fetchHipolabsUniversities(country) {
  const apiCountry = await getApiCountryName(country);
  let response = await fetchWithTimeout(`https://universities.hipolabs.com/search?country=${encodeURIComponent(apiCountry)}`);
  if (!response.ok && apiCountry !== country) {
    response = await fetchWithTimeout(`https://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);
  }
  if (!response.ok) throw new Error("Hipolabs est indisponible.");
  const data = await response.json();
  return data.map((item) => item.name).filter(Boolean);
}

async function loadUniversities(country) {
  const localUniversities = universitiesByCountry[country];
  if (localUniversities) {
    renderUniversities(localUniversities);
    universityStatus.textContent = `${localUniversities.length} établissements disponibles pour ce pays.`;
    return;
  }

  if (universityCache.has(country)) {
    const cachedUniversities = universityCache.get(country);
    renderUniversities(cachedUniversities);
    universityStatus.textContent = `${cachedUniversities.length} établissements disponibles pour ce pays.`;
    return;
  }

  universitySelect.replaceChildren(new Option("Chargement des universités...", ""));
  universitySelect.disabled = true;
  universityStatus.textContent = "Recherche de tous les établissements disponibles...";

  try {
    let universities = [];
    try {
      universities = await fetchOpenAlexUniversities(country);
    } catch (error) {
      universities = [];
    }
    if (!universities.length) {
      universities = await fetchHipolabsUniversities(country);
    }
    universities = [...new Set(universities)].sort((first, second) => first.localeCompare(second));
    universityCache.set(country, universities);

    if (!universities.length) {
      universitySelect.replaceChildren(new Option("Aucune université trouvée", ""));
      universitySelect.disabled = true;
      universityStatus.textContent = "Aucun établissement n’est référencé pour ce pays.";
      return;
    }
    renderUniversities(universities);
    universityStatus.textContent = `${universities.length} établissements disponibles pour ce pays.`;
  } catch (error) {
    universitySelect.replaceChildren(new Option("Impossible de charger la liste", ""));
    universitySelect.disabled = true;
    universityStatus.textContent = "La liste nécessite une connexion internet et une page hébergée.";
  }
}

countrySelect.addEventListener("change", async () => {
  const country = countrySelect.value;
  universitySelect.replaceChildren();
  universitySelect.disabled = !country;

  if (!country) {
    universitySelect.add(new Option("Choisissez d’abord un pays", ""));
    universityStatus.textContent = "La liste se mettra à jour selon votre pays.";
    return;
  }
  await loadUniversities(country);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    formMessage.textContent = "Veuillez compléter les champs obligatoires.";
    formMessage.style.color = "#c9624c";
    form.reportValidity();
    return;
  }
  formMessage.textContent = "Votre profil est prêt. La prochaine étape sera bientôt disponible.";
  formMessage.style.color = "#2e7358";
  document.querySelector("#preview-name").textContent = `${form.elements.firstName.value} ${form.elements.lastName.value}`;
  document.querySelector("#preview-country").textContent = form.elements.country.value;
  document.querySelector("#preview-university").textContent = form.elements.university.value;
  document.querySelector("#preview-program").textContent = form.elements.program.value;
  candidatePreview.hidden = false;
  candidatePreview.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
