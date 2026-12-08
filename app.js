const recipes = [
  {
    id: "salade-printaniere",
    title: "Salade de printemps, petits pois & feta",
    category: "Végétarien",
    type: "Végétarien",
    time: "20 min",
    level: "Très facile",
    image: "photo-1512621776951-a57141f2eefd",
    alt: "Salade fraîche aux légumes verts et herbes",
    description: "Des petits pois croquants, de la feta bien fraîche et une vinaigrette citronnée : le printemps dans l’assiette.",
    ingredients: ["250 g de petits pois", "120 g de feta", "1 citron jaune", "1 poignée de menthe fraîche", "3 c. à soupe d’huile d’olive"],
    steps: ["Faites cuire les petits pois 4 minutes dans l’eau bouillante salée, puis passez-les sous l’eau froide.", "Émiettez la feta et ciselez la menthe.", "Mélangez le jus du citron et l’huile d’olive, puis assemblez le tout. Servez bien frais."]
  },
  {
    id: "tarte-tomates",
    title: "Tarte rustique aux tomates confites",
    category: "Végétarien",
    type: "Végétarien",
    time: "50 min",
    level: "Facile",
    image: "photo-1476124369491-e7addf5db371",
    alt: "Tarte dorée aux tomates et herbes",
    description: "Une pâte croustillante, des tomates doucement confites et du thym. Le déjeuner tout trouvé des beaux jours.",
    ingredients: ["1 pâte brisée", "500 g de tomates mûres", "2 c. à soupe de moutarde", "1 branche de thym", "2 c. à soupe d’huile d’olive"],
    steps: ["Préchauffez le four à 190 °C et coupez les tomates en tranches.", "Étalez la pâte, tartinez de moutarde et répartissez les tomates en laissant un bord libre.", "Repliez les bords, ajoutez le thym et l’huile, puis enfournez 35 minutes."]
  },
  {
    id: "poulet-citron",
    title: "Poulet rôti au citron & romarin",
    category: "Plat",
    type: "À partager",
    time: "1 h 15",
    level: "Facile",
    image: "photo-1532550907401-a500c9a57435",
    alt: "Poulet doré servi avec des légumes rôtis",
    description: "Un poulet à la peau dorée, parfumé au citron et au romarin. La recette du dimanche qui fait toujours plaisir.",
    ingredients: ["1 poulet fermier", "2 citrons", "4 branches de romarin", "4 gousses d’ail", "30 g de beurre"],
    steps: ["Préchauffez le four à 200 °C. Salez et poivrez le poulet.", "Glissez un citron coupé et le romarin dans la volaille, puis frottez la peau avec le beurre.", "Enfournez environ 1 h en arrosant régulièrement. Laissez reposer 10 minutes avant de servir."]
  },
  {
    id: "pates-champignons",
    title: "Pâtes fraîches aux champignons",
    category: "Plat",
    type: "Végétarien",
    time: "30 min",
    level: "Facile",
    image: "photo-1473093295043-cdd812d0e601",
    alt: "Assiette de pâtes fraîches avec des herbes",
    description: "Des pâtes al dente, des champignons dorés et juste ce qu’il faut de parmesan. Simple et terriblement bon.",
    ingredients: ["350 g de pâtes fraîches", "300 g de champignons", "1 gousse d’ail", "50 g de parmesan", "1 poignée de persil"],
    steps: ["Nettoyez et émincez les champignons. Faites-les dorer à la poêle avec l’ail.", "Faites cuire les pâtes dans une grande casserole d’eau salée.", "Mélangez les pâtes avec les champignons et un peu d’eau de cuisson. Ajoutez le parmesan et le persil."]
  },
  {
    id: "gateau-poires",
    title: "Gâteau moelleux aux poires",
    category: "Dessert",
    type: "Dessert",
    time: "45 min",
    level: "Très facile",
    image: "photo-1499636136210-6f4ee915583e",
    alt: "Gâteau doré aux fruits maison",
    description: "Un gâteau tout doux aux poires mûres et à la vanille, à partager encore tiède autour d’un café.",
    ingredients: ["3 poires mûres", "150 g de farine", "100 g de sucre", "2 œufs", "80 g de beurre fondu"],
    steps: ["Préchauffez le four à 180 °C. Épluchez les poires et coupez-les en quartiers.", "Fouettez les œufs avec le sucre, puis incorporez la farine et le beurre.", "Versez dans un moule beurré, déposez les poires et faites cuire 30 minutes."]
  },
  {
    id: "creme-chocolat",
    title: "Crème au chocolat & fleur de sel",
    category: "Dessert",
    type: "Dessert",
    time: "25 min",
    level: "Facile",
    image: "photo-1481391319762-47dff72954d9",
    alt: "Dessert au chocolat servi dans un bol",
    description: "Une crème au chocolat noir toute simple, relevée d’une pointe de fleur de sel. À préparer à l’avance, si possible.",
    ingredients: ["150 g de chocolat noir", "40 cl de lait entier", "3 jaunes d’œufs", "35 g de sucre", "1 pincée de fleur de sel"],
    steps: ["Faites chauffer le lait sans le faire bouillir et faites fondre le chocolat à part.", "Fouettez les jaunes avec le sucre, versez le lait chaud en filet, puis reversez dans la casserole.", "Faites épaissir à feu doux sans cesser de remuer. Incorporez le chocolat et réservez au frais."]
  }
];

