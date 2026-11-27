/**
 * KurdCloud (کوردکلاود) - Main Interactive Application Script
 * Academic Cloud Computing Project — Pure Vanilla JS (ES6+)
 */

'use strict';

/* ==========================================================================
   1. BILINGUAL DICTIONARY (Central Kurdish 'ckb' & English 'en')
   ========================================================================== */
const translations = {
  ckb: {
    pageTitle: 'کوردکلاود: سەکۆیەکی یەکگرتووی کلاود کۆمپیوتینگ بۆ خزمەتگوزارییەکانی میوانداریکردنی سێرڤەر و تۆمارکردنی دۆمەین',
    brand: {
      name: 'کوردکلاود',
      sub: 'KurdCloud'
    },
    nav: {
      home: 'سەرەکی',
      domains: 'دۆمەینەکان',
      hosting: 'پاکێجەکانی هۆستینگ',
      calculator: 'ژمێرەری سێرڤەر',
      features: 'تایبەتمەندییەکان',
      faq: 'پرسیارە باوەکان'
    },
    hero: {
      badge: 'ژێرخانی کلاودی نەوەی نوێ • 99.99% Uptime SLA',
      title: 'هێزی هەورەکان بخەرە خزمەت پڕۆژەکانت لەگەڵ <span class="gradient-text">کوردکلاود</span>',
      subtitle: 'کوردکلاود: سەکۆیەکی یەکگرتووی کلاود کۆمپیوتینگ بۆ خزمەتگوزارییەکانی میوانداریکردنی سێرڤەر و تۆمارکردنی دۆمەین',
      searchPlaceholder: 'ناوی دۆمەین بنووسە (بۆ نموونە: kurdistan.krd یان myproject.com)',
      searchBtn: 'گەڕان بۆ دۆمەین',
      searching: 'پشکنینی بەردەستبوونی دۆمەین لە سێرڤەرەکانی DNS...',
      statUptime: 'بەردەستبوونی گەرەنتیکراو',
      statLatency: 'خێرایی وەڵامدانەوەی ناوخۆیی',
      statStorage: 'هارددیسکی خێرای سێرڤەر',
      statSupport: 'پشتگیری تەکنیکی کوردی',
      available: 'بەردەستە بۆ تۆمارکردن',
      taken: 'پێشتر تۆمارکراوە',
      altTitle: 'پێشنیازی پاشگرە جێگرەوەکان:',
      addDomain: 'زیادکردن بۆ سەبەتە',
      added: 'لە سەبەتەدایە',
      invalidDomain: 'تکایە ناوێکی دروستی دۆمەین بنووسە (بۆ نموونە: myproject.com)'
    },
    pricing: {
      tag: 'پاکێجەکانی میوانداریکردن',
      title: 'پاکێجە گونجاوەکانی کلاود هۆستینگ',
      desc: 'سێرڤەرەکانمان بە تەکنەلۆژیای NVMe و گەشەکردنی خۆکار کاردەکەن بۆ خێراترین ئەزموون.',
      monthly: 'مانگانە',
      yearly: 'ساڵانە',
      save20: '٢٠٪ داشکاندن',
      perMonth: '/ مانگ',
      perMonthYearly: '/ مانگ (ساڵانە)',
      mostPopular: 'باوترین هەڵبژاردە',
      specUptime: '99.99% Uptime SLA',
      specSSL: 'بڕوانامەی SSLی بێبەرامبەر',
      addToCart: 'زیادکردن بۆ سەبەتە',
      tier1: {
        name: 'میوانداریکردنی هەوری هاوبەش',
        tagline: 'گونجاوە بۆ وێبسایتی کەسی، بلۆگ و پڕۆژەی خوێندکاری',
        spec1: '٢ ناوکی vCPU هاوبەش',
        spec2: '٤ گێگابایت RAM',
        spec3: '٥٠ گێگابایت NVMe SSD',
        spec4: 'باندویدی ٢ تێرابایت'
      },
      tier2: {
        name: 'سێرڤەری هەوری VPS',
        tagline: 'سەرچاوەی تەرخانکراو بۆ ئەپڵیکەیشن و بزنسەکان',
        spec1: '٦ ناوکی vCPU تەرخانکراو',
        spec2: '١٦ گێگابایت DDR5 RAM',
        spec3: '٢٠٠ گێگابایت NVMe SSD',
        spec4: 'باندویدی بێسنوور (10 Gbps)'
      },
      tier3: {
        name: 'سێرڤەری هەوری تایبەت',
        tagline: 'هێزی ڕەهای هاردوێر بۆ سیستەمە گەورەکان و AI',
        spec1: '١٦ ناوکی vCPU تایبەت',
        spec2: '٦٤ گێگابایت ECC RAM',
        spec3: '١ تێرابایت NVMe RAID-10',
        spec4: 'باندویدی بێسنوور + IP تایبەت'
      }
    },
    calc: {
      tag: 'بەپێی پێویستی خۆت',
      title: 'ژمێرەری سێرڤەری کلاودی تایبەت',
      desc: 'سەرچاوەکانی سێرڤەرەکەت دیاری بکە و تێچووی مانگانە و کاتژمێری ڕاستەوخۆ ببینە.',
      cpuLabel: 'ژمارەی ناوکەکان (vCPU)',
      ramLabel: 'بیرگەی کاتی (RAM)',
      storageLabel: 'بیرگەی NVMe SSD',
      regionLabel: 'ناوەندی داتا (Data Center)',
      regionErbil: 'هەولێر - کوردستان (Erbil Edge)',
      regionFrankfurt: 'فرانکفۆرت - ئەڵمانیا (EU-Central)',
      regionVirginia: 'ڤێرجینیا - ئەمریکا (US-East)',
      summaryTitle: 'پوختەی سێرڤەری تایبەت',
      specCpu: 'پرۆسێسەر',
      specRam: 'ڕام',
      specStorage: 'بیرگەی NVMe',
      specNetwork: 'هێڵی ئینتەرنێت',
      monthlyEst: 'تێچووی مەزەندەکراوی مانگانە',
      hourlyEst: 'تێچووی کاتژمێری',
      addBtn: 'زیادکردنی ئەم سێرڤەرە بۆ سەبەتە',
      customServerName: 'سێرڤەری کلاودی تایبەت'
    },
    features: {
      tag: 'تەلارسازی کلاود',
      title: 'بنەما سەرەکییەکانی کلاود کۆمپیوتینگ لە کوردکلاود',
      desc: 'دیزاینی ژێرخانەکەمان لەسەر بنەمای ستانداردە جیهانییەکانی کلاود دامەزراوە بۆ دڵنیابوون لە بەردەوامی و ئاسایش.',
      f1: {
        title: 'گەشەکردنی خۆکار (Auto-Scaling)',
        desc: 'سەرچاوەکانی CPU و RAM بە شێوەیەکی خۆکار زیاد و کەم دەکەن بەپێی قەبارەی سەردانیکەران بەبێ وەستانی سێرڤەر.'
      },
      f2: {
        title: 'دابەشکردنی بار (Load Balancing)',
        desc: 'دابەشکردنی زیرەکانەی هاتوچۆی بەکارهێنەران بەسەر چەندین گرێدا بۆ ڕێگریکردن لە قەرەباڵغی و دڵنیابوون لە خێرایی.'
      },
      f3: {
        title: 'پاراستنی DDoS و ئاسایشی Zero Trust',
        desc: 'فلتەرکردنی هێرشە ئەلیکترۆنییەکان لە ئاستی L3/L4/L7 لەگەڵ کۆدکردنی تەواوی زانیارییەکان و پشکنینی بەردەوام.'
      },
      f4: {
        title: 'بەردەستبوونی بەرز (99.99% Uptime)',
        desc: 'سیستەمی هاوتەریب (Redundant Failover) گەرەنتی دەکات کە وێبسایتەکەت هەمیشە بەردەست بێت تەنانەت لە کاتی چاککردنەوەدا.'
      },
      f5: {
        title: 'ناوەندەکانی داتای جیهانی',
        desc: 'بوونی سێرڤەر لە هەولێر، ئەورووپا و ئەمریکا لەگەڵ تۆڕی Anycast DNS بۆ کەمترین کاتی چاوەڕوانی لە هەموو جیهان.'
      },
      f6: {
        title: 'هەڵگرتنی خێرای NVMe و پاشەکەوت',
        desc: 'خوێندنەوە و نووسینی خێرا بە تەکنەلۆژیای NVMe RAID-10 لەگەڵ وێنەگرتنی ڕۆژانەی خۆکار (Automated Snapshots).'
      }
    },
    domains: {
      tag: 'نرخی دۆمەینەکان',
      title: 'نرخی تۆمارکردن، نوێکردنەوە و گواستنەوەی دۆمەین',
      desc: 'نرخی شەفاف و ڕوون بۆ باوترین پاشگرە جیهانی و ناوخۆییەکان بەبێ تێچووی شاراوە.',
      filterAll: 'هەمووی',
      filterPopular: 'باوترین',
      filterRegional: 'کوردی و ناوخۆیی',
      filterTech: 'تەکنەلۆژیا و ڕێکخراو',
      filterPlaceholder: 'فلتەرکردنی پاشگر...',
      colTld: 'پاشگری دۆمەین',
      colCategory: 'جۆر',
      colRegister: 'تۆمارکردن (ساڵانە)',
      colRenew: 'نوێکردنەوە',
      colTransfer: 'گواستنەوە',
      colAction: 'کردار',
      catPopular: 'باوترین',
      catRegional: 'ناوخۆیی',
      catTech: 'تەکنەلۆژیا',
      registerBtn: 'تۆمارکردن',
      emptyTable: 'هیچ پاشگرێک نەدۆزرایەوە.'
    },
    faq: {
      tag: 'پرسیار و وەڵام',
      title: 'پرسیارە باوەکان',
      q1: 'جیاوازی نێوان Shared Hosting و Cloud VPS چییە؟',
      a1: 'لە هۆستینگی هاوبەشدا سەرچاوەکان لەگەڵ بەکارهێنەرانی تر هاوبەش دەکرێن، بەڵام لە Cloud VPS دا CPU و RAM بە تەواوی بۆ تۆ تەرخان دەکرێن و دەتوانیت بە خۆکار زیادیان بکەیت.',
      q2: 'چۆن دەتوانم دۆمەینی .krd تۆمار بکەم؟',
      a2: 'لە بەشی گەڕان لە سەرەوەی پەڕەکە ناوی دۆمەینەکە بە پاشگری .krd بنووسە، دوای دڵنیابوون لە بەردەستبوونی، زیادی بکە بۆ سەبەتە و لە ماوەی چەند خولەکێکدا چالاک دەکرێت.',
      q3: 'ئایا دەکرێت سەرچاوەکانی سێرڤەر لە داهاتوودا زیاد بکرێت؟',
      a3: 'بەڵێ، لە ڕێگەی تەکنەلۆژیای Auto-Scaling و Vertical Scaling دەتوانیت لە هەر کاتێکدا CPU، RAM و بیرگەی NVMe زیاد بکەیت بەبێ لەدەستدانی داتا.',
      q4: 'سیستەمی DNS چۆن کاردەکات و چەند خێرایە؟',
      a4: 'ئێمە تۆڕی Anycast DNS بەکاردەهێنین کە لە نزیکترین ناوەندی داتاوە وەڵامی داواکارییەکان دەداتەوە، ئەمەش خێرایی کردنەوەی وێبسایت و سەقامگیری زیاد دەکات.'
    },
    contact: {
      tag: 'پەیوەندی و پشتگیری',
      title: 'پەیوەندیمان پێوە بکە',
      desc: 'پرسیارێکت هەیە دەربارەی سێرڤەر یان دۆمەین؟ تیمەکەمان ٢٤/٧ ئامادەیە.',
      nameLabel: 'ناوی تەواو',
      namePlaceholder: 'ناوەکەت بنووسە...',
      emailLabel: 'ئیمەیڵ',
      subjectLabel: 'بابەت',
      subjectPlaceholder: 'بۆ نموونە: پرسیار دەربارەی Cloud VPS',
      messageLabel: 'نامەکەت',
      messagePlaceholder: 'وردەکاری داواکارییەکەت بنووسە...',
      submitBtn: 'ناردنی نامە',
      successMsg: 'سوپاس! نامەکەت بە سەرکەوتوویی نێردرا. تیمی کوردکلاود بە زوویی وەڵامت دەداتەوە.',
      errName: 'تکایە ناوی تەواو بنووسە (لانیکەم ٣ پیت).',
      errEmail: 'تکایە ناونیشانێکی دروستی ئیمەیڵ بنووسە.',
      errSubject: 'تکایە بابەتی نامەکە بنووسە.',
      errMessage: 'تکایە نامەکەت بنووسە (لانیکەم ١٠ پیت).'
    },
    footer: {
      summary: 'کوردکلاود: سەکۆیەکی یەکگرتووی کلاود کۆمپیوتینگ بۆ خزمەتگوزارییەکانی میوانداریکردنی سێرڤەر و تۆمارکردنی دۆمەین.',
      quickLinks: 'بەستەرە خێراکان',
      resources: 'زانیاری و پشتگیری',
      studentsLabel: 'قوتابییەکان:',
      supervisorLabel: 'سەرپەرشتیار:',
      academicCredit: 'پڕۆژەی وانەی کلاود کۆمپیوتینگ — دیزاین و گەشەپێدانی بۆ ئەرکی زانکۆیی',
      copyright: '© ٢٠٢٦ کوردکلاود (KurdCloud). هەموو مافەکان پارێزراون.'
    },
    cart: {
      title: 'سەبەتەی داواکاری',
      empty: 'سەبەتەکەت بەتاڵە. دۆمەینێک یان سێرڤەرێک زیاد بکە.',
      total: 'کۆی گشتی:',
      checkout: 'تەواوکردنی داواکاری',
      clear: 'بەتاڵکردنەوەی سەبەتە',
      addedToast: 'زیادکرا بۆ سەبەتە!',
      removedToast: 'لە سەبەتە لابرا.',
      clearedToast: 'سەبەتە بەتاڵ کرایەوە.'
    },
    modal: {
      title: 'داواکارییەکەت بە سەرکەوتوویی تۆمارکرا!',
      desc: 'ئەمە تاقیکردنەوەیەکی هاوشێوەکراوە بۆ پڕۆژەی زانکۆیی کلاود کۆمپیوتینگ. سەرچاوەکانت ئامادەن بۆ کارپێکردن.',
      close: 'داخستن و گەڕانەوە',
      orderId: 'ژمارەی داواکاری:',
      itemsCount: 'ژمارەی بەرهەمەکان:',
      totalPaid: 'کۆی گشتی:'
    }
  },
  en: {
    pageTitle: 'KurdCloud: An Integrated Cloud Computing Platform for Server Hosting Services and Domain Name Registration',
    brand: {
      name: 'KurdCloud',
      sub: 'کوردکلاود'
    },
    nav: {
      home: 'Home',
      domains: 'Domains',
      hosting: 'Hosting Plans',
      calculator: 'Calculator',
      features: 'Features',
      faq: 'FAQ'
    },
    hero: {
      badge: 'Next-Gen Cloud Infrastructure • 99.99% Uptime SLA',
      title: 'Power Your Projects in the Cloud with <span class="gradient-text">KurdCloud</span>',
      subtitle: 'KurdCloud: An Integrated Cloud Computing Platform for Server Hosting Services and Domain Name Registration',
      searchPlaceholder: 'Enter a domain name (e.g., myproject.com or kurdistan.krd)',
      searchBtn: 'Search Domain',
      searching: 'Querying DNS servers for domain availability...',
      statUptime: 'Guaranteed Uptime',
      statLatency: 'Low Regional Latency',
      statStorage: 'High-Speed Server Storage',
      statSupport: '24/7 Technical Support',
      available: 'Available for Registration',
      taken: 'Already Registered',
      altTitle: 'Alternative TLD Suggestions:',
      addDomain: 'Add to Cart',
      added: 'In Cart',
      invalidDomain: 'Please enter a valid domain name (e.g., myproject.com)'
    },
    pricing: {
      tag: 'Cloud Hosting Plans',
      title: 'Scalable Cloud Hosting for Every Workload',
      desc: 'Powered by NVMe Gen4 storage and intelligent auto-scaling for maximum performance.',
      monthly: 'Monthly',
      yearly: 'Yearly',
      save20: 'Save 20%',
      perMonth: '/ mo',
      perMonthYearly: '/ mo (yearly)',
      mostPopular: 'Most Popular',
      specUptime: '99.99% Uptime SLA',
      specSSL: 'Free Automated SSL',
      addToCart: 'Add to Cart',
      tier1: {
        name: 'Shared Cloud Hosting',
        tagline: 'Ideal for personal websites, blogs, and university projects',
        spec1: '2 Shared vCPU Cores',
        spec2: '4 GB RAM',
        spec3: '50 GB NVMe SSD',
        spec4: '2 TB Bandwidth'
      },
      tier2: {
        name: 'Cloud VPS Server',
        tagline: 'Dedicated virtual resources for web apps and growing businesses',
        spec1: '6 Dedicated vCPU Cores',
        spec2: '16 GB DDR5 RAM',
        spec3: '200 GB NVMe SSD',
        spec4: 'Unlimited Bandwidth (10 Gbps)'
      },
      tier3: {
        name: 'Dedicated Cloud Server',
        tagline: 'Bare-metal cloud power for enterprise systems and AI workloads',
        spec1: '16 Dedicated vCPU Cores',
        spec2: '64 GB ECC RAM',
        spec3: '1 TB NVMe RAID-10',
        spec4: 'Unlimited Bandwidth + Dedicated IP'
      }
    },
    calc: {
      tag: 'Custom Configuration',
      title: 'Interactive Custom Cloud Server Calculator',
      desc: 'Configure your exact vCPU, RAM, and NVMe storage requirements with real-time pricing.',
      cpuLabel: 'vCPU Cores',
      ramLabel: 'Memory (RAM)',
      storageLabel: 'NVMe SSD Storage',
      regionLabel: 'Data Center Region',
      regionErbil: 'Erbil - Kurdistan (Erbil Edge)',
      regionFrankfurt: 'Frankfurt - Germany (EU-Central)',
      regionVirginia: 'Virginia - USA (US-East)',
      summaryTitle: 'Custom Server Summary',
      specCpu: 'Processor',
      specRam: 'Memory',
      specStorage: 'NVMe Storage',
      specNetwork: 'Network Uplink',
      monthlyEst: 'Estimated Monthly Cost',
      hourlyEst: 'Hourly Rate',
      addBtn: 'Add Custom Server to Cart',
      customServerName: 'Custom Cloud Server'
    },
    features: {
      tag: 'Cloud Architecture',
      title: 'Core Cloud Computing Principles at KurdCloud',
      desc: 'Built on modern distributed cloud architecture to guarantee high availability, elasticity, and security.',
      f1: {
        title: 'Auto-Scaling',
        desc: 'Automatically scales CPU and RAM resources up or down based on real-time traffic spikes without downtime.'
      },
      f2: {
        title: 'Load Balancing',
        desc: 'Distributes incoming network traffic intelligently across multiple healthy nodes to prevent bottlenecks.'
      },
      f3: {
        title: 'DDoS Protection & Zero Trust Security',
        desc: 'Multi-layer L3/L4/L7 DDoS mitigation combined with end-to-end encryption and strict Zero Trust access control.'
      },
      f4: {
        title: 'High Availability (99.99% Uptime)',
        desc: 'Redundant failover clusters ensure your applications stay online even during hardware maintenance.'
      },
      f5: {
        title: 'Global Data Centers',
        desc: 'Strategically located nodes in Erbil, Europe, and North America backed by Anycast DNS for ultra-low latency.'
      },
      f6: {
        title: 'NVMe Storage & Automated Snapshots',
        desc: 'Blazing-fast NVMe RAID-10 arrays paired with daily automated backups and instant point-in-time recovery.'
      }
    },
    domains: {
      tag: 'Domain Pricing',
      title: 'Transparent Domain Registration, Renewal & Transfer',
      desc: 'Clear, predictable annual pricing for top global and regional domain extensions.',
      filterAll: 'All',
      filterPopular: 'Popular',
      filterRegional: 'Kurdish & Regional',
      filterTech: 'Tech & Org',
      filterPlaceholder: 'Filter extension...',
      colTld: 'Extension',
      colCategory: 'Category',
      colRegister: 'Register (1 Yr)',
      colRenew: 'Renew',
      colTransfer: 'Transfer',
      colAction: 'Action',
      catPopular: 'Popular',
      catRegional: 'Regional',
      catTech: 'Tech / Org',
      registerBtn: 'Register',
      emptyTable: 'No matching domain extensions found.'
    },
    faq: {
      tag: 'Support & Answers',
      title: 'Frequently Asked Questions',
      q1: 'What is the difference between Shared Hosting and Cloud VPS?',
      a1: 'Shared Hosting shares server resources among multiple users, whereas a Cloud VPS provides dedicated vCPU and RAM with root access and auto-scaling capabilities.',
      q2: 'How can I register a .krd domain name?',
      a2: 'Enter your desired name with the .krd extension in the search bar above, check availability, add it to your cart, and complete the instant registration.',
      q3: 'Can I upgrade my server resources later?',
      a3: 'Yes! Through vertical and horizontal auto-scaling, you can increase vCPU, RAM, and NVMe storage anytime without data loss or migration.',
      q4: 'How fast and reliable is KurdCloud DNS?',
      a4: 'We operate an Anycast DNS network that routes queries to the nearest data center, ensuring sub-15ms resolution and DDoS resilience.'
    },
    contact: {
      tag: 'Contact & Support',
      title: 'Get in Touch',
      desc: 'Have questions about cloud servers or domain registration? Our team is available 24/7.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name...',
      emailLabel: 'Email Address',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g., Inquiry about Cloud VPS',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message details...',
      submitBtn: 'Send Message',
      successMsg: 'Thank you! Your message has been sent successfully. KurdCloud support will respond shortly.',
      errName: 'Please enter your full name (at least 3 characters).',
      errEmail: 'Please enter a valid email address.',
      errSubject: 'Please enter a subject.',
      errMessage: 'Please enter a message (at least 10 characters).'
    },
    footer: {
      summary: 'KurdCloud: An Integrated Cloud Computing Platform for Server Hosting Services and Domain Name Registration.',
      quickLinks: 'Quick Links',
      resources: 'Resources & Support',
      studentsLabel: 'Students:',
      supervisorLabel: 'Supervisor:',
      academicCredit: 'Cloud Computing Course Project — Designed & Developed for University Assignment',
      copyright: '© 2026 KurdCloud. All rights reserved.'
    },
    cart: {
      title: 'Your Order Cart',
      empty: 'Your cart is empty. Add a domain or cloud server to get started.',
      total: 'Total:',
      checkout: 'Proceed to Checkout',
      clear: 'Clear Cart',
      addedToast: 'Added to cart!',
      removedToast: 'Removed from cart.',
      clearedToast: 'Cart cleared.'
    },
    modal: {
      title: 'Order Confirmed Successfully!',
      desc: 'This is a simulated checkout for the Cloud Computing university project. Your cloud resources are ready for provisioning.',
      close: 'Close & Continue',
      orderId: 'Order ID:',
      itemsCount: 'Items:',
      totalPaid: 'Total:'
    }
  }
};

