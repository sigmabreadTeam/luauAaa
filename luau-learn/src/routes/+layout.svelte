<script>
  import '../app.css';
  import { onMount } from 'svelte';

  let { children } = $props();
</script>

<div class="min-h-screen bg-brand-dark text-brand-text flex flex-col">
  {@render children()}
</div>