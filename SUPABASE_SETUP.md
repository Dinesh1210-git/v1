# Supabase Storage Setup Guide

## Current Issues Fixed

1. **Row-Level Security (RLS) Policy Error**: Using service role key for admin access
2. **Bucket Name**: Changed from `CRMData` to `crmdata` (lowercase)
3. **Environment Variables**: Added service role key for admin access

## Required Supabase Setup

### 1. Create Storage Bucket

1. Go to your Supabase Dashboard → Storage
2. Click "Create a new bucket"
3. Set bucket name: `crmdata` (lowercase)
4. Set bucket as **Public** (uncheck "Private bucket")
5. Click "Create bucket"

### 2. Configure RLS Policies

Since you're using the service role key, you can disable RLS or create permissive policies:

**Option A: Disable RLS (Recommended for this use case)**
1. Go to Storage → `crmdata` bucket
2. Click "Settings" tab
3. Toggle off "Row Level Security (RLS)"

**Option B: Create Permissive RLS Policy**
```sql
-- Allow all operations for authenticated users
CREATE POLICY "Allow all operations" ON storage.objects
FOR ALL USING (bucket_id = 'crmdata');
```

### 3. Environment Configuration

1. Copy `env.example` to `.env`:
   ```bash
   cp env.example .env
   ```

2. The `.env` file should contain:
   ```env
   SUPABASE_URL=https://wzvuchasasgaxpaqozdk.supabase.co
   SUPABASE_ANON_KEY=sb_publishable_jKSJoWbQ9FgJuBM_6NwfNA_4IgblJns
   SUPABASE_SERVICE_ROLE_KEY=sb_secret_SnZIHK7DRu5eM_F-oYWRZw_f_J7gi9Q
   ```

### 4. Bucket Structure

Your `crmdata` bucket should have this structure:
```
crmdata/
└── sessions/
    ├── users.csv
    ├── partners.csv
    ├── leads.csv
    ├── status-hierarchy.csv
    ├── activity-logs.csv
    └── detailed-grant-forms.csv
```

### 5. Upload Initial CSV Files

1. Go to Storage → `crmdata` bucket
2. Create folder: `sessions`
3. Upload your existing CSV files from `data/` folder:
   - `users.csv`
   - `partners.csv`
   - `leads.csv`
   - `status-hierarchy.csv`
   - `activity-logs.csv`
   - `detailed-grant-forms.csv` (will be created automatically when first form is saved)

## Testing the Setup

1. Start your application:
   ```bash
   npm start
   ```

2. The application should now:
   - Connect to Supabase successfully
   - Load data from the bucket
   - Create default data if files don't exist
   - Save changes back to Supabase

## Troubleshooting

### If you still get RLS errors:
1. Make sure RLS is disabled on the bucket
2. Verify you're using the service role key
3. Check bucket permissions

### If files don't exist:
1. The application will create default data automatically
2. Check the bucket structure matches the expected format

### If connection fails:
1. Verify the Supabase URL is correct
2. Check your API keys are valid
3. Ensure the bucket name is `crmdata` (lowercase)