/* ==========================================================================
   2. STATIC DATA (Domains, Hosting Plans, Reserved Domains)
   ========================================================================== */
const domainCatalog = [
  { tld: '.com', category: 'popular', register: 12.99, renew: 14.99, transfer: 12.99 },
  { tld: '.krd', category: 'regional', register: 39.99, renew: 39.99, transfer: 35.99 },
  { tld: '.iq', category: 'regional', register: 49.99, renew: 49.99, transfer: 45.00 },
  { tld: '.net', category: 'popular', register: 14.99, renew: 16.99, transfer: 14.99 },
  { tld: '.org', category: 'tech', register: 13.99, renew: 15.99, transfer: 13.99 },
  { tld: '.io', category: 'tech', register: 34.99, renew: 39.99, transfer: 34.99 }
];

const hostingPlans = {
  'shared-cloud': {
    monthly: 5.99,
    yearly: 4.79,
    nameCkb: 'میوانداریکردنی هەوری هاوبەش',
    nameEn: 'Shared Cloud Hosting'
  },
  'cloud-vps': {
    monthly: 24.99,
    yearly: 19.99,
    nameCkb: 'سێرڤەری هەوری VPS',
    nameEn: 'Cloud VPS Server'
  },
  'dedicated-cloud': {
    monthly: 89.99,
    yearly: 71.99,
    nameCkb: 'سێرڤەری هەوری تایبەت',
    nameEn: 'Dedicated Cloud Server'
  }
};

