<script>
  import { Search, Menu, X } from "lucide-svelte";
  let mobileOpen = false;
</script>

<header class="sticky top-0 z-50 bg-white border-b border-gray-200">
  <div class="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16">
   
      <div class="flex items-center">
        <img src="/upstox-logo.svg" alt="logo" class="h-6 w-auto" />
      </div>

      
      <nav class="hidden md:flex items-center space-x-4">
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Invest</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Trade</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">News</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Uplearn</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">About us</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Partner with us</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Pricing</a>
      </nav>

      <div class="flex items-center space-x-4">
        <div class="relative hidden lg:block">
          <Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-5 w-5" />
          <input
            type="text"
            placeholder="Search any stock, MF (E.g: AXIS BANK)"
            class="pl-10 w-80 bg-gray-50 border border-gray-200 px-4 py-1.5 rounded-2xl"
          />
        </div>

     
        <button class="hidden sm:inline-block bg-purple-900 hover:bg-purple-800 text-white px-4 py-2 rounded-full text-sm font-semibold hover:cursor-pointer">
          Open Demat Account
        </button>
        <button class="hidden sm:inline-block border border-purple-900 hover:bg-purple-800 hover:text-white text-gray-900 bg-transparent px-4 py-2 rounded-full text-sm font-semibold hover:cursor-pointer">
          Sign In
        </button>

        <button
          class="md:hidden p-2 rounded-md border border-gray-300"
          on:click={() => (mobileOpen = !mobileOpen)}
        >
          {#if mobileOpen}
            <X class="h-6 w-6 text-gray-700" />
          {:else}
            <Menu class="h-6 w-6 text-gray-700" />
          {/if}
        </button>
      </div>
    </div>
  </div>

  {#if mobileOpen}
    <div class="md:hidden border-t border-gray-200 bg-white">
      <nav class="flex flex-col space-y-2 px-4 py-4">
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Invest</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Trade</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">News</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Uplearn</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">About us</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Partner with us</a>
        <a href="/" class="text-gray-700 hover:text-purple-600 font-medium">Pricing</a>
        <button class="mt-4 bg-purple-900 hover:bg-purple-800 font-semibold text-white px-4 py-2 rounded-full hover:cursor-pointer">
          Open Demat Account
        </button>
        <button class="mt-2 border border-purple-800 text-gray-900 font-semibold hover:bg-purple-800 hover:text-white bg-transparent px-4 py-2 rounded-full hover:cursor-pointer">
          Sign In
        </button>
      </nav>
    </div>
  {/if}
</header>
