// SOS Emergency App - Main JavaScript File
class SOSEmergencyApp {
    constructor() {
        this.isVoiceActive = false;
        this.isRecording = false;
        this.mediaRecorder = null;
        this.audioChunks = [];
        this.videoChunks = [];
        this.audioStream = null;
        this.videoStream = null;
        this.recognition = null;
        this.sosActivated = false;
        this.unsafeAreas = [];
        this.emergencyContacts = [];
        this.currentLocation = null;
        this.accelerationData = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeVoiceRecognition();
        this.initializeGeolocation();
        this.initializeAccelerometer();
        this.loadStoredData();
        this.setupModals();
    }

    setupEventListeners() {
        // SOS Button
        const sosButton = document.getElementById('sosButton');
        sosButton.addEventListener('click', () => this.activateSOS());

        // Voice Toggle
        const toggleVoice = document.getElementById('toggleVoice');
        toggleVoice.addEventListener('click', () => this.toggleVoiceRecognition());

        // Fake Call
        const fakeCallBtn = document.getElementById('fakeCallBtn');
        fakeCallBtn.addEventListener('click', () => this.showFakeCall());

        // Report Area
        const reportAreaBtn = document.getElementById('reportAreaBtn');
        reportAreaBtn.addEventListener('click', () => this.showReportModal());

        // View Heatmap
        const viewHeatmapBtn = document.getElementById('viewHeatmapBtn');
        viewHeatmapBtn.addEventListener('click', () => this.showHeatmap());

        // Form Submission
        const reportForm = document.getElementById('reportForm');
        reportForm.addEventListener('submit', (e) => this.handleReportSubmission(e));

        // Modal Close Buttons
        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                modal.style.display = 'none';
            });
        });

        // SOS Modal Actions
        const cancelSOS = document.getElementById('cancelSOS');
        const confirmSOS = document.getElementById('confirmSOS');
        
        cancelSOS.addEventListener('click', () => this.cancelSOS());
        confirmSOS.addEventListener('click', () => this.confirmSOS());

        // Fake Call Actions
        document.querySelectorAll('.call-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFakeCallAction(e));
        });

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });
    }

    setupModals() {
        // Initialize all modals
        this.modals = {
            report: document.getElementById('reportModal'),
            heatmap: document.getElementById('heatmapModal'),
            fakeCall: document.getElementById('fakeCallModal'),
            sos: document.getElementById('sosModal')
        };
    }

    initializeVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';

            this.recognition.onresult = (event) => {
                const transcript = Array.from(event.results)
                    .map(result => result.transcript)
                    .join('');
                
                // Check for SOS trigger phrases
                if (this.checkSOSTrigger(transcript)) {
                    this.activateSOS();
                }
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.updateVoiceStatus(false);
            };

            this.recognition.onend = () => {
                if (this.isVoiceActive) {
                    this.recognition.start();
                }
            };
        } else {
            console.warn('Speech recognition not supported');
            this.updateVoiceStatus(false);
        }
    }

    checkSOSTrigger(transcript) {
        const triggerPhrases = [
            'hey safety',
            'help me',
            'emergency',
            'sos',
            'danger',
            'help',
            'scream',
            'attack'
        ];
        
        return triggerPhrases.some(phrase => 
            transcript.toLowerCase().includes(phrase)
        );
    }

    toggleVoiceRecognition() {
        if (this.isVoiceActive) {
            this.stopVoiceRecognition();
        } else {
            this.startVoiceRecognition();
        }
    }

    startVoiceRecognition() {
        if (this.recognition) {
            this.recognition.start();
            this.isVoiceActive = true;
            this.updateVoiceStatus(true);
        }
    }

    stopVoiceRecognition() {
        if (this.recognition) {
            this.recognition.stop();
            this.isVoiceActive = false;
            this.updateVoiceStatus(false);
        }
    }

    updateVoiceStatus(active) {
        const voiceIndicator = document.getElementById('voiceIndicator');
        const toggleBtn = document.getElementById('toggleVoice');
        
        if (active) {
            voiceIndicator.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Recognition Active</span>';
            voiceIndicator.style.color = '#28a745';
            toggleBtn.textContent = 'Disable Voice';
            toggleBtn.style.background = '#dc3545';
        } else {
            voiceIndicator.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Voice Recognition Inactive</span>';
            voiceIndicator.style.color = '#6c757d';
            toggleBtn.textContent = 'Enable Voice';
            toggleBtn.style.background = '#007bff';
        }
    }

    initializeGeolocation() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.currentLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                    console.log('Current location:', this.currentLocation);
                },
                (error) => {
                    console.error('Geolocation error:', error);
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 60000
                }
            );

            // Watch for location changes
            navigator.geolocation.watchPosition(
                (position) => {
                    this.currentLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                },
                (error) => {
                    console.error('Location watch error:', error);
                }
            );
        }
    }

    initializeAccelerometer() {
        if ('DeviceMotionEvent' in window) {
            window.addEventListener('devicemotion', (event) => {
                const acceleration = event.accelerationIncludingGravity;
                if (acceleration) {
                    this.accelerationData.push({
                        x: acceleration.x,
                        y: acceleration.y,
                        z: acceleration.z,
                        timestamp: Date.now()
                    });

                    // Keep only last 50 readings
                    if (this.accelerationData.length > 50) {
                        this.accelerationData.shift();
                    }

                    // Check for crash detection
                    this.detectCrash(acceleration);
                }
            });
        }
    }

    detectCrash(acceleration) {
        // Simple crash detection based on sudden acceleration changes
        if (this.accelerationData.length >= 3) {
            const current = acceleration;
            const previous = this.accelerationData[this.accelerationData.length - 2];
            
            const deltaX = Math.abs(current.x - previous.x);
            const deltaY = Math.abs(current.y - previous.y);
            const deltaZ = Math.abs(current.z - previous.z);
            
            const threshold = 20; // Adjust based on testing
            
            if (deltaX > threshold || deltaY > threshold || deltaZ > threshold) {
                console.log('Potential crash detected!');
                this.activateSOS('Crash detected automatically');
            }
        }
    }

    async activateSOS(trigger = 'Manual activation') {
        if (this.sosActivated) return;
        
        this.sosActivated = true;
        console.log('SOS Activated:', trigger);
        
        // Visual feedback
        const sosButton = document.getElementById('sosButton');
        sosButton.classList.add('activated');
        
        // Start recording
        await this.startRecording();
        
        // Show SOS modal
        this.modals.sos.style.display = 'block';
        
        // Send emergency messages
        this.sendEmergencyMessages();
        
        // Add recording indicator
        this.showRecordingIndicator();
    }

    async startRecording() {
        try {
            // Request audio and video permissions
            this.audioStream = await navigator.mediaDevices.getUserMedia({ 
                audio: true, 
                video: false 
            });
            
            this.videoStream = await navigator.mediaDevices.getUserMedia({ 
                audio: false, 
                video: { 
                    facingMode: 'environment',
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                } 
            });

            // Start audio recording
            this.mediaRecorder = new MediaRecorder(this.audioStream);
            this.audioChunks = [];
            
            this.mediaRecorder.ondataavailable = (event) => {
                this.audioChunks.push(event.data);
            };
            
            this.mediaRecorder.onstop = () => {
                this.saveRecording();
            };
            
            this.mediaRecorder.start();
            this.isRecording = true;
            
            console.log('Recording started');
            
        } catch (error) {
            console.error('Error starting recording:', error);
            // Fallback to audio only
            try {
                this.audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                this.mediaRecorder = new MediaRecorder(this.audioStream);
                this.audioChunks = [];
                
                this.mediaRecorder.ondataavailable = (event) => {
                    this.audioChunks.push(event.data);
                };
                
                this.mediaRecorder.onstop = () => {
                    this.saveRecording();
                };
                
                this.mediaRecorder.start();
                this.isRecording = true;
                console.log('Audio recording started (fallback)');
            } catch (fallbackError) {
                console.error('Fallback recording failed:', fallbackError);
            }
        }
    }

    stopRecording() {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.isRecording = false;
            
            if (this.audioStream) {
                this.audioStream.getTracks().forEach(track => track.stop());
            }
            if (this.videoStream) {
                this.videoStream.getTracks().forEach(track => track.stop());
            }
            
            console.log('Recording stopped');
        }
    }

    saveRecording() {
        if (this.audioChunks.length > 0) {
            const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
            const audioUrl = URL.createObjectURL(audioBlob);
            
            // Create download link
            const a = document.createElement('a');
            a.href = audioUrl;
            a.download = `sos-recording-${Date.now()}.webm`;
            a.click();
            
            URL.revokeObjectURL(audioUrl);
        }
    }

    showRecordingIndicator() {
        if (document.querySelector('.recording-indicator')) return;
        
        const indicator = document.createElement('div');
        indicator.className = 'recording-indicator';
        indicator.innerHTML = '<i class="fas fa-record-vinyl"></i> Recording...';
        document.body.appendChild(indicator);
    }

    hideRecordingIndicator() {
        const indicator = document.querySelector('.recording-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    sendEmergencyMessages() {
        // Simulate sending emergency messages
        const message = this.createEmergencyMessage();
        
        // In a real app, this would send to actual emergency services
        console.log('Emergency message:', message);
        
        // Simulate sending to contacts
        this.emergencyContacts.forEach(contact => {
            console.log(`Sending to ${contact.name}: ${contact.phone}`);
        });
        
        // Show notification
        this.showNotification('Emergency SOS activated! Authorities notified.');
    }

    createEmergencyMessage() {
        const location = this.currentLocation ? 
            `${this.currentLocation.lat}, ${this.currentLocation.lng}` : 
            'Location unavailable';
        
        return {
            type: 'SOS_EMERGENCY',
            timestamp: new Date().toISOString(),
            location: location,
            user: 'Emergency User',
            message: 'EMERGENCY SOS ACTIVATED - Immediate assistance required!'
        };
    }

    showNotification(message) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('SOS Emergency', { body: message });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('SOS Emergency', { body: message });
                }
            });
        }
    }

    cancelSOS() {
        this.sosActivated = false;
        this.stopRecording();
        this.hideRecordingIndicator();
        
        const sosButton = document.getElementById('sosButton');
        sosButton.classList.remove('activated');
        
        this.modals.sos.style.display = 'none';
        
        this.showNotification('SOS cancelled');
    }

    confirmSOS() {
        this.modals.sos.style.display = 'none';
        this.showNotification('Emergency confirmed. Help is on the way.');
        
        // In a real app, this would trigger additional emergency protocols
        setTimeout(() => {
            this.cancelSOS();
        }, 5000);
    }

    showFakeCall() {
        this.modals.fakeCall.style.display = 'block';
    }

    handleFakeCallAction(event) {
        const action = event.target.classList.contains('answer') ? 'answer' : 'decline';
        
        if (action === 'answer') {
            // Simulate call in progress
            const callContent = document.querySelector('.fake-call-content');
            callContent.innerHTML = `
                <div class="call-header">
                    <i class="fas fa-phone"></i>
                    <h3>Call in Progress</h3>
                </div>
                <div class="caller-info">
                    <span class="caller-name">Mom</span>
                    <span class="caller-number">+1 (555) 123-4567</span>
                </div>
                <div class="call-timer">00:00</div>
                <button class="call-btn end-call" onclick="this.closest('.modal').style.display='none'">
                    <i class="fas fa-phone-slash"></i>
                    <span>End Call</span>
                </button>
            `;
            
            // Start call timer
            this.startCallTimer();
        } else {
            this.modals.fakeCall.style.display = 'none';
        }
    }

    startCallTimer() {
        let seconds = 0;
        const timerElement = document.querySelector('.call-timer');
        
        const timer = setInterval(() => {
            seconds++;
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
        }, 1000);
        
        // Store timer reference for cleanup
        this.callTimer = timer;
    }

    showReportModal() {
        this.modals.report.style.display = 'block';
    }

    handleReportSubmission(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const report = {
            id: Date.now(),
            type: formData.get('areaType'),
            description: formData.get('description'),
            severity: formData.get('severity'),
            location: this.currentLocation,
            timestamp: new Date().toISOString()
        };
        
        this.unsafeAreas.push(report);
        this.saveStoredData();
        
        // Close modal
        this.modals.report.style.display = 'none';
        
        // Reset form
        event.target.reset();
        
        // Show success message
        this.showNotification('Unsafe area reported successfully');
    }

    showHeatmap() {
        this.modals.heatmap.style.display = 'block';
        this.renderHeatmap();
    }

    renderHeatmap() {
        const heatmapContainer = document.getElementById('heatmap');
        
        if (this.unsafeAreas.length === 0) {
            heatmapContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">No unsafe areas reported yet.</p>';
            return;
        }
        
        // Create a simple heatmap visualization
        const canvas = document.createElement('canvas');
        canvas.width = heatmapContainer.offsetWidth;
        canvas.height = heatmapContainer.offsetHeight;
        const ctx = canvas.getContext('2d');
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw heatmap points
        this.unsafeAreas.forEach(area => {
            if (area.location) {
                const x = (area.location.lng + 180) / 360 * canvas.width;
                const y = (90 - area.location.lat) / 180 * canvas.height;
                
                const severity = area.severity;
                let radius, alpha;
                
                switch (severity) {
                    case 'low':
                        radius = 20;
                        alpha = 0.3;
                        break;
                    case 'medium':
                        radius = 30;
                        alpha = 0.5;
                        break;
                    case 'high':
                        radius = 40;
                        alpha = 0.7;
                        break;
                    case 'critical':
                        radius = 50;
                        alpha = 0.9;
                        break;
                    default:
                        radius = 25;
                        alpha = 0.4;
                }
                
                // Create gradient
                const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
                gradient.addColorStop(0, `rgba(255, 0, 0, ${alpha})`);
                gradient.addColorStop(1, 'rgba(255, 0, 0, 0)');
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, 2 * Math.PI);
                ctx.fill();
            }
        });
        
        heatmapContainer.innerHTML = '';
        heatmapContainer.appendChild(canvas);
    }

    loadStoredData() {
        try {
            const storedAreas = localStorage.getItem('sos_unsafe_areas');
            const storedContacts = localStorage.getItem('sos_emergency_contacts');
            
            if (storedAreas) {
                this.unsafeAreas = JSON.parse(storedAreas);
            }
            
            if (storedContacts) {
                this.emergencyContacts = JSON.parse(storedContacts);
            } else {
                // Default emergency contacts
                this.emergencyContacts = [
                    { name: 'Police', phone: '911' },
                    { name: 'Emergency', phone: '112' },
                    { name: 'Women Helpline', phone: '1-800-799-7233' }
                ];
            }
        } catch (error) {
            console.error('Error loading stored data:', error);
        }
    }

    saveStoredData() {
        try {
            localStorage.setItem('sos_unsafe_areas', JSON.stringify(this.unsafeAreas));
            localStorage.setItem('sos_emergency_contacts', JSON.stringify(this.emergencyContacts));
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }

    // Utility methods
    getCurrentTimestamp() {
        return new Date().toISOString();
    }

    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth's radius in km
        const dLat = this.deg2rad(lat2 - lat1);
        const dLon = this.deg2rad(lon2 - lon1);
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    deg2rad(deg) {
        return deg * (Math.PI/180);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Request necessary permissions
    if ('Notification' in window) {
        Notification.requestPermission();
    }
    
    // Initialize the app
    window.sosApp = new SOSEmergencyApp();
    
    // Add some demo data for testing
    if (window.sosApp.unsafeAreas.length === 0) {
        window.sosApp.unsafeAreas = [
            {
                id: 1,
                type: 'harassment',
                description: 'Verbal harassment reported in this area',
                severity: 'medium',
                location: { lat: 40.7128, lng: -74.0060 },
                timestamp: new Date().toISOString()
            },
            {
                id: 2,
                type: 'poor-lighting',
                description: 'Poor street lighting makes this area unsafe at night',
                severity: 'high',
                location: { lat: 40.7589, lng: -73.9851 },
                timestamp: new Date().toISOString()
            }
        ];
        window.sosApp.saveStoredData();
    }
});

// Service Worker for offline functionality
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(registration => {
            console.log('ServiceWorker registration successful');
        })
        .catch(error => {
            console.log('ServiceWorker registration failed:', error);
        });
}
