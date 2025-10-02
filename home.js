const video1 = document.getElementById('projectvideo1');
const video2 = document.getElementById('projectvideo2');
const video3 = document.getElementById('projectvideo3');

const videolist = [video1, video2, video3].filter(video => video !== null);

videolist.forEach(video => {
    video.addEventListener('mouseover', () => {
        video.play();
    }); 

    video.addEventListener('mouseout', () => {
        video.pause();
        video.currentTime = 0;
        video.muted = true; 
    });
});
