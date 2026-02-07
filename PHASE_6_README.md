# BEBSHA - Phase 6: Settings & Configuration ✅

## 🎯 Phase 6 Complete - System Control Center

This phase delivers a robust Settings module with localStorage persistence, instant updates across the app, and backend-ready data structures for Phase 28 API integration.

---

## 📦 Files Created (Phase 6 - All 6 + 1 Bonus)

### **File 6.1**: `src/hooks/useSettings.js` (300+ lines)
**The Logic Hub - Complete Settings Management**

#### **Default Settings Structure**:
```javascript
{
  // General
  storeName: 'BEBSHA Premium Store',
  currency: '$',
  currencyCode: 'USD',
  taxRate: 15,
  
  // Profile
  fullName: 'Sarah Mitchell',
  email: 'sarah@bebsha.com',
  phone: '+1 (555) 234-5678',
  bio: 'Store Owner & Manager',
  avatar: 'https://...',
  
  // Security
  twoFactorEnabled: false,
  sessionTimeout: 30,
  
  // Notifications
  emailNotifications: true,
  smsNotifications: true,
  orderNotifications: true,
  ...
  
  // Theme
  themeMode: 'dark',
  accentColor: '#6366f1',
}
```

#### **Core Functions**:

**1. `updateSetting(key, value)`**
- Updates single setting
- Sets `hasChanges` flag
- Instant UI update

**2. `saveToLocalStorage()`** ⭐ **CRITICAL**
- Validates settings (tax rate, email, phone)
- Adds metadata (`_lastSaved`, `_version`)
- Saves to localStorage
- Simulates API delay (500ms)
- Returns `{ success: boolean, errors?: Array }`

**3. Validation Logic**:
```javascript
// Tax rate cannot be negative
if (taxRate < 0) {
  errors.push('Tax rate cannot be negative');
}

// Tax rate cannot exceed 100%
if (taxRate > 100) {
  errors.push('Tax rate cannot exceed 100%');
}
```

**4. `createApiPayload()`** - Backend-Ready (Phase 28):
```javascript
{
  general: { storeName, currency, taxRate, ... },
  profile: { fullName, email, phone, bio, avatar },
  security: { twoFactorEnabled, sessionTimeout, ... },
  notifications: { emailNotifications, ... },
  theme: { themeMode, accentColor },
  business: { businessType, taxId, ... },
  display: { itemsPerPage, compactMode, ... },
}
```

#### **Additional Features**:
- `resetSettings()` - Reset to defaults
- `clearSettings()` - Clear localStorage (logout)
- `getSetting(key, defaultValue)` - Get single setting
- `exportSettings()` - Download JSON file
- `importSettings(file)` - Upload JSON file

---

### **File 6.2**: `src/components/settings/SettingsTabs.jsx` (100+ lines)
**Tabbed Navigation with Neon Underline Animation**

#### **4 Tabs**:
1. **General** - Settings icon
2. **Profile** - User icon
3. **Security** - Lock icon
4. **Notifications** - Bell icon

#### **Neon Underline Effect** (Framer Motion `layoutId`):
```jsx
{isActive && (
  <motion.div
    layoutId="activeTab"
    className="absolute bottom-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 shadow-neon-primary"
    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
  />
)}
```

#### **Visual Effects**:
- **Active tab**: White text, neon underline
- **Inactive tabs**: Gray text, hover glow
- **Hover effect**: Subtle white overlay (`bg-white/5`)
- **Icon color**: Primary (active) / Gray (inactive)

---

### **File 6.3**: `src/components/settings/GeneralTab.jsx` (400+ lines)
**Store Settings Form with Floating Labels**

#### **Fields**:

**1. Store Name** (Input)
- Floating label animation
- Store icon on right
- Backdrop blur styling

**2. Currency Symbol** (Select Dropdown)
- 9 currency options: USD ($), EUR (€), GBP (£), BDT (৳), INR (₹), JPY (¥), CNY (¥), AUD (A$), CAD (C$)
- Instant currency change across app
- DollarSign icon