const products = [
  {
    id: "couteau-chef",
    name: "Couteau de chef",
    price: 68,
    description: "Acier forgé · Manche en hêtre",
    label: "Le favori",
    image: "photo-1593618998160-e34014e67546",
    alt: "Couteau de cuisine posé sur une planche"
  },
  {
    id: "planche-bois",
    name: "Planche en noyer",
    price: 54,
    description: "Noyer massif · 35 × 22 cm",
    label: "Fait pour durer",
    image: "photo-1590794056226-79ef3a8147e1",
    alt: "Planche à découper en bois naturel"
  },
  {
    id: "cocotte-fonte",
    name: "Cocotte en fonte",
    price: 129,
    description: "Fonte émaillée · 24 cm",
    label: "Belle pièce",
    image: "photo-1584990347449-a1981f63c9e6",
    alt: "Cocotte en fonte posée sur une table"
  },
  {
    id: "cuillere-bois",
    name: "Cuillère en bois",
    price: 18,
    description: "Olivier français · Façonnée à la main",
    label: "Artisanat local",
    image: "photo-1556911220-e15b29be8c8f",
    alt: "Ustensile de cuisine en bois naturel"
  }
];

const recipeGrid = document.querySelector("#recipe-grid");
const productGrid = document.querySelector("#product-grid");
const recipeSearch = document.querySelector("#recipe-search");
const emptyState = document.querySelector("#recipe-empty");
const recipeDialog = document.querySelector("#recipe-dialog");
const recipeDetail = document.querySelector("#recipe-detail");
const cartCount = document.querySelector(".cart-count");
const toast = document.querySelector("#toast");
const favorites = new Set();
const cart = new Map();
let activeCategory = "Toutes";
let toastTimeout;

const imageUrl = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

function renderRecipes() {
  const query = recipeSearch.value.trim().toLocaleLowerCase("fr");
  const visibleRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      activeCategory === "Toutes" ||
      recipe.category === activeCategory ||
      (activeCategory === "Végétarien" && recipe.type === "Végétarien");
    const matchesSearch = `${recipe.title} ${recipe.description} ${recipe.category}`
      .toLocaleLowerCase("fr")
      .includes(query);
    return matchesCategory && matchesSearch;
  });

  recipeGrid.innerHTML = visibleRecipes.map((recipe) => `
    <article class="recipe-card">
      <div class="recipe-image-wrap">
        <img class="recipe-image" src="${imageUrl(recipe.image)}" alt="${recipe.alt}" loading="lazy" />
        <span class="recipe-tag">${recipe.category}</span>
        <button
          class="favorite-button${favorites.has(recipe.id) ? " is-favorite" : ""}"
          type="button"
          data-favorite="${recipe.id}"
          aria-label="${favorites.has(recipe.id) ? "Retirer des" : "Ajouter aux"} favoris : ${recipe.title}"
          aria-pressed="${favorites.has(recipe.id)}"
        >${favorites.has(recipe.id) ? "♥" : "♡"}</button>
      </div>
      <div class="recipe-meta"><span>${recipe.time}</span><span>${recipe.level}</span></div>
      <h3>${recipe.title}</h3>
      <div class="recipe-card-bottom">
        <span>${recipe.type}</span>
        <button type="button" data-recipe="${recipe.id}">Voir la recette <span aria-hidden="true">→</span></button>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visibleRecipes.length > 0;
}

function renderProducts() {
  productGrid.innerHTML = products.map((product) => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${imageUrl(product.image, 700)}" alt="${product.alt}" loading="lazy" />
        <span class="product-label">${product.label}</span>
        <button class="add-to-cart" type="button" data-product="${product.id}" aria-label="Ajouter ${product.name} au panier">+</button>
      </div>
      <div class="product-details">
        <h3>${product.name}</h3>
        <span>${product.price} €</span>
      </div>
      <p class="product-description">${product.description}</p>
    </article>
  `).join("");
}

function showRecipe(recipeId) {
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe) return;

  recipeDetail.innerHTML = `
    <img class="detail-image" src="${imageUrl(recipe.image, 1200)}" alt="${recipe.alt}" />
    <div class="detail-content">
      <div class="recipe-meta"><span>${recipe.category}</span><span>${recipe.time}</span><span>${recipe.level}</span></div>
      <h2 id="dialog-title">${recipe.title}</h2>
      <p>${recipe.description}</p>
      <div class="detail-columns">
        <section>
          <h3>Les ingrédients</h3>
          <ul>${recipe.ingredients.map((ingredient) => `<li>${ingredient}</li>`).join("")}</ul>
        </section>
        <section>
          <h3>La préparation</h3>
          <ol>${recipe.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
        </section>
      </div>
    </div>
  `;
  recipeDialog.showModal();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

document.querySelector(".filter-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    const active = chip === button;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  renderRecipes();
});

recipeSearch.addEventListener("input", renderRecipes);

recipeGrid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const recipeId = favoriteButton.dataset.favorite;
    favorites.has(recipeId) ? favorites.delete(recipeId) : favorites.add(recipeId);
    renderRecipes();
    return;
  }

  const recipeButton = event.target.closest("[data-recipe]");
  if (recipeButton) showRecipe(recipeButton.dataset.recipe);
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (!button) return;
  const product = products.find((item) => item.id === button.dataset.product);
  if (!product) return;
  cart.set(product.id, (cart.get(product.id) || 0) + 1);
  cartCount.textContent = [...cart.values()].reduce((total, quantity) => total + quantity, 0);
  showToast(`${product.name} ajouté au panier`);
});

document.querySelector(".dialog-close").addEventListener("click", () => recipeDialog.close());
recipeDialog.addEventListener("click", (event) => {
  if (event.target === recipeDialog) recipeDialog.close();
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#newsletter-message").textContent =
    "Merci ! Ce formulaire est prêt à être relié à un service d’envoi.";
  event.currentTarget.reset();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  mainNav.classList.toggle("is-open", isOpen);
});
mainNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Ouvrir le menu");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.setAttribute("aria-pressed", String(chip.dataset.category === activeCategory));
});

renderRecipes();
renderProducts();
