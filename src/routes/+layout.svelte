<script lang="ts">
  import "../app.css";
  let { children } = $props();
</script>

<header>
  <div class="container">
    <nav>
      <a href="/" style="font-weight: bold; font-size: 1.5rem;">SvelteShop</a>
      <ul>
        <li><a href="/">Products</a></li>
        <li><a href="/demo/lucia">Account</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container">
  {@render children()}
</main>

<footer
  class="container"
  style="margin-top: 4rem; padding: 2rem 0; border-top: 1px solid #eee;"
>
  <p>&copy; {new Date().getFullYear()} SvelteShop E-Comm Template</p>
</footer>