**3. Default Tax %** (Number Input)
- Min: 0, Max: 100
- Step: 0.01
- Validation: Cannot be negative
- Percent icon

**4. Timezone** (Select)
- 10 timezone options
- Globe icon

**5. Date Format** (Select)
- MM/DD/YYYY, DD/MM/YYYY, YYYY-MM-DD
- Calendar icon

**6. Time Format** (Select)
- 12-hour (AM/PM), 24-hour
- Clock icon

#### **Floating Label Logic**:
```jsx
const hasValue = (field) => formData[field] || focusedField === field;

<label className={hasValue('storeName')
  ? 'top-2 text-xs text-primary-400'  // Floated
  : 'top-4 text-sm text-gray-500'     // Normal
}>
```

#### **Save Button States**:
- **Default**: Save icon + "Save Changes"
- **Loading**: Spinning Loader icon + "Saving..."
- **Success**: Check icon + "Saved!"
- Disabled when no changes

---

### **File 6.4**: `src/components/settings/ProfileTab.jsx` (400+ lines)
**User Profile with Image Upload Preview**

#### **Image Upload Feature** (URL.createObjectURL):
```jsx
const handleImageUpload = (e) => {
  const file = e.target.files[0];
  if (file) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }
    
    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }
    
    // Create preview URL
    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    updateSetting('avatar', imageUrl);
  }
};
```

#### **Profile Picture UI**:
- **Large circular** preview (128px × 128px)
- Ring effect (ring-4 ring-primary-500/30)
- **Hover overlay**: Camera icon + dark background
- **Online indicator**: Green dot (bottom-right)
- **Upload button**: Below preview
- **File restrictions**: JPG, PNG, GIF. Max 5MB.

#### **Form Fields**:
1. **Full Name** - User icon
2. **Email Address** - Mail icon
3. **Phone Number** - Phone icon
4. **Bio** - FileText icon, textarea (4 rows)

#### **Account Details Section**:
- **Account Status**: Active (green badge)
- **Plan**: Enterprise
- **Member Since**: June 15, 2023

---

### **File 6.5**: `src/components/settings/SecurityTab.jsx` (500+ lines)
**Password Management with Validation**

#### **Password Fields**:

**1. Current Password**
- Eye/EyeOff toggle visibility
- Required field
- Error validation

**2. New Password**
- Eye/EyeOff toggle visibility
- **Password strength indicator**:
  - Weak (< 33%): Red bar
  - Medium (33-66%): Yellow bar
  - Strong (> 66%): Green bar
- Real-time strength calculation

**3. Confirm New Password**
- Eye/EyeOff toggle visibility
- **Match validation**: 
  - If passwords match: ✅ Green check "Passwords match"
  - If don't match: ❌ Red error "Passwords do not match"

#### **Password Requirements** (Live Indicators):
```jsx
<ul>
  <li>✓ At least 8 characters</li>
  <li>✓ One uppercase letter</li>
  <li>✓ One lowercase letter</li>
  <li>✓ One number</li>
  <li>✓ One special character (!@#$%^&*)</li>
</ul>
```

#### **Password Match Logic**:
```javascript
// Validation
if (!formData.confirmPassword) {
  errors.confirmPassword = 'Please confirm your password';
} else if (formData.newPassword !== formData.confirmPassword) {
  errors.confirmPassword = 'Passwords do not match';  // RED ERROR
}
```

#### **Two-Factor Authentication**:
- Setup button (glass panel)
- Shield icon
- "Use authenticator app for additional security"

---

### **File 6.6**: `src/pages/dashboard/SettingsPage.jsx` (200+ lines)
**Main Wrapper Component**