const reservedDomains = new Set([
  'google.com',
  'facebook.com',
  'amazon.com',
  'apple.com',
  'microsoft.com',
  'example.com',
  'kurdcloud.com',
  'kurdistan.com'
]);

/* ==========================================================================
   3. APPLICATION STATE
   ========================================================================== */
function safeStorageGet(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

let currentLang = safeStorageGet('kurdcloud_lang', 'ckb');
let currentTheme = safeStorageGet('kurdcloud_theme', 'dark');
let isYearly = false;
let cart = [];
try {
  cart = JSON.parse(safeStorageGet('kurdcloud_cart', '[]')) || [];
} catch {
  cart = [];
}
let lastDomainSearch = null;
let currentFilter = 'all';

/* ==========================================================================
   4. HELPER UTILITIES
   ========================================================================== */
function getNestedTranslation(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

function saveCart() {
  safeStorageSet('kurdcloud_cart', JSON.stringify(cart));
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* ==========================================================================
   5. LANGUAGE & THEME MANAGEMENT
   ========================================================================== */
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  safeStorageSet('kurdcloud_theme', theme);
}

function applyLanguage(lang) {
  currentLang = lang;
  const isRtl = lang === 'ckb';
  document.documentElement.lang = lang;
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  safeStorageSet('kurdcloud_lang', lang);

  const dict = translations[lang];
  document.title = dict.pageTitle;

  // Update Language Switcher Button Label
  const langLabel = document.getElementById('langLabel');
  langLabel.textContent = isRtl ? 'EN' : 'کوردی';

  // Translate all static elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedTranslation(dict, key);
    if (value !== null) {
      if (key === 'hero.title') {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const value = getNestedTranslation(dict, key);
    if (value !== null) {
      el.setAttribute('placeholder', value);
    }
  });

  // Re-render dynamic components so they match the active language
  updatePricingCardsUI();
  updateCalculatorUI();
  renderDomainTable();
  renderCart();
  if (lastDomainSearch) {
    renderDomainResults(lastDomainSearch);
  }
  refreshIcons();
}

/* ==========================================================================
   6. DOMAIN SEARCH FUNCTIONALITY
   ========================================================================== */
function normalizeDomainInput(raw) {
  let clean = raw.trim().toLowerCase();
  clean = clean.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
  return clean;
}

function isDomainAvailable(domain) {
  if (reservedDomains.has(domain)) return false;
  // Deterministic check for realistic simulation
  if (domain.startsWith('taken') || domain.startsWith('admin')) return false;
  return true;
}

function getTldPrice(tld) {
  const found = domainCatalog.find((item) => item.tld === tld);
  return found ? found.register : 14.99;
}

function handleDomainSearch(rawQuery) {
  const cleaned = normalizeDomainInput(rawQuery);
  const dict = translations[currentLang].hero;

  if (!cleaned || !/^[a-z0-9-]+(\.[a-z0-9-]+)*$/.test(cleaned)) {
    showToast(dict.invalidDomain);
    return;
  }

  let sld = cleaned;
  let primaryTld = '.com';
  if (cleaned.includes('.')) {
    const parts = cleaned.split('.');
    sld = parts[0];
    primaryTld = '.' + parts.slice(1).join('.');
  }

  const primaryDomain = `${sld}${primaryTld}`;
  const loadingEl = document.getElementById('domainLoading');
  const resultsEl = document.getElementById('domainResults');

  resultsEl.classList.add('hidden');
  loadingEl.classList.remove('hidden');

  setTimeout(() => {
    loadingEl.classList.add('hidden');
    const altTlds = ['.com', '.krd', '.net', '.io', '.org'].filter((t) => t !== primaryTld);

    lastDomainSearch = {
      primary: {
        domain: primaryDomain,
        available: isDomainAvailable(primaryDomain),
        price: getTldPrice(primaryTld)
      },
      alternatives: altTlds.map((tld) => {
        const d = `${sld}${tld}`;
        return {
          domain: d,
          available: isDomainAvailable(d),
          price: getTldPrice(tld)
        };
      })
    };

    renderDomainResults(lastDomainSearch);
  }, 600);
}

function renderDomainResults(searchData) {
  const resultsEl = document.getElementById('domainResults');
  const dict = translations[currentLang].hero;
  const p = searchData.primary;
  const inCartPrimary = cart.some((item) => item.id === `domain-${p.domain}`);

  resultsEl.innerHTML = `
    <div class="primary-domain-card ${p.available ? '' : 'is-taken'}">
      <div class="domain-status-info">
        <span class="domain-name-display">${p.domain}</span>
        <span class="status-pill ${p.available ? 'available' : 'taken'}">
          ${p.available ? dict.available : dict.taken}
        </span>
      </div>
      <div class="domain-action-group">
        <span class="domain-price-tag">$${p.price.toFixed(2)}</span>
        ${
          p.available
            ? `<button type="button" class="btn ${inCartPrimary ? 'btn-outline' : 'btn-primary'} btn-xs domain-add-btn" data-domain="${p.domain}" data-price="${p.price}" ${inCartPrimary ? 'disabled' : ''}>
                ${inCartPrimary ? dict.added : dict.addDomain}
              </button>`
            : ''
        }
      </div>
    </div>

    <div class="alt-tlds-title">${dict.altTitle}</div>
    <div class="alt-tlds-grid">
      ${searchData.alternatives
        .map((alt) => {
          const inCart = cart.some((item) => item.id === `domain-${alt.domain}`);
          return `
            <div class="alt-tld-item">
              <div class="alt-tld-meta">
                <span class="alt-tld-domain">${alt.domain}</span>
                <span class="alt-tld-price">$${alt.price.toFixed(2)}</span>
              </div>
              <button type="button" class="btn ${inCart ? 'btn-outline' : 'btn-primary'} btn-xs domain-add-btn" data-domain="${alt.domain}" data-price="${alt.price}" ${inCart || !alt.available ? 'disabled' : ''}>
                ${!alt.available ? dict.taken : inCart ? dict.added : dict.addDomain}
              </button>
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  resultsEl.classList.remove('hidden');

  resultsEl.querySelectorAll('.domain-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const domain = btn.getAttribute('data-domain');
      const price = parseFloat(btn.getAttribute('data-price'));
      addToCart({
        id: `domain-${domain}`,
        type: 'domain',
        nameCkb: `تۆمارکردنی دۆمەین: ${domain}`,
        nameEn: `Domain Registration: ${domain}`,
        metaCkb: 'تۆمارکردنی ١ ساڵە + پاراستنی WHOIS',
        metaEn: '1 Year Registration + WHOIS Privacy',
        price
      });
      renderDomainResults(lastDomainSearch);
    });
  });
}

