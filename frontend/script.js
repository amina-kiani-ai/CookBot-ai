(() => {
  const recipes = window.COOKBOT_RECIPES || [];
  const categories = window.COOKBOT_CATEGORIES || [];
  const savedKey = "cookbot-favorite-recipes";
  const page = document.body.dataset.page;
  const getFavorites = () => { try { const ids=JSON.parse(localStorage.getItem(savedKey) || "[]"); return Array.isArray(ids)?ids:[]; } catch { return []; } };
  const saveFavorites = ids => { try { localStorage.setItem(savedKey, JSON.stringify(ids)); } catch { window.alert("Your browser could not save favorites. Please allow local storage for this site and try again."); } };
  const recipeUrl = id => `recipe.html?id=${encodeURIComponent(id)}`;
  const img = (recipe, cls = "") => `<img class="${cls}" src="${recipe.image}" alt="${recipe.alt}" loading="lazy" onerror="this.onerror=null;this.src='assets/recipe-fallback.svg';this.alt='CookBot recipe image placeholder'">`;

  function buildChrome() {
    const active = page === "home" ? "home" : page === "explore" ? "explore" : page === "chat" ? "chatbot" : page === "favorites" ? "favorites" : "";
    const header = document.querySelector("#site-header");
    if (header) header.innerHTML = `<header class="site-header"><div class="nav-wrap"><a class="brand" href="index.html" aria-label="CookBot AI home"><span class="brand-mark"><img src="assets/cookbot-logo.png" alt="" class="brand-logo"></span><span class="brand-copy">CookBot <em>AI</em><small>PAKISTANI KITCHEN</small></span></a><button class="menu-toggle" id="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span></button><nav class="main-nav" id="main-nav" aria-label="Main navigation"><a class="${active === "home" ? "current" : ""}" href="index.html">Home</a><a class="${active === "explore" ? "current" : ""}" href="explore.html">Explore recipes</a><a class="${active === "chatbot" ? "current" : ""}" href="chatbot.html">CookBot AI <span class="nav-spark">✳</span></a><a class="${active === "favorites" ? "current" : ""}" href="favorites.html">My favorites <span class="nav-heart">♡</span></a></nav><a class="nav-cta" href="explore.html">Find a recipe <span>↗</span></a></div></header>`;
    const footer = document.querySelector("#site-footer");
    if (footer) footer.innerHTML = `<footer class="site-footer"><div class="footer-main wrap"><div class="footer-brand"><a class="brand" href="index.html"><span class="brand-mark"><img src="assets/cookbot-logo.png" alt="" class="brand-logo"></span><span class="brand-copy">CookBot <em>AI</em><small>PAKISTANI KITCHEN</small></span></a><p>Recipes that carry the warmth of home, the richness of tradition, and the joy of sharing.</p></div><div class="footer-links"><strong>EXPLORE</strong><a href="index.html">Home</a><a href="explore.html">All recipes</a><a href="chatbot.html">CookBot assistant</a><a href="favorites.html">My favorites</a></div><div class="footer-note"><span>MADE WITH <b>♥</b> FOR THE LOVE OF PAKISTANI FOOD</span><p>Celebrating the flavors, stories, and tables of Pakistan.</p></div></div><div class="footer-bottom wrap"><span>© 2026 CookBot AI · Frontend portfolio project</span><span>Made for the love of good food <i>✳</i></span></div></footer>`;
    document.querySelector("#menu-toggle")?.addEventListener("click", e => { const button=e.currentTarget; const open=button.getAttribute("aria-expanded")!=="true"; button.setAttribute("aria-expanded",String(open)); document.querySelector("#main-nav")?.classList.toggle("open",open); });
  }

  const card = recipe => `<article class="recipe-card"> <a class="card-image-link" href="${recipeUrl(recipe.id)}">${img(recipe,"card-image")}<span class="card-category">${recipe.category}</span></a><button class="favorite-toggle ${getFavorites().includes(recipe.id)?"is-saved":""}" data-favorite="${recipe.id}" aria-label="${getFavorites().includes(recipe.id)?"Remove from":"Add to"} favorites" aria-pressed="${getFavorites().includes(recipe.id)}">${getFavorites().includes(recipe.id)?"♥":"♡"}</button><div class="card-body"><div class="card-region">${recipe.region}</div><h3><a href="${recipeUrl(recipe.id)}">${recipe.name}</a></h3><p>${recipe.description}</p><div class="card-meta"><span>◷ &nbsp;${recipe.time} min</span><span class="difficulty">${recipe.difficulty}</span></div><a class="card-link" href="${recipeUrl(recipe.id)}">View recipe <span>↗</span></a></div></article>`;
  function renderCards(target, list) { if (target) { target.innerHTML=list.length?list.map(card).join(""):""; bindFavorites(target); } }
  function syncFavoriteButtons(){const ids=getFavorites();document.querySelectorAll("[data-favorite]").forEach(button=>{const saved=ids.includes(button.dataset.favorite);button.classList.toggle("is-saved",saved);button.setAttribute("aria-pressed",String(saved));button.setAttribute("aria-label",`${saved?"Remove from":"Add to"} favorites`);button.textContent=saved?"♥":"♡";});}
  function bindFavorites(scope=document) { scope.querySelectorAll("[data-favorite]").forEach(button=>button.addEventListener("click",event=>{ event.preventDefault(); event.stopPropagation(); const id=button.dataset.favorite; const ids=getFavorites(); const next=ids.includes(id)?ids.filter(item=>item!==id):[...ids,id]; saveFavorites(next); syncFavoriteButtons(); if(page==="favorites") renderFavorites(); })); }
  function renderHome() {
    const featured=[...recipes].sort((a,b)=>b.popular-a.popular).slice(0,3);
    renderCards(document.querySelector('[data-recipe-grid="featured"]'),featured);
    renderCards(document.querySelector('[data-recipe-grid="home"]'),[...recipes].filter(r=>["nihari","daal-chawal","kheer"].includes(r.id)));
    const categoryWrap=document.querySelector("[data-categories]");
    if(categoryWrap) categoryWrap.innerHTML=categories.filter(c=>c!=="All recipes").map((name,i)=>`<a class="category-card category-${i+1}" href="explore.html?category=${encodeURIComponent(name)}"><span class="category-index">0${i+1}</span><span class="category-name">${name}</span><span class="category-arrow">↗</span></a>`).join("");
    document.querySelectorAll("[data-search-form]").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();const query=new FormData(form).get("q").trim();location.href=`explore.html?q=${encodeURIComponent(query)}`;}));
  }
  function renderExplore() {
    const filterRow=document.querySelector("[data-filter-row]"),grid=document.querySelector('[data-recipe-grid="explore"]'),label=document.querySelector("[data-results-label]");
    if(!filterRow||!grid)return;
    const params=new URLSearchParams(location.search);let selected=params.get("category")||"All recipes";let query=params.get("q")||"";
    filterRow.innerHTML=categories.map(name=>`<button type="button" class="filter-pill ${selected===name?"active":""}" data-category="${name}">${name}</button>`).join("");
    const searchInputs=document.querySelectorAll('[data-search-form] input[name="q"]');searchInputs.forEach(input=>input.value=query);
    function update(){let list=recipes.filter(r=>(selected==="All recipes"||r.category===selected)&&(!query||`${r.name} ${r.category} ${r.region} ${r.description} ${r.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())));const sort=document.querySelector("#sort-recipes")?.value||"popular";if(sort==="time")list.sort((a,b)=>a.time-b.time);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));if(sort==="popular")list.sort((a,b)=>b.popular-a.popular);renderCards(grid,list);if(label)label.textContent=`${list.length} ${list.length===1?"recipe":"recipes"}${selected!=="All recipes"?` · ${selected}`:""}${query?` matching “${query}”`:""}`;}
    filterRow.querySelectorAll("[data-category]").forEach(btn=>btn.addEventListener("click",()=>{selected=btn.dataset.category;filterRow.querySelectorAll(".filter-pill").forEach(p=>p.classList.toggle("active",p===btn));update();}));
    document.querySelector("#sort-recipes")?.addEventListener("change",update);
    document.querySelectorAll("[data-search-form]").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();query=new FormData(form).get("q").trim();update();grid.scrollIntoView({behavior:"smooth",block:"start"});}));
    update();
  }
  function quantityText(item, servings) { const amount=item.qty*servings;let value;if(Math.abs(amount-Math.round(amount))<.02)value=String(Math.round(amount));else if(amount<1){const options=[[.125,"⅛"],[.25,"¼"],[.333,"⅓"],[.5,"½"],[.667,"⅔"],[.75,"¾"]];const whole=Math.floor(amount),fraction=amount-whole;const match=options.find(x=>Math.abs(x[0]-fraction)<.035);value=(whole?whole+" ":"")+(match?match[1]:amount.toFixed(1));}else value=Number.isInteger(amount)?String(amount):amount.toFixed(1);return `${value}${item.unit?` ${item.unit}`:""} ${item.name}`; }
  function renderDetail(){
    const host=document.querySelector("#recipe-detail");if(!host)return;const id=new URLSearchParams(location.search).get("id");const recipe=recipes.find(r=>r.id===id)||recipes[0];document.title=`${recipe.name} — CookBot AI`;
    let servings=recipe.servings;const saved=getFavorites().includes(recipe.id);
    host.innerHTML=`<a class="back-link" href="explore.html">← &nbsp; All recipes</a><div class="detail-hero">${img(recipe,"detail-image")}<div class="detail-title"><span class="eyebrow">${recipe.category.toUpperCase()} · ${recipe.region.toUpperCase()}</span><h1>${recipe.name}</h1><p>${recipe.description}</p><button class="button button-outline detail-favorite ${saved?"is-saved":""}" id="detail-favorite" aria-pressed="${saved}">${saved?"♥ Saved to favorites":"♡ Save this recipe"}</button></div></div><div class="detail-stats"><div><span>PREP TIME</span><strong>${recipe.prep} min</strong></div><div><span>COOK TIME</span><strong>${recipe.cook} min</strong></div><div><span>TOTAL TIME</span><strong>${recipe.time} min</strong></div><div><span>DIFFICULTY</span><strong>${recipe.difficulty}</strong></div></div><div class="detail-layout"><section class="ingredients-panel"><div class="detail-section-head"><div><span class="eyebrow">WHAT YOU’LL NEED</span><h2>Ingredients</h2></div><div class="serving-control"><button id="servings-minus" aria-label="Reduce servings">−</button><span><b id="serving-count">${servings}</b> servings</span><button id="servings-plus" aria-label="Add servings">+</button></div></div><ul class="ingredient-list" id="ingredient-list"></ul></section><section class="instructions-panel"><span class="eyebrow">TAKE IT STEP BY STEP</span><h2>Let’s get cooking.</h2><ol class="steps-list">${recipe.steps.map((step,i)=>`<li><span class="step-num">${String(i+1).padStart(2,"0")}</span><p>${step}</p></li>`).join("")}</ol><aside class="cook-tip"><span>✳ A COOKBOT TIP</span><p>${recipe.tip}</p></aside></section></div><section class="related-section"><div class="section-head"><div><span class="eyebrow">KEEP THE GOOD FOOD COMING</span><h2>You might also <em>love</em></h2></div><a class="text-link" href="explore.html">All recipes ↗</a></div><div class="recipe-grid" id="related-recipes"></div></section>`;
    const ingredients=document.querySelector("#ingredient-list"), count=document.querySelector("#serving-count");function drawIngredients(){count.textContent=servings;ingredients.innerHTML=recipe.ingredients.map(item=>`<li><span>${quantityText(item,servings)}</span><span class="ingredient-check">○</span></li>`).join("");ingredients.querySelectorAll("li").forEach(li=>li.addEventListener("click",()=>li.classList.toggle("checked")));}
    document.querySelector("#servings-minus").addEventListener("click",()=>{servings=Math.max(1,servings-1);drawIngredients();});document.querySelector("#servings-plus").addEventListener("click",()=>{servings=Math.min(20,servings+1);drawIngredients();});drawIngredients();
    document.querySelector("#detail-favorite").addEventListener("click",e=>{let ids=getFavorites();ids=ids.includes(recipe.id)?ids.filter(x=>x!==recipe.id):[...ids,recipe.id];saveFavorites(ids);const b=e.currentTarget;const isSaved=ids.includes(recipe.id);b.classList.toggle("is-saved",isSaved);b.setAttribute("aria-pressed",String(isSaved));b.textContent=isSaved?"♥ Saved to favorites":"♡ Save this recipe";syncFavoriteButtons();});
    const related=recipe.related.map(relatedId=>recipes.find(r=>r.id===relatedId)).filter(Boolean).slice(0,3);renderCards(document.querySelector("#related-recipes"),related);
  }
  function renderFavorites(){let grid=document.querySelector('[data-recipe-grid="favorites"]');const empty=document.querySelector("#favorites-empty");const ids=getFavorites();const list=ids.map(id=>recipes.find(r=>r.id===id)).filter(Boolean);if(!list.length){grid?.remove();if(!empty){document.querySelector("main.page-main").insertAdjacentHTML("beforeend",`<section class="empty-favorites" id="favorites-empty"><div class="empty-heart">♡</div><span class="eyebrow">YOUR PERSONAL RECIPE BOOK</span><h2>You haven't saved any recipes yet!</h2><p>When you find a Pakistani dish you love, tap its heart and it will be waiting here.</p><a href="explore.html" class="button button-peach">Explore recipes <span>↗</span></a></section>`);}return;}empty?.remove();if(!grid){document.querySelector("main.page-main").insertAdjacentHTML("beforeend",`<div class="recipe-grid recipe-grid-explore" data-recipe-grid="favorites"></div>`);grid=document.querySelector('[data-recipe-grid="favorites"]');}renderCards(grid,list);}
  function initChat(){
    const form=document.querySelector("#chat-form"),input=document.querySelector("#chat-input"),log=document.querySelector("#chat-log"),status=document.querySelector("#chat-data-status");
    if(!form||!log)return;
    let chatRecipes=[];
    const stopWords=new Set(["a","an","and","are","about","can","could","do","does","for","give","how","i","in","is","it","me","my","of","please","recipe","show","tell","the","to","what","with","would","you","make","cook","need","use","much","many","long","time","steps","instructions","ingredient","ingredients","tip","tips","serving","servings"]);
    const normalize=value=>value.toLowerCase().replace(/[^a-z0-9\s-]/g," ").replace(/\s+/g," ").trim();
    const words=value=>normalize(value).split(/\s+/).filter(word=>word.length>1&&!stopWords.has(word)).map(word=>word.endsWith("ies")?word.slice(0,-3)+"y":/(ches|shes|xes|zes|oes)$/.test(word)?word.slice(0,-2):word.endsWith("s")&&!word.endsWith("ss")?word.slice(0,-1):word);
    function addMessage(text,who,label){const node=document.createElement("div");node.className=`chat-bubble ${who}`;const avatar=who==="assistant"?'<span class="bubble-avatar">✳</span>':"";node.innerHTML=`${avatar}<div><p></p><small></small></div>`;node.querySelector("p").textContent=text;node.querySelector("small").textContent=label;log.append(node);log.scrollTop=log.scrollHeight;}
    function findRecipe(message){
      const query=normalize(message),exactMatches=chatRecipes.filter(recipe=>query.includes(normalize(recipe.name))).sort((a,b)=>normalize(b.name).length-normalize(a.name).length);
      if(exactMatches.length)return exactMatches[0];
      const queryWords=words(message);let best=null,bestScore=0;
      for(const recipe of chatRecipes){const nameWords=words(recipe.name);let score=0;if(nameWords.length&&nameWords.every(word=>queryWords.includes(word)))score+=80;for(const word of queryWords){if(nameWords.includes(word))score+=8;else if(normalize(recipe.category).includes(word))score+=2;else if(recipe.ingredients.some(item=>normalize(`${item.name} ${item.unit}`).includes(word)))score+=3;}if(score>bestScore){best=recipe;bestScore=score;}}
      return bestScore>=8?best:null;
    }
    function formatIngredients(recipe){return recipe.ingredients.map(item=>`• ${item.qty}${item.unit?` ${item.unit}`:""} ${item.name}`).join("\n");}
    function answer(message){
      if(!chatRecipes.length){addMessage("I couldn't load the recipe file. Please open CookBot AI with Live Server and refresh the page.","assistant","RECIPE DATA UNAVAILABLE");return;}
      const query=normalize(message);
      if(/what can i cook|what can i make|suggest|recommend|ideas|with .* and|using |which .* (use|contain|include)|recipes? .* (use|contain|include)/.test(query)){
        const requested=words(message),matches=chatRecipes.map(item=>({recipe:item,hits:item.ingredients.reduce((count,ingredient)=>count+words(ingredient.name).filter(word=>requested.includes(word)).length,0)})).filter(item=>item.hits>0).sort((a,b)=>b.hits-a.hits).slice(0,3);
        if(matches.length)return addMessage(`Here are recipes from my collection that use ingredients you mentioned:\n${matches.map(item=>`• ${item.recipe.name} (${item.recipe.category})`).join("\n")}\nAsk me about any one for its full details.`,"assistant","RECIPE MATCHES · RECIPES.JSON");
      }
      const recipe=findRecipe(message);
      if(recipe){
        if(/\b(cooking time|cook time|time to cook)\b/.test(query)||(/\bhow long\b/.test(query)&&/\bcook(?:ing)?\b/.test(query)))return addMessage(`${recipe.name} cooking time: ${recipe.cooking_time} minutes.`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
        if(/ingredient|quantity|quantities|how much|what .* need|what .* use/.test(query))return addMessage(`${recipe.name} ingredients (for ${recipe.servings} servings):\n${formatIngredients(recipe)}`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
        if(/serving|servings|how many people/.test(query))return addMessage(`${recipe.name} serves ${recipe.servings} people.`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
        if(/instruction|step|how to|how do i|how can i|\bmake\b|\bcook\b|prepare/.test(query))return addMessage(`${recipe.name} cooking instructions:\n${recipe.instructions.map((step,index)=>`${index+1}. ${step}`).join("\n")}`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
        if(/prep|preparation|cook time|cooking time|total time|how long|time/.test(query))return addMessage(`${recipe.name} takes ${recipe.preparationTimeMinutes} minutes to prepare and ${recipe.cookingTimeMinutes} minutes to cook. Total time: ${recipe.totalTimeMinutes} minutes.`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
        if(/tip|tips|advice|secret/.test(query))return addMessage(`${recipe.name} tip: ${recipe.tips}`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
        return addMessage(`${recipe.name} (${recipe.category})\n${recipe.description}\nPreparation: ${recipe.preparationTimeMinutes} min · Cooking: ${recipe.cookingTimeMinutes} min · Total: ${recipe.totalTimeMinutes} min\nServes ${recipe.servings} · ${recipe.difficulty}\nAsk me for its ingredients, instructions, or cooking tips.`,"assistant",`FROM RECIPES.JSON · ${recipe.name.toUpperCase()}`);
      }
      addMessage("I couldn't find that dish or detail in my recipe collection. Try a recipe name from Explore Recipes, or ask about its ingredients, quantities, instructions, time, servings, or tips.","assistant","NO MATCH IN RECIPES.JSON");
    }
    function submit(message){const text=message.trim();if(!text)return;addMessage(text,"user","YOU");answer(text);}
    form.addEventListener("submit",event=>{event.preventDefault();submit(input.value);input.value="";input.focus();});
    document.querySelectorAll(".suggestion-chip").forEach(button=>button.addEventListener("click",()=>submit(button.textContent)));
    document.querySelector("#clear-chat")?.addEventListener("click",()=>{log.innerHTML="";addMessage("Assalamu alaikum! Ask me about any Pakistani recipe in my collection.","assistant","COOKBOT · RECIPE ASSISTANT");});
    fetch("recipes.json").then(response=>{if(!response.ok)throw new Error("Recipe JSON could not be loaded");return response.json();}).then(data=>{if(!Array.isArray(data))throw new Error("Recipe JSON format is invalid");chatRecipes=data;status.textContent=`${data.length} recipes loaded`;}).catch(()=>{status.textContent="Recipe data unavailable";});
  }
  buildChrome();
  if(page==="home")renderHome();
  if(page==="explore")renderExplore();
  if(page==="recipe")renderDetail();
  if(page==="favorites")renderFavorites();
  if(page==="chat")initChat();
  window.addEventListener("storage",event=>{if(event.key!==savedKey)return;if(page==="favorites")renderFavorites();else{syncFavoriteButtons();const detailButton=document.querySelector("#detail-favorite");if(detailButton){const saved=getFavorites().includes(new URLSearchParams(location.search).get("id"));detailButton.classList.toggle("is-saved",saved);detailButton.setAttribute("aria-pressed",String(saved));detailButton.textContent=saved?"♥ Saved to favorites":"♡ Save this recipe";}}});
})();
