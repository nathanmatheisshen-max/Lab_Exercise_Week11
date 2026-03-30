
                // Initialize Tooltips & Popovers (3.2.2)
                const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
                tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));

                const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
                popoverTriggerList.forEach(el => new bootstrap.Popover(el));

                // Advanced Carousel Logic (3.2.3)
                const carouselEl = document.querySelector('#demoCarousel');
                const intervalMs = 4000;
                const bar = document.getElementById('carouselProgress');
                const thumbs = document.querySelectorAll('.thumbs img');
                const carousel = new bootstrap.Carousel(carouselEl, { interval: intervalMs, pause: 'hover' });

                let progressTimer;
                function startProgress() {
                    clearInterval(progressTimer);
                    bar.style.width = '0%';
                    const start = Date.now();
                    progressTimer = setInterval(() => {
                        const elapsed = Date.now() - start;
                        const pct = Math.min(100, (elapsed / intervalMs) * 100);
                        bar.style.width = pct + '%';
                        if (pct >= 100) clearInterval(progressTimer);
                    }, 50);
                }

                // Sync Thumbnails and Progress Bar
                carouselEl.addEventListener('slid.bs.carousel', (e) => {
                    thumbs.forEach(t => t.classList.remove('active-thumb'));
                    thumbs[e.to].classList.add('active-thumb');
                    startProgress();
                });

                // Thumbnail Navigation
                thumbs.forEach((thumb, idx) => {
                    thumb.addEventListener('click', () => carousel.to(idx));
                });

                carouselEl.addEventListener('slide.bs.carousel', () => clearInterval(progressTimer));

                startProgress(); // Start progress for the first slide

                // Back to Top logic
                let mybutton = document.getElementById("btnTop");
                window.onscroll = () => { mybutton.style.display = (window.scrollY > 100) ? "block" : "none"; };

                // Registration Feedback
                document.getElementById('regForm').addEventListener('submit', function (e) {
                    e.preventDefault();
                    alert("Success! Registration for " + document.getElementById('formName').value + " is complete.");
                    bootstrap.Modal.getInstance(document.getElementById('registrationModal')).hide();
                });

            function topFunction() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }