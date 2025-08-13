 const projects = [
            {
                title: "Animated Portfolio",
                desc: "A vibrant, animated portfolio website to showcase my skills and projects.",
                link: "#"
            },
            {
                title: "Task Tracker App",
                desc: "A productivity app to manage daily tasks with a fun and interactive UI.",
                link: "http://127.0.0.1:5500/t.html"
            },
            {
                title: "Women's Safety App",
                desc: "A comprehensive app providing safety features like SOS alerts, location sharing, and emergency contacts.",
                link: "http://127.0.0.1:5500/ll.html"
            },
            {
                title: "Multi-Form Flex Layout",
                desc: "A responsive multi-form layout with a navigation bar for easy access.",
                link: "http://127.0.0.1:5500/gg.html"
            },
            {
                title: "Calculator",
                desc: "A simple yet elegant calculator app with basic arithmetic operations.",
                link: "http://127.0.0.1:5500/jj.html"
            },
            {
                title: "Online Fraud Protection",
                desc: "A web application designed to protect against online fraud with real-time monitoring.",
                link: "http://127.0.0.1:5500/kk.html"
            }

        ];

        // Render projects
        const projectsList = document.getElementById('projects-list');
        projects.forEach(proj => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <div class="project-title">${proj.title}</div>
                <div class="project-desc">${proj.desc}</div>
                <a class="project-link" href="${proj.link}" target="_blank">View Project</a>
            `;
            projectsList.appendChild(card);
        });

        // Enthusiastic contact form handler
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('formMsg').innerHTML = "<span style='color:var(--main-color);font-weight:700;'>Thank you for reaching out! 🚀 I'll get back to you soon.</span>";
            this.reset();
        });