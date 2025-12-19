<script>
  import { page } from '$app/stores';
  import { Home, Trophy, User, ShieldAlert, BookOpen } from 'lucide-svelte';
  import clsx from 'clsx';

  // Mock user for now - in real app, get from store
  const user = { email: 'sigmabread81@gmail.com' }; 

  const navItems = [
    { href: '/learn', label: 'Learn', icon: Home },
    { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  if (user.email === 'sigmabread81@gmail.com') {
    navItems.push({ href: '/admin', label: 'Admin', icon: ShieldAlert });
  }
</script>

<aside class="hidden md:flex flex-col w-64 h-screen border-r border-brand-card p-4 fixed left-0 top-0 bg-brand-dark overflow-y-auto">
  <div class="mb-8 px-4">
    <span class="text-brand-green text-3xl font-extrabold tracking-tight">LuauLearn</span>
  </div>

  <nav class="flex flex-col gap-2">
    {#each navItems as item}
      <a 
        href={item.href}
        class={clsx(
          "flex items-center gap-4 px-4 py-3 rounded-xl font-bold uppercase tracking-widest transition-colors border-2 border-transparent",
          $page.url.pathname.startsWith(item.href) 
            ? "bg-brand-card border-brand-blue text-brand-blue" 
            : "text-brand-subtext hover:bg-brand-card"
        )}
      >
        <item.icon size={28} />
        {item.label}
      </a>
    {/each}
  </nav>
</aside>
