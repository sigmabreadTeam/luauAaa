<script>
  import { COURSES } from '$lib/data/courses';
  import Button from '$lib/components/ui/Button.svelte';
  import { Star, Lock, Check } from 'lucide-svelte';

  // State: Active course
  let activeCourseId = 'basics';
  let activeCourse = COURSES.find(c => c.id === activeCourseId) || COURSES[0];

  // Mock Progress (completed lesson IDs)
  let completedLessons = ['b1-l1']; 
</script>

<div class="flex flex-col gap-8 max-w-md mx-auto">
  <!-- Course Header -->
  <header class="flex justify-between items-center mb-4">
    <h1 class="text-2xl font-bold text-brand-text">Path</h1>
    <div class="flex gap-2">
       <!-- Course Selector Mock -->
       {#each COURSES as course}
         <button 
           class="p-2 rounded-lg font-bold text-sm {activeCourseId === course.id ? 'bg-brand-card text-brand-blue' : 'text-brand-subtext'}"
           onclick={() => { activeCourseId = course.id; activeCourse = course; }}
         >
           {course.level}
         </button>
       {/each}
    </div>
  </header>

  <!-- Units -->
  {#each activeCourse.sections as section, i}
    <div class="flex flex-col gap-4 mb-8">
      <div class="bg-brand-green p-4 rounded-2xl flex justify-between items-center text-white mb-4">
        <div>
          <h2 class="text-xl font-extrabold">Unit {i + 1}</h2>
          <p class="opacity-90">{section.title}</p>
        </div>
        <Button variant="ghost" class="text-white hover:bg-white/20">Guidebook</Button>
      </div>

      <div class="flex flex-col items-center gap-6 relative">
        <!-- Lessons -->
        {#each section.lessons as lesson, j}
          {@const status = completedLessons.includes(lesson.id) ? 'completed' : (j === 0 || completedLessons.includes(section.lessons[j-1]?.id) ? 'current' : 'locked')}
          
          <div class="relative z-10">
            <Button 
              href="/learn/{activeCourse.id}/{lesson.id}"
              variant={status === 'completed' ? 'yellow' : (status === 'current' ? 'primary' : 'outline')}
              size="lg"
              class="rounded-full w-20 h-20 !p-0 flex items-center justify-center border-b-8 active:border-b-0"
              disabled={status === 'locked'}
            >
              {#if status === 'completed'}
                <Check size={32} />
              {:else if status === 'locked'}
                <Lock size={24} />
              {:else}
                <Star size={32} fill="currentColor" />
              {/if}
            </Button>
            
            <!-- Label -->
            {#if status === 'current'}
              <div class="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-brand-dark px-3 py-2 rounded-xl font-bold text-sm whitespace-nowrap animate-bounce">
                START
                <div class="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45"></div>
              </div>
            {/if}
          </div>
        {/each}

        <!-- Final Project -->
         <div class="relative z-10 mt-4">
            <Button 
              href="/learn/{activeCourse.id}/{section.finalProject.id}"
              variant="danger"
              size="lg"
              class="rounded-2xl w-24 h-24 !p-0 flex items-center justify-center border-b-8"
            >
              <Trophy size={40} />
            </Button>
            <p class="mt-2 font-bold text-brand-subtext uppercase text-xs tracking-widest">Unit Test</p>
         </div>
      </div>
    </div>
  {/each}
</div>

<script lang="ts">
import { Trophy } from 'lucide-svelte';
</script>
