<script>
  import { page } from '$app/stores';
  import { Home, Trophy, User, ShieldAlert } from 'lucide-svelte';
  import clsx from 'clsx';

  const user = { email: 'sigmabread81@gmail.com' }; 

  const navItems = [
    { href: '/learn', label: 'Learn', icon: Home },
    { href: '/leaderboard', label: 'Rank', icon: Trophy },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  if (user.email === 'sigmabread81@gmail.com') {
    navItems.push({ href: '/admin', label: 'Admin', icon: ShieldAlert });
  }
</script>

<nav class="md:hidden fixed bottom-0 left-0 w-full bg-brand-dark border-t border-brand-card flex justify-around p-2 z-50 safe-area-bottom">
  {#each navItems as item}
    <a 
      href={item.href}
      class={clsx(
        "flex flex-col items-center justify-center p-2 rounded-xl transition-colors w-full",
        $page.url.pathname.startsWith(item.href) 
          ? "text-brand-blue" 
          : "text-brand-subtext"
      )}
    >
      <item.icon size={24} class="mb-1" strokeWidth={2.5} />
      <!-- <span class="text-xs font-bold uppercase">{item.label}</span> -->
    </a>
  {/each}
</nav>