/* ==========================================================================
   7. HOSTING PLANS (MONTHLY / YEARLY TOGGLE)
   ========================================================================== */
function updatePricingCardsUI() {
  const dict = translations[currentLang].pricing;
  const labelMonthly = document.getElementById('labelMonthly');
  const labelYearly = document.getElementById('labelYearly');
  const billingToggle = document.getElementById('billingToggle');

  billingToggle.setAttribute('aria-checked', String(isYearly));
  labelMonthly.classList.toggle('active', !isYearly);
  labelYearly.classList.toggle('active', isYearly);

  document.querySelectorAll('.plan-price').forEach((priceEl) => {
    const amountEl = priceEl.querySelector('.amount');
    const periodEl = priceEl.querySelector('.period');
    const monthlyVal = amountEl.getAttribute('data-monthly');
    const yearlyVal = amountEl.getAttribute('data-yearly');

    amountEl.textContent = isYearly ? yearlyVal : monthlyVal;
    periodEl.textContent = isYearly ? dict.perMonthYearly : dict.perMonth;
  });
}

/* ==========================================================================
   8. INTERACTIVE CUSTOM CLOUD SERVER CALCULATOR
   ========================================================================== */
function updateCalculatorUI() {
  const cpu = parseInt(document.getElementById('cpuSlider').value, 10);
  const ram = parseInt(document.getElementById('ramSlider').value, 10);
  const storage = parseInt(document.getElementById('storageSlider').value, 10);

  // Pricing formula: $2.50/vCPU + $1.25/GB RAM + $0.05/GB NVMe
  const monthlyCost = cpu * 2.5 + ram * 1.25 + storage * 0.05;
  const hourlyCost = monthlyCost / 730;

  document.getElementById('cpuValue').textContent = `${cpu} vCPU`;
  document.getElementById('ramValue').textContent = `${ram} GB`;
  document.getElementById('storageValue').textContent =
    storage >= 1000 ? `${(storage / 1000).toFixed(1)} TB` : `${storage} GB`;

  document.getElementById('summaryCpu').textContent = `${cpu} vCPU`;
  document.getElementById('summaryRam').textContent = `${ram} GB DDR5`;
  document.getElementById('summaryStorage').textContent =
    storage >= 1000 ? `${(storage / 1000).toFixed(1)} TB NVMe` : `${storage} GB NVMe`;

  document.getElementById('calcMonthlyPrice').textContent = `$${monthlyCost.toFixed(2)}`;
  document.getElementById('calcHourlyPrice').textContent = `$${hourlyCost.toFixed(3)} / hr`;
}

