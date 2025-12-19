<script>
  import Button from '$lib/components/ui/Button.svelte';
  import { Users, BarChart, Shield, Ban } from 'lucide-svelte';

  // Mock Data
  let users = $state([
    { id: 1, email: 'sigmabread81@gmail.com', role: 'admin', streak: 15, banned: false },
    { id: 2, email: 'user@example.com', role: 'user', streak: 2, banned: false },
    { id: 3, email: 'banned@example.com', role: 'user', streak: 0, banned: true },
  ]);

  let currentUserEmail = 'sigmabread81@gmail.com'; // Hardcoded for demo

  function toggleBan(user) {
    user.banned = !user.banned;
  }

  function addStreak(user) {
    user.streak++;
  }
</script>

{#if currentUserEmail !== 'sigmabread81@gmail.com'}
  <div class="flex items-center justify-center h-full">
    <h1 class="text-3xl text-brand-red font-bold">ACCESS DENIED</h1>
  </div>
{:else}
  <div class="flex flex-col gap-8">
    <h1 class="text-3xl font-extrabold text-white mb-4">Admin Dashboard</h1>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-brand-card p-6 rounded-2xl border-2 border-brand-subtext/10">
        <div class="flex items-center gap-4 text-brand-blue mb-2">
          <Users />
          <span class="font-bold uppercase tracking-widest">Total Users</span>
        </div>
        <div class="text-4xl font-extrabold text-white">1,245</div>
      </div>
      <div class="bg-brand-card p-6 rounded-2xl border-2 border-brand-subtext/10">
        <div class="flex items-center gap-4 text-brand-green mb-2">
          <BarChart />
          <span class="font-bold uppercase tracking-widest">Active Today</span>
        </div>
        <div class="text-4xl font-extrabold text-white">312</div>
      </div>
      <div class="bg-brand-card p-6 rounded-2xl border-2 border-brand-subtext/10">
        <div class="flex items-center gap-4 text-brand-red mb-2">
          <Shield />
          <span class="font-bold uppercase tracking-widest">Moderators</span>
        </div>
        <div class="text-4xl font-extrabold text-white">4</div>
      </div>
    </div>

    <!-- User Management -->
    <div class="bg-brand-card rounded-2xl overflow-hidden border-2 border-brand-subtext/10">
      <table class="w-full text-left">
        <thead class="bg-brand-dark/50 text-brand-subtext uppercase text-xs font-bold tracking-wider">
          <tr>
            <th class="p-4">User</th>
            <th class="p-4">Role</th>
            <th class="p-4">Streak</th>
            <th class="p-4">Status</th>
            <th class="p-4">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-brand-dark/50">
          {#each users as user}
            <tr class="text-brand-text">
              <td class="p-4 font-bold">{user.email}</td>
              <td class="p-4">
                <span class="px-2 py-1 rounded-lg text-xs font-bold uppercase {user.role === 'admin' ? 'bg-brand-purple text-white' : 'bg-brand-dark text-brand-subtext'}">
                  {user.role}
                </span>
              </td>
              <td class="p-4 font-mono text-brand-yellow font-bold">{user.streak} 🔥</td>
              <td class="p-4">
                {#if user.banned}
                  <span class="text-brand-red font-bold flex items-center gap-1"><Ban size={16}/> BANNED</span>
                {:else}
                  <span class="text-brand-green font-bold">Active</span>
                {/if}
              </td>
              <td class="p-4 flex gap-2">
                <Button variant="outline" size="sm" onclick={() => addStreak(user)}>+ Streak</Button>
                <Button variant="danger" size="sm" onclick={() => toggleBan(user)}>
                  {user.banned ? 'Unban' : 'Ban'}
                </Button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

  </div>
{/if}
