<script>
  import { page } from '$app/stores';
  import Button from '$lib/components/ui/Button.svelte';
  import { X, Heart, CheckCircle, AlertCircle } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  
  let { data } = $props();
  let { lesson, course } = data;

  let userCode = $state(lesson.challenge.starterCode);
  let status = $state('idle'); // idle, correct, wrong
  let feedback = $state('');

  function checkCode() {
    // Simple check logic
    const normalizedUser = userCode.replace(/\s+/g, ' ').trim();
    const normalizedSolution = lesson.challenge.solution.replace(/\s+/g, ' ').trim();
    const normalizedExpected = lesson.challenge.expectedOutput?.replace(/\s+/g, ' ').trim();

    // Check if output matches (simulated) OR if code matches solution
    // In a real app, we'd run a Luau interpreter (wasm)
    
    if (normalizedUser.includes(normalizedSolution) || (normalizedExpected && normalizedUser.includes(normalizedExpected))) {
      status = 'correct';
      feedback = 'Good job!';
    } else {
      status = 'wrong';
      feedback = `Expected: ${lesson.challenge.expectedOutput || 'Something else'}`;
    }
  }

  function nextLesson() {
    // Logic to find next lesson would go here
    goto('/learn');
  }
</script>

<!-- Fullscreen Overlay for Lesson -->
<div class="fixed inset-0 z-50 bg-brand-dark flex flex-col">
  
  <!-- Header -->
  <header class="flex items-center justify-between p-4 px-6 border-b border-brand-card">
    <button onclick={() => goto('/learn')} class="text-brand-subtext hover:text-white">
      <X size={28} />
    </button>
    
    <div class="flex-1 mx-4 bg-brand-card h-4 rounded-full overflow-hidden">
      <div class="bg-brand-green h-full w-1/3 transition-all"></div>
    </div>

    <div class="flex items-center gap-2 text-brand-red font-bold text-lg">
      <Heart fill="currentColor" /> 5
    </div>
  </header>

  <!-- Content -->
  <main class="flex-1 flex flex-col md:flex-row max-w-6xl mx-auto w-full p-4 gap-6 overflow-hidden">
    
    <!-- Left: Explanation -->
    <div class="flex-1 overflow-y-auto p-4">
      <h1 class="text-2xl font-extrabold mb-4">{lesson.title}</h1>
      <div class="prose prose-invert prose-lg mb-8 text-brand-subtext">
        <p class="whitespace-pre-line">{lesson.content}</p>
      </div>
      
      <div class="bg-brand-card p-6 rounded-2xl border-2 border-brand-subtext/20">
        <h3 class="font-bold text-white mb-2">Challenge</h3>
        <p class="text-brand-subtext">{lesson.challenge.description}</p>
      </div>
    </div>

    <!-- Right: Editor -->
    <div class="flex-1 flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden border-2 border-brand-card">
      <div class="bg-[#252526] px-4 py-2 text-xs text-brand-subtext font-mono border-b border-black">
        main.luau
      </div>
      <textarea
        bind:value={userCode}
        class="flex-1 w-full bg-[#1e1e1e] text-white p-4 font-mono text-sm resize-none focus:outline-none"
        spellcheck="false"
      ></textarea>
    </div>

  </main>

  <!-- Footer -->
  <footer class={
    `p-4 px-6 border-t-2 border-brand-card transition-colors ` + 
    (status === 'correct' ? 'bg-[#d7ffb8] border-none' : 
     status === 'wrong' ? 'bg-[#ffdfe0] border-none' : 'bg-brand-dark')
  }>
    <div class="max-w-4xl mx-auto flex justify-between items-center">
      
      {#if status === 'correct'}
        <div class="flex items-center gap-4 text-green-700">
          <div class="bg-white p-2 rounded-full"><CheckCircle size={32} /></div>
          <div>
            <div class="font-extrabold text-xl">Correct!</div>
            <div class="text-sm">{feedback}</div>
          </div>
        </div>
        <Button variant="primary" onclick={nextLesson} class="w-32">CONTINUE</Button>
      {:else if status === 'wrong'}
        <div class="flex items-center gap-4 text-red-700">
          <div class="bg-white p-2 rounded-full"><X size={32} /></div>
          <div>
            <div class="font-extrabold text-xl">Incorrect</div>
            <div class="text-sm">{feedback}</div>
          </div>
        </div>
        <Button variant="danger" onclick={() => status = 'idle'} class="w-32">RETRY</Button>
      {:else}
        <Button variant="ghost" class="text-brand-subtext hover:bg-brand-card" onclick={() => goto('/learn')}>
          SKIP
        </Button>
        <Button variant="primary" onclick={checkCode} class="w-full md:w-48">
          CHECK
        </Button>
      {/if}

    </div>
  </footer>

</div>
