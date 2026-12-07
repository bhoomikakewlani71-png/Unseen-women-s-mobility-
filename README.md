# UNSEEN – Women's Mobility & Safety Intelligence Platform

A responsive static website starter for the UNSEEN project. It includes Home, Explore Safety, Journey Planner, Dashboard, Share Feedback and About Us sections.

## 1. Requirements

- Python 3.13 (used only to run a local preview server)
- Internet connection (the Supabase JavaScript library and Google Fonts load from CDNs)
- Existing Supabase project and `journey_feedback` table

## 2. Add your Supabase details

1. Open `config.js` in a text editor.
2. Replace `PASTE_YOUR_SUPABASE_PROJECT_URL_HERE` with your Supabase Project URL.
3. Replace `PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE` with the Supabase Publishable Key.
4. Save the file.

Use only the Publishable Key (formerly anon/public key). Never use a service_role or secret key in browser code.

`config.js` is in `.gitignore`, so it should not be uploaded to GitHub. The `config.example.js` file is safe to share because it contains placeholders only.

## 3. Database table expected by this starter

The form inserts into the existing table `journey_feedback` using these exact database column names:

- `area` (text)
- `time_of_travel` (text)
- `mode_of_transport` (text)
- `lighting_condition` (text)
- `public_presence` (text)
- `comfort_score` (smallint / int2)
- `environmental_concerns` (text)
- `behaviour_change` (text)
- `additional_comments` (text)

The table may also contain `id` (auto-generated) and `created_at` (default timestamp). The code does not send those fields.

If your actual table differs, adjust the `payload` keys in `app.js` to match the real table. Do not rename the original Power BI / Excel columns just to make this form work.

## 4. Check Supabase permissions

The browser form needs:
- RLS enabled on `journey_feedback`
- An INSERT policy for the `anon` role
- Table-level INSERT permission for `anon`

A Row Level Security policy alone may not grant table-level privileges. Grant only the minimum required INSERT permission. Do not enable public SELECT, UPDATE or DELETE for this feedback form. Validate inputs and consider spam protection before public launch.

## 5. Run locally with Python 3.13

1. Open the `UNSEEN_website_project` folder.
2. Open Command Prompt / Terminal in this folder.
3. Run:

   `python -m http.server 8000`

4. Open this address in your browser:

   `http://localhost:8000`

If `python` is not recognised, try:

   `py -3.13 -m http.server 8000`

Keep the terminal window open while previewing the site. Press Ctrl+C to stop the server.

## 6. Power BI dashboard

The Dashboard section currently shows a placeholder. When you have an authorised Power BI secure embed URL, open `app.js` and replace the empty string in:

`const POWER_BI_EMBED_URL = "";`

Do not use “Publish to web” for private or identifiable survey data. Use an embed method approved for your organisation and audience; some secure embed methods require viewers to sign in or have a Power BI licence.

## 7. GitHub

- Upload the project files and folders.
- Do NOT upload `config.js`, `.env`, or any secret key.
- Keep `.gitignore` in the repository.
- `config.example.js` is safe to upload, as it contains placeholders.
- A public GitHub repository makes source code visible to everyone. Do not put private survey responses or credentials in it.

## 8. Important limitations before launch

- This is a front-end starter, not a deployed website.
- Journey Planner is an informational reminder only; it does not calculate safe routes.
- Power BI is not connected until an authorised embed URL is added.
- Supabase form submission is not verified until you run a test and confirm a new row appears in the table.
