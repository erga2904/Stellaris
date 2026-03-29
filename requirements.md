# Vercel Deployment Requirements

To deploy this **Stellaris** application to Vercel, ensure the following:

## 1. Project Configuration
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

## 2. Environment Variables
You must set the following environment variables in the Vercel Dashboard (**Settings > Environment Variables**):
- `GEMINI_API_KEY`: Your Google Gemini API Key.
- `VITE_APP_URL`: The URL of your Vercel deployment (optional, but recommended for self-referencing).

## 3. Configuration Files
- `package.json`: Already contains all necessary dependencies.
- `vercel.json`: Already created to handle Single Page Application (SPA) routing (prevents 404 errors on page refresh).

## 4. Deployment Steps
1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project into Vercel.
3. Configure the environment variables.
4. Click **Deploy**.
