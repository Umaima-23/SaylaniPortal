import { createClient } from '@supabase/supabase-js'

const apiUrl='https://cljajgnbkhnftoxfbprz.supabase.co'
const apikey = 'sb_publishable_XZCku4MMQfePFkVBZYIEPg_uHtuSYsW'

const supabase = createClient(apiUrl, apikey);
export default supabase