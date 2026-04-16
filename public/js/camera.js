const startCamBtn = document.getElementById('startCamBtn');
const captureBtn = document.getElementById('captureBtn');
const retakeBtn = document.getElementById('retakeBtn');
const imageUpload = document.getElementById('imageUpload');
const fileUploadWrapper = document.getElementById('fileUploadWrapper');
const video = document.getElementById('videoElement');
const canvas = document.getElementById('canvasElement');
const imageBase64Input = document.getElementById('imageBase64');

let stream = null;

function stopStream() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }
}

function updatePreview(dataUrl) {
    const img = new Image();
    img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        
        video.style.display = 'none';
        canvas.style.display = 'block';
        
        imageBase64Input.value = dataUrl;
        
        // Update UI
        startCamBtn.style.display = 'none';
        fileUploadWrapper.style.display = 'none';
        captureBtn.style.display = 'none';
        retakeBtn.style.display = 'inline-flex';
    };
    img.src = dataUrl;
}

if (startCamBtn && video && canvas) {
    startCamBtn.addEventListener('click', async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            video.srcObject = stream;
            
            startCamBtn.style.display = 'none';
            fileUploadWrapper.style.display = 'none';
            captureBtn.style.display = 'inline-flex';
            canvas.style.display = 'none';
            video.style.display = 'block';
        } catch (err) {
            console.error("Error accessing camera:", err);
            alert("Could not access the camera. Please check your permissions.");
        }
    });

    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            stopStream();
            updatePreview(event.target.result);
        };
        reader.readAsDataURL(file);
    });

    captureBtn.addEventListener('click', () => {
        if (!video.videoWidth) return;
        
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        stopStream();
        updatePreview(canvas.toDataURL('image/jpeg', 0.8));
    });

    retakeBtn.addEventListener('click', () => {
        // Reset everything
        imageBase64Input.value = '';
        imageUpload.value = '';
        
        canvas.style.display = 'none';
        video.style.display = 'none';
        
        retakeBtn.style.display = 'none';
        startCamBtn.style.display = 'inline-flex';
        fileUploadWrapper.style.display = 'inline-flex';
    });
}
