import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qrbbsxxupkmdtklzikxs.supabase.co";
const supabaseKey = "sb_publishable_J57lZxvmX4Yypset9DsHhA_tiMkLzfz";

export const supabase = createClient(supabaseUrl, supabaseKey);
