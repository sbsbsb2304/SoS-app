# SOS Emergency App - Prototype

A comprehensive emergency SOS mobile application prototype with voice activation, crash detection, and safety features designed for women's safety.

## 🚨 Features

### Core Emergency Features
- **Emergency SOS Button**: Large, prominent SOS button for quick emergency activation
- **Voice Activation**: "Hey Safety" voice command to activate SOS (like OK Google/Siri)
- **Crash Detection**: Automatic SOS activation based on device accelerometer data
- **Audio/Video Recording**: Automatic recording when SOS is activated
- **Emergency Messaging**: Automatic notification to authorities and emergency contacts

### Safety Features
- **Fake Call**: Simulate an incoming call to deter potential threats
- **Unsafe Area Reporting**: Report and mark unsafe locations on a map
- **Heatmap Visualization**: View reported unsafe areas with severity indicators
- **Geolocation Tracking**: Real-time location tracking for emergency response
- **Emergency Contacts**: Quick access to emergency numbers and contacts

### Technical Features
- **Progressive Web App (PWA)**: Installable on mobile devices
- **Offline Support**: Service worker for offline functionality
- **Responsive Design**: Mobile-first design optimized for all screen sizes
- **Cross-Platform**: Works on iOS, Android, and desktop browsers

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **PWA**: Service Worker, Web App Manifest
- **APIs**: Web Speech API, MediaRecorder API, Geolocation API, Device Motion API
- **Styling**: CSS Grid, Flexbox, CSS Animations
- **Icons**: Font Awesome 6.0
- **Maps**: Leaflet.js (for future map integration)

## 📱 Installation & Setup

### Local Development

1. **Clone or download the project files**
   ```bash
   # If using git
   git clone <repository-url>
   cd sos-women-app
   
   # Or simply download and extract the files
   ```

2. **Open in a web server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the app**
   - Open your browser and go to `http://localhost:8000`
   - For mobile testing, use your computer's IP address on the same network

### Production Deployment

#### Option 1: Static Hosting (Recommended for Prototypes)
- **Netlify**: Drag and drop the folder to Netlify
- **Vercel**: Connect your repository to Vercel
- **GitHub Pages**: Push to a GitHub repository and enable Pages
- **Firebase Hosting**: Use Firebase CLI to deploy

#### Option 2: Traditional Web Hosting
- Upload all files to your web server
- Ensure HTTPS is enabled (required for PWA features)
- Configure your domain to point to the hosting

#### Option 3: Mobile App Wrapper
- Use tools like Apache Cordova or Capacitor to wrap the web app
- Package as native iOS/Android apps
- Distribute through app stores

## 🔧 Configuration

### Environment Variables
The app currently uses client-side storage. For production, you'll want to configure:

- Emergency services API endpoints
- Push notification service (Firebase, OneSignal, etc.)
- Database for storing reports and user data
- SMS/email service for emergency notifications

### Emergency Contacts
Default emergency contacts are hardcoded but can be customized:
- Police: 911
- Emergency: 112
- Women's Helpline: 1-800-799-7233

### Voice Commands
Customize trigger phrases in `script.js`:
```javascript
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
```

## 📋 Usage Instructions

### Basic Operation
1. **Enable Permissions**: Grant microphone, camera, and location permissions when prompted
2. **Voice Activation**: Toggle voice recognition on/off using the button
3. **SOS Activation**: Tap the SOS button or say "Hey Safety" to activate emergency mode
4. **Emergency Response**: Confirm or cancel the emergency when prompted

### Safety Features
- **Fake Call**: Use when you feel unsafe to simulate being on a call
- **Report Area**: Mark unsafe locations with description and severity level
- **View Heatmap**: See reported unsafe areas with visual risk indicators

### Voice Commands
- "Hey Safety" - Activate SOS
- "Help me" - Activate SOS
- "Emergency" - Activate SOS
- "Danger" - Activate SOS

## 🔒 Privacy & Security

### Data Collection
- **Location**: Only collected when SOS is activated or area is reported
- **Audio/Video**: Only recorded during emergency situations
- **Personal Data**: No personal information is collected or stored

### Data Storage
- **Local Storage**: Reports and settings stored locally on device
- **No Cloud Storage**: Audio/video recordings are not uploaded to servers
- **Offline First**: App works without internet connection

### Permissions Required
- **Microphone**: For voice commands and emergency recording
- **Camera**: For emergency video recording
- **Location**: For emergency response and area reporting
- **Notifications**: For emergency alerts and confirmations

## 🚀 Future Enhancements

### Phase 2 Features
- **Real-time Location Sharing**: Share location with trusted contacts
- **Emergency Network**: Connect with nearby users for mutual support
- **AI Threat Detection**: Machine learning for better threat assessment
- **Integration**: Connect with local emergency services APIs

### Phase 3 Features
- **Community Safety**: User-generated safety tips and alerts
- **Emergency Response**: Direct integration with 911/emergency services
- **Advanced Analytics**: Safety pattern analysis and recommendations
- **Multi-language Support**: Internationalization for global use

## 🧪 Testing

### Browser Compatibility
- **Chrome**: Full support (recommended)
- **Firefox**: Full support
- **Safari**: Full support (iOS 14.5+)
- **Edge**: Full support

### Device Testing
- **iOS**: Safari on iPhone/iPad
- **Android**: Chrome on Android devices
- **Desktop**: All modern browsers

### Testing Checklist
- [ ] SOS button activation
- [ ] Voice recognition
- [ ] Crash detection simulation
- [ ] Audio/video recording
- [ ] Fake call functionality
- [ ] Area reporting
- [ ] Heatmap visualization
- [ ] Offline functionality
- [ ] PWA installation

## 📞 Support & Contact

### Issues & Bugs
- Check browser console for error messages
- Ensure all permissions are granted
- Test on different devices and browsers
- Verify HTTPS is enabled for production

### Feature Requests
- Submit through your preferred method
- Include device and browser information
- Describe the use case and expected behavior

## 📄 License

This prototype is provided as-is for demonstration and development purposes. For commercial use, ensure compliance with local laws and regulations regarding emergency services and privacy.

## ⚠️ Disclaimer

This is a prototype application and should not be used as a replacement for professional emergency services. In real emergency situations, always contact local emergency services (911, 112, etc.) directly.

The app is designed for educational and demonstration purposes and may not meet all safety and reliability requirements for production emergency use.

---

**Built with ❤️ for women's safety and emergency preparedness**
