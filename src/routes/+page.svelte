<script lang="ts">
  let { data } = $props();
</script>

<div class="hero" style="text-align: center; margin-bottom: 3rem;">
  <h1>Welcome to SvelteShop</h1>
  <p>The best fake products on the internet.</p>
</div>

<div class="grid">
  {#each data.products as product}
    <article class="card">
      <img src={product.image} alt={product.title} loading="lazy" />
      <div class="card-body">
        <h2 class="card-title">{product.title}</h2>
        <p class="price">${product.price}</p>
        <div style="margin-top: auto;">
          <a
            href="/products/{product.id}"
            class="btn"
            style="width: 100%; text-align: center;">View Details</a
          >
        </div>
      </div>
    </article>
  {/each}
</div>
