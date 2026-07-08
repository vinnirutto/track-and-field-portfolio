//Hamburger icon functionality
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navAnchors = document.querySelectorAll('.nav-links a');

    // Toggle menu dropdown display state on menu button click
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('open');
    });

    // Close the dropdown layout automatically when clicking any section anchor links
    navAnchors.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('open');
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. PORTFOLIO MEDIA GALLERY FILTER ENGINE
    // ==========================================================================
    const filterLinks = document.querySelectorAll('.cat-link');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterLinks.length > 0 && galleryItems.length > 0) {
        filterLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Toggle active visualization tab styling
                filterLinks.forEach(item => item.classList.remove('active'));
                link.classList.add('active');

                const targetCategory = link.textContent.trim().toLowerCase();

                galleryItems.forEach(item => {
                    const itemCategory = item.querySelector('.item-hover p').textContent.trim().toLowerCase();
                    
                    if (targetCategory === 'all' || itemCategory === targetCategory) {
                        item.style.display = 'block';
                        setTimeout(() => { item.style.opacity = '1'; }, 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => { item.style.display = 'none'; }, 300);
                    }
                });
            });
        });
    }

    // ==========================================================================
    // 2. LIGHTBOX IMAGE ZOOM DECK MODAL
    // ==========================================================================
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
        position: fixed; z-index: 1000; top: 0; left: 0; width: 100%; height: 100%;
        background-color: rgba(10, 10, 10, 0.97); display: flex; align-items: center;
        justify-content: center; opacity: 0; pointer-events: none; transition: opacity 0.4s ease;
    `;
    const lightboxImg = document.createElement('img');
    lightboxImg.style.cssText = 'max-width: 90%; max-height: 85vh; object-fit: contain; box-shadow: 0 0 30px rgba(0,0,0,0.8);';
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);

    galleryItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            lightboxImg.src = item.querySelector('img').src;
            lightbox.style.opacity = '1';
            lightbox.style.pointerEvents = 'auto';
        });
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.opacity = '0';
            lightbox.style.pointerEvents = 'none';
        }
    });

    // ==========================================================================
    // 3. CINEMATOGRAPHY PLAYLIST MODULE (TRAIL, XC, MARATHON, TRAINING)
    // ==========================================================================
    const playlistItems = document.querySelectorAll('.playlist-item');
    const mainVideoPlayer = document.getElementById('mainVideoPlayer');
    const videoSource = document.getElementById('videoSource');
    const mainVideoTitle = document.getElementById('mainVideoTitle');
    const mainVideoDesc = document.getElementById('mainVideoDesc');

    if (playlistItems.length > 0 && mainVideoPlayer && videoSource) {
        playlistItems.forEach(item => {
            item.addEventListener('click', () => {
                // Terminate action instantly if user clicks the clip that's already playing
                if (item.classList.contains('active')) return;

                // Sync navigation selection styles
                playlistItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');

                // Extract structural parameter data attributes from target element
                const targetSrc = item.getAttribute('data-video-src');
                const targetTitle = item.getAttribute('data-video-title');
                const targetDesc = item.getAttribute('data-video-desc');

                // Bind new variables to elements
                videoSource.setAttribute('src', targetSrc);
                mainVideoTitle.textContent = targetTitle;
                mainVideoDesc.textContent = targetDesc;

                // Fire video load sequence and initiate live buffer pipeline
                mainVideoPlayer.load();
                mainVideoPlayer.play().catch(err => {
                    console.warn("Autoplay block or manual player step sequence exception: ", err);
                });
            });
        });
    }

    // ==========================================================================
    // 4. STICKY NAVBAR SCROLL BACKGROUND DETECTION
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(12, 12, 12, 0.97)';
                navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.6)';
            } else {
                navbar.style.background = 'transparent';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // ==========================================================================
    // 5. FORMSPREE ASYNC BOOKING MODULE (FIXED)
    // ==========================================================================
    const bookingForm = document.getElementById("bookingForm");
    const bookingStatus = document.getElementById("bookingStatus");

    if (bookingForm && bookingStatus) {
        bookingForm.addEventListener("submit", async function (e) {
            e.preventDefault();

            // Safely grab the summary element inside the event to prevent null pointer exceptions
            const summaryField = document.getElementById("formattedPayload");
            const packageSelect = document.getElementById("bookingPackage");

            const assignmentSummary = `NEW MEDIA REQUEST

Name: ${document.getElementById("bookingName").value}
Email: ${document.getElementById("bookingEmail").value}
Package: ${packageSelect.options[packageSelect.selectedIndex].text}
Date: ${document.getElementById("bookingDate").value}

Project Details:
${document.getElementById("bookingMessage").value}`;

            // Only assign value if the HTML hidden input element exists
            if (summaryField) {
                summaryField.value = assignmentSummary;
            }

            const formData = new FormData(bookingForm);
            formData.set("_assignment_summary", assignmentSummary);

            // Loading state visualization
            bookingStatus.style.display = "block";
            bookingStatus.style.background = "rgba(197,168,128,.1)";
            bookingStatus.style.border = "1px solid #c5a880";
            bookingStatus.style.color = "#ffffff";
            bookingStatus.style.padding = "15px";
            bookingStatus.innerHTML = "⏳ Transmitting your media request...";

            try {
                const response = await fetch(bookingForm.action, {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                });

                if (!response.ok) {
                    let errorMessage = "Unable to submit your request.";
                    try {
                        const data = await response.json();
                        if (data.errors) {
                            errorMessage = data.errors.map(error => error.message).join(", ");
                        }
                    } catch (e) { /* Fail silently if response isn't JSON */ }

                    throw new Error(errorMessage);
                }

                // Success pipeline handler
                bookingStatus.style.background = "rgba(46,204,113,.1)";
                bookingStatus.style.border = "1px solid #2ecc71";
                bookingStatus.style.color = "#2ecc71";
                bookingStatus.innerHTML = "✅ Thank you! Your media request has been submitted successfully. We'll contact you shortly.";

                bookingForm.reset();

            } catch (error) {
                // Error catch handling
                bookingStatus.style.background = "rgba(231,76,60,.1)";
                bookingStatus.style.border = "1px solid #e74c3c";
                bookingStatus.style.color = "#e74c3c";
                bookingStatus.innerHTML = `❌ ${error.message}`;
            }

            // Mute log banner after 6 seconds
            setTimeout(() => {
                bookingStatus.style.display = "none";
            }, 6000);
        });
    }
});
