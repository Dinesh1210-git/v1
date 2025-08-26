# Deployment Setup Guide

## Environment Variables Configuration

To fix the localhost URL issue in your deployed application, you need to set the `BASE_URL` environment variable.

### For Render Deployment:

1. **Go to your Render dashboard**
2. **Navigate to your service** (the one with URL `https://myprobuddy.onrender.com`)
3. **Go to the "Environment" tab**
4. **Add a new environment variable:**
   - **Key:** `BASE_URL`
   - **Value:** `https://myprobuddy.onrender.com`
5. **Save the changes**
6. **Redeploy your application**

### For Other Deployment Platforms:

Set the environment variable `BASE_URL` to your deployed application URL.

### What This Fixes:

- ✅ Partner submission links will now use your deployed URL instead of localhost
- ✅ New partners created will have correct URLs
- ✅ Regenerated partner links will use the correct URL
- ✅ Existing partners can be fixed by regenerating their links

### Testing:

After deployment, create a new partner or regenerate links for existing partners to verify the URLs are correct.

### Local Development:

For local development, the application will automatically fall back to `http://localhost:5000` when `BASE_URL` is not set.