#### **Page Structure**:
```
┌─────────────────────────────────────────────────────┐
│ Header: "SYSTEM CONFIGURATION" (Anton font) + Help │
├─────────────────────────────────────────────────────┤
│ Glass Card:                                         │
│   ┌───────────────────────────────────────────┐     │
│   │ SettingsTabs (with neon underline)       │     │
│   ├───────────────────────────────────────────┤     │
│   │ Active Tab Content:                      │     │
│   │ - GeneralTab                             │     │
│   │ - ProfileTab                             │     │
│   │ - SecurityTab                            │     │
│   │ - NotificationsTab                       │     │
│   └───────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────┤
│ Info Cards: Secure Storage | Instant Updates | Auto-Save │
└─────────────────────────────────────────────────────┘
```

#### **Dynamic Tab Rendering**:
```jsx
const renderActiveTab = () => {
  switch (activeTab) {
    case 'general': return <GeneralTab />;
    case 'profile': return <ProfileTab />;
    case 'security': return <SecurityTab />;
    case 'notifications': return <NotificationsTab />;
  }
};
```

#### **Tab Transition**:
- Framer Motion animation
- Slide effect (x: 20 → 0)
- Fade in/out

---

### **File 6.7** (Bonus): `src/components/settings/NotificationsTab.jsx` (300+ lines)
**Notification Preferences with Toggle Switches**

#### **6 Notification Types**:
1. **Email Notifications** - Mail icon, blue
2. **SMS Notifications** - MessageSquare icon, green
3. **Order Notifications** - ShoppingCart icon, purple
4. **Low Stock Alerts** - AlertTriangle icon, yellow
5. **Customer Notifications** - Users icon, pink
6. **Marketing Emails** - Megaphone icon, orange

#### **Toggle Switch Animation**:
```jsx
<button onClick={() => handleToggle(key)} className={
  isEnabled ? 'bg-primary-500' : 'bg-gray-600'
}>
  <motion.div
    animate={{ x: isEnabled ? 28 : 2 }}
    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    className="h-5 w-5 rounded-full bg-white"
  />
</button>
```

#### **Email Digest Section**:
- Daily Digest (Active - primary badge)
- Weekly Digest
- Monthly Digest

#### **Notification Channels**:
- Email: Verified ✓
- Phone: Verified ✓

---

## 🎨 Design Implementation

### **Typography** ✅:
- ✅ **Anton**: "SYSTEM CONFIGURATION" page title
- ✅ **Roboto**: Numbers (tax rate)
- ✅ **Poppins**: Labels, buttons, tab names
- ✅ **Open Sans**: Descriptions, helper text

### **UI Elements** ✅:
- ✅ **Floating Labels**: Smooth animation on focus/blur
- ✅ **Backdrop Blur**: `backdrop-filter: blur(12px)` on all inputs
- ✅ **Neon Underline**: Active tab indicator with spring animation
- ✅ **Glass Cards**: Throughout settings page
- ✅ **Toggle Switches**: Animated with Framer Motion

### **Visual Feedback** ✅:
- ✅ **Loading Spinner**: Rotating Loader icon while saving
- ✅ **Success Checkmark**: Green check icon after save
- ✅ **Error Messages**: Red AlertCircle icon + message
- ✅ **Unsaved Changes**: Yellow warning text

---

## 💾 Persistence & Reactivity

### **localStorage Structure**:
```javascript
// Saved as: 'bebsha_settings'
{
  storeName: 'BEBSHA Premium Store',
  currency: '$',
  taxRate: 15,
  ...all settings...,
  _lastSaved: '2025-02-06T10:30:00.000Z',
  _version: '1.0.0'
}
```

### **Instant App-Wide Updates**:
```javascript
// When currency changes from USD to BDT:
updateSetting('currency', '৳');
updateSetting('currencyCode', 'BDT');
saveToLocalStorage();

// Result:
// ✅ All prices instantly show ৳ instead of $
// ✅ POS Terminal uses ৳
// ✅ Reports show ৳
// ✅ Invoices use ৳
// ✅ Persists after page refresh
```

