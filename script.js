document.addEventListener('DOMContentLoaded', () => {
            const filterButtons = document.querySelectorAll('.filter-btn');
            const videoItems = document.querySelectorAll('.video-item');
            const lightbox = document.getElementById('video-lightbox');
            const lightboxVideo = lightbox.querySelector('.lightbox-video');
            const closeBtn = lightbox.querySelector('.close-btn');
            
            
            const filterVideos = (filterValue) => {
                videoItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            };

           
            filterButtons.forEach(button => {
                button.addEventListener('click', () => {
                    
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');

                    const filterValue = button.getAttribute('data-filter');
                    filterVideos(filterValue);
                });
            });

            
            videoItems.forEach(item => {
                const video = item.querySelector('video');
                item.addEventListener('mouseenter', () => {
                    video.play();
                });
                item.addEventListener('mouseleave', () => {
                    video.pause();
                    video.currentTime = 0;
                });
            });

           
            videoItems.forEach(item => {
                const videoSource = item.querySelector('source').src;
                item.addEventListener('click', () => {
                    lightboxVideo.src = videoSource;
                    lightbox.style.display = 'flex';
                    lightboxVideo.play();
                });
            });

           
            closeBtn.addEventListener('click', () => {
                lightbox.style.display = 'none';
                lightboxVideo.pause();
                lightboxVideo.currentTime = 0; 
            });

            
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) {
                    lightbox.style.display = 'none';
                    lightboxVideo.pause();
                    lightboxVideo.currentTime = 0;
                }
            });

        });