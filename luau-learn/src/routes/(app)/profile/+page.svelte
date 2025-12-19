<script>
  import Button from '$lib/components/ui/Button.svelte';
  import { Flame, Zap, Clock } from 'lucide-svelte';

  const user = {
    name: 'SigmaBread',
    username: 'sigmabread81',
    joined: 'Dec 2025',
    streak: 15,
    xp: 4500,
    league: 'Diamond'
  };
</script>

<div class="max-w-2xl mx-auto">
  <div class="flex flex-col items-center mb-8 border-b-2 border-brand-subtext/20 pb-8">
    <div class="w-24 h-24 bg-brand-green rounded-full flex items-center justify-center text-4xl font-bold text-white border-4 border-brand-card mb-4">
      {user.name[0]}
    </div>
    <h1 class="text-3xl font-extrabold text-white mb-2">{user.name}</h1>
    <p class="text-brand-subtext font-bold uppercase tracking-widest">{user.username}</p>
  </div>

  <div class="grid grid-cols-2 gap-4 mb-8">
    <div class="bg-brand-card p-4 rounded-2xl border-2 border-brand-subtext/20 flex items-center gap-4">
      <Flame class="text-brand-red" size={32} />
      <div>
        <div class="font-extrabold text-xl text-white">{user.streak}</div>
        <div class="text-xs font-bold text-brand-subtext uppercase">Day Streak</div>
      </div>
    </div>
    <div class="bg-brand-card p-4 rounded-2xl border-2 border-brand-subtext/20 flex items-center gap-4">
      <Zap class="text-brand-yellow" size={32} />
      <div>
        <div class="font-extrabold text-xl text-white">{user.xp}</div>
        <div class="text-xs font-bold text-brand-subtext uppercase">Total XP</div>
      </div>
    </div>
  </div>

  <div class="flex justify-center">
    <Button variant="outline" size="lg" fullWidth>LOG OUT</Button>
  </div>
</div>