---

## 🔐 Validation & Security

### **Tax Rate Validation**:
```javascript
// Cannot be negative
if (taxRate < 0) {
  return { success: false, errors: ['Tax rate cannot be negative'] };
}

// Cannot exceed 100%
if (taxRate > 100) {
  return { success: false, errors: ['Tax rate cannot exceed 100%'] };
}
```

### **Email Validation**:
```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  errors.push('Invalid email address');
}
```

### **Password Validation**:
```javascript
{
  valid: errors.length === 0,
  errors: [
    'Password must be at least 8 characters',
    'Password must contain at least one uppercase letter',
    'Password must contain at least one lowercase letter',
    'Password must contain at least one number',
    'Password must contain at least one special character (!@#$%^&*)',
  ]
}
```

---

## 🌐 Backend Preparation (Phase 28)

### **API Payload Structure**:
```javascript
// PUT /api/settings
{
  general: { storeName, currency, taxRate, locale, timezone, dateFormat },
  profile: { fullName, email, phone, bio, avatar },
  security: { twoFactorEnabled, sessionTimeout, loginNotifications },
  notifications: { emailNotifications, smsNotifications, ... },
  theme: { themeMode, accentColor },
  business: { businessType, taxId, registrationNumber },
  display: { itemsPerPage, compactMode, showProductImages },
}
```

### **API Endpoints** (Phase 28):
```
GET    /api/settings              → Fetch user settings
PUT    /api/settings              → Update all settings
PATCH  /api/settings/:key         → Update single setting
POST   /api/settings/export       → Export as JSON
POST   /api/settings/import       → Import from JSON
POST   /api/settings/reset        → Reset to defaults
```

---

## 🎯 Features Delivered

### **Settings Management** ✅:
- ✅ Store name configuration
- ✅ Currency selection (9 currencies)
- ✅ Tax rate configuration (0-100%)
- ✅ Timezone settings
- ✅ Date/time format preferences
- ✅ Profile management
- ✅ Password change
- ✅ Notification preferences

### **Persistence** ✅:
- ✅ localStorage integration
- ✅ Instant updates across app
- ✅ Survives page refresh
- ✅ Version tracking
- ✅ Last saved timestamp

### **User Experience** ✅:
- ✅ Tabbed navigation
- ✅ Floating labels
- ✅ Loading indicators
- ✅ Success/error feedback
- ✅ Unsaved changes warning
- ✅ Image upload preview
- ✅ Password strength meter
- ✅ Toggle switches

---

## 📊 Example Use Cases

### **Changing Currency**:
```
1. Go to Settings → General tab
2. Select "BDT - Bangladeshi Taka (৳)" from dropdown
3. Click "Save Changes"
4. Loading spinner appears (500ms)
5. Success checkmark appears
6. All prices across app now show ৳ instead of $
7. Refresh page → Currency persists
```

### **Updating Profile Picture**:
```
1. Go to Settings → Profile tab
2. Click on circular avatar
3. Select image file (< 5MB)
4. Preview appears instantly via URL.createObjectURL
5. Click "Save Changes"
6. Avatar updates across app (navbar, etc.)
```

### **Changing Password**:
```
1. Go to Settings → Security tab
2. Enter current password
3. Enter new password (strength meter shows "Strong")
4. Confirm new password
5. If match ✅ → "Passwords match" (green)
6. If no match ❌ → "Passwords do not match" (red error)
7. Click "Change Password"
8. Success message appears
```

---

## 🚀 What's Next?

**Phase 7: Authentication & Login UI** will include:
- Login page design
- Registration form
- Password reset flow
- OAuth integration prep
- Session management

---

<div align="center">
  <p><strong>BEBSHA Phase 6 Complete ✅</strong></p>
  <p>Settings & Configuration: localStorage Persistence + Instant Updates ⚙️</p>
  <p><em>Ready for Phase 7: Authentication & Login UI</em></p>
</div>
