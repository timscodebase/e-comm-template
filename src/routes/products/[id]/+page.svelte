<script lang="ts">
  let { data } = $props();
  const { product } = data;
</script>

<div
  style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start;"
>
  <img
    src={product.image}
    alt={product.title}
    style="width: 100%; border-radius: 0.5rem;"
  />

  <div>
    <small style="text-transform: uppercase; color: #666;"
      >{product.category}</small
    >
    <h1 style="margin-top: 0.5rem;">{product.title}</h1>
    <p class="price" style="font-size: 2rem;">${product.price}</p>
    <p style="line-height: 1.8; margin-bottom: 2rem;">{product.description}</p>

    <button class="btn" style="font-size: 1.2rem; padding: 1rem 2rem;"
      >Add to Cart</button
    >
  </div>
</div>
