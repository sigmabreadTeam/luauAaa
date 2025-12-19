<script>
  import Button from '$lib/components/ui/Button.svelte';
  import { Ghost } from 'lucide-svelte';
</script>

<div class="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-brand-dark">
  <div class="mb-8 animate-bounce">
    <!-- Placeholder Logo/Mascot -->
    <Ghost size={120} class="text-brand-green" />
  </div>

  <h1 class="text-3xl md:text-5xl font-extrabold mb-4 text-brand-text">
    Learn Luau the fun way!
  </h1>
  
  <p class="text-lg text-brand-subtext mb-12 max-w-md">
    Master Roblox game development with bite-sized lessons. Free, fun, and effective.
  </p>

  <div class="flex flex-col gap-4 w-full max-w-xs">
    <Button href="/learn" variant="primary" size="lg" fullWidth>
      GET STARTED
    </Button>
    
    <Button href="/login" variant="outline" size="lg" fullWidth>
      I ALREADY HAVE AN ACCOUNT
    </Button>
  </div>
</div>