<script>
  import Button from '$lib/components/ui/Button.svelte';
  import { goto } from '$app/navigation';
  
  let email = '';
  let password = '';

  function handleLogin() {
    // In real app: await supabase.auth.signInWithPassword(...)
    // Here we simulate
    console.log('Logging in', email);
    goto('/learn');
  }
</script>

<div class="flex flex-col items-center justify-center min-h-screen bg-brand-dark p-4">
  <div class="w-full max-w-md bg-brand-card p-8 rounded-3xl border-2 border-brand-subtext/20">
    <h1 class="text-3xl font-extrabold text-center mb-8 text-white">Log in</h1>
    
    <div class="flex flex-col gap-4">
      <input 
        type="email" 
        placeholder="Email" 
        bind:value={email}
        class="bg-brand-dark border-2 border-brand-subtext/20 rounded-xl p-4 text-white placeholder-brand-subtext focus:border-brand-blue focus:outline-none transition-colors"
      />
      <input 
        type="password" 
        placeholder="Password" 
        bind:value={password}
        class="bg-brand-dark border-2 border-brand-subtext/20 rounded-xl p-4 text-white placeholder-brand-subtext focus:border-brand-blue focus:outline-none transition-colors"
      />
      
      <Button variant="primary" size="lg" fullWidth onclick={handleLogin} class="mt-4">
        LOG IN
      </Button>
      
      <div class="text-center mt-4">
        <a href="/" class="text-brand-subtext font-bold uppercase text-sm hover:text-brand-blue transition-colors">
          Forgot Password?
        </a>
      </div>
    </div>
  </div>
</div>