/* ==========================================================================
   9. DOMAIN PRICING TABLE & FILTERING
   ========================================================================== */
function renderDomainTable() {
  const tbody = document.getElementById('domainTableBody');
  const query = document.getElementById('tldFilterInput').value.trim().toLowerCase();
  const dict = translations[currentLang].domains;

  const categoryMap = {
    popular: dict.catPopular,
    regional: dict.catRegional,
    tech: dict.catTech
  };

  const filtered = domainCatalog.filter((item) => {
    const matchesCat = currentFilter === 'all' || item.category === currentFilter;
    const matchesQuery = item.tld.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-secondary);">${dict.emptyTable}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (item) => `
      <tr>
        <td><span class="tld-name-cell">${item.tld}</span></td>
        <td><span class="tld-cat-badge">${categoryMap[item.category]}</span></td>
        <td><strong>$${item.register.toFixed(2)}</strong></td>
        <td>$${item.renew.toFixed(2)}</td>
        <td>$${item.transfer.toFixed(2)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-xs table-register-btn" data-tld="${item.tld}">
            ${dict.registerBtn}
          </button>
        </td>
      </tr>
    `
    )
    .join('');

  tbody.querySelectorAll('.table-register-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tld = btn.getAttribute('data-tld');
      const input = document.getElementById('domainInput');
      input.value = `kurdproject${tld}`;
      document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        input.focus();
        handleDomainSearch(input.value);
      }, 350);
    });
  });
}

/* ==========================================================================
   10. SHOPPING CART DRAWER & CHECKOUT MODAL
   ========================================================================== */
function addToCart(item) {
  const existing = cart.find((c) => c.id === item.id);
  if (!existing) {
    cart.push(item);
    saveCart();
  }
  renderCart();
  showToast(translations[currentLang].cart.addedToast);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
  if (lastDomainSearch) {
    renderDomainResults(lastDomainSearch);
  }
  showToast(translations[currentLang].cart.removedToast);
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer');
  const countBadge = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');
  const footerEl = document.getElementById('cartFooter');
  const dict = translations[currentLang].cart;

  countBadge.textContent = cart.length;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <i data-lucide="shopping-bag"></i>
        <p>${dict.empty}</p>
      </div>
    `;
    totalEl.textContent = '$0.00';
    footerEl.style.opacity = '0.6';
    document.getElementById('checkoutBtn').disabled = true;
    refreshIcons();
    return;
  }

  footerEl.style.opacity = '1';
  document.getElementById('checkoutBtn').disabled = false;

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalEl.textContent = `$${total.toFixed(2)}`;

  container.innerHTML = cart
    .map((item) => {
      const name = currentLang === 'ckb' ? item.nameCkb : item.nameEn;
      const meta = currentLang === 'ckb' ? item.metaCkb : item.metaEn;
      return `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${name}</h4>
            <p>${meta}</p>
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
            <button type="button" class="remove-item-btn" data-id="${item.id}" aria-label="Remove item">
              <i data-lucide="trash-2"></i>
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('.remove-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
  });

  refreshIcons();
}

function openCartDrawer() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden', 'false');
  document.getElementById('cartBackdrop').classList.remove('hidden');
}

function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartDrawer').setAttribute('aria-hidden', 'true');
  document.getElementById('cartBackdrop').classList.add('hidden');
}

/* ==========================================================================
   11. EVENT LISTENERS & INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Theme & Language
  applyTheme(currentTheme);
  applyLanguage(currentLang);

  // Theme Toggle
  document.getElementById('themeToggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  // Language Switcher
  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(currentLang === 'ckb' ? 'en' : 'ckb');
  });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Domain Search Form & Quick TLD Chips
  document.getElementById('domainSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    handleDomainSearch(document.getElementById('domainInput').value);
  });

  document.querySelectorAll('.tld-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const tld = chip.getAttribute('data-tld');
      const input = document.getElementById('domainInput');
      const currentVal = normalizeDomainInput(input.value).split('.')[0] || 'kurdcloud';
      input.value = `${currentVal}${tld}`;
      handleDomainSearch(input.value);
    });
  });

  // Billing Cycle Toggle
  document.getElementById('billingToggle').addEventListener('click', () => {
    isYearly = !isYearly;
    updatePricingCardsUI();
  });

  // Add Hosting Plan to Cart
  document.querySelectorAll('.add-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planId = btn.getAttribute('data-plan-id');
      const plan = hostingPlans[planId];
      const price = isYearly ? plan.yearly : plan.monthly;
      addToCart({
        id: `plan-${planId}-${isYearly ? 'yr' : 'mo'}`,
        type: 'hosting',
        nameCkb: plan.nameCkb,
        nameEn: plan.nameEn,
        metaCkb: isYearly ? 'پاکێجی مانگانە (بە داشکاندنی ساڵانە)' : 'پاکێجی مانگانە',
        metaEn: isYearly ? 'Monthly Plan (Yearly Discount)' : 'Monthly Billing',
        price
      });
    });
  });

  // Calculator Sliders
  ['cpuSlider', 'ramSlider', 'storageSlider'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculatorUI);
  });

  document.getElementById('addCustomServerBtn').addEventListener('click', () => {
    const cpu = document.getElementById('cpuSlider').value;
    const ram = document.getElementById('ramSlider').value;
    const storage = document.getElementById('storageSlider').value;
    const regionSelect = document.getElementById('regionSelect');
    const regionCode = regionSelect.value.toUpperCase();
    const monthlyCost = parseFloat((cpu * 2.5 + ram * 1.25 + storage * 0.05).toFixed(2));

    addToCart({
      id: `custom-${cpu}-${ram}-${storage}-${regionCode}`,
      type: 'custom-server',
      nameCkb: `سێرڤەری تایبەت (${cpu} vCPU / ${ram}GB RAM)`,
      nameEn: `Custom Server (${cpu} vCPU / ${ram}GB RAM)`,
      metaCkb: `${storage}GB NVMe • ${regionCode}`,
      metaEn: `${storage}GB NVMe • ${regionCode}`,
      price: monthlyCost
    });
  });

  // Domain Table Filters
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      renderDomainTable();
    });
  });

  document.getElementById('tldFilterInput').addEventListener('input', renderDomainTable);

  // Cart Drawer Events
  document.getElementById('cartToggle').addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
  document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);

  document.getElementById('clearCartBtn').addEventListener('click', () => {
    cart = [];
    saveCart();
    renderCart();
    if (lastDomainSearch) renderDomainResults(lastDomainSearch);
    showToast(translations[currentLang].cart.clearedToast);
  });

  // Checkout Modal
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const orderId = `#KC-${Math.floor(100000 + Math.random() * 900000)}`;
    const dict = translations[currentLang].modal;

    document.getElementById('modalOrderSummary').innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        <span>${dict.orderId}</span><strong dir="ltr">${orderId}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
        <span>${dict.itemsCount}</span><strong>${cart.length}</strong>
      </div>
      <div style="display:flex;justify-content:space-between;">
        <span>${dict.totalPaid}</span><strong dir="ltr">$${total.toFixed(2)}</strong>
      </div>
    `;

    closeCartDrawer();
    document.getElementById('checkoutModal').classList.remove('hidden');

    cart = [];
    saveCart();
    renderCart();
    if (lastDomainSearch) renderDomainResults(lastDomainSearch);
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('checkoutModal').classList.add('hidden');
  });

  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((el) => {
        el.classList.remove('active');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Contact Form Validation
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = translations[currentLang].contact;

    const nameEl = document.getElementById('contactName');
    const emailEl = document.getElementById('contactEmail');
    const subjectEl = document.getElementById('contactSubject');
    const messageEl = document.getElementById('contactMessage');

    const errName = document.getElementById('errorName');
    const errEmail = document.getElementById('errorEmail');
    const errSubject = document.getElementById('errorSubject');
    const errMessage = document.getElementById('errorMessage');
    const successBanner = document.getElementById('contactSuccess');

    let isValid = true;
    successBanner.classList.add('hidden');

    // Validate Name
    if (nameEl.value.trim().length < 3) {
      errName.textContent = dict.errName;
      nameEl.classList.add('invalid');
      isValid = false;
    } else {
      errName.textContent = '';
      nameEl.classList.remove('invalid');
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailEl.value.trim())) {
      errEmail.textContent = dict.errEmail;
      emailEl.classList.add('invalid');
      isValid = false;
    } else {
      errEmail.textContent = '';
      emailEl.classList.remove('invalid');
    }

    // Validate Subject
    if (subjectEl.value.trim().length < 2) {
      errSubject.textContent = dict.errSubject;
      subjectEl.classList.add('invalid');
      isValid = false;
    } else {
      errSubject.textContent = '';
      subjectEl.classList.remove('invalid');
    }

    // Validate Message
    if (messageEl.value.trim().length < 10) {
      errMessage.textContent = dict.errMessage;
      messageEl.classList.add('invalid');
      isValid = false;
    } else {
      errMessage.textContent = '';
      messageEl.classList.remove('invalid');
    }

    if (isValid) {
      successBanner.classList.remove('hidden');
      e.target.reset();
    }
  });

  refreshIcons();
});
