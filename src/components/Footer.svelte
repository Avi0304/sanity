<script>
    import {
        Facebook,
        InstagramIcon,
        Linkedin,
        TwitterIcon,
        Youtube,
        ChevronDown,
    } from "@lucide/svelte";

    const LinkGroup = [
        {
            title: "Popular Stocks",
            items: [
                { label: "IRFC Share Price", href: "#" },
                { label: "Adani Enterprises Share Price", href: "#" },
                { label: "Tata Power Share Price", href: "#" },
                { label: "Zomato Share Price", href: "#" },
                { label: "LIC Share Price", href: "#" },
            ],
        },
        {
            title: "Indian Indices",
            items: [
                { label: "Suzlon Share Price", href: "#" },
                { label: "HDFC Bank Share Price", href: "#" },
                { label: "Tata Steel Share Price", href: "#" },
                { label: "BEL Share Price", href: "#" },
                { label: "ITC Share Price", href: "#" },
            ],
        },
        {
            title: "Mutual Funds",
            items: [
                { label: "IREDA Share Price", href: "#" },
                { label: "NHPC Share Price", href: "#" },
                { label: "Adani Power Share Price", href: "#" },
                { label: "BHEL Share Price", href: "#" },
                { label: "Reliance Share Price", href: "#" },
            ],
        },
        {
            title: "Tools",
            items: [
                { label: "Tata Motors Share Price", href: "#" },
                { label: "RVNL Share Price", href: "#" },
                { label: "Paytm Share Price", href: "#" },
                { label: "Infosys Share Price", href: "#" },
            ],
        },
        {
            title: "IPO",
            items: [
                { label: "Apply for IPOs", href: "#" },
                { label: "Upcoming IPOs", href: "#" },
                { label: "IPO News", href: "#" },
            ],
        },
        {
            title: "Insurance",
            items: [
                { label: "Health Insurance", href: "#" },
                { label: "Term Insurance", href: "#" },
                { label: "Car Insurance", href: "#" },
            ],
        },
        {
            title: "Commodities",
            items: [
                { label: "Yes Bank Share Price", href: "#" },
                { label: "SBI Share Price", href: "#" },
                { label: "PNB Share Price", href: "#" },
                { label: "IRCTC Share Price", href: "#" },
            ],
        },
    ];

    let openIndex = null;

    function toggleAccordion(index) {
        openIndex = openIndex === index ? null : index;
    }
</script>

<footer class="bg-[#2b125b] text-white">
  <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-14">

   
    <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 text-center lg:text-left">
      
   
      <div class="flex flex-col items-center justify-center lg:items-start space-y-3">
        <img
          src="https://assets.upstox.com/website/images/upstox-footer-logo-new.svg"
          alt="footer-logo"
          width="110"
          height="51"
        />
        <span class="text-sm text-justify">
          30th Floor, Sunshine Tower, Senapati Bapat Marg,<br />
          Dadar (W), Mumbai, Maharashtra 400013
        </span>
        <div class="flex flex-col sm:flex-row sm:gap-6 gap-2 text-sm text-justify">
          <span>call: 022-41792999</span>
          <span>email: support@upstox.com</span>
        </div>
        <div class="flex items-center gap-4 pt-2">
          <Facebook class="w-6 h-6" />
          <TwitterIcon class="w-6 h-6" />
          <InstagramIcon class="w-6 h-6" />
          <Youtube class="w-6 h-6" />
          <Linkedin class="w-6 h-6" />
        </div>
      </div>

     
      <div class="rounded-2xl bg-white/10 p-4 md:p-6 w-full max-w-md mx-auto md:px-5  lg:mx-0">
        <div class="flex items-center justify-between gap-4">
          <div class="space-y-2 text-left">
            <p class="text-sm text-white/90">
              Download the mobile<br />application today
            </p>
            <div class="flex items-center gap-3">
              <a href="/">
                <img
                  src="https://assets.upstox.com/website/images/google-footer-logo.webp"
                  alt="Google Play"
                  width="32"
                  height="32"
                />
              </a>
              <a href="/">
                <img
                  src="https://assets.upstox.com/website/images/apple-footer-logo.webp"
                  alt="App Store"
                  width="32"
                  height="32"
                />
              </a>
            </div>
          </div>
          <div class="rounded-xl bg-white p-2">
            <img
              src="https://assets.upstox.com/website/images/footer-qr-code.webp"
              alt="QR code"
              width="78"
              height="78"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop  -->
    <div class="hidden md:grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 mt-12">
      {#each LinkGroup as link}
        <nav>
          <h3 class="font-semibold mb-4">{link.title}</h3>
          <ul class="space-y-2 text-sm text-white/85">
            {#each link.items as item}
              <li><a href={item.href} class="hover:underline">{item.label}</a></li>
            {/each}
          </ul>
        </nav>
      {/each}
    </div>

    <!-- Mobile  -->
    <div class="space-y-4 mt-8 px-5 lg:px-0 md:hidden">
      {#each LinkGroup as link, i}
        <div class="border-b border-white/30 pb-2">
          <button
            class="w-full flex items-center justify-between text-left font-semibold py-2"
            on:click={() => toggleAccordion(i)}
          >
            <span>{link.title}</span>
            <ChevronDown class={`w-5 h-5 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
          </button>
          {#if openIndex === i}
            <ul class="mt-2 space-y-2 text-sm text-white/85">
              {#each link.items as item}
                <li><a href={item.href} class="hover:underline">{item.label}</a></li>
              {/each}
            </ul>
          {/if}
        </div>
      {/each}
    </div>

    <!-- Stocks  -->
    <div class="mt-10 px-5 lg:px-0">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h3 class="text-lg font-bold">Stocks</h3>
        <div class="flex flex-wrap gap-x-2 gap-y-2 text-sm font-semibold">
          {#each Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ") as letter, i}
            <span class="hover:text-white/60 cursor-pointer">{letter}</span>
            {#if i < 25}
              <span class="text-gray-400">|</span>
            {/if}
          {/each}
        </div>
      </div>
    </div>

    <div class="mt-10 mb-11 md:mb-0 mx-5 lg:mx-0 border-t border-b md:py-4 py-8 border-gray-500 pt-4 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm">
      <div class="flex flex-wrap justify-center lg:justify-start gap-4 text-gray-200">
        <a href="/" class="hover:underline">Sitemap</a>
        <a href="/" class="hover:underline">Terms & Privacy</a>
        <a href="/" class="hover:underline">Security</a>
        <a href="/" class="hover:underline">Careers</a>
        <a href="/" class="hover:underline">Investor Charter</a>
        <a href="/" class="hover:underline">Client Bank Details</a>
      </div>
      <div class="text-center lg:text-right text-gray-200">
        Made with <span class="text-red-500">❤️</span> in India | © 2025 Upstox
      </div>
    </div>
  </div>
</footer>

