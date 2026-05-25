/* ============================================
   ANIKESH MISHRA - PORTFOLIO
   Main JavaScript
   ============================================ */

(function () {
    'use strict';

    /* ---------- Custom Cursor ---------- */
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursor-follower');

    if (cursor && cursorFollower && window.innerWidth > 768) {
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });

        function animateFollower() {
            followerX += (mouseX - followerX) * 0.12;
            followerY += (mouseY - followerY) * 0.12;
            cursorFollower.style.left = followerX + 'px';
            cursorFollower.style.top = followerY + 'px';
            requestAnimationFrame(animateFollower);
        }
        animateFollower();

        document.querySelectorAll('a, button, .skill-card, .project-item').forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                cursor.classList.add('active');
                cursorFollower.classList.add('active');
            });
            el.addEventListener('mouseleave', function () {
                cursor.classList.remove('active');
                cursorFollower.classList.remove('active');
            });
        });
    }

    /* ---------- Navigation ---------- */
    var nav = document.getElementById('nav');
    var navToggle = document.getElementById('nav-toggle');
    var navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ---------- Hero Canvas - Particle Network ---------- */
    var canvas = document.getElementById('hero-canvas');
    if (canvas) {
        var ctx = canvas.getContext('2d');
        var particles = [];
        var particleCount = 80;
        var connectionDistance = 120;
        var mousePos = { x: -1000, y: -1000 };

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        canvas.parentElement.addEventListener('mousemove', function (e) {
            mousePos.x = e.clientX;
            mousePos.y = e.clientY;
        });

        function Particle() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 0.5;
            var colors = [
                'rgba(232, 185, 49, ',
                'rgba(94, 234, 212, ',
                'rgba(167, 139, 250, ',
                'rgba(56, 189, 248, '
            ];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = Math.random() * 0.5 + 0.2;
        }

        Particle.prototype.update = function () {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            var dx = mousePos.x - this.x;
            var dy = mousePos.y - this.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
                var force = (200 - dist) / 200;
                this.vx -= (dx / dist) * force * 0.02;
                this.vy -= (dy / dist) * force * 0.02;
            }

            var speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (speed > 1.5) {
                this.vx = (this.vx / speed) * 1.5;
                this.vy = (this.vy / speed) * 1.5;
            }
        };

        Particle.prototype.draw = function () {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.alpha + ')';
            ctx.fill();
        };

        for (var i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function connectParticles() {
            for (var a = 0; a < particles.length; a++) {
                for (var b = a + 1; b < particles.length; b++) {
                    var dx = particles[a].x - particles[b].x;
                    var dy = particles[a].y - particles[b].y;
                    var dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        var opacity = (1 - dist / connectionDistance) * 0.15;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.strokeStyle = 'rgba(232, 185, 49, ' + opacity + ')';
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            var gradient = ctx.createRadialGradient(
                canvas.width * 0.3, canvas.height * 0.4, 0,
                canvas.width * 0.3, canvas.height * 0.4, canvas.width * 0.6
            );
            gradient.addColorStop(0, 'rgba(232, 185, 49, 0.03)');
            gradient.addColorStop(0.5, 'rgba(94, 234, 212, 0.01)');
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(function (p) {
                p.update();
                p.draw();
            });
            connectParticles();

            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    /* ---------- Scroll Reveal Animations ---------- */
    var revealElements = document.querySelectorAll(
        '.section-header, .about-image-wrapper, .about-content, .skill-card, ' +
        '.project-item, .timeline-item, .contact-info, .contact-form'
    );

    revealElements.forEach(function (el) {
        el.classList.add('reveal');
    });

    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });

    /* ---------- Staggered Animations ---------- */
    document.querySelectorAll('.skills-grid, .timeline, .projects-list').forEach(function (container) {
        var children = container.children;
        for (var j = 0; j < children.length; j++) {
            children[j].style.transitionDelay = (j * 0.1) + 's';
        }
    });

    /* ---------- Counter Animation ---------- */
    var statNumbers = document.querySelectorAll('.stat-number');
    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var target = entry.target;
                var countTo = parseInt(target.getAttribute('data-count'), 10);
                var current = 0;
                var increment = countTo / 60;
                var duration = 1500;
                var stepTime = duration / 60;

                function updateCount() {
                    current += increment;
                    if (current < countTo) {
                        target.textContent = Math.floor(current);
                        setTimeout(updateCount, stepTime);
                    } else {
                        target.textContent = countTo;
                    }
                }
                updateCount();
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
        counterObserver.observe(el);
    });

    /* ---------- Skill Bar Animation ---------- */
    var skillBars = document.querySelectorAll('.skill-bar-fill');
    var skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(function (el) {
        skillObserver.observe(el);
    });

    /* ---------- Smooth Scroll ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var targetEl = document.querySelector(targetId);
            if (targetEl) {
                var offset = 80;
                var top = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: top,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ---------- Contact Form ---------- */
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var btn = this.querySelector('.btn');
            var btnText = btn.querySelector('.btn-text');
            var original = btnText.textContent;

            btnText.textContent = 'Sent!';
            btn.style.background = '#5eead4';

            setTimeout(function () {
                btnText.textContent = original;
                btn.style.background = '';
                contactForm.reset();
            }, 2500);
        });
    }

    /* ---------- Active Nav Link on Scroll ---------- */
    var sections = document.querySelectorAll('.section, .hero');
    var allNavLinks = document.querySelectorAll('.nav-link');

    var activeObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute('id');
                allNavLinks.forEach(function (link) {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + id) {
                        link.style.color = 'var(--text-primary)';
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px'
    });

    sections.forEach(function (sec) {
        activeObserver.observe(sec);
    });

    /* ---------- Tilt Effect on Cards ---------- */
    if (window.innerWidth > 768) {
        document.querySelectorAll('[data-tilt]').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var centerX = rect.width / 2;
                var centerY = rect.height / 2;
                var rotateX = (y - centerY) / centerY * -5;
                var rotateY = (x - centerX) / centerX * 5;

                card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
            });

            card.addEventListener('mouseleave', function () {
                card.style.transform = '';
            });
        });
    }

})();
