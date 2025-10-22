# Contact Form Testing Guide

## Prerequisites

### 1. Gmail App Password Setup

Before testing, you need to generate a Gmail App Password:

1. **Enable 2-Factor Authentication** on your Gmail account
   - Go to: https://myaccount.google.com/security
   - Enable "2-Step Verification"

2. **Generate App Password**
   - Go to: https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it: "RiCore Website"
   - Click "Generate"
   - **Copy the 16-character password** (example: `abcd efgh ijkl mnop`)

3. **Update `.env.local`**
   ```env
   EMAIL_USER=youremail@gmail.com
   EMAIL_PASSWORD=abcdefghijklmnop  (remove spaces)
   EMAIL_TO=info@ricore.tech
   ```

---

## Testing Steps

### Step 1: Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000` or `http://localhost:3001`

### Step 2: Open the Website

Open your browser and go to the local address shown in the terminal.

### Step 3: Navigate to Contact Section

- Scroll down to the "Get in Touch" section
- Or click "Contact" in the navigation menu

### Step 4: Fill Out the Test Form

Fill in the contact form with test data:
- **Name**: Test User
- **Email**: your-test-email@gmail.com
- **Message**: This is a test message from the contact form.

### Step 5: Submit the Form

Click "Send Message" button.

### Step 6: Check for Success

You should see:
- ✅ A green success message: "Message sent successfully! We'll get back to you soon."
- The form fields should clear automatically

### Step 7: Verify Emails

Check TWO email inboxes:

1. **info@ricore.tech** (or EMAIL_TO address)
   - Should receive the contact form submission with the visitor's message
   - Subject: "New Contact Form Submission from Test User"

2. **The test email address you used** (your-test-email@gmail.com)
   - Should receive an auto-reply thanking them for contacting RiCore
   - Subject: "Thank you for contacting RiCore Technologies"

---

## Troubleshooting

### Error: "Failed to send message"

**Problem**: Email credentials are incorrect

**Solution**:
1. Double-check your Gmail address in `EMAIL_USER`
2. Make sure you're using an App Password (not your regular password)
3. Remove any spaces from the App Password
4. Ensure 2FA is enabled on your Gmail account

### Error: "Invalid email address"

**Problem**: Email format validation failed

**Solution**: Use a valid email format (example@domain.com)

### No emails received

**Possible causes**:
1. Check spam/junk folders
2. Verify Gmail credentials are correct
3. Check terminal for error messages
4. Ensure you have internet connection
5. Restart the development server after changing `.env.local`

### Port already in use

**Solution**:
```bash
# Windows PowerShell
Stop-Process -Name node -Force
npm run dev
```

---

## Quick Test Checklist

- [ ] Gmail App Password generated
- [ ] `.env.local` updated with correct credentials
- [ ] Development server running (`npm run dev`)
- [ ] Form submission successful (green message appears)
- [ ] Email received at info@ricore.tech
- [ ] Auto-reply received at test email address
- [ ] Both emails display correctly (formatted HTML)
- [ ] Email content is accurate (name, email, message)

---

## Testing Different Scenarios

### Test 1: Valid Submission
- Use valid name, email, and message
- Expected: Success message, emails sent

### Test 2: Empty Fields
- Try submitting with empty fields
- Expected: Browser validation prevents submission

### Test 3: Invalid Email Format
- Use "notanemail" instead of proper format
- Expected: Browser validation shows error

### Test 4: Long Message
- Submit a very long message (500+ characters)
- Expected: Should work fine, no character limit

### Test 5: Special Characters
- Use special characters in name/message (é, ñ, @, #)
- Expected: Should handle correctly

---

## Production Testing

Before deployment:

1. ✅ Test form locally (as above)
2. ✅ Verify both emails are received
3. ✅ Check email formatting (HTML displays correctly)
4. ✅ Test on mobile browser (responsive design)
5. ✅ Update production environment variables
6. ✅ Test again after deployment

---

## Environment Variables for Production

When deploying, set these on your hosting platform:

```env
EMAIL_USER=youremail@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_TO=info@ricore.tech
```

Most hosting platforms (Vercel, Netlify, etc.) have environment variable settings in their dashboard.

---

## Support

If you encounter issues:
1. Check the browser console for errors (F12)
2. Check the terminal for server errors
3. Verify all steps in this guide
4. Ensure Gmail security settings allow app passwords
