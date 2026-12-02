/* =========================================================
   Nikesh Bhattarai – Portfolio
   main.js
   ========================================================= */
(function () {
    'use strict';

    const MOBILE_BREAKPOINT = 880;          // must match the CSS mobile-menu breakpoint
    const WHATSAPP_NUMBER = '9779825900900'; // Nepal country code + number
    const CONTACT_EMAIL = 'nikeshbhattarai66@gmail.com';
    const BIRTHDAY = new Date(2002, 1, 15);  // 15 Feb 2002 (month is 0-based)

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    /* ---------- Blog posts ---------- */
    const blogPosts = {
        1: {
            title: 'Escape the Screen, Own your Life',
            date: '20th Jan 2025',
            category: 'Productivity',
            readTime: '5 min read',
            image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80',
            content: `
                <p>In today's digital age, it's easy to get lost in the endless scroll of social media, notifications, and digital distractions. Many of us find ourselves procrastinating on important tasks while mindlessly consuming content that adds little value to our lives.</p>
                <h2>The Digital Dilemma</h2>
                <p>The average person spends over 3 hours daily on their phone, with a significant portion dedicated to social media platforms. This constant connectivity comes at a cost to our productivity, mental health, and real-world relationships.</p>
                <div class="article-image-grid">
                    <img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=600&q=80" alt="Digital Overload" loading="lazy">
                    <img src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=600&q=80" alt="Mindful Technology Use" loading="lazy">
                </div>
                <h3>Recognizing the Problem</h3>
                <p>Ask yourself these questions:</p>
                <ul>
                    <li>Do you reach for your phone first thing in the morning?</li>
                    <li>Do you check social media during work hours?</li>
                    <li>Do you feel anxious when separated from your devices?</li>
                    <li>Are important tasks getting delayed due to digital distractions?</li>
                </ul>
                <h2>Practical Solutions</h2>
                <h3>1. Digital Detox Days</h3>
                <p>Designate one day per week as a technology-free day. Use this time to connect with nature, read physical books, or engage in hobbies that don't involve screens.</p>
                <h3>2. Time Blocking</h3>
                <p>Allocate specific time slots for checking emails and social media. Use apps like Freedom or Cold Turkey to block distracting websites during work hours.</p>
                <h3>3. Mindful Technology Use</h3>
                <p>Be intentional about your digital consumption. Ask yourself: "Is this adding value to my life?" before opening any app or website.</p>
                <blockquote>"The time you enjoy wasting is not wasted time." - Bertrand Russell</blockquote>
                <h2>Reclaiming Your Time</h2>
                <p>By implementing these strategies, you can:</p>
                <ol>
                    <li>Increase productivity by up to 40%</li>
                    <li>Improve sleep quality and mental health</li>
                    <li>Strengthen real-world relationships</li>
                    <li>Rediscover hobbies and passions</li>
                    <li>Reduce stress and anxiety levels</li>
                </ol>
                <p>Remember, technology should serve as a tool to enhance your life, not control it. The power to disconnect and reclaim your time lies in your hands.</p>
            `
        },
        2: {
            title: 'The Power of Your Thoughts',
            date: '23rd Jan 2025',
            category: 'Personal Growth',
            readTime: '4 min read',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
            content: `
                <p>Your thoughts are more powerful than you realize. They shape your reality, influence your decisions, and determine your success in life. Understanding this power is the first step toward creating the life you want.</p>
                <h2>The Mind-Reality Connection</h2>
                <p>Every great achievement begins with a thought. From the pyramids of Egypt to the smartphones in our pockets, everything was first conceived in someone's mind before becoming reality.</p>
                <div class="article-image-grid">
                    <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80" alt="Positive Thinking" loading="lazy">
                    <img src="https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=600&q=80" alt="Mind Power" loading="lazy">
                </div>
                <h3>Positive Thinking vs. Positive Action</h3>
                <p>While positive thinking is important, it must be coupled with positive action. Thoughts without action are merely dreams. Here's how to bridge the gap:</p>
                <ul>
                    <li>Visualize your goals in detail</li>
                    <li>Create actionable steps from your visions</li>
                    <li>Monitor your self-talk and eliminate negativity</li>
                    <li>Surround yourself with positive influences</li>
                </ul>
                <h2>Cultivating a Growth Mindset</h2>
                <p>Adopting a growth mindset means believing that your abilities can be developed through dedication and hard work. This perspective creates a love for learning and resilience essential for great accomplishment.</p>
                <blockquote>"Whether you think you can, or you think you can't - you're right." - Henry Ford</blockquote>
                <h3>Daily Practices for Mental Strength</h3>
                <p>Incorporate these practices into your daily routine:</p>
                <ol>
                    <li>Morning gratitude journaling</li>
                    <li>Meditation for mental clarity</li>
                    <li>Affirmations that reinforce your goals</li>
                    <li>Regular reflection on progress</li>
                </ol>
                <p>Your thoughts are the architects of your destiny. By mastering your mind, you unlock the potential to create extraordinary results in every area of your life.</p>
            `
        },
        3: {
            title: 'Never Give Up on Yourself',
            date: '20th Jan 2025',
            category: 'Motivation',
            readTime: '4 min read',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
            content: `
                <p>Success is not about never failing; it's about never giving up. Every successful person has faced setbacks, but what separates them is their persistence in the face of adversity.</p>
                <h2>The Journey of Resilience</h2>
                <p>Resilience isn't something you're born with - it's a skill you develop through practice. Each challenge you overcome makes you stronger and better equipped for the next one.</p>
                <div class="article-image-grid">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="Resilience" loading="lazy">
                    <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80" alt="Persistence" loading="lazy">
                </div>
                <h3>Common Roadblocks and How to Overcome Them</h3>
                <ul>
                    <li><strong>Fear of Failure:</strong> Reframe failure as learning</li>
                    <li><strong>Lack of Motivation:</strong> Build systems, not just goals</li>
                    <li><strong>Burnout:</strong> Prioritize rest and recovery</li>
                    <li><strong>Self-Doubt:</strong> Track your progress and celebrate small wins</li>
                </ul>
                <h2>The Power of Persistence</h2>
                <p>History is filled with examples of persistence paying off:</p>
                <blockquote>"It does not matter how slowly you go as long as you do not stop." - Confucius</blockquote>
                <h3>Strategies to Keep Going</h3>
                <ol>
                    <li>Break big goals into manageable chunks</li>
                    <li>Find your "why" - the deeper reason behind your goals</li>
                    <li>Build a support system of like-minded individuals</li>
                    <li>Practice self-compassion when you stumble</li>
                    <li>Focus on progress, not perfection</li>
                </ol>
                <p>Remember, the darkest hour is just before dawn. When you feel like giving up, that's often when you're closest to a breakthrough. Keep pushing forward, and trust that your efforts will bear fruit in due time.</p>
            `
        },
        4: {
            title: 'Fix XAMPP MySQL Shutdown',
            date: '20th Jan 2025',
            category: 'Technology',
            readTime: '4 min read',
            image: 'assets/images/xampp.jpg',
            content: `
                <p>"Error: MySQL shutdown unexpectedly" is one of the most common XAMPP problems on Windows. It usually appears after the PC was shut down while MySQL was still running, or when another program is already using MySQL's port. Here's how to fix it step by step without losing your databases.</p>
                <h2>Step 1: Check if the Port Is Busy</h2>
                <p>MySQL uses port <strong>3306</strong>. If another MySQL/MariaDB service (or another XAMPP/WAMP install) is running, XAMPP's MySQL can't start.</p>
                <ul>
                    <li>Open the XAMPP Control Panel and click <strong>Netstat</strong> to see what is using port 3306.</li>
                    <li>Open <strong>services.msc</strong> and stop any other "MySQL" service.</li>
                    <li>Or change the port: <em>Config → my.ini</em>, change <code>port=3306</code> to <code>3307</code> (in both places).</li>
                </ul>
                <h2>Step 2: Restore From the Backup Folder (Most Common Fix)</h2>
                <p>If the port is free, the data files are usually corrupted. XAMPP ships with a clean backup you can use.</p>
                <ol>
                    <li>Stop MySQL and close the XAMPP Control Panel.</li>
                    <li>Go to <code>C:\\xampp\\mysql\\</code> and rename the <code>data</code> folder to <code>data_old</code>.</li>
                    <li>Copy the <code>backup</code> folder and rename the copy to <code>data</code>.</li>
                    <li>From <code>data_old</code>, copy your own database folders (not <code>mysql</code>, <code>performance_schema</code> or <code>phpmyadmin</code>) into the new <code>data</code> folder.</li>
                    <li>Also copy <code>ibdata1</code> from <code>data_old</code> into <code>data</code> and replace it.</li>
                    <li>Start MySQL again from the Control Panel.</li>
                </ol>
                <blockquote>Always keep the data_old folder until you have confirmed that all your databases open correctly in phpMyAdmin.</blockquote>
                <h2>Step 3: Read the Error Log</h2>
                <p>If MySQL still won't start, click <strong>Logs → mysql_error.log</strong> in the Control Panel. The last lines tell you exactly which file or port is causing the problem.</p>
                <h3>Prevent It Next Time</h3>
                <ul>
                    <li>Always click <strong>Stop</strong> on MySQL before shutting down your computer.</li>
                    <li>Run the XAMPP Control Panel as Administrator.</li>
                    <li>Export important databases regularly from phpMyAdmin.</li>
                </ul>
            `
        },
        5: {
            title: 'Open Android Emulator',
            date: '21st Jan 2025',
            category: 'Development',
            readTime: '3 min read',
            image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80',
            content: `
                <p>The Android Emulator lets you run and test your Flutter or Android apps without a physical phone. If it won't open or is extremely slow, the steps below usually solve it.</p>
                <h2>Step 1: Create a Virtual Device</h2>
                <ol>
                    <li>Open Android Studio and go to <strong>Tools → Device Manager</strong>.</li>
                    <li>Click <strong>Create Device</strong>, pick a phone (for example Pixel) and click Next.</li>
                    <li>Download a system image (an <em>x86_64</em> image is fastest on most PCs) and click Finish.</li>
                    <li>Press the <strong>▶ Play</strong> button next to the device to launch it.</li>
                </ol>
                <h2>Step 2: Turn On Virtualization</h2>
                <p>The emulator needs hardware virtualization. If you see an error about VT-x, AMD-V or hardware acceleration:</p>
                <ul>
                    <li>Restart your PC, open the BIOS/UEFI settings, and enable <strong>Intel VT-x</strong> or <strong>AMD SVM</strong>.</li>
                    <li>On Windows, open <em>Turn Windows features on or off</em> and enable <strong>Windows Hypervisor Platform</strong>.</li>
                    <li>Restart the computer after changing these settings.</li>
                </ul>
                <h2>Step 3: If It Still Won't Start</h2>
                <ul>
                    <li>In Device Manager, open the device menu and choose <strong>Cold Boot Now</strong>.</li>
                    <li>Use <strong>Wipe Data</strong> if the emulator gets stuck on the boot screen.</li>
                    <li>Update the <em>Android Emulator</em> package in <strong>SDK Manager → SDK Tools</strong>.</li>
                    <li>For Flutter, run <code>flutter emulators</code> and then <code>flutter emulators --launch &lt;name&gt;</code>.</li>
                </ul>
                <blockquote>Tip: give the emulator at least 2 GB of RAM and close heavy apps while it runs for a much smoother experience.</blockquote>
            `
        }
    };
    const POST_COUNT = Object.keys(blogPosts).length;

    /* ---------- Elements ---------- */
    const body = document.body;
    const portfolioPage = $('#portfolioPage');
    const blogPage = $('#blogPage');
    const moreBlogsPage = $('#moreBlogsPage');
    const navLinks = $('#navLinks');
    const mobileToggle = $('#mobileToggle');
    const themeToggle = $('#themeToggle');

    /* ---------- Footer year & age ---------- */
    const yearEl = $('#currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const ageEl = $('#age');
    if (ageEl) {
        const now = new Date();
        let age = now.getFullYear() - BIRTHDAY.getFullYear();
        const hadBirthday = now.getMonth() > BIRTHDAY.getMonth() ||
            (now.getMonth() === BIRTHDAY.getMonth() && now.getDate() >= BIRTHDAY.getDate());
        if (!hadBirthday) age--;
        ageEl.textContent = age;
    }

    /* ---------- Theme toggle ---------- */
    function setThemeIcon() {
        const icon = themeToggle && $('i', themeToggle);
        if (!icon) return;
        const light = body.classList.contains('light-mode');
        icon.classList.toggle('fa-sun', light);
        icon.classList.toggle('fa-moon', !light);
    }
    setThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            try {
                localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
            } catch (e) { /* storage blocked – ignore */ }
            setThemeIcon();
        });
    }

    /* ---------- Mobile menu ---------- */
    function setMenu(open) {
        if (!navLinks || !mobileToggle) return;
        navLinks.classList.toggle('mobile-active', open);
        mobileToggle.setAttribute('aria-expanded', String(open));
        const icon = $('i', mobileToggle);
        if (icon) {
            icon.classList.toggle('fa-times', open);
            icon.classList.toggle('fa-bars', !open);
        }
        body.style.overflow = open ? 'hidden' : '';
    }
    const menuIsOpen = () => navLinks && navLinks.classList.contains('mobile-active');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setMenu(!menuIsOpen());
        });
    }

    // Close when a link is tapped, when clicking outside, or on Escape
    if (navLinks) {
        $$('a', navLinks).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    }
    document.addEventListener('click', (e) => {
        if (menuIsOpen() && !navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
            setMenu(false);
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuIsOpen()) setMenu(false);
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > MOBILE_BREAKPOINT && menuIsOpen()) setMenu(false);
        }, 200);
    });

    /* ---------- Simple hash router ----------
       #home, #about, ... -> portfolio sections
       #blog              -> all blog posts
       #blog/3            -> single blog post
       Works with the browser back button and shareable links. */
    function showView(view) {
        portfolioPage.classList.toggle('hidden', view !== 'portfolio');
        blogPage.classList.toggle('active', view === 'post');
        moreBlogsPage.classList.toggle('active', view === 'blogs');
    }

    function renderPost(id) {
        const post = blogPosts[id];
        if (!post) return false;

        $('#blogTitle').textContent = post.title;
        $('#blogDate').textContent = post.date;
        $('#blogAuthor').textContent = 'Nikesh Bhattarai';
        $('#blogCategory').textContent = post.category;
        $('#blogReadTime').textContent = post.readTime;
        $('#blogContent').innerHTML = post.content;

        const img = $('#blogImage');
        img.src = post.image;
        img.alt = post.title;

        const prev = $('#prevBlog');
        const next = $('#nextBlog');
        prev.style.visibility = id > 1 ? 'visible' : 'hidden';
        next.style.visibility = id < POST_COUNT ? 'visible' : 'hidden';
        prev.href = '#blog/' + (id - 1);
        next.href = '#blog/' + (id + 1);

        document.title = post.title + ' | Nikesh Bhattarai';
        return true;
    }

    let firstRoute = true;

    function route() {
        const instant = firstRoute;
        firstRoute = false;
        const hash = decodeURIComponent(location.hash || '');
        const postMatch = hash.match(/^#blog\/(\d+)$/);

        if (postMatch && renderPost(Number(postMatch[1]))) {
            showView('post');
            window.scrollTo({ top: 0, behavior: 'instant' });
            return;
        }

        document.title = 'Nikesh Bhattarai | Portfolio';

        if (hash === '#blog' || hash === '#blog/') {
            showView('blogs');
            window.scrollTo({ top: 0, behavior: 'instant' });
            revealNow();
            return;
        }

        const wasHidden = portfolioPage.classList.contains('hidden');
        showView('portfolio');

        const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
        if (target) {
            // If we just switched back from a blog view, wait one frame so the section has a position
            requestAnimationFrame(() => target.scrollIntoView({ behavior: (wasHidden || instant) ? 'instant' : 'smooth' }));
        } else if (wasHidden) {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }

    window.addEventListener('hashchange', route);
    route();

    /* ---------- Skill bars ---------- */
    const skillsSection = $('.skills-section');
    const bars = $$('.progress-bar');
    bars.forEach((bar) => { bar.style.width = '0%'; });

    function fillBars() {
        bars.forEach((bar) => { bar.style.width = bar.dataset.width || '0%'; });
    }

    /* ---------- Scroll reveal (class-based so hover effects keep working) ---------- */
    const revealTargets = $$('.timeline-item, .service-card, .project-card, .blog-card');

    if ('IntersectionObserver' in window) {
        revealTargets.forEach((el) => el.classList.add('reveal'));

        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        revealTargets.forEach((el) => revealObserver.observe(el));

        if (skillsSection) {
            const skillsObserver = new IntersectionObserver((entries, obs) => {
                if (entries.some((e) => e.isIntersecting)) {
                    fillBars();
                    obs.disconnect();
                }
            }, { threshold: 0.3 });
            skillsObserver.observe(skillsSection);
        }
    } else {
        fillBars();
    }

    // Cards inside a page that was hidden can't be observed reliably – show them straight away
    function revealNow() {
        $$('.reveal', moreBlogsPage).forEach((el) => el.classList.add('is-visible'));
    }

    /* ---------- Contact form → WhatsApp ---------- */
    const contactForm = $('#contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fields = {
                name: contactForm.elements.name,
                email: contactForm.elements.email,
                subject: contactForm.elements.subject,
                message: contactForm.elements.message
            };

            let firstInvalid = null;
            ['name', 'email', 'message'].forEach((key) => {
                const field = fields[key];
                const ok = field.value.trim() !== '' && (key !== 'email' || field.checkValidity());
                field.classList.toggle('form-error', !ok);
                if (!ok && !firstInvalid) firstInvalid = field;
            });

            if (firstInvalid) {
                firstInvalid.focus();
                alert('Please enter your name, a valid email and your message.');
                return;
            }

            const text =
                'New Portfolio Inquiry\n\n' +
                'Name: ' + fields.name.value.trim() + '\n' +
                'Email: ' + fields.email.value.trim() + '\n' +
                'Subject: ' + (fields.subject.value.trim() || 'Not provided') + '\n\n' +
                'Message:\n' + fields.message.value.trim();

            const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
            const win = window.open(url, '_blank', 'noopener');
            if (!win) window.location.href = url; // popup blocked
            contactForm.reset();
        });

        contactForm.addEventListener('input', (e) => e.target.classList.remove('form-error'));
    }

    /* ---------- Blog subscribe → email ---------- */
    const subscribeForm = $('#subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = subscribeForm.elements.email;
            if (!input.value.trim() || !input.checkValidity()) {
                input.classList.add('form-error');
                input.focus();
                alert('Please enter a valid email address.');
                return;
            }
            input.classList.remove('form-error');
            const mail = 'mailto:' + CONTACT_EMAIL +
                '?subject=' + encodeURIComponent('Blog subscription') +
                '&body=' + encodeURIComponent('Please notify me when new blogs are published: ' + input.value.trim());
            window.location.href = mail;
            input.value = '';
        });
    }
})();
