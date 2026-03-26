// Navbar active process bar logic
        const navLinks = document.querySelectorAll('.nav-links li a');
        const sections = ['home', 'menu', 'offers', 'about', 'order'];

        function setActiveLinkByHash(hash) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = Array.from(navLinks).find(link => link.getAttribute('href') === hash);
            if (active) active.classList.add('active');
        }

        // On click
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                setActiveLinkByHash(this.getAttribute('href'));
            });
        });

        // On scroll
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollY = window.scrollY + 80;
            sections.forEach(id => {
                const section = document.getElementById(id);
                if (section && section.offsetTop <= scrollY) {
                    current = '#' + id;
                }
            });
            setActiveLinkByHash(current || '#home');
        });

        // Set initial active
        setActiveLinkByHash(window.location.hash || '#home');

        // Order form handling
        const orderForm = document.querySelector('.order-form');
        const messageBox = document.getElementById('messageBox');
        const orderDetails = document.getElementById('orderDetails');

        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[placeholder="Your Name"]').value;
            const address = this.querySelector('input[placeholder="Address"]').value;
            const phone = this.querySelector('input[placeholder="Phone Number"]').value;
            const foodItem = this.querySelector('select').value;

            // Display message box with order details
            orderDetails.innerHTML = `
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Order:</strong> ${foodItem}</p>
                <p><strong>Delivery Address:</strong> ${address}</p>
                <p><strong>Contact:</strong> ${phone}</p>
                <p class="success-message">Thank you for your order! 🎉</p>
                <p class="info-message">Your bill receipt will be sent to you on the provided contact number.</p>
            `;

            messageBox.style.display = 'flex';
            
            // Reset form
            this.reset();
        });

        function closeMessageBox() {
            messageBox.style.display = 'none';
        }