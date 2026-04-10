(function() {
    const marqueeSpan = document.getElementById('marqueeText');
    if (!marqueeSpan) return;

    let originalText = marqueeSpan.innerText;
    
    function setupMarquee() {
        const container = marqueeSpan.parentElement;
        const containerWidth = container.clientWidth;
        
        const tempSpan = document.createElement('span');
        tempSpan.style.visibility = 'hidden';
        tempSpan.style.position = 'absolute';
        tempSpan.style.whiteSpace = 'nowrap';
        tempSpan.style.fontSize = window.getComputedStyle(marqueeSpan).fontSize;
        tempSpan.style.fontFamily = window.getComputedStyle(marqueeSpan).fontFamily;
        tempSpan.innerText = originalText;
        document.body.appendChild(tempSpan);
        const textWidth = tempSpan.offsetWidth;
        document.body.removeChild(tempSpan);
        
        let repeatCount = 1;
        if (textWidth < containerWidth) {
            repeatCount = Math.ceil((containerWidth * 1.8) / textWidth);
        } else {
            repeatCount = 2;
        }
        
        let newContent = '';
        for (let i = 0; i < repeatCount; i++) {
            newContent += originalText + (i < repeatCount - 1 ? '  •  ' : '');
        }
        marqueeSpan.innerText = newContent;
        
        const finalSpan = document.createElement('span');
        finalSpan.style.visibility = 'hidden';
        finalSpan.style.position = 'absolute';
        finalSpan.style.whiteSpace = 'nowrap';
        finalSpan.style.fontSize = window.getComputedStyle(marqueeSpan).fontSize;
        finalSpan.innerText = newContent;
        document.body.appendChild(finalSpan);
        const finalWidth = finalSpan.offsetWidth;
        document.body.removeChild(finalSpan);
        
        let duration = finalWidth / 70;
        duration = Math.min(Math.max(duration, 12), 28);
        marqueeSpan.style.animationDuration = `${duration}s`;
    }
    
    let resizeTimeout;
    function handleResize() {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            marqueeSpan.innerText = originalText;
            setupMarquee();
        }, 150);
    }
    
    setupMarquee();
    window.addEventListener('resize', handleResize);
    window.addEventListener('load', () => {
        setTimeout(() => {
            marqueeSpan.innerText = originalText;
            setupMarquee();
        }, 100);
    });
    
    const imgElement = document.querySelector('.main-img');
    if (imgElement) {
        imgElement.addEventListener('click', () => {
            const frameDiv = imgElement.closest('.image-frame');
            if (frameDiv) {
                frameDiv.style.transition = 'box-shadow 0.2s';
                frameDiv.style.boxShadow = '0 0 0 3px #2c7da0, 0 20px 30px -12px black';
                setTimeout(() => {
                    frameDiv.style.boxShadow = '';
                }, 400);
            }
        });
    }
})();