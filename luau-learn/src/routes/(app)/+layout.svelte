<script>
  import Sidebar from '$lib/components/layout/Sidebar.svelte';
  import MobileNav from '$lib/components/layout/MobileNav.svelte';
  let { children } = $props();
</script>

<div class="flex min-h-screen bg-brand-dark">
  <Sidebar />
  
  <main class="flex-1 md:ml-64 pb-20 md:pb-0 p-4 md:p-8 max-w-4xl mx-auto w-full">
    {@render children()}
  </main>

  <MobileNav />
</div>
