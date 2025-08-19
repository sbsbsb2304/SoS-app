// Service Worker for SOS Emergency App
const CACHE_NAME = 'sos-emergency-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
    'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Return cached version or fetch from network
                return response || fetch(event.request);
            })
            .catch(() => {
                // If both cache and network fail, return offline page
                if (event.request.destination === 'document') {
                    return caches.match('/index.html');
                }
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Background sync for emergency messages
self.addEventListener('sync', (event) => {
    if (event.tag === 'emergency-sync') {
        event.waitUntil(syncEmergencyMessages());
    }
});

// Push notifications for emergency alerts
self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : 'Emergency SOS activated!',
        icon: '/icon-192x192.png',
        badge: '/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'confirm',
                title: 'Confirm Emergency',
                icon: '/confirm-icon.png'
            },
            {
                action: 'cancel',
                title: 'Cancel SOS',
                icon: '/cancel-icon.png'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification('SOS Emergency Alert', options)
    );
});

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
    event.notification.close();

    if (event.action === 'confirm') {
        // Handle emergency confirmation
        event.waitUntil(
            clients.openWindow('/?action=confirm-emergency')
        );
    } else if (event.action === 'cancel') {
        // Handle emergency cancellation
        event.waitUntil(
            clients.openWindow('/?action=cancel-emergency')
        );
    } else {
        // Default notification click
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Background sync function for emergency messages
async function syncEmergencyMessages() {
    try {
        // Get stored emergency messages
        const storedMessages = await getStoredEmergencyMessages();
        
        // Send them to the server
        for (const message of storedMessages) {
            await sendEmergencyMessage(message);
        }
        
        // Clear stored messages after successful sync
        await clearStoredEmergencyMessages();
        
        console.log('Emergency messages synced successfully');
    } catch (error) {
        console.error('Failed to sync emergency messages:', error);
    }
}

// Helper function to get stored emergency messages
async function getStoredEmergencyMessages() {
    // This would typically use IndexedDB or similar
    // For now, return empty array
    return [];
}

// Helper function to send emergency message
async function sendEmergencyMessage(message) {
    // This would send the message to your emergency services API
    // For now, just log it
    console.log('Sending emergency message:', message);
}

// Helper function to clear stored emergency messages
async function clearStoredEmergencyMessages() {
    // This would clear stored messages after successful sync
    console.log('Cleared stored emergency messages');
}
