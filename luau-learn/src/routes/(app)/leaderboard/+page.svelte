<script>
  import { Trophy } from 'lucide-svelte';

  const leaders = [
    { rank: 1, name: 'RobloxDev99', xp: 15400 },
    { rank: 2, name: 'LuauMaster', xp: 12300 },
    { rank: 3, name: 'You', xp: 450 },
    { rank: 4, name: 'Newbie', xp: 120 },
  ];
</script>

<div class="max-w-2xl mx-auto">
  <h1 class="text-3xl font-extrabold text-brand-yellow mb-8 text-center uppercase tracking-widest">
    Leaderboard
  </h1>

  <div class="flex flex-col gap-4">
    {#each leaders as user}
      <div class="flex items-center p-4 rounded-2xl border-2 border-brand-subtext/20 bg-brand-card hover:bg-[#2a3b42] transition-colors">
        <div class="w-12 text-2xl font-bold text-brand-subtext text-center">
          {#if user.rank <= 3}
            <Trophy size={24} class={user.rank === 1 ? 'text-brand-yellow' : user.rank === 2 ? 'text-gray-400' : 'text-orange-700'} />
          {:else}
            {user.rank}
          {/if}
        </div>
        
        <div class="flex-1 px-4">
          <div class="font-bold text-lg text-white">{user.name}</div>
        </div>
        
        <div class="font-bold text-brand-subtext">
          {user.xp} XP
        </div>
      </div>
    {/each}
  </div>
</div>
